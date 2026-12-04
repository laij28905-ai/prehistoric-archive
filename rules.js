(() => {
  'use strict';

  const entryWeights = [76000, 19000, 3600, 1100, 300];
  const hundredWeights = [55000, 30000, 10000, 4000, 1000];
  const rareLimits = [0.12, 0.05, 0.015];
  const sum = values => values.reduce((a, b) => a + b, 0);
  const normalized = weights => {
    const total = sum(weights);
    return weights.map(weight => weight / total);
  };

  function levelCurve(level) {
    const journey = Math.expm1(-0.045 * (level - 1)) / Math.expm1(-0.045 * 99);
    return normalized(entryWeights.map((start, i) => start * (hundredWeights[i] / start) ** journey));
  }

  const atHundred = normalized(hundredWeights);
  const nextLevel = levelCurve(101);
  function odds(level) {
    const lv = Math.max(1, Math.floor(Number(level) || 1));
    const curve = levelCurve(lv);
    if (lv <= 100) return curve;
    rareLimits.forEach((limit, i) => {
      const tier = i + 2;
      const remaining = limit - atHundred[tier];
      // Continue with the same slope as level 101, approaching the long-run limit.
      const decay = (limit - nextLevel[tier]) / remaining;
      curve[tier] = limit - remaining * decay ** (lv - 100);
    });
    curve[0] = 1 - sum(curve.slice(1));
    return curve;
  }

  function freshPity() {
    return { opened: 0, rBoost: 0, srBoost: 0, foundR: false, foundSR: false, urMisses: 0 };
  }
  function counters(state) {
    if (!state.pity) state.pity = freshPity();
    return state.pity;
  }
  function advanceUr(state, levelBeforeDraw, tier) {
    const p = counters(state);
    if (tier === 4) p.urMisses = -1;
    else if (levelBeforeDraw >= 100 && p.urMisses >= 0) {
      p.urMisses = Math.min(500, p.urMisses + 1);
    }
  }
  function afterPack(state, tiers) {
    if (!tiers.length) return;
    const p = counters(state);
    p.opened++;
    const best = Math.max(...tiers);
    p.foundR ||= best >= 1;
    p.foundSR ||= best >= 2;
    p.rBoost = p.foundR ? 0 : Math.min(0.8, Math.max(0, p.opened - 1) * 0.2);
    p.srBoost = p.foundSR ? 0 : Math.min(0.5, Math.max(0, p.opened - 1) * 0.02);
  }

  function choice(weights, rng) {
    let cursor = rng() * sum(weights);
    let last = 0;
    for (let i = 0; i < weights.length; i++) {
      if (weights[i] <= 0) continue;
      last = i;
      if (cursor < weights[i]) return i;
      cursor -= weights[i];
    }
    return last;
  }
  const byKey = key => window.DinoCatalog.packs.find(pack => pack.key === key);
  function drawOdds(pack, state) {
    const spec = typeof pack === 'string' ? byKey(pack.split(':')[0]) : pack;
    if (!spec) throw new RangeError('Unknown pack');
    const p = counters(state);
    const level = state.level?.lv ?? state.level ?? 1;
    if (!state.drawn && !p.opened && spec.key === 'base') return [1, 0, 0, 0, 0];
    let weights = spec.weights ? normalized(spec.weights) : odds(level);
    // These packs promise fixed odds; named echoes must be stable across saves.
    if (spec.fixedOdds || spec.shelf === 'gold' || spec.key === 'famous' || spec.nameMode === 'seed') {
      return weights;
    }
    if (weights[0] > 0 && spec.nameMode !== 'alias') {
      const toR = Math.min(weights[0], p.rBoost);
      const toSR = Math.min(weights[0] - toR, p.srBoost);
      weights[0] -= toR + toSR;
      weights[1] += toR;
      weights[2] += toSR;
    }
    if (level >= 100 && p.urMisses > 0 && weights[4] > 0) {
      const remaining = 1 - weights[4];
      const move = Math.min(remaining, p.urMisses * 0.002);
      if (remaining > 0) {
        weights = weights.map((w, i) => i === 4 ? w + move : w * (1 - move / remaining));
      }
    }
    return weights;
  }
  function rollTier(pack, state, rng = Math.random) {
    return choice(drawOdds(pack, state), rng);
  }

  function randomEntry(entries, rng) {
    return entries[Math.min(entries.length - 1, Math.floor(rng() * entries.length))];
  }
  const shelves = ['normal', 'blue', 'purple', 'gold'];
  function offer(kind, usedKeys, rng) {
    const options = window.DinoCatalog.packs.filter(pack => pack.shelf === kind);
    const fresh = options.filter(pack => !usedKeys.has(pack.key));
    const selected = randomEntry(fresh.length ? fresh : options, rng);
    if (!selected) throw new Error('Empty shelf: ' + kind);
    const count = selected.countOptions ? randomEntry(selected.countOptions, rng) : selected.count;
    usedKeys.add(selected.key);
    return selected.key + ':' + count;
  }
  function shelf(rng = Math.random) {
    const used = new Set();
    return Array.from({length: 6}, () => offer(shelves[choice([30, 12, 6, 2], rng)], used, rng));
  }
  function chest(rng = Math.random) {
    const bucket = choice([60, 20, 10, 5, 5], rng);
    return bucket === 0 ? 'base:1' : offer(shelves[bucket - 1], new Set(), rng);
  }

  window.DinoRules = { odds, drawOdds, rollTier, afterPack, advanceUr, freshPity, shelf, chest };
})();

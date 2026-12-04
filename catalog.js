(() => {
  'use strict';

  const shelves = {
    base: '#bf7444', normal: '#658c72', blue: '#4b81a3',
    purple: '#8760aa', gold: '#bd8a35',
  };

  function pack(key, shelf, zh, en, description, enDescription, extra = {}) {
    const result = { key, shelf, zh, en, description, enDescription,
      color: shelves[shelf], count: shelf === 'normal' || shelf === 'blue' ? 3 : 1, ...extra };
    if (shelf === 'normal') result.countOptions = [3, 5];
    return result;
  }

  const rareWeights = [0, 70, 22, 6, 2];
  const veryRareWeights = [0, 0, 75, 20, 5];
  const nameWeights = [55, 28, 12, 4, 1];
  const famous = card => Boolean((card.dino || card).famous);
  const packs = [
    pack('base', 'base', '野外考察包', 'Field Survey',
      '内含一张恐龙卡，所有物种都有机会出现。', 'One dinosaur card from the full field catalogue.'),
    pack('rare', 'blue', '蓝标档案', 'Blue Label',
      '内含三张 R 或更高稀有度的恐龙卡。', 'Three dinosaur cards, each graded R or higher.', { weights: rareWeights }),
    pack('superRare', 'purple', '特别馆藏', 'Special Collection',
      '内含一张 SR 或更高稀有度的恐龙卡。', 'One dinosaur card graded SR or higher.', { weights: veryRareWeights }),
    pack('prism', 'purple', '虹彩琥珀包', 'Prismatic Amber',
      '三枚琥珀封存着三张卡，每张至少为 R，抽到 SR 或以上的概率为 55%。',
      'Three cards preserved in amber. Each is R or better, with a 55% chance of SR or higher.',
      { weights: [0, 45, 39, 13, 3], fixedOdds: true, count: 3 }),
    pack('mega', 'purple', '联合考察箱', 'Expedition Crate',
      '一次获得十张恐龙卡，每张至少为 R。', 'Ten dinosaur cards, each graded R or higher.', { weights: rareWeights, count: 10 }),
    pack('gold', 'gold', '金标典藏', 'Gold Label',
      '内含一张 SSR 恐龙卡。', 'One guaranteed SSR dinosaur card.', { weights: [0, 0, 0, 1, 0] }),
    pack('goldFamous', 'gold', '镇馆珍藏', 'Museum Reserve',
      '经典恐龙专包，90% 为 SSR，10% 为 UR。', 'One iconic dinosaur, with a 90% chance of SSR and a 10% chance of UR.',
      { weights: [0, 0, 0, 90, 10], filter: famous }),
    pack('famous', 'purple', '经典恐龙包', 'Dinosaur Icons',
      '内含一张 R 以上的经典恐龙卡，有 4% 机会获得 UR。', 'One iconic dinosaur graded R or higher, with a 4% chance of UR.',
      { weights: [0, 45, 37, 14, 4], filter: famous }),
    pack('past', 'purple', '远古回声', 'Echo of a Name',
      '写下名字，找到与你对应的史前恐龙。同一个名字会遇见同一只。',
      'Enter a name to meet its prehistoric counterpart. The same name always reveals the same individual.',
      { weights: nameWeights, nameMode: 'seed' }),
    pack('namesake', 'purple', '同名化石', 'Namesake Fossil',
      '写下名字，让一只随机发现的恐龙以此为昵称。',
      'Enter a name to give a newly drawn dinosaur its own nickname.',
      { weights: nameWeights, nameMode: 'alias' }),
  ];

  // The catalogue accepts both specimen records and instantiated cards.
  // Scientific names and translated labels stay out of the draw logic.
  const record = card => card.dino || card;
  const contains = (key, pattern) => card => pattern.test(String(record(card)[key] || ''));
  const anatomy = (...types) => card => types.includes(record(card).type);

  const regions = [
    ['asia', '亚洲', 'Asia', /亚洲|亚陆|\bAsia\b/i],
    ['europe', '欧洲', 'Europe', /欧洲|\bEurope\b/i],
    ['africa', '非洲', 'Africa', /非洲|\bAfrica\b/i],
    ['americas', '美洲', 'Americas', /美洲|\bAmericas?\b/i],
    ['oceania', '大洋洲', 'Oceania', /大洋洲|澳洲|澳大利亚|\bOceania\b|\bAustralia\b/i],
    ['antarctica', '南极洲', 'Antarctica', /南极|Antarctica/i],
  ];
  for (const [key, zh, en, pattern] of regions) {
    const filter = contains('region', pattern);
    packs.push(pack(key, 'normal', zh + '考察包', en + ' Survey',
      '只收录在' + zh + '发现过化石的恐龙。', 'Draws only dinosaurs known from fossil finds in ' + (key === 'americas' ? 'the Americas' : en) + '.', { filter }));
    packs.push(pack(key + 'Rare', 'blue', zh + '精选包', en + ' Select',
      '收录' + zh + '出土的恐龙，每张至少为 R。', 'Regional specimens graded R or higher.', { filter, weights: rareWeights }));
  }

  const periods = [
    ['triassic', '三叠纪', 'Triassic', /三叠|Triassic/i],
    ['jurassic', '侏罗纪', 'Jurassic', /侏罗|Jurassic/i],
    ['cretaceous', '白垩纪', 'Cretaceous', /白垩|Cretaceous/i],
  ];
  for (const [key, zh, en, pattern] of periods) {
    packs.push(pack(key, 'normal', zh + '地层包', en + ' Strata',
      '每张卡都来自' + zh + '的恐龙。', 'Every card features a dinosaur from the ' + en + '.',
      { filter: contains('era', pattern) }));
  }

  const themed = [
    ['longNeck', '林冠之上', 'Above the Canopy', '蜥脚类', 'sauropods', ['sauropod']],
    ['horns', '角与颈盾', 'Horns and Frills', '角龙类', 'ceratopsians', ['ceratopsian']],
    ['armor', '披甲而行', 'Living Armour', '剑龙类或甲龙类', 'stegosaurs and ankylosaurs', ['stegosaur', 'ankylosaur']],
    ['predator', '兽脚寻踪', 'Theropod Tracks', '兽脚类', 'theropods', ['spinosaur', 'raptor', 'theropod', 'crestedtheropod', 'ornithomimosaur']],
    ['herd', '鸟脚足迹', 'Ornithopod Tracks', '鸟脚类', 'ornithopods, including hadrosaurs', ['ornithopod', 'hadrosaur']],
  ];
  for (const [key, zh, en, group, enGroup, types] of themed) {
    packs.push(pack(key, 'normal', zh, en, '限定' + group + '恐龙卡。', 'Contains only ' + enGroup + '.', { filter: anatomy(...types) }));
  }

  const xp = [1, 2, 4, 8, 16];
  const trophies = [];
  function ladder(metric, zh, en, targets, zhGoal, enGoal, initialGrade = 0) {
    targets.forEach((target, i) => {
      const grade = Math.min(4, initialGrade + i);
      trophies.push({ key: metric + '-' + target, track: metric, metric, target, grade,
        zh, en, description: zhGoal(target), enDescription: enGoal(target), reward: xp[grade] });
    });
  }
  ladder('packs', '行囊见底', 'Well-Traveled Kit', [50, 300, 1000, 2500, 3600],
    n => '开启 ' + n + ' 个卡包', n => 'Open ' + n + ' packs');
  ladder('unique', '馆藏编号', 'Accession Register', [50, 300, 1000, 2500, 3600],
    n => '将 ' + n + ' 张不同的卡收入图鉴', n => 'Register ' + n + ' distinct cards');
  ladder('level', '考察资历', 'Field Experience', [10, 30, 80, 110, 160],
    n => '达到 ' + n + ' 级', n => 'Reach level ' + n);
  ladder('rare', '蓝标专柜', 'Blue Label Cabinet', [10, 100, 300, 800, 1200],
    n => '收录 ' + n + ' 张 R 卡', n => 'Register ' + n + ' R cards');
  ladder('sr', '紫标专柜', 'Violet Label Cabinet', [1, 20, 80, 250, 350],
    n => '收录 ' + n + ' 张 SR 卡', n => 'Register ' + n + ' SR ' + (n === 1 ? 'card' : 'cards'));
  ladder('ssr', '琥珀展柜', 'Amber Cabinet', [1, 5, 15, 25],
    n => '收录 ' + n + ' 张 SSR 卡', n => 'Register ' + n + ' SSR ' + (n === 1 ? 'card' : 'cards'), 1);
  ladder('ur', '特展大厅', 'Exhibition Hall', [1, 3, 6],
    n => '收录 ' + n + ' 张 UR 卡', n => 'Register ' + n + ' UR ' + (n === 1 ? 'card' : 'cards'), 2);
  ladder('favorites', '我的展柜', 'Personal Exhibit', [5, 20, 50, 100, 120],
    n => '给 ' + n + ' 张卡加上收藏标记', n => 'Mark ' + n + ' cards as favourites');
  ladder('gifts', '馆际交换', 'Museum Exchange', [1, 5, 15, 24],
    n => '领取 ' + n + ' 份礼物', n => 'Receive ' + n + (n === 1 ? ' gift' : ' gifts'), 1);
  ladder('market', '补给记录', 'Supply Ledger', [10, 40, 100, 250, 300],
    n => '在市场完成 ' + n + ' 次领取', n => 'Claim market supplies ' + n + ' times');
  ladder('species', '物种名录', 'Species List', [3, 7, 12],
    n => '发现 ' + n + ' 种恐龙', n => 'Discover ' + n + ' dinosaur species');

  const words = {
    zh: {
      home: '开包', binder: '恐龙图鉴', trophies: '考察奖章', market: '补给市场',
      gifts: '标本交换', all: '全部卡片', favorites: '已收藏', next: '下一包',
      emptyCollection: '图鉴里还没有卡。去开启第一个考察包吧。',
      emptyFavorites: '打开一张恐龙卡，点亮星标就会出现在这里。',
      emptyPacks: '现有卡包已开完。可以前往市场领取补给。', openPack: '开启卡包',
      crate: '升级宝箱', claim: '领取', claimed: '已领取', stock: '本期补给',
      levelInfo: '卡片和奖章都能增加经验。每攒满 10 格，就升一级并获得一个宝箱。',
      giftInfo: '每天最多接收三份礼物。', marketInfo: '每刻钟补充六个货位，每个货位可以领取一次。',
    },
    en: {
      home: 'Open packs', binder: 'Field guide', trophies: 'Field medals', market: 'Supply market',
      gifts: 'Specimen exchange', all: 'All cards', favorites: 'Favourites', next: 'Next pack',
      emptyCollection: 'Open a survey pack to start your field guide.',
      emptyFavorites: 'Tap the star on a dinosaur card to file it here.',
      emptyPacks: 'Your packs are empty. Visit the market for supplies.', openPack: 'Open pack',
      crate: 'Level chest', claim: 'Claim', claimed: 'Claimed', stock: 'Current supplies',
      levelInfo: 'Cards and medals grant XP. Every 10 XP awards a level and a chest.',
      giftInfo: 'Receive up to three gifts per day.', marketInfo: 'Six supplies arrive every quarter hour. Claim each once.',
    },
  };
  window.DinoCatalog = { packs, trophies, words };
})();

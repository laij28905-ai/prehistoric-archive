(() => {
  function seeded(id, salt) {
    let bits = (id >>> 0) ^ Math.imul(Math.floor(id / 4294967296) + 1, 0x9e3779b1) ^ salt;
    return () => {
      bits = (bits + 0x6d2b79f5) | 0;
      let n = Math.imul(bits ^ bits >>> 15, 1 | bits);
      n ^= n + Math.imul(n ^ n >>> 7, 61 | n);
      return ((n ^ n >>> 14) >>> 0) / 4294967296;
    };
  }
  globalThis.DinoRandom = Object.freeze({seeded});
})();

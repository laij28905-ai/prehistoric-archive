(() => {
  "use strict";
  const {scenes, captions, coverImages, coverKeys} = window.DinoIllustrations;
  const images = new Map();
  const loading = new Map();
  const targets = new WeakMap();
  const width = 256, height = 144;
  const style = document.createElement("style");
  document.head.append(style);
  const preparedCovers = new Set();
  function prepareCover(key) {
    const name = coverKeys[key];
    if (!name || preparedCovers.has(name)) return;
    const classes = Object.keys(coverKeys).filter(id => coverKeys[id] === name).map(id => ".cover-" + id);
    style.sheet.insertRule(classes.join(",") + '{--cover-art:url("' + coverImages[name] + '")}');
    preparedCovers.add(name);
  }
  function loadScene(name) {
    if (images.has(name)) return Promise.resolve(images.get(name));
    if (!loading.has(name)) {
      const task = new Promise((resolve,reject) => {
        const image = new Image();
        image.decoding = "async";
        image.onload = () => { images.set(name,image); resolve(image) };
        image.onerror = () => reject(new Error("Unreadable scene: " + name));
        image.src = scenes[name];
      }).finally(() => loading.delete(name));
      loading.set(name,task);
    }
    return loading.get(name);
  }
  function paint(canvas, record) {
    const name = (record.dino || record).en;
    targets.set(canvas,name);
    canvas.width = width;
    canvas.height = height;
    canvas.style.imageRendering = "pixelated";
    function draw() {
      if (targets.get(canvas) !== name) return;
      const image = images.get(name);
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const g = canvas.getContext("2d");
      g.imageSmoothingEnabled = false;
      g.drawImage(image,0,0);
    }
    if (images.has(name)) draw(); else loadScene(name).then(draw).catch(console.error);
    return canvas;
  }
  function caption(record, english, withHabitat = false) {
    const scene = captions[(record.dino || record).en];
    const pose = english ? scene.en : scene.zh;
    const habitat = english ? scene.habitatEn : scene.habitat;
    return withHabitat && habitat ? habitat + " · " + pose : pose;
  }
  window.DinoArt = Object.freeze({width,height,loadScene,prepareCover,
    get ready(){return Promise.all(Object.keys(scenes).map(loadScene))},
    draw:paint,still:paint,stop:c=>targets.delete(c),caption});
})();


(() => {
  "use strict";
  const {scenes, captions, coverImages, coverKeys} = window.DinoIllustrations;
  const images = new Map();
  const targets = new WeakMap();
  const width = 256, height = 144;
  const style = document.createElement("style");
  style.textContent = Object.entries(coverImages).map(([name,url]) => {
    const classes = Object.keys(coverKeys).filter(key => coverKeys[key] === name).map(key => ".cover-" + key);
    return classes.join(",") + '{--cover-art:url("' + url + '")}';
  }).join("\n");
  document.head.append(style);
  const ready = Promise.all(Object.entries(scenes).map(([name,src]) => new Promise((resolve,reject) => {
    const image = new Image();
    image.onload = () => { images.set(name,image); resolve() };
    image.onerror = () => reject(new Error("Unreadable scene: " + name));
    image.src = src;
  })));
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
    if (images.has(name)) draw(); else ready.then(draw);
    return canvas;
  }
  function caption(record, english, withHabitat = false) {
    const scene = captions[(record.dino || record).en];
    const pose = english ? scene.en : scene.zh;
    const habitat = english ? scene.habitatEn : scene.habitat;
    return withHabitat && habitat ? habitat + " · " + pose : pose;
  }
  window.DinoArt = Object.freeze({width,height,ready,draw:paint,still:paint,stop:c=>targets.delete(c),caption});
})();


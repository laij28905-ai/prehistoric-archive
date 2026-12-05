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
  function loadImage(name,src) {
    if (images.has(name)) return Promise.resolve(images.get(name));
    if (!loading.has(name)) {
      const task = new Promise((resolve,reject) => {
        const image = new Image();
        image.decoding = "async";
        image.onload = () => { images.set(name,image); resolve(image) };
        image.onerror = () => reject(new Error("Unreadable scene: " + name));
        image.src = src;
      }).finally(() => loading.delete(name));
      loading.set(name,task);
    }
    return loading.get(name);
  }
  const loadScene=name=>loadImage(name,scenes[name]);
  const landscapes=[
    ["晨光河湾","Riverbend at sunrise"],["金光蕨林","Sunlit fern forest"],["风蚀沙岭","Wind-carved dunes"],
    ["暮色浅滩","Twilight ford"],["木贼湿地","Horsetail marsh"],["极光林地","Auroral woodland"],
    ["沙暴前沿","Edge of a sandstorm"],["雷云河谷","Storm valley"],["赤岩台地","Red-rock terrace"],
    ["日晕林隙","Sunlit forest opening"],["青崖瀑布","Basalt falls"],["月下湖岸","Moonlit lakeshore"]
  ];
  function printFor(record){
    const d=record.dino||record,edition=DinoEditions[d.en],index=edition.tiers.indexOf(record.tier);
    if(index<1)return {key:d.en,src:scenes[d.en],kind:"field"};
    const kind=index===edition.tiers.length-1?"hero":"portrait";
    const key="prints/v1/"+kind+"-"+Math.floor(d.index/12)+".webp";
    return {key,src:window.DinoPrintFiles?.[key]||key,kind,slot:d.index%12};
  }
  function loadCard(record){const print=printFor(record);return loadImage(print.key,print.src)}
  function paint(canvas, record) {
    const print = printFor(record);
    targets.set(canvas,print);
    canvas.width = width;
    canvas.height = height;
    canvas.style.imageRendering = "pixelated";
    function draw() {
      if (targets.get(canvas) !== print) return;
      const image = images.get(print.key);
      const g = canvas.getContext("2d");
      g.imageSmoothingEnabled = false;
      if(print.kind==="field")g.drawImage(image,0,0,width,height);
      else g.drawImage(image,(print.slot%3)*width,Math.floor(print.slot/3)*height,width,height,0,0,width,height);
    }
    if (images.has(print.key)) draw(); else loadImage(print.key,print.src).then(draw).catch(console.error);
    return canvas;
  }
  function caption(record, english, withHabitat = false) {
    const name=(record.dino||record).en,print=printFor(record),edition=DinoEditions[name];
    const scene = captions[name];
    if(print.kind==="portrait")return landscapes[edition.land][english?1:0];
    if(print.kind==="hero"){
      const title=english?edition.en:edition.title;
      return withHabitat?(english?scene.habitatEn:scene.habitat)+" · "+title:title;
    }
    const pose = english ? scene.en : scene.zh;
    const habitat = english ? scene.habitatEn : scene.habitat;
    return withHabitat && habitat ? habitat + " · " + pose : pose;
  }
  window.DinoArt = Object.freeze({width,height,loadScene,loadCard,prepareCover,
    get ready(){return Promise.all(Object.keys(scenes).map(loadScene))},
    draw:paint,still:paint,stop:c=>targets.delete(c),caption});
})();


(() => {
  "use strict";
  const W=800,H=1000,cols=160,cell=4,stripX=80,stripY=856;
  const maximum=520,header=[68,78,71,70,1];
  const tiers=["N","R","SR","SSR","UR"];
  const tierColors=["#526959","#466f90","#79608e","#ac793d","#9b584d"];
  const sans='"Microsoft YaHei","PingFang SC",Arial,sans-serif';
  const serif='Georgia,"Songti SC","SimSun",serif';
  function checksum(bytes){
    let h=2166136261;
    for(const b of bytes)h=Math.imul(h^b,16777619);
    return h>>>0;
  }
  function packet(code){
    const bytes=new TextEncoder().encode(String(code));
    if(!bytes.length||bytes.length>maximum)throw new RangeError("Unsupported gift code length");
    const out=new Uint8Array(11+bytes.length);
    out.set(header);out[5]=bytes.length>>>8;out[6]=bytes.length&255;
    new DataView(out.buffer).setUint32(7,checksum(bytes));out.set(bytes,11);
    return out;
  }
  function paintStrip(ctx,bytes){
    const rows=Math.ceil(bytes.length*8/cols);
    ctx.fillStyle="#f9f7ed";ctx.fillRect(stripX-6,stripY-6,cols*cell+12,rows*cell+12);
    ctx.fillStyle="#283d35";
    for(let bit=0;bit<bytes.length*8;bit++){
      if(bytes[bit>>3]&(128>>(bit%8)))ctx.fillRect(stripX+bit%cols*cell,stripY+Math.floor(bit/cols)*cell,cell,cell);
    }
  }
  function fit(ctx,word,size,max,font,weight="normal"){
    let n=size;ctx.font=weight+" "+n+"px "+font;
    while(n>16&&ctx.measureText(word).width>max){n--;ctx.font=weight+" "+n+"px "+font;}
    return n;
  }
  function lines(ctx,text,width){
    const result=[];let current="";
    for(const ch of text){
      if(ch==="\n"||(current&&ctx.measureText(current+ch).width>width)){result.push(current);current="";}
      if(ch!=="\n")current+=ch;
    }
    if(current)result.push(current);
    return result;
  }
  function render(card,code,lang="zh"){
    const bytes=packet(code),en=lang==="en",dino=card.dino||card;
    const canvas=document.createElement("canvas");canvas.width=W;canvas.height=H;
    const g=canvas.getContext("2d");
    const fill=(color,x,y,w,h)=>{g.fillStyle=color;g.fillRect(x,y,w,h);};
    function text(str,x,y,color,font,align="left"){
      g.textAlign=align;g.fillStyle=color;g.font=font;g.fillText(String(str),x,y);
    }
    const paper="#f5f2e6",ink="#293b33",secondary="#59695d",copper="#98613d";
    fill("#28463a",0,0,W,H);fill(paper,13,13,W-26,H-26);
    g.strokeStyle="#b8b49d";g.lineWidth=1;g.strokeRect(24.5,24.5,W-49,H-49);
    const title=en?"Dinosaur Gift":"恐龙赠卡";
    text(title,42,86,ink,"bold 45px "+serif);
    text("PREHISTORIC ARCHIVE",W-43,67,copper,"bold 19px "+serif,"right");
    text(en?"DINOSAUR COLLECTION":"史前档案",W-43,93,secondary,"16px "+sans,"right");
    fill(copper,42,111,716,2);
    const art=document.createElement("canvas");DinoArt.still(art,card);
    g.imageSmoothingEnabled=false;g.drawImage(art,42,134,716,405);
    g.strokeStyle="#566d5c";g.strokeRect(42.5,134.5,715,404);
    const grade=card.tier??card.rarity??card.grade??0;
    const tier=Number.isInteger(grade)?tiers[grade]??"N":tiers.includes(grade)?grade:"N";
    const badge=tierColors[tiers.indexOf(tier)];
    const name=en?(dino.en||card.name||"Specimen"):(dino.name||card.name||"恐龙");
    fit(g,name,50,568,serif,"bold");g.textAlign="left";g.fillStyle=ink;g.fillText(name,42,611,570);
    fill(badge,660,565,98,48);text(tier,709,599,"#fff9ea","bold 31px "+serif,"center");
    const details=[en?dino.name:dino.en,en?(dino.eraEn||""):dino.era,en?(dino.regionEn||""):dino.region].filter(Boolean).join("  ·  ");
    fit(g,details,23,712,serif);g.textAlign="left";g.fillStyle=secondary;g.fillText(details,43,652,712);
    const number=String(card.id??card.key??"");
    text(number?(en?"Specimen № ":"个体编号  ")+number:"",43,685,copper,"17px "+sans);
    fill("#dedbca",42,709,716,1);
    text(en?"Redemption code":"领取码",43,751,ink,"bold 23px "+sans);
    const longPacket=Math.ceil(bytes.length*8/cols)*cell>77;
    const hint=en?"Import this PNG in Gifts to redeem.":"在游戏的「礼物」中导入这张 PNG 即可领取。";
    if(longPacket)text(hint,757,750,secondary,"16px "+sans,"right");
    g.font='17px Consolas,"Microsoft YaHei",monospace';g.fillStyle=secondary;g.textAlign="left";
    let rows=lines(g,String(code),710);
    if(rows.length>4){g.font='14px Consolas,"Microsoft YaHei",monospace';rows=lines(g,String(code),710);}
    rows.forEach((row,i)=>g.fillText(row,43,777+i*19,713));
    paintStrip(g,bytes);
    if(!longPacket)text(hint,400,958,secondary,"17px "+sans,"center");
    return canvas;
  }
  async function bitmap(file){
    if(typeof createImageBitmap==="function")try{return await createImageBitmap(file);}catch{}
    const u=URL.createObjectURL(file);
    try{const img=new Image();img.src=u;await img.decode();return img;}finally{URL.revokeObjectURL(u);}
  }
  async function read(file) {
    if(!file||typeof file.slice!=="function"||file.size<24||file.size>32*1024*1024)return null;
    let img;
    try{
      const prefix=new Uint8Array(await file.slice(0,24).arrayBuffer());
      if(![137,80,78,71,13,10,26,10].every((v,i)=>prefix[i]===v))return null;
      const meta=new DataView(prefix.buffer),width=meta.getUint32(16),height=meta.getUint32(20);
      if(!width||!height||width*height>16000000||Math.abs(width/height-W/H)>.005)return null;
      img=await bitmap(file);
      const rows=Math.ceil((11+maximum)*8/cols);
      const c=document.createElement("canvas");c.width=cols*cell;c.height=rows*cell;
      const ctx=c.getContext("2d",{willReadFrequently:true});const kx=width/W,ky=height/H;
      ctx.drawImage(img,stripX*kx,stripY*ky,c.width*kx,c.height*ky,0,0,c.width,c.height);
      const rgba=ctx.getImageData(0,0,c.width,c.height).data;
      function getByte(n){
        let result=0;
        for(let offset=0;offset<8;offset++){
          const bit=n*8+offset,x=(bit%cols)*cell+2,y=Math.floor(bit/cols)*cell+2,k=(y*c.width+x)*4;
          result=(result<<1)|((rgba[k]+rgba[k+1]+rgba[k+2]<402&&rgba[k+3]>200)?1:0);
        }return result;
      }
      if(!header.every((v,i)=>getByte(i)===v))return null;
      const len=getByte(5)*256+getByte(6);if(!len||len>maximum)return null;
      const bytes=Uint8Array.from({length:len},(_,i)=>getByte(i+11));
      const stored=((getByte(7)<<24)|(getByte(8)<<16)|(getByte(9)<<8)|getByte(10))>>>0;
      if(checksum(bytes)!==stored)return null;
      return new TextDecoder("utf-8",{fatal:true}).decode(bytes);
    }catch{return null;}finally{img?.close?.();}
  }
  window.DinoGiftImage=Object.freeze({render,read});
})();

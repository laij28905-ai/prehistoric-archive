/* Parallel phrases describe the same reconstruction in both languages.
 * Collection data are attached to a reference fossil, never to a simulated life. */
(() => {
  "use strict";
  const light = [
    ["晨光初透","at first light"],["日头升高","as the sun climbs"],["午后云散","in a break in the afternoon clouds"],
    ["斜阳西照","in the slanting evening light"],["暮色渐深","at dusk"],["天刚放晴","as the sky clears"]
  ];
  const weather = [
    ["风从低处吹来","a breeze comes up from lower ground"],["影子缩到脚边","its shadow draws close to its feet"],
    ["云影漫过地面","a cloud shadow travels across the ground"],["零星雨点落下来","a few drops of rain begin to fall"],
    ["薄雾正慢慢散开","the last of the mist is lifting"],["一阵风过去，四周复又安静","a gust passes and the stillness returns"]
  ];
  const movement = [
    ["抬起头","raises its head"],["停住脚步","comes to a halt"],["回头张望","looks back over its shoulder"],
    ["侧过身去","turns sideways"],["缓缓走过","moves past at a walk"],["垂下头来","lowers its head"]
  ];
  const terrain = {
    sand:[["沙脊","a dune crest"],["背风坡","a sheltered slope"],["沙纹间","ripples in the sand"],["砾石滩","a gravel flat"]],
    shore:[["岸边","the water’s edge"],["滩头","the head of the bank"],["浅湾旁","a bend in the shore"],["湿沙地","a strip of damp sand"]],
    woods:[["林隙","a gap among the trees"],["树影里","a patch of shade"],["林地边缘","the woodland edge"],["倒木旁","a fallen trunk"]],
    open:[["谷底","the valley floor"],["缓坡上","a gentle slope"],["低地边缘","the edge of the low ground"],["洼地旁","a shallow hollow"]]
  };
  function ground(d) {
    if (["Velociraptor","Protoceratops","Saichania","Linheraptor"].includes(d.en)) return terrain.sand;
    if (d.type==="spinosaur" || ["Spinosaurus","Edmontosaurus","Corythosaurus","Ornithomimus","Riojasaurus"].includes(d.en)) return terrain.shore;
    if (["Microraptor","Guanlong","Leaellynasaura","Antarctopelta","Dryosaurus","Iguanodon","Stegosaurus","Brachiosaurus","Euoplocephalus","Minmi","Lambeosaurus","Styracosaurus","Camptosaurus","Camarasaurus","Giraffatitan","Hypsilophodon","Mamenchisaurus"].includes(d.en)) return terrain.woods;
    return terrain.open;
  }
  // Each event has a cause and an observable response. Diet-specific events
  // are available only to an appropriate animal.
  const encounters = [
    ["一阵急雨忽然落下","A sudden shower darkens the ground","它迎着雨挪了几步，等雨声小了才继续走","It takes a few steps into the rain and waits for the patter to ease"],
    ["一只同类横在前面，迟迟不让","Another of its kind stands squarely in its path","它没有挤上去，绕开对方走了一个大弯","It gives the other animal room and makes a wide detour"],
    ["脚下的浮土塌了一小块","A little shelf of loose earth gives way underfoot","它收回迈出的脚，贴着坚实的地面绕过去","It draws its foot back and takes the firmer way around"],
    ["附近传来一连串沉重的脚步声","Heavy footfalls draw closer","它停下听了一会儿，等最后一下震动消失才动身","It waits through the last tremor before moving on"],
    ["一道浅沟截断了去路","A shallow cut runs across its path","它沿沟走到边缘平缓的地方，稳稳踏上另一侧","It follows the cut to a gentler bank and steps across"],
    ["身后的同类正好也在转身","A neighbour turns at the same moment","它提前收住脚步，给那条横扫过来的尾巴让出空隙","It checks its stride and leaves room for the swinging tail"]
  ];
  function feeding(d) {
    if (["Spinosaurus","Baryonyx"].includes(d.en)) return ["近岸的一条鱼擦着水面游过","A fish breaks the surface close to shore","它探出吻部，鱼已拐进深处，只留下一道水纹","It stretches out its snout, but the fish has gone and only a ripple remains"];
    if (d.diet==="植食") return ["一丛低矮的植物被风压倒","The wind presses a low plant to the ground","它停下来取食，留下一截轻轻晃动的短茎","It crops the plant, leaving a short stem that rocks on its own"];
    if (d.diet==="肉食") return ["前方有个小影子一闪而过","Something small darts across the open ground","它只追了几步便停下来，视野里已经没有了动静","It follows for a few strides, then stops when the movement vanishes"];
    return ["前面突然扬起一片尘土","A swirl of dust lifts just ahead","它把头转开，等灰尘落定才迈过刚才那片地面","It turns its head and waits for the dust to settle before crossing"];
  }
  const traces=[
    ["它的来路上还留着几枚深浅不一的足印","Its approach can still be followed by a few uneven prints"],
    ["刚才走过的那一小段地面又安静下来","The short stretch it has just crossed falls quiet again"],
    ["只隔了几步，它的轮廓已经融进远处的阴影","A few paces on, its outline merges with the darker ground beyond"],
    ["最后回望时，它已换了一个方向","By the time it looks back, it is heading a different way"]
  ];
  const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
  function forCard(card,lang="zh") {
    const d=card.dino, en=lang==="en", idx=en?1:0;
    const rng=DinoRandom.seeded(card.id,0x4c4f5245);
    const pick=a=>a[Math.floor(rng()*a.length)];
    const style=Math.floor(rng()*6), place=pick(ground(d))[idx], time=pick(light)[idx], sky=pick(weather)[idx];
    const act=pick(movement)[idx],event=pick([...encounters,feeding(d)]),trail=pick(traces)[idx];
    const obstacle=event[idx],response=event[2+idx];
    const name=en?d.en:d.name, animal=(/^[aeiou]/i.test(d.en)?"an ":"a ")+d.en;
    const air=pick([["微风中","in a light breeze"],["薄云下","under a veil of cloud"],["疏雨中","in a fine drizzle"],["静风里","in the still air"]])[idx];
    const scenes=en?[
      `Near ${place}, a lone ${name} ${act} ${air}`,
      `${cap(time)}, ${animal} ${act} by ${place}`,
      `${cap(air)}, ${animal} ${act} near ${place}`,
      `${cap(time)}, a shape comes into view near ${place}: ${animal} ${act}`,
      `Just beyond ${place}, ${animal} ${act} ${air}`,
      `One ${name} is still in view ${time}, and it ${act} near ${place}`
    ]:[
      `${air}，${place}有只${name}${act}`,`${time}，${name}在${place}${act}`,`${air}，${name}在${place}${act}`,
      `${time}，${place}显出一道身影，${name}${act}`,`${place}的${name}在${air}${act}`,`${time}还能望见${name}，它在${place}${act}`
    ];
    const sentence=en?".":"。", join=pieces=>pieces.join(sentence+(en?" ":""))+sentence;
    const scene=scenes[style], weatherLine=en?cap(sky):sky;
    const setting=en?`Near ${place}, ${sky}`:`${place}，${sky}`;
    const surround=en?cap(time)+", "+sky:time+"，"+sky;
    const headlines=en?["In the field","A change in the light","Field encounter","Collection note","Specimen dossier"]:["栖地一瞥","一日观察","野外遭遇","采集记录","标本档案"];
    const result=(body,archive=null)=>({headline:headlines[card.tier],body,archive});
    if(card.tier===0)return result(join([scene]));
    if(card.tier===1){
      const ends=en?[surround,`The light changes: ${sky}`,weatherLine,`The scene shifts ${time}, when ${sky}`,`${cap(time)}, it pauses as ${sky}`,`For a moment ${sky}`]:
        [surround,`天色也在变，${sky}`,weatherLine,`${time}再看，${sky}`,`${time}，它稍一停顿，${sky}`,`片刻之间，${sky}`];
      return result(join([scene,ends[style]]));
    }
    if(card.tier===2){
      const stories=[
        [scene,obstacle,response,trail],[en?`${cap(animal)} is picking its way past ${place}`:`${name}正从${place}经过`,obstacle,response,trail],[scene,weatherLine,obstacle,response],
        [setting,obstacle,response,trail],[scene,obstacle,response],[en?`${cap(time)}, ${animal} pauses by ${place}`:`${time}，${name}在${place}停了下来`,obstacle,response,trail]
      ];
      return result(join(stories[style]));
    }
    const r=DinoSpecimens[d.en];
    const ref=r.ref, f=r.formation[idx], site=r.place[idx], date=r.when[idx], bone=r.preservation[idx].replace(/[。.]+$/,"");
    const id="PA-"+String(card.id).padStart(11,"0");
    const interval=en?d.eraEn:d.interval;
    // Dates can include a qualification such as “documented by 1890”.
    // A field label works for exact collection dates and qualified bounds alike.
    const docket=en?`Field date on record: ${date}`:`野外采集时间记作「${date}」`;
    const siteLine=en?`The reference fossil comes from ${f} (${site})`:`参照化石来自${site}的${f}`;
    const material=en?`Material on record: ${bone}`:`实物留存情况为「${bone}」`;
    const identity=en?`File ${id} pairs this reconstruction with reference specimen ${ref}`:`个体档案 ${id} 选取${ref}作实物对照`;
    const forms=en?[
      [identity,siteLine,docket,material,`In the field sketch, a ${name} ${act} near ${place}`],
      [`Reference specimen ${ref} is the subject of file ${id}`,material,siteLine,docket,`The sketch catches the moment ${time} when ${animal} ${act} near ${place}`],
      [`The register lists ${ref} under reconstruction ${id}`,docket,siteLine,material,`In the imagined scene, ${sky} as ${animal} ${act} near ${place}`],
      [`Reconstruction ${id} draws on ${ref} from ${site}`,`Its stratigraphic unit is ${f}`,material,docket,`The study sets the animal beside ${place} ${time}, just as it ${act}`],
      [`File ${id} opens with the locality of ${ref}: ${site}`,`The recorded unit is ${f}`,docket,material,`Beside ${place}, the animal in the sketch ${act} ${time}`],
      [`For ${id}, the reference is ${ref}`,siteLine,material,docket,`The field scene is a reconstruction`,`${cap(animal)} ${act} near ${place}`]
    ]:[
      [identity,siteLine,docket,material,`复原图上的${name}在${place}${act}`],
      [`档案 ${id} 所据的参照标本为${ref}`,material,siteLine,docket,`画稿截取了${time}的一刻，${name}正在${place}${act}`],
      [`将${ref}列入个体 ${id} 的参照栏`,docket,siteLine,material,`复原时取${place}为景，${sky}，${name}${act}`],
      [`档案 ${id} 采用${site}出土的${ref}作对照`,`层位登记为${f}`,material,docket,`画稿将这只动物置于${place}，${time}，它刚刚${act}`],
      [`翻开档案 ${id}，${ref}的产地一栏写着${site}`,`对应地层为${f}`,docket,material,`${time}的复原图中，这只动物在${place}${act}`],
      [`编号 ${id} 的个体以${ref}为参考`,siteLine,material,docket,`以下为野外情景复原`,scene]
    ];
    const lines=forms[style];
    if(card.tier===3)return result(join(lines),r);
    const detail=en?d.noteEn:d.note;
    const starts=en?[
      `The reconstruction begins ${time} near ${place}`,`In the life study, ${animal} ${act} by ${place}`,
      `The artist has drawn the animal ${air}, with ${place} in the foreground`,
      `In the reconstructed scene, ${sky}`,`The life study follows this individual past ${place} ${time}`,
      `The imagined encounter lasts only a moment: ${animal} ${act} near ${place}`
    ]:[
      `复原画从${time}的${place}起笔`,`复原图上，一只${name}在${place}${act}`,
      `画面选取${place}作近景，${air}，能看见这只${name}${act}`,
      `复原图取的是${sky}的片刻`,`沿着复原图看过去，${time}，这只动物刚刚走过${place}`,
      `画中相遇不过片刻，${name}在${place}${act}`
    ];
    const anatomy=en?`One feature to look for in this ${interval} genus is its ${d.traitEn.toLowerCase()}. ${detail}`:
      `观察${interval}的${d.name}，可先看「${d.trait}」。${detail}`;
    const record=join(lines.slice(0,4)), encounter=join([starts[style],obstacle,response,trail]);
    return result([record,anatomy,encounter].join(en?" ":""),r);
  }
  globalThis.DinoLore=Object.freeze({forCard});
})();


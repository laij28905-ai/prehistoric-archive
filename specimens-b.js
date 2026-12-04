// Dates describe fieldwork. Explicit bounds use an already documented specimen.
// Reference localities belong to these specimens, rather than to every member of a genus.
globalThis.DinoSpecimens ??= {};
Object.assign(globalThis.DinoSpecimens, {
  Massospondylus: {
    ref: "BP/1/4934",
    formation: ["埃利奥特组上部","upper Elliot Formation"],
    place: ["南非自由州博尔曼斯德里夫特农场","Bormansdrift Farm, Free State, South Africa"],
    when: ["1980年","1980"],
    preservation: ["头骨与大部分颅后骨骼","a skull and much of the postcranial skeleton"],
    source: "https://wiredspace.wits.ac.za/items/8f496338-1f09-4be1-bc63-ed91723d9463/full"
  },
  Omeisaurus: {
    ref: "CLGPR V00005",
    formation: ["沙溪庙组下部","lower Shaximiao Formation"],
    place: ["中国重庆云阳普安","Pu’an, Yunyang, Chongqing, China"],
    when: ["2017年","2017"],
    preservation: ["部分脊椎仍相连，另有前后肢骨","a partly articulated backbone and bones from both forelimb and hind limb"],
    source: "https://www.nigpas.cas.cn/kxcbo/kpwz/202207/t20220722_6492344.html"
  },
  Mamenchisaurus: {
    ref: "IVPP V10603",
    formation: ["石树沟组上部","upper Shishugou Formation"],
    place: ["中国新疆准噶尔盆地将军庙一带","Jiangjunmiao area, Junggar Basin, Xinjiang, China"],
    when: ["1987年","1987"],
    preservation: ["部分头骨、下颌、颈椎和一根长颈肋","parts of the skull and jaws, neck vertebrae and a long cervical rib"],
    source: "https://discovery.ucl.ac.uk/id/eprint/10169082/1/Mooreetal2023%20M.sinocanadorum%20revision%2COA%20version.pdf"
  },
  Apatosaurus: {
    ref: "CM 3018",
    formation: ["莫里森组","Morrison Formation"],
    place: ["美国犹他州詹森附近卡内基采石场","Carnegie Quarry near Jensen, Utah, USA"],
    when: ["1909年起发掘","excavation began in 1909"],
    preservation: ["近乎完整的骨架，其尾椎首先露出地面","a largely intact skeleton first spotted when tail vertebrae weathered out"],
    source: "https://www.nps.gov/dino/learn/nature/apatosaurus-louisae.htm"
  },
  Camarasaurus: {
    ref: "CM 11338",
    formation: ["莫里森组","Morrison Formation"],
    place: ["美国犹他州卡内基采石场","Carnegie Quarry, Utah, USA"],
    when: ["1919至1920年","1919–1920"],
    preservation: ["一具关节仍相连的幼体骨架，头骨也有保存","a juvenile skeleton with its skull and many joints still in place"],
    source: "https://www.nps.gov/articles/000/fantastic-camarasauruses.htm"
  },
  Argentinosaurus: {
    ref: "PVPH-1",
    formation: ["温库尔组","Huincul Formation"],
    place: ["阿根廷内乌肯省温库尔广场附近","near Plaza Huincul, Neuquén Province, Argentina"],
    when: ["1989年集中发掘，此前已采出一块骨骼","main excavation in 1989, after the recovery of the first bone"],
    preservation: ["数枚巨大的背椎及部分骶部骨骼","several massive trunk vertebrae and part of the sacrum"],
    source: "https://www.naturalhistory.si.edu/sites/default/files/media/translated_publications/Bonaparte%26amp%3BCoria_93.pdf"
  },
  Amargasaurus: {
    ref: "MACN-PV N 15",
    formation: ["拉阿马加组下部","lower La Amarga Formation"],
    place: ["阿根廷内乌肯省阿马加溪一带","La Amarga stream area, Neuquén Province, Argentina"],
    when: ["1984年","1984"],
    preservation: ["部分头骨和一列颈椎，椎骨上保存成对的高棘","a partial skull and neck vertebrae bearing paired tall spines"],
    source: "https://www.naturalhistory.si.edu/sites/default/files/media/translated_publications/Salgado%26amp%3BBona_91.pdf"
  },
  Giraffatitan: {
    ref: "MB.R.2181 (S II)",
    formation: ["坦达古鲁组","Tendaguru Formation"],
    place: ["坦桑尼亚坦达古鲁S采坑","Site S, Tendaguru, Tanzania"],
    when: ["1909至1911年的S采坑发掘期间","during the 1909–1911 excavation at Site S"],
    preservation: ["连续的颈背椎和部分四肢；骶部及尾部缺失","neck and trunk vertebrae with limb bones, but no sacrum or tail"],
    source: "https://fr.copernicus.org/articles/2/25/1999/fr-2-25-1999.pdf"
  },
  Patagotitan: {
    ref: "MPEF-PV 3400",
    formation: ["塞罗巴尔西诺组","Cerro Barcino Formation"],
    place: ["阿根廷丘布特省拉弗莱查牧场","La Flecha ranch, Chubut Province, Argentina"],
    when: ["2010年代","2010s"],
    preservation: ["同一个体的数段脊椎、两侧耻骨和两根股骨","vertebrae from several parts of the spine, both pubes and both femora from one individual"],
    source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5563814/"
  },
  Huayangosaurus: {
    ref: "IVPP V6728",
    formation: ["沙溪庙组下部","lower Shaximiao Formation"],
    place: ["中国四川自贡大山铺","Dashanpu, Zigong, Sichuan, China"],
    when: ["1980年","1980"],
    preservation: ["头骨连同部分椎骨与骨板","a skull with a partial series of vertebrae and dermal plates"],
    source: "https://swxtb.bnu.edu.cn/fmgz/5c6d445d194b44abb2242f8989c0c0cf.htm"
  },
  Kentrosaurus: {
    ref: "MB.R.4800.1–37",
    formation: ["坦达古鲁组中恐龙段","Middle Dinosaur Member, Tendaguru Formation"],
    place: ["坦桑尼亚坦达古鲁金多佩St采坑","Quarry St, Kindope, Tendaguru, Tanzania"],
    when: ["20世纪初坦达古鲁考察期间","early twentieth-century Tendaguru expeditions"],
    preservation: ["单一个体的部分骨架，尾椎上保留了形状各异的神经棘","parts of one skeleton, including tail vertebrae with differently shaped neural spines"],
    source: "https://doi.org/10.1127/0077-7749/2011/0114"
  },
  Tuojiangosaurus: {
    ref: "CV 209",
    formation: ["上沙溪庙组","Upper Shaximiao Formation"],
    place: ["中国四川自贡伍家坝","Wujiaba, Zigong, Sichuan, China"],
    when: ["1974年夏","summer 1974"],
    preservation: ["保存了大部分骨架，头骨和后肢骨可辨","a largely preserved skeleton with identifiable skull and hind limb bones"],
    source: "https://www.ivpp.cas.cn/cbw/gjzdwxb/xbwzxz/200905/P020110920577334688006.pdf"
  },
  Dacentrurus: {
    ref: "NHMUK PV OR 46013",
    formation: ["启莫里黏土组下部","lower Kimmeridge Clay Formation"],
    place: ["英国威尔特郡斯温登砖厂黏土坑","brickworks clay pit, Swindon, Wiltshire, UK"],
    when: ["1874年","1874"],
    preservation: ["部分颅后骨架，包括椎骨与骨盆骨","parts of the postcranial skeleton, including vertebrae and pelvic bones"],
    source: "https://academic.oup.com/zoolinnean/article/203/3/zlae074/7696911"
  },
  Styracosaurus: {
    ref: "UALVP 55900",
    formation: ["恐龙公园组","Dinosaur Park Formation"],
    place: ["加拿大艾伯塔省达切斯附近Q262采坑","Quarry Q262 near Duchess, Alberta, Canada"],
    when: ["2015至2018年","2015–2018"],
    preservation: ["保存良好的头骨，颈盾两侧的突起不完全对称","a well-preserved skull whose frill ornament differs between left and right"],
    source: "https://doi.org/10.1016/j.cretres.2019.104308"
  },
  Protoceratops: {
    ref: "AMNH 6251",
    formation: ["德加多克塔组","Djadokhta Formation"],
    place: ["蒙古南戈壁巴彦扎格","Bayn Dzak, southern Gobi, Mongolia"],
    when: ["1922年","1922"],
    preservation: ["一具幼体的不完整头骨","an incomplete skull of a juvenile"],
    source: "https://biblio.naturalsciences.be/rbins-publications/bulletin-of-the-royal-belgian-institute-of-natural-sciences-earth-sciences/71-sup-2001/irscnb_p4087_01ec08x_71-sup_bulletin-1.pdf"
  },
  Psittacosaurus: {
    ref: "ZMNH M8137",
    formation: ["义县组陆家屯层","Lujiatun beds, Yixian Formation"],
    place: ["中国辽宁陆家屯","Lujiatun, Liaoning, China"],
    when: ["不晚于2006年（首次描述时已出土）","by 2006, when the skull was described"],
    preservation: ["头骨与下颌仍可对照观察","a skull preserved with its lower jaws"],
    source: "https://www.sciencedirect.com/science/article/pii/S1871174X06000096"
  },
  Centrosaurus: {
    ref: "USNM V8897",
    formation: ["恐龙公园组","Dinosaur Park Formation"],
    place: ["加拿大艾伯塔省","Alberta, Canada"],
    when: ["1917年","1917"],
    preservation: ["馆藏记录列为一具已装架的完整头骨","a mounted skull catalogued as complete"],
    source: "https://www.si.edu/object/centrosaurus-apertus-lambe-1904%3Anmnhpaleobiology_3383668"
  },
  Chasmosaurus: {
    ref: "CMN 491",
    formation: ["恐龙公园组","Dinosaur Park Formation"],
    place: ["加拿大艾伯塔省红鹿河地区","Red Deer River district, Alberta, Canada"],
    when: ["19世纪末至20世纪初的采集期","the field campaigns around the turn of the twentieth century"],
    preservation: ["一块颈盾顶骨残片","a fragment of the parietal bone from the frill"],
    source: "https://treatment.plazi.org/id/03E33412F7777335FF66FA8DED5150B1"
  },
  Pachyrhinosaurus: {
    ref: "TMP 1987.55.285",
    formation: ["瓦皮蒂组","Wapiti Formation"],
    place: ["加拿大艾伯塔省派普斯通溪西岸","west bank of Pipestone Creek, Alberta, Canada"],
    when: ["20世纪80年代后期","late 1980s"],
    preservation: ["成年个体头骨的吻部","the snout of an adult skull"],
    source: "https://api.pageplace.de/preview/DT0400.9780660198200_A49436333/preview-9780660198200_A49436333.pdf#page=13"
  },
  Euoplocephalus: {
    ref: "CMN 0210",
    formation: ["恐龙公园组","Dinosaur Park Formation"],
    place: ["加拿大艾伯塔省红鹿河东岸贝里溪口附近","east bank of the Red Deer River near Berry Creek, Alberta, Canada"],
    when: ["1897年","1897"],
    preservation: ["部分颅顶及一段颈部骨甲","part of the skull roof and a section of neck armour"],
    source: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0062421"
  },
  Sauropelta: {
    ref: "AMNH 3032",
    formation: ["克洛弗利组","Cloverly Formation"],
    place: ["美国蒙大拿州比格霍恩县","Big Horn County, Montana, USA"],
    when: ["不晚于1970年（首次描述时已出土）","by 1970, when the type was described"],
    preservation: ["缺少头骨的部分骨架","a partial skeleton without its skull"],
    source: "https://files01.core.ac.uk/download/552115052.pdf#page=117"
  },
  Minmi: {
    ref: "QM F10329",
    formation: ["邦吉尔组","Bungil Formation"],
    place: ["澳大利亚昆士兰州罗马附近敏迷渡口","Minmi Crossing near Roma, Queensland, Australia"],
    when: ["1964年","1964"],
    preservation: ["零散的颅后骨骼，包括背椎、肋骨和部分右脚骨","fragmentary remains including trunk vertebrae, ribs and part of the right foot"],
    source: "https://australian.museum/learn/dinosaurs/fact-sheets/minmi-paravertebra/"
  },
  Saichania: {
    ref: "GI SPS 100/151",
    formation: ["巴鲁恩戈约特组","Barun Goyot Formation"],
    place: ["蒙古戈壁胡山","Khulsan, Gobi Desert, Mongolia"],
    when: ["1971年","1971"],
    preservation: ["头骨、颈甲和部分相连的躯干骨骼","a skull, neck armour and part of an articulated trunk"],
    source: "https://kolekcja.paleo.pan.pl/items/show/184153"
  },
  Edmontosaurus: {
    ref: "CMN 2288",
    formation: ["马蹄峡谷组霍斯西夫段","Horsethief Member, Horseshoe Canyon Formation"],
    place: ["加拿大艾伯塔省红鹿河东岸三丘溪口对岸","east bank of the Red Deer River opposite Three Hills Creek, Alberta, Canada"],
    when: ["1912年","1912"],
    preservation: ["带头骨的不完整骨架，部分骨骼保持相连","an incomplete skeleton with a skull and some bones still in articulation"],
    source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5383305/"
  },
  Corythosaurus: {
    ref: "AMNH FR 5240",
    formation: ["贝利河群","Belly River Group"],
    place: ["加拿大艾伯塔省","Alberta, Canada"],
    when: ["1912年","1912"],
    preservation: ["骨架附着皮肤压印与骨化肌腱","a skeleton with skin impressions and a lattice of ossified tendons"],
    source: "https://www.amnh.org/exhibitions/permanent/ornithischian-dinosaurs/corythosaurus"
  },
  Maiasaura: {
    ref: "YPM-PU 22400",
    formation: ["双麦迪逊组","Two Medicine Formation"],
    place: ["美国蒙大拿州蒂顿县柳溪背斜","Willow Creek anticline, Teton County, Montana, USA"],
    when: ["1978年","1978"],
    preservation: ["一批初生幼体的头骨碎片和颅后骨骼","a lot of perinatal remains including skull elements and bones from the rest of the body"],
    source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5960587/"
  }
});

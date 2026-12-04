// Reference fossils and field evidence. Localities describe the indicated fossils.
// Date bounds refer to the fossil record in collections, never the age of the rock.
globalThis.DinoSpecimens ??= {};
Object.assign(globalThis.DinoSpecimens, {
  Tyrannosaurus: {
    ref: "CM 9380",
    formation: ["地狱溪组","Hell Creek Formation"],
    place: ["美国蒙大拿州","Montana, USA"],
    when: ["1902年和1905年分批采集","1902 and 1905, in separate field seasons"],
    preservation: ["头骨残片和部分躯干骨骼","an incomplete skull and part of the postcranial skeleton"],
    source: "https://doi.org/10.1080/27669645.2025.2539638",
    additionalSource: "https://palaeo-electronica.org/content/2025/5503-t-rex-endangered-species-tables"
  },
  Velociraptor: {
    ref: "AMNH 6515",
    formation: ["德加多克塔组","Djadokhta Formation"],
    place: ["蒙古巴彦扎格","Bayn Dzak, Mongolia"],
    when: ["1923年","1923"],
    preservation: ["受挤压的头骨和颌骨，以及相伴的爪骨","a compressed skull and jaws with an associated claw"],
    source: "https://core.ac.uk/download/pdf/18225666.pdf"
  },
  Triceratops: {
    ref: "YPM 1820",
    formation: ["兰斯组","Lance Formation"],
    place: ["美国怀俄明州兰斯溪流域","Lance Creek area, Wyoming, USA"],
    when: ["19世纪80年代末","late 1880s"],
    preservation: ["经风化的部分头骨和眉角骨芯","a weathered, incomplete skull with brow-horn material"],
    source: "https://upload.wikimedia.org/wikipedia/commons/5/5d/Monographs_of_the_United_States_Geological_Survey_%28IA_monographsofunit491907geol%29.pdf#page=157"
  },
  Stegosaurus: {
    ref: "USNM 4934",
    formation: ["莫里森组","Morrison Formation"],
    place: ["美国科罗拉多州花园公园","Garden Park, Colorado, USA"],
    when: ["1885至1886年","1885–1886"],
    preservation: ["相连的骨架与略受挤压的头骨","an articulated skeleton with a slightly compressed skull"],
    source: "https://repository.si.edu/server/api/core/bitstreams/03b320a2-ef57-4d66-aa87-79bac2b66587/content"
  },
  Diplodocus: {
    ref: "CM 84",
    formation: ["莫里森组灌木盆地段","Brushy Basin Member, Morrison Formation"],
    place: ["美国怀俄明州羊溪","Sheep Creek, Wyoming, USA"],
    when: ["1899年","1899"],
    preservation: ["一具不完整骨架，保留成列的椎骨","a partial skeleton preserving a series of vertebrae"],
    source: "https://www.usgs.gov/publications/geology-carnegie-museum-dinosaur-quarry-site-diplodocus-carnegii-sheep-creek-wyoming",
    additionalSource: "https://carnegiemnh.org/explore/dippy-125/"
  },
  Ankylosaurus: {
    ref: "AMNH 5895",
    formation: ["地狱溪组","Hell Creek Formation"],
    place: ["美国蒙大拿州","Montana, USA"],
    when: ["1906年","1906"],
    preservation: ["不完整的头骨、椎骨和颈部骨甲","an incomplete skull, vertebrae and plates from the neck armour"],
    source: "https://doi.org/10.1139/facets-2017-0063"
  },
  Parasaurolophus: {
    ref: "ROM 768",
    formation: ["恐龙公园组","Dinosaur Park Formation"],
    place: ["加拿大艾伯塔省恐龙省立公园","Dinosaur Provincial Park, Alberta, Canada"],
    when: ["1920年","1920"],
    preservation: ["带有长冠的头骨和部分骨架，尾段缺失","a long-crested skull and partial skeleton lacking the tail series"],
    source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8053592/"
  },
  Spinosaurus: {
    ref: "FSAC-KK 11888",
    formation: ["凯姆凯姆群杜伊拉组","Douira Formation, Kem Kem Group"],
    place: ["摩洛哥东部兹里加特以西","west of Zrigat, eastern Morocco"],
    when: ["2008年首次发现，随后续采","first found in 2008, with further excavation later"],
    preservation: ["同一采点的部分骨架，包括脊椎和后肢骨","a partial skeleton including vertebrae and hindlimb bones"],
    source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7188693/"
  },
  Brachiosaurus: {
    ref: "FMNH P 25107",
    formation: ["莫里森组","Morrison Formation"],
    place: ["美国科罗拉多州大章克申附近","near Grand Junction, Colorado, USA"],
    when: ["1900年","1900"],
    preservation: ["背椎、荐骨、上臂骨及大腿骨等头后骨骼","back and sacral vertebrae, an upper arm bone, a thighbone and other postcranial elements"],
    source: "https://www.miketaylor.org.uk/dino/pubs/taylor2009/Taylor2009-brachiosaurus-and-giraffatitan.pdf",
    additionalSource: "https://www.fieldmuseum.org/page/explore/department/geology/history"
  },
  Allosaurus: {
    ref: "DINO 11541",
    formation: ["莫里森组下部","lower Morrison Formation"],
    place: ["美国犹他州恐龙国家纪念地","Dinosaur National Monument, Utah, USA"],
    when: ["1990至1994年采掘骨架","1990–1994 for the skeletal excavation"],
    preservation: ["多处仍按生前位置相连的轴骨和足骨，头骨另行发现","articulated vertebrae and toes, with the skull recovered separately"],
    source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6984342/"
  },
  Pachycephalosaurus: {
    ref: "USNM 12031",
    formation: ["兰斯组","Lance Formation"],
    place: ["美国怀俄明州奈厄布拉勒县巴克溪","Buck Creek, Niobrara County, Wyoming, USA"],
    when: ["1930年","1930"],
    preservation: ["头骨后部的上半，包括部分枕区","the upper rear of the skull, including part of the occiput"],
    source: "https://www.si.edu/object/nmnhpaleobiology_3448763",
    additionalSource: "https://citeseerx.ist.psu.edu/document?doi=337a26e89b79558b666661aa49cadc0591705ebd&repid=rep1&type=pdf#page=13"
  },
  Iguanodon: {
    ref: "IRSNB R51",
    formation: ["圣巴尔布黏土层","Sainte-Barbe Clays"],
    place: ["比利时贝尔尼萨尔煤矿","Bernissart colliery, Belgium"],
    when: ["始于1878年的矿井采掘期间","during the mine excavations begun in 1878"],
    preservation: ["矿井黏土中保存的关节相连的骨架","an articulated skeleton preserved in the clay filling of the mine fissure"],
    source: "https://collections.naturalsciences.be/ssh-paleontology/masterpieces/bernissart",
    additionalSource: "https://biblio.naturalsciences.be/rbins-publications/memoirs-of-the-royal-belgian-institute-of-natural-sciences-first-series/178-1980/vol-178-013074p-text.pdf/at_download/file"
  },
  Dilophosaurus: {
    ref: "UCMP 37302",
    formation: ["卡延塔组下部","lower Kayenta Formation"],
    place: ["美国亚利桑那州纳瓦霍族领地","Navajo Nation, Arizona, USA"],
    when: ["1942年","1942"],
    preservation: ["不完整的头骨、颌骨和躯干骨骼","parts of the skull, jaws and postcranial skeleton"],
    source: "https://www.cambridge.org/core/journals/journal-of-paleontology/article/comprehensive-anatomical-and-phylogenetic-evaluation-of-dilophosaurus-wetherilli-dinosauria-theropoda-with-descriptions-of-new-specimens-from-the-kayenta-formation-of-northern-arizona/39C2921EDC6E951AC9F94A22158CA4E5"
  },
  Ornithomimus: {
    ref: "UALVP 52531",
    formation: ["恐龙公园组底部","basal Dinosaur Park Formation"],
    place: ["加拿大艾伯塔省恐龙省立公园东北部","northeastern Dinosaur Provincial Park, Alberta, Canada"],
    when: ["2009年发现","discovered in 2009"],
    preservation: ["部分相连的骨架，尾部周围可见成片的羽毛遗迹","a partial articulated skeleton with a broad trace of plumage around the tail"],
    source: "https://www.sciencedirect.com/science/article/pii/S0195667115300847"
  },
  Coelophysis: {
    ref: "AMNH FR 7224",
    formation: ["钦利组粉砂岩层","siltstone beds, Chinle Formation"],
    place: ["美国新墨西哥州幽灵牧场惠特克采场","Whitaker Quarry, Ghost Ranch, New Mexico, USA"],
    when: ["20世纪40年代末","late 1940s"],
    preservation: ["一具近乎完整、许多骨骼仍彼此相连的骨架","a nearly complete skeleton with the bones largely in articulation"],
    source: "https://api.repository.cam.ac.uk/server/api/core/bitstreams/6af99713-c95d-4df9-9a8a-15acf9134ecb/content#page=17",
    additionalSource: "https://www.amnh.org/explore/ology/ology-cards/263-coelophysis"
  },
  Herrerasaurus: {
    ref: "PVL 2566",
    formation: ["伊斯基瓜拉斯托组下部","lower Ischigualasto Formation"],
    place: ["阿根廷圣胡安省伊斯基瓜拉斯托谷","Ischigualasto Valley, San Juan, Argentina"],
    when: ["1961年5月发现","discovered in May 1961"],
    preservation: ["保存良好的椎列、骨盆与近完整的右后肢","a well-preserved vertebral series and pelvis with much of the right hindlimb"],
    source: "https://www.dinochecker.com/papers/herrerasaurus-Reig_1963.pdf#page=5"
  },
  Plateosaurus: {
    ref: "SMNS 13200",
    formation: ["特罗辛根组","Trossingen Formation"],
    place: ["德国特罗辛根上磨坊采场","Obere Mühle, Trossingen, Germany"],
    when: ["1912年","1912"],
    preservation: ["大体相连的近完整骨架，带有头骨","a largely articulated, nearly complete skeleton with its skull"],
    source: "https://www.tandfonline.com/doi/full/10.1080/14772019.2024.2335387"
  },
  Riojasaurus: {
    ref: "PVL 3808",
    formation: ["洛斯科洛拉多斯组","Los Colorados Formation"],
    place: ["阿根廷拉里奥哈省","La Rioja Province, Argentina"],
    when: ["20世纪60年代","1960s"],
    preservation: ["头骨与下颌缺失的大型头后骨架","an extensive postcranial skeleton lacking the skull and lower jaws"],
    source: "https://www.naturalhistory.si.edu/sites/default/files/media/translated_publications/Bonaparte%26amp%3BPumares%25201995.pdf",
    additionalSource: "https://api.repository.cam.ac.uk/server/api/core/bitstreams/6af99713-c95d-4df9-9a8a-15acf9134ecb/content#page=30"
  },
  Staurikosaurus: {
    ref: "MCZ 1669",
    formation: ["圣玛丽亚组阿莱莫阿段","Alemoa Member, Santa Maria Formation"],
    place: ["巴西南里奥格兰德州圣玛丽亚","Santa Maria, Rio Grande do Sul, Brazil"],
    when: ["1936年","1936"],
    preservation: ["下颌、椎骨等多处骨块有断裂与变形","broken and distorted bones, including parts of the jaws and spine"],
    source: "https://sites.ffclrp.usp.br/paleo/pdf/%28014%29%20Bittencourt%20%26%20Kellner%202009.pdf",
    additionalSource: "https://mczbase.mcz.harvard.edu/guid/MCZ%3AVP%3AVPRA-1669"
  },
  Liliensternus: {
    ref: "MB.R.2175",
    formation: ["泥灰岩层（Knollenmergel）","Knollenmergel marl beds"],
    place: ["德国图林根州勒姆希尔德附近","near Römhild, Thuringia, Germany"],
    when: ["20世纪30年代初","early 1930s"],
    preservation: ["至少两个个体散开的骨骼，包括颌部和四肢残件","disarticulated remains of at least two individuals, including jaw and limb fragments"],
    source: "https://treatment.plazi.org/GgServer/xhtml/77323C29FFC8B421FF2C9BE2FBC8FCE7",
    additionalSource: "https://www.thueringer-geopark.de/fileadmin/user_upload/Dateien/Georouten/06_Saurier-Erlebnispfad/alte_Schautafeln/NGP_R06_Georgenthal_Schautafel09_Liliensternus.pdf#page=1"
  },
  Muttaburrasaurus: {
    ref: "QM F6140",
    formation: ["麦昆达组","Mackunda Formation"],
    place: ["澳大利亚昆士兰州穆塔布拉附近","near Muttaburra, Queensland, Australia"],
    when: ["1963年首次采集","first collected in 1963"],
    preservation: ["部分头骨和下颌连同头后骨骼","partial skull and lower jaws with bones from the rest of the skeleton"],
    source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13070326/"
  },
  Leaellynasaura: {
    ref: "NMV P185991",
    formation: ["尤默拉组","Eumeralla Formation"],
    place: ["澳大利亚维多利亚州恐龙湾","Dinosaur Cove, Victoria, Australia"],
    when: ["1987年","1987"],
    preservation: ["带齿的左上颌骨及其他头骨残件","a tooth-bearing left upper jaw and associated skull bones"],
    source: "https://collections.museumsvictoria.com.au/specimens/1065222",
    additionalSource: "https://australian.museum/learn/dinosaurs/fact-sheets/leaellynasaura-amicagraphica/"
  },
  Australovenator: {
    ref: "AODF 604",
    formation: ["温顿组","Winton Formation"],
    place: ["澳大利亚昆士兰州温顿附近","near Winton, Queensland, Australia"],
    when: ["2006至2010年分批采掘","2006–2010, over several seasons"],
    preservation: ["下颌、带有爪骨的前肢和部分后肢","a lower jaw, forelimb bones with claws and parts of the hindlimbs"],
    source: "https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0039364"
  },
  Cryolophosaurus: {
    ref: "FMNH PR 1821",
    formation: ["汉森组","Hanson Formation"],
    place: ["南极洲柯克帕特里克山","Mount Kirkpatrick, Antarctica"],
    when: ["1990至1991年的南半球夏季开始采掘","first excavated in the austral summer of 1990–1991"],
    preservation: ["保留横向头冠的残缺头骨及部分骨架","a partial skull with a transverse crest and associated skeletal remains"],
    source: "https://doi.org/10.1111/j.1096-3642.2007.00325.x",
    additionalSource: "https://www.searchanddiscovery.com/abstracts/html/1996/dl/abstracts/1826b.htm"
  },
  Antarctopelta: {
    ref: "MLP 86-X-28-1",
    formation: ["雪丘岛组伽马段","Gamma Member, Snow Hill Island Formation"],
    place: ["南极洲詹姆斯罗斯岛圣玛尔塔湾以西","west of Santa Marta Cove, James Ross Island, Antarctica"],
    when: ["1986年开始采集","collection began in 1986"],
    preservation: ["分散的骨甲、椎骨和肢骨等不完整材料","scattered armour plates, vertebrae and limb bones"],
    source: "https://www.sciencedirect.com/science/article/abs/pii/S0195667119300552",
    additionalSource: "https://library.arcticportal.org/2695/1/A1903005.pdf#page=11"
  },
  Lesothosaurus: {
    ref: "NHMUK PV RU B17",
    formation: ["上埃利奥特组","upper Elliot Formation"],
    place: ["莱索托","Lesotho"],
    when: ["至迟1970年已有标本记录","in collections by 1970"],
    preservation: ["头骨骨片保存在岩块中，部分细节可由断层扫描辨认","skull material embedded in matrix, with anatomical detail visible in CT sections"],
    source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4690377/"
  },
});

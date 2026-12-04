/* Field guide. Localities are example fossil localities, not reconstructed ranges.
 * Anatomy, period and locality: Natural History Museum, London, Dino Directory.
 * Individuals, colours, life histories and attribute values are generated game data.
 */
(() => {
  'use strict';

  const maxId = 100_000_000_000;
  // Each genus has a permanent index. The specimen encoding below uses fixed slots.
  // name | genus | silhouette | interval | continent | locality | diet | feature | field note
  const records = `
霸王龙|Tyrannosaurus|theropod|晚白垩世|北美洲|美国·蒙大拿|肉食|粗壮锥齿|粗厚的牙齿深深嵌入颌骨。部分化石骨骼上留有这类牙齿造成的咬痕。
迅猛龙|Velociraptor|raptor|晚白垩世|亚洲|蒙古·戈壁|肉食|镰形趾爪|第二脚趾的爪子高高翘起。前臂化石上保存的羽茎瘤说明这里曾长有羽毛。
三角龙|Triceratops|ceratopsian|晚白垩世|北美洲|美国·怀俄明|植食|三角骨盾|眉骨上方伸出两根长角，鼻角较短。尖喙后面挤满了可不断替换的牙齿。
剑龙|Stegosaurus|stegosaur|晚侏罗世|北美洲|美国·科罗拉多|植食|骨板与尾刺|背部的骨板从颈后一直排列到尾根，尾端则有长而尖的骨刺。
梁龙|Diplodocus|sauropod|晚侏罗世|北美洲|美国·怀俄明|植食|鞭状长尾|尾巴由许多逐渐变细的尾椎连成。像铅笔一样纤细的牙齿集中在口部前端。
甲龙|Ankylosaurus|ankylosaur|晚白垩世|北美洲|美国·蒙大拿|植食|骨质尾锤|背部皮肤中嵌着骨甲，尾巴末端的骨块聚成沉重的锤头。
副栉龙|Parasaurolophus|hadrosaur|晚白垩世|北美洲|加拿大·艾伯塔|植食|管状头冠|从头顶向后伸出的长冠内部有弯曲通道，空气可以穿行其中。
棘龙|Spinosaurus|spinosaur|晚白垩世|非洲|摩洛哥|肉食|高棘背帆|细长的上下颌长着圆锥形牙齿。高耸的椎骨棘从背部升起，形成帆一样的轮廓。
腕龙|Brachiosaurus|sauropod|晚侏罗世|北美洲|美国·科罗拉多|植食|高肩长颈|前肢比后肢长，使肩部高过髋部，长颈从高处伸出。
异特龙|Allosaurus|theropod|晚侏罗世|北美洲|美国·犹他|肉食|眉上骨脊|双眼前上方各有一处突出的骨脊；前肢末端有三根带爪的手指。
肿头龙|Pachycephalosaurus|pachycephalosaur|晚白垩世|北美洲|美国·南达科他|植食|圆隆骨顶|颅顶的骨头厚厚隆起，圆顶的外缘排列着小骨瘤与骨突。
禽龙|Iguanodon|ornithopod|早白垩世|欧洲|比利时·贝尔尼萨尔|植食|拇指尖刺|同一只手上既有坚硬的拇指刺，也有宽厚、能支撑体重的中间手指。
双冠龙|Dilophosaurus|crestedtheropod|早侏罗世|北美洲|美国·亚利桑那|肉食|成对骨冠|鼻梁上方升起两道薄薄的骨冠，两列齿缘之间有明显的缺口。
似鸟龙|Ornithomimus|ornithomimosaur|晚白垩世|北美洲|加拿大·艾伯塔|食谱未定|长腿短喙|长后腿、纤细颈部与无齿的喙让它呈现近似大型地栖鸟类的轮廓。
腔骨龙|Coelophysis|theropod|晚三叠世|北美洲|美国·新墨西哥|肉食|纤细中空骨|从长脖颈到窄尾巴，骨架都很纤细。新墨西哥州曾发现大量腔骨龙骨骼。
埃雷拉龙|Herrerasaurus|theropod|晚三叠世|南美洲|阿根廷·圣胡安|肉食|长颌弯齿|这种早期恐龙的下颌长而有力，向后弯曲的牙齿边缘带有细锯齿。
板龙|Plateosaurus|sauropod|晚三叠世|欧洲|德国|植食|抓握前肢|长颈和小头已显出蜥脚形类的轮廓，能抓握的前肢还保留着粗大的拇指爪。
里奥哈龙|Riojasaurus|sauropod|晚三叠世|南美洲|阿根廷·拉里奥哈|植食|粗重四肢|这种早期蜥脚形类有沉重的躯干和粗壮的腿骨，颈部和尾部都很长。
南十字龙|Staurikosaurus|theropod|晚三叠世|南美洲|巴西·南里奥格兰德|肉食|细长后肢|下颌、骨盆和后肢化石勾勒出这种来自巴西的早期两足恐龙。
理理恩龙|Liliensternus|theropod|晚三叠世|欧洲|德国·图林根|肉食|长尾平衡|细长的后腿与向后伸展的尾巴，是这只三叠纪两足猎手的显著轮廓。
穆塔布拉龙|Muttaburrasaurus|ornithopod|早白垩世|大洋洲|澳大利亚·昆士兰|植食|隆起鼻梁|鼻梁上方有明显隆起，最早被描述的骨架出土于澳大利亚的穆塔布拉附近。
雷利诺龙|Leaellynasaura|ornithopod|早白垩世|大洋洲|澳大利亚·维多利亚|植食|小型鸟脚类|化石来自澳大利亚南部。那片陆地在白垩纪曾远比今天更靠近南极。
澳洲南方龙|Australovenator|theropod|晚白垩世|大洋洲|澳大利亚·昆士兰|肉食|弯曲手爪|已发现的前肢化石保存了醒目的大爪，骨骼出土于澳大利亚东北部。
冰脊龙|Cryolophosaurus|crestedtheropod|早侏罗世|南极洲|南极·汉森组|肉食|横向头冠|眼睛上方的头冠沿左右方向展开。它的骨骼在南极横贯山脉被发现。
南极甲龙|Antarctopelta|ankylosaur|晚白垩世|南极洲|南极·詹姆斯罗斯岛|植食|皮内骨片|化石中保存了埋在皮肤里的骨甲。这种植食性恐龙的遗骸来自南极半岛附近。
莱索托龙|Lesothosaurus|ornithopod|早侏罗世|非洲|莱索托|植食|轻巧双足|骨架细小轻盈，吻部前方有喙。这种早期鸟臀类生活在今天的非洲南部。
大椎龙|Massospondylus|sauropod|早侏罗世|非洲|南非|植食|长颈五指|南部非洲的巢穴、蛋与胚胎化石，为了解这种长颈恐龙的早期发育提供了线索。
峨眉龙|Omeisaurus|sauropod|中侏罗世|亚洲|中国·四川|植食|修长颈椎|在四川盆地的侏罗纪岩层里，古生物学家找到了这种长颈蜥脚类的骨架。
马门溪龙|Mamenchisaurus|sauropod|晚侏罗世|亚洲|中国·四川|植食|超长颈部|一节接一节拉长的颈椎，使颈部在身体全长中占了很大比例。
迷惑龙|Apatosaurus|sauropod|晚侏罗世|北美洲|美国·犹他|植食|粗壮颈椎|它与梁龙同属梁龙科，但颈部骨骼与四肢更为粗壮。
圆顶龙|Camarasaurus|sauropod|晚侏罗世|北美洲|美国·科罗拉多|植食|匙形宽齿|短而高的头骨中长有宽大的匙形牙齿，与不少同域蜥脚类的窄齿很不同。
阿根廷龙|Argentinosaurus|sauropod|晚白垩世|南美洲|阿根廷·内乌肯|植食|巨型椎骨|少数巨大的骨骼便足以显示它惊人的体型，完整骨架至今仍难以复原。
阿马加龙|Amargasaurus|sauropod|早白垩世|南美洲|阿根廷·内乌肯|植食|双列长棘|颈椎向上伸出的成对神经棘为它留下十分独特的侧面轮廓。
长颈巨龙|Giraffatitan|sauropod|晚侏罗世|非洲|坦桑尼亚·坦达古鲁|植食|高肩长臂|前高后低的躯干由柱状四肢支撑，化石来自今天坦桑尼亚的坦达古鲁地区。
巴塔哥巨龙|Patagotitan|sauropod|早白垩世|南美洲|阿根廷·丘布特|植食|柱形巨肢|阿根廷南部的同一地点出土了多只个体的巨大骨骼。
华阳龙|Huayangosaurus|stegosaur|中侏罗世|亚洲|中国·四川|植食|肩部尖刺|这种早期剑龙类的肩部有刺，口部前方还保留着一些较原始的牙齿。
肯氏龙|Kentrosaurus|stegosaur|晚侏罗世|非洲|坦桑尼亚·坦达古鲁|植食|长刺列阵|身体前部为骨板，向后逐渐过渡成伸出的成对长刺。
沱江龙|Tuojiangosaurus|stegosaur|晚侏罗世|亚洲|中国·四川|植食|窄背骨板|背部竖立着较窄的骨板，低矮的头部靠近地面。
钉状龙|Dacentrurus|stegosaur|晚侏罗世|欧洲|英国|植食|背甲尾刺|这种欧洲剑龙类的化石包括粗壮的椎骨和带刺的皮内骨。
戟龙|Styracosaurus|ceratopsian|晚白垩世|北美洲|加拿大·艾伯塔|植食|长刺颈盾|长鼻角的后面是一圈醒目的颈盾，盾缘向外伸出数根很长的尖刺。
原角龙|Protoceratops|ceratopsian|晚白垩世|亚洲|蒙古·戈壁|植食|宽大颈盾|像鹦鹉嘴一样的喙与宽阔的颈盾，出现在一具比三角龙小得多的骨架上。
鹦鹉嘴龙|Psittacosaurus|ceratopsian|早白垩世|亚洲|中国·辽宁|植食|鹦嘴短喙|短而有力的喙适于切断植物，一些保存极佳的标本还显现皮肤细节。
尖角龙|Centrosaurus|ceratopsian|晚白垩世|北美洲|加拿大·艾伯塔|植食|单角颈饰|显著的鼻角位于头骨前端，颈盾的边缘有形态各异的骨质装饰。
开角龙|Chasmosaurus|ceratopsian|晚白垩世|北美洲|加拿大·艾伯塔|植食|长盾双窗|拉长的颈盾上有两个巨大的骨窗，边缘排列着小突起。
厚鼻龙|Pachyrhinosaurus|ceratopsian|晚白垩世|北美洲|加拿大·艾伯塔|植食|粗糙鼻瘤|成体的鼻梁上方有大片粗糙的骨质隆起，形成辨认它的线索。
包头龙|Euoplocephalus|ankylosaur|晚白垩世|北美洲|加拿大·艾伯塔|植食|环形颈甲|覆盖颈部的成排骨甲如同护领，宽大的躯干后面拖着带锤的尾巴。
蜥结龙|Sauropelta|ankylosaur|早白垩世|北美洲|美国·蒙大拿|植食|肩侧长刺|颈肩两侧伸出粗长的骨刺，背上覆盖着大小不同的骨甲。
敏迷龙|Minmi|ankylosaur|早白垩世|大洋洲|澳大利亚·昆士兰|植食|背部骨甲|这种体型较小的装甲恐龙得名于发现化石的澳大利亚地名。
美甲龙|Saichania|ankylosaur|晚白垩世|亚洲|蒙古·戈壁|植食|厚实头甲|宽阔的颅骨上有与骨面融合的甲片，颈部也受到骨甲保护。
埃德蒙顿龙|Edmontosaurus|hadrosaur|晚白垩世|北美洲|加拿大·艾伯塔|植食|密集齿列|宽喙后面的牙齿挤成严密的齿系，在咀嚼时构成宽阔的研磨面。
盔龙|Corythosaurus|hadrosaur|晚白垩世|北美洲|加拿大·艾伯塔|植食|盔状空冠|成体头顶有高耸的半圆形骨冠，里面的通道与鼻腔相连。
慈母龙|Maiasaura|hadrosaur|晚白垩世|北美洲|美国·蒙大拿|植食|成群巢址|蒙大拿出土的巢、幼体与成体化石，让人们得以比较不同成长阶段。
山东龙|Shantungosaurus|hadrosaur|晚白垩世|亚洲|中国·山东|植食|巨型宽喙|这种巨大的鸭嘴龙类拥有宽大的吻部，体型在已知鸟臀类中尤为突出。
赖氏龙|Lambeosaurus|hadrosaur|晚白垩世|北美洲|加拿大·艾伯塔|植食|斧形头冠|骨冠从头顶向上隆起，后方又伸出一截突起，侧影近似斧头。
豪勇龙|Ouranosaurus|ornithopod|早白垩世|非洲|尼日尔|植食|高背轮廓|背部椎骨的神经棘十分高耸。这些骨头在活体上支撑的软组织仍有不同解释。
棱齿龙|Hypsilophodon|ornithopod|早白垩世|欧洲|英国·怀特岛|植食|轻盈后足|体型小巧，具有细长的后肢，标本来自怀特岛上的白垩纪岩层。
弯龙|Camptosaurus|ornithopod|晚侏罗世|北美洲|美国·怀俄明|植食|低位植食|美国西部出土过多具这种鸟脚类的骨架，其中有不同年龄的个体。
橡树龙|Dryosaurus|ornithopod|晚侏罗世|北美洲|美国·怀俄明|植食|细长后腿|前肢比后肢短得多，尖喙后方的牙齿适合处理植物。
剑角龙|Stegoceras|pachycephalosaur|晚白垩世|北美洲|加拿大·艾伯塔|植食|厚实颅顶|许多标本只保存了骨质致密的颅顶，这部分骨头比颅骨其他区域更容易留存。
冥河龙|Stygimoloch|pachycephalosaur|晚白垩世|北美洲|美国·蒙大拿|植食|后颅尖突|头骨后部有成簇的尖突。这类头骨与肿头龙是否代表不同成长阶段，仍有讨论。
重爪龙|Baryonyx|spinosaur|早白垩世|欧洲|英国·萨里|肉食|巨大拇指爪|长颌中的牙齿呈圆锥形，首具被描述标本的腹部区域还发现了鱼鳞。
似鳄龙|Suchomimus|spinosaur|早白垩世|非洲|尼日尔|肉食|狭长吻部|吻端向两侧扩展，长而窄的颌部长着许多锥形牙齿。
激龙|Irritator|spinosaur|早白垩世|南美洲|巴西|肉食|长形头骨|巴西东北部出土的一具头骨保存了长吻和许多锥形牙齿。
冠龙|Guanlong|crestedtheropod|晚侏罗世|亚洲|中国·新疆|肉食|薄片骨冠|这种早期暴龙类的头顶有一片薄薄的骨冠，躯体比霸王龙纤细得多。
单脊龙|Monolophosaurus|crestedtheropod|中侏罗世|亚洲|中国·新疆|肉食|头顶单脊|一道单独的纵向骨脊从鼻梁延续到头顶部位。
角鼻龙|Ceratosaurus|crestedtheropod|晚侏罗世|北美洲|美国·科罗拉多|肉食|鼻部骨角|鼻骨上的短角和眼睛上方的骨突使它的头骨很容易辨认。
恐爪龙|Deinonychus|raptor|早白垩世|北美洲|美国·蒙大拿|肉食|镰形足爪|能屈伸的第二脚趾带着巨大的弯爪，尾椎则有细长的支撑结构。
小盗龙|Microraptor|raptor|早白垩世|亚洲|中国·辽宁|肉食|四肢长羽|辽宁的化石在前肢和后肢都保存了成排的长羽毛。
犹他盗龙|Utahraptor|raptor|早白垩世|北美洲|美国·犹他|肉食|强壮镰爪|这种驰龙类的体型格外庞大，第二脚趾上长着宽厚弯曲的爪。
临河盗龙|Linheraptor|raptor|晚白垩世|亚洲|中国·内蒙古|肉食|长尾与弯爪|戈壁岩层中出土的近乎完整骨架，保留了纤细的后腿与弯曲的足爪。
似鸡龙|Gallimimus|ornithomimosaur|晚白垩世|亚洲|蒙古·戈壁|食谱未定|疾行长腿|后腿修长，前肢细长，扁宽的无齿吻部形成一张喙。
似鸵龙|Struthiomimus|ornithomimosaur|晚白垩世|北美洲|加拿大·艾伯塔|食谱未定|无齿尖喙|细颈支撑小头，长而灵活的手指从纤细的前臂伸出。
似鹅龙|Anserimimus|ornithomimosaur|晚白垩世|亚洲|蒙古·戈壁|食谱未定|宽扁手爪|这种似鸟龙类手爪较宽扁，来自蒙古的化石没有保存完整头骨。
食肉牛龙|Carnotaurus|theropod|晚白垩世|南美洲|阿根廷·丘布特|肉食|额上双角|短而高的头骨上长着一对粗角，前肢缩短到了极为突出的程度。
南方巨兽龙|Giganotosaurus|theropod|晚白垩世|南美洲|阿根廷·内乌肯|肉食|锯刃侧齿|颌部的牙齿扁而锋利，前后齿缘排列着锯齿。
鲨齿龙|Carcharodontosaurus|theropod|晚白垩世|非洲|摩洛哥|肉食|刀片形齿|齿冠扁平，带有锋利的锯状边缘，属名正是由这样的牙齿而来。
蛮龙|Torvosaurus|theropod|晚侏罗世|欧洲|葡萄牙|肉食|粗壮上颌|葡萄牙曾发现它粗壮的上颌骨，北美洲也有归入这一属的化石。
特暴龙|Tarbosaurus|theropod|晚白垩世|亚洲|蒙古·戈壁|肉食|深厚颌骨|高而结实的头骨与短小前肢，显示出它与北美暴龙科成员的亲缘关系。
`.trim().split('\n');

  const wellKnown = new Set(['Tyrannosaurus','Velociraptor','Triceratops','Stegosaurus','Diplodocus','Ankylosaurus','Parasaurolophus','Spinosaurus','Brachiosaurus','Allosaurus','Pachycephalosaurus','Iguanodon','Dilophosaurus','Carnotaurus','Giganotosaurus','Argentinosaurus','Microraptor']);
  const englishRegions = {亚洲:'Asia', 欧洲:'Europe', 北美洲:'North America', 南美洲:'South America', 非洲:'Africa', 大洋洲:'Oceania', 南极洲:'Antarctica'};
  const englishPeriods = {白垩纪:'Cretaceous', 侏罗纪:'Jurassic', 三叠纪:'Triassic'};
  const englishDiets = {肉食:'Carnivore', 植食:'Herbivore', 食谱未定:'Uncertain diet'};
  const translations = Object.fromEntries(`
Tyrannosaurus|Deep-rooted teeth|The stout teeth sat deep in the jaw. Some dinosaur bones preserve punctures made by teeth of this shape.
Velociraptor|Sickle claw|The second toe bore a curved claw. Quill knobs on the forearm record where large feathers were attached.
Triceratops|Three horns|Two long horns grew above its eyes, with a shorter horn on its nose. Rows of replacement teeth sat behind the beak.
Stegosaurus|Spiked tail|A double row of plates ran along the back. Long spikes projected from the end of the tail.
Diplodocus|Whiplash tail|Its tail vertebrae narrowed toward the tip. Slender, peg-like teeth were concentrated at the front of its jaws.
Ankylosaurus|Tail club|Bony armour formed in the skin. At the tip of the tail, several large bones came together to form a club.
Parasaurolophus|Tubular crest|Long, curved passages ran through the hollow crest behind the head and connected to the nasal cavity.
Spinosaurus|Tall spinal sail|Conical teeth lined the long jaws. Tall neural spines rising above the back gave this animal its distinctive profile.
Brachiosaurus|High shoulders|The forelimbs were longer than the hind limbs, raising the shoulders above the hips.
Allosaurus|Brow ridges|Bony ridges rose above and in front of the eyes. Each forelimb ended in three clawed fingers.
Pachycephalosaurus|Domed skull|A thick dome rose from the roof of the skull, with small knobs and projections around its edge.
Iguanodon|Thumb spike|The same hand carried a stout thumb spike and thick central fingers that could bear weight.
Dilophosaurus|Twin crests|Two thin bony crests rose over the snout. A conspicuous notch interrupted the upper tooth row.
Ornithomimus|Slender running legs|Long hind limbs, a slender neck and a toothless beak gave it the profile of a large ground bird.
Coelophysis|Light hollow bones|This lightly built animal had a narrow neck and tail. Numerous skeletons have been found together in New Mexico.
Herrerasaurus|Recurved teeth|The long jaws of this early dinosaur held backward-curving teeth edged with fine serrations.
Plateosaurus|Grasping hands|A small head sat on a long neck. The hands of this early sauropodomorph retained a large thumb claw.
Riojasaurus|Stout limbs|This early sauropodomorph combined a heavy trunk and stout leg bones with a long neck and tail.
Staurikosaurus|Slender hind limbs|A jaw, pelvis and hind limbs help reconstruct this early two-legged dinosaur from southern Brazil.
Liliensternus|Balancing tail|Long hind legs and an extended tail give this Triassic hunter its distinctive silhouette.
Muttaburrasaurus|Raised snout|A conspicuous bulge rose above the snout. The first described skeleton came from near Muttaburra in Australia.
Leaellynasaura|Small frame|Its fossils come from southern Australia, land that lay much closer to the South Pole during the Cretaceous.
Australovenator|Curved hand claws|The forelimb bones of this Australian predator include conspicuous large claws.
Cryolophosaurus|Transverse crest|A bony crest flared sideways above the eyes. Its bones were found in the Transantarctic Mountains.
Antarctopelta|Bony armour|Bones embedded in the skin were preserved among its remains from the Antarctic Peninsula region.
Lesothosaurus|Light two-legged gait|A small, lightly built early ornithischian with a beak at the front of its jaws lived in what is now southern Africa.
Massospondylus|Long neck|Nests, eggs and embryos from southern Africa help researchers study the early growth of this long-necked dinosaur.
Omeisaurus|Elongated neck|Jurassic rocks in the Sichuan Basin have yielded skeletons of this long-necked sauropod.
Mamenchisaurus|Extra-long neck|One elongated cervical vertebra followed another, forming a neck that accounted for much of its length.
Apatosaurus|Sturdy neck|A relative of Diplodocus, this animal carried heavier neck bones and more robust limbs.
Camarasaurus|Spoon-shaped teeth|The short, deep skull held broad, spoon-shaped teeth that differed from the narrow teeth of many neighbouring sauropods.
Argentinosaurus|Giant vertebrae|A handful of enormous bones reveal a huge animal whose complete skeleton remains unknown.
Amargasaurus|Paired neck spines|Paired neural spines rose above the neck vertebrae, giving the animal a distinctive profile.
Giraffatitan|Tall forequarters|Pillar-like limbs supported the high shoulders. The fossils come from the Tendaguru area of Tanzania.
Patagotitan|Pillar limbs|Bones from several enormous individuals were found together at one locality in southern Argentina.
Huayangosaurus|Shoulder spikes|This early stegosaur had spines at the shoulders and retained teeth at the front of its mouth.
Kentrosaurus|Rows of spines|Plates near the front of the animal gave way to paired long spikes toward the back.
Tuojiangosaurus|Narrow back plates|Narrow plates rose along the back above a body that carried its head close to the ground.
Dacentrurus|Armour and spines|The remains of this European stegosaur include robust vertebrae and pointed bony armour.
Styracosaurus|Spined frill|Beyond the long nose horn, several impressive spikes projected from the edges of the neck frill.
Protoceratops|Broad frill|A parrot-like beak and broad neck frill sat on a skeleton much smaller than that of Triceratops.
Psittacosaurus|Parrot beak|Its short, powerful beak could crop plants. Some exceptionally preserved specimens even show skin details.
Centrosaurus|Single nose horn|A prominent horn stood on the nose. Bony ornaments came in different shapes along the edge of the frill.
Chasmosaurus|Long windowed frill|Two large openings pierced the long neck frill, with a series of projections around the rim.
Pachyrhinosaurus|Rough nasal boss|Adults bore a broad patch of raised, rough bone on the nose that helps identify their skulls.
Euoplocephalus|Neck bands|Bands of bony armour formed a collar. Behind the broad trunk, the tail ended in a club.
Sauropelta|Shoulder spines|Long spines projected from either side of the neck and shoulders. Armour of different sizes covered the back.
Minmi|Dorsal armour|This relatively small armoured dinosaur takes its name from a fossil locality in Australia.
Saichania|Armoured skull|Armour fused to the surface of the broad skull. More bony armour protected the neck.
Edmontosaurus|Dental batteries|Tightly packed teeth behind the broad beak formed an extensive grinding surface.
Corythosaurus|Helmet-shaped crest|An adult bore a tall, semicircular crest with internal passages connected to its nose.
Maiasaura|Nesting sites|Nests and skeletons of young and adult animals in Montana let researchers compare stages of growth.
Shantungosaurus|Giant duckbill|This enormous, broad-snouted duckbill ranks among the largest known ornithischian dinosaurs.
Lambeosaurus|Hatchet crest|The raised crest and a projection at its rear give the head a hatchet-like profile.
Ouranosaurus|Tall neural spines|Long neural spines rose from the backbone. The shape of the soft tissue they supported is still debated.
Hypsilophodon|Light hind feet|This small, long-legged dinosaur is known from Cretaceous rocks on the Isle of Wight.
Camptosaurus|Low browsing stance|Western North America has yielded skeletons of this ornithopod at several stages of growth.
Dryosaurus|Long hind legs|Short forelimbs contrasted with its long hind legs. Behind the beak, teeth processed plant material.
Stegoceras|Thick skull roof|Many specimens consist only of the dense dome, which preserves more readily than other parts of the skull.
Stygimoloch|Rear skull spikes|A cluster of spikes rose at the rear of the skull. Its possible status as a growth stage of Pachycephalosaurus is debated.
Baryonyx|Large thumb claw|Conical teeth filled its long jaws. Fish scales were found in the body cavity of the first described skeleton.
Suchomimus|Narrow snout|The tip of its narrow jaws expanded sideways and carried a set of conical teeth.
Irritator|Elongated skull|A skull from northeastern Brazil preserves the long snout and numerous pointed teeth.
Guanlong|Thin head crest|A thin crest stood on the skull. This early tyrannosauroid had a much lighter build than Tyrannosaurus.
Monolophosaurus|Single skull ridge|One long bony crest extended along the top of the snout and skull.
Ceratosaurus|Nasal horn|A short nasal horn and ridges above the eyes make the skull easy to recognise.
Deinonychus|Sickle-shaped claw|The second toe held a large curved claw. Long reinforcing structures ran along its tail vertebrae.
Microraptor|Four feathered limbs|Fossils from Liaoning preserve long feathers on both the arms and legs.
Utahraptor|Heavy sickle claw|This unusually large dromaeosaur bore a deep, strongly curved claw on its second toe.
Linheraptor|Long tail|A nearly complete skeleton from Gobi rocks preserves the slender hind legs and curved toe claws.
Gallimimus|Long running legs|Long arms and legs accompanied a flattened, toothless beak.
Struthiomimus|Toothless beak|A slender neck supported a small head. Long fingers extended from slim forearms.
Anserimimus|Broad hand claws|This Mongolian ornithomimosaur had unusually broad, flat hand claws. Its skull is incompletely known.
Carnotaurus|Twin brow horns|Two stout horns crowned the short, deep skull. The forelimbs were remarkably small.
Giganotosaurus|Serrated teeth|The blade-like teeth had finely serrated cutting edges at the front and back.
Carcharodontosaurus|Blade-like teeth|Its flattened tooth crowns had saw-like edges that inspired the genus name.
Torvosaurus|Robust upper jaw|Portugal has yielded a massive upper jaw. Fossils from North America are also assigned to this genus.
Tarbosaurus|Deep jaws|The deep skull and short forelimbs show its kinship with tyrannosaurids from North America.
`.trim().split('\n').map(line => { const [en,trait,note] = line.split('|'); return [en, {trait,note}]; }));
  const species = Object.freeze(records.map((row, index) => {
    const [name,en,type,interval,region,locality,diet,trait,note] = row.split('|');
    const era = interval.slice(1).replace(/世$/, '纪');
    const english = translations[en];
    return Object.freeze({index,id:en.toLowerCase(),name,en,type,interval,era,region,locality,diet,trait,note,
      eraEn:englishPeriods[era], regionEn:englishRegions[region], dietEn:englishDiets[diet],
      traitEn:english.trait, noteEn:english.note, famous:wellKnown.has(en)});
  }));
  const byType = Object.freeze(Object.fromEntries([...new Set(species.map(s => s.type))]
    .map(type => [type, Object.freeze(species.filter(s => s.type === type))])));

  // A stable stride leaves spare slots for future field-guide entries.
  const stride = 128;
  const slots = Array.from({length:stride}, (_, index) => species[index % species.length]);
  const slotsByIndex = species.map(s => slots.flatMap((item, i) => item === s ? [i] : []));

  const {seeded} = globalThis.DinoRandom;
  const any = (array, rng) => array[Math.min(array.length - 1, Math.max(0, Math.floor(rng() * array.length)))];
  const boundedInt = (value, min, max) => Math.max(min, Math.min(max, Math.floor(value)));
  function pickId({region,era,type,famous,filter,rng = Math.random} = {}) {
    const pool = species.filter(s => (!region || s.region === region) && (!era || s.era === era) &&
      (!type || s.type === type) && (famous == null || s.famous === famous) && (!filter || filter(s)));
    if (!pool.length) return null;
    const chosen = any(pool, rng);
    const first = any(slotsByIndex[chosen.index], rng) + 1;
    const blockCount = Math.floor((maxId - first) / stride) + 1;
    return first + boundedInt(rng() * blockCount, 0, blockCount - 1) * stride;
  }

  const fieldWishes = {
    '植食':['等风停下来，再去够头顶那簇嫩叶。','想赶在旱季之前找到下一处水塘。','河水退了，浅滩上应该又长出了新芽。','想在雨后松软的河岸留下长长一串脚印。','想再尝一口上个雨季找到的嫩枝。'],
    '肉食':['今天的风从水边吹来，正合适循着气味去看看。','太阳落下前，要找到一块干燥暖和的卧地。','前面有水声，想沿溪走到它的源头。','想无声无息地绕过那片干枯的灌木。','希望今晚也能在岩壁下安静休息。'],
    '食谱未定':['想先一步穿过清晨带雾的低地。','雨一停，就顺着新出现的小溪往前走。','想找个背风的地方度过这一夜。','浅水里的倒影一晃一晃，想过去看看。']
  };
  const individualTags = ['警觉','耐力出众','善辨气味','擅长涉水','方向感强','动作敏捷','善于隐蔽','脚步稳健','耐心','胆量过人','听觉敏锐','喜欢晨光'];
  const englishTags = ['Alert','Enduring','Keen nose','Sure in water','Good navigator','Nimble','Stealthy','Sure-footed','Patient','Bold','Sharp hearing','Early riser'];
  const englishWishes = {
    '植食':['When the wind drops, I can reach those tender leaves overhead.','I hope to find a new water hole before the dry season.','The river has fallen. There ought to be new shoots on the mudflats.','I want to leave a long trail of tracks in the soft bank after the rain.','I remember a patch of tender branches from the last wet season.'],
    '肉食':['The breeze is coming off the water. I will follow the scent.','Before sunset, I need a warm, dry place to rest.','I can hear water ahead. I want to follow the stream to its source.','I want to pass that patch of dry brush without a sound.','I hope to sleep quietly beneath the cliffs tonight.'],
    '食谱未定':['I want to cross the misty lowlands before the others wake.','When the rain stops, I will follow the new stream.','I want a sheltered spot to spend the night.','Something is rippling in the shallows. I want to take a closer look.']
  };
  const titlesA = ['松影','远岸','灰岩','霜谷','赤沙','云原','薄雾','晚潮','冷泉','暖风','石湾','晨露','风隙','溪谷','雨林','曙光'];
  const titlesB = ['斑纹','金瞳','浅足','白痕','赤脊','巡游者','慢步','远行者','深纹','静影','星点','微光','逐风','岩痕','晴影','细纹'];
  const tierBands = [[35,75],[55,83],[67,91],[78,97],[88,100]];
  function fromId(inputId, requestedAge, requestedTier) {
    const id = Number(inputId);
    if (!Number.isSafeInteger(id) || id < 1 || id > maxId) throw new RangeError('恐龙编号须为 1 至 100,000,000,000 的整数');
    const dino = slots[(id-1) % stride];
    const identity = seeded(id, 0x53d7e9);
    const specimen = any(titlesA, identity) + '·' + any(titlesB, identity);
    const sex = identity() < .5 ? '雌' : '雄';
    const longevity = dino.type === 'sauropod' ? 45 : (dino.type === 'raptor' ? 16 : 27);
    const maxAge = Math.round(longevity * (.64 + identity() * .72));
    const defaultAge = Math.round(maxAge * (.08 + identity() * .9));
    const age = requestedAge == null || !Number.isFinite(+requestedAge) ? defaultAge : boundedInt(+requestedAge, 0, maxAge);
    const roll = identity();
    const defaultTier = roll < .001 ? 4 : roll < .012 ? 3 : roll < .09 ? 2 : roll < .34 ? 1 : 0;
    const tier = requestedTier == null || !Number.isFinite(+requestedTier) ? defaultTier : boundedInt(+requestedTier, 0, 4);
    const stats = seeded(id, 0x17cdb1 + age * 163 + tier * 821);
    const [low,high] = tierBands[tier];
    const attributes = Array.from({length:6}, () => low + Math.floor(stats() * (high - low + 1)));
    const score = Math.round(attributes.reduce((sum, value) => sum + value, 0) / attributes.length);
    const life = seeded(id, 0x6229b + age * 79);
    const first = any(individualTags, life);
    const tags = [dino.trait, first];
    if (tier >= 2) tags.push(any(individualTags.filter(x => x !== first), life));
    const wishIndex = Math.floor(life() * fieldWishes[dino.diet].length);
    const wish = fieldWishes[dino.diet][wishIndex];
    const wishEn = englishWishes[dino.diet][wishIndex];
    const tagsEn = [dino.traitEn, ...tags.slice(1).map(tag => englishTags[individualTags.indexOf(tag)])];
    return {id, age, maxAge, tier, name:dino.name, en:dino.en, sex, specimen, dino,
      region:dino.region, era:dino.era, diet:dino.diet, note:dino.note,
      sexEn:sex === '雌' ? 'Female' : 'Male', regionEn:dino.regionEn, eraEn:dino.eraEn, dietEn:dino.dietEn,
      noteEn:dino.noteEn, tags, tagsEn, attributes, score, wish, wishEn};
  }
  globalThis.DinoCards = Object.freeze({species, byType, fromId, pickId, maxId});
})();

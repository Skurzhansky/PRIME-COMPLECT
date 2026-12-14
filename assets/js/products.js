/* Prime Complect — catalogue data (demo catalogue, structure mirrors globus.world/store) */
window.PC_CATS = [
  { id: 'living',   ru: 'Диваны и кресла',    en: 'Sofas & armchairs',   img: 'cat-living.jpg',
    subs: [ ['sofas','Диваны','Sofas'], ['corner','Диваны угловые','Corner sofas'], ['modular','Диваны модульные','Modular sofas'], ['chairs','Кресла','Armchairs'], ['poufs','Пуфы и банкетки','Poufs & benches'] ] },
  { id: 'bedroom',  ru: 'Кровати и спальня',  en: 'Beds & bedroom',      img: 'cat-bedroom.jpg',
    subs: [ ['beds','Кровати','Beds'], ['dressers','Комоды и тумбы','Dressers & nightstands'], ['benches','Банкетки','Benches'] ] },
  { id: 'closet',   ru: 'Шкафы и хранение',   en: 'Wardrobes & storage', img: 'cat-closet.jpg',
    subs: [ ['systems','Системы хранения','Storage systems'], ['wardrobes','Шкафы','Wardrobes'], ['libraries','Библиотеки','Bookcases'] ] },
  { id: 'dining',   ru: 'Столы и стулья',     en: 'Tables & chairs',     img: 'cat-dining.jpg',
    subs: [ ['tables','Обеденные столы','Dining tables'], ['chairs-d','Стулья','Chairs'], ['sideboards','Буфеты и консоли','Sideboards & consoles'] ] },
  { id: 'light',    ru: 'Освещение и декор',  en: 'Lighting & decor',    img: 'cat-light.jpg',
    subs: [ ['chandeliers','Люстры','Chandeliers'], ['sconces','Бра','Wall lights'], ['lamps','Торшеры и лампы','Floor & table lamps'], ['decor','Декор','Decor'] ] },
  { id: 'bath',     ru: 'Ванная комната',     en: 'Bathroom',            img: 'cat-bath.jpg',
    subs: [ ['vanities','Мебель для ванной','Vanity units'], ['fixtures','Сантехника','Fixtures'], ['mirrors','Зеркала','Mirrors'] ] },
  { id: 'kitchen',  ru: 'Кухни',              en: 'Kitchens',            img: 'cat-kitchen.jpg',
    subs: [ ['sets','Кухонные гарнитуры','Kitchen sets'], ['islands','Острова','Islands'], ['barstools','Барные стулья','Bar stools'] ] },
  { id: 'business', ru: 'Мебель для бизнеса', en: 'Contract furniture',  img: 'cat-office.jpg',
    subs: [ ['lobby','Лобби и ресепшн','Lobby & reception'], ['restaurant','Рестораны','Restaurants'], ['office','Офисы','Offices'] ] },
];

/* pos — object-position crop so one photo yields several distinct card views */
window.PC_PRODUCTS = [
  /* ---------- living ---------- */
  { id:'l1', cat:'living', sub:'sofas',   ru:'Диван Salone Impero',        en:'Salone Impero sofa',        price:519766, img:'cat-living.jpg', pos:'50% 15%', badge:'new' },
  { id:'l2', cat:'living', sub:'sofas',   ru:'Диван Vende 240',            en:'Vende 240 sofa',            price:412480, old:503946, img:'cat-living.jpg', pos:'20% 65%' },
  { id:'l3', cat:'living', sub:'corner',  ru:'Диван угловой Palazzo',      en:'Palazzo corner sofa',       price:647748, img:'svc-dizayn-3.jpg', pos:'70% 50%' },
  { id:'l4', cat:'living', sub:'modular', ru:'Диван модульный Arno',       en:'Arno modular sofa',         price:438120, img:'cat-living.jpg', pos:'85% 40%', badge:'new' },
  { id:'l5', cat:'living', sub:'chairs',  ru:'Кресло Seralvo',             en:'Seralvo armchair',          price:112110, old:162478, img:'cat-office.jpg', pos:'30% 20%' },
  { id:'l6', cat:'living', sub:'chairs',  ru:'Кресло Blake',               en:'Blake armchair',            price:318529, img:'hero.jpg', pos:'50% 70%' },
  { id:'l7', cat:'living', sub:'poufs',   ru:'Пуф Corvine',                en:'Corvine pouf',              price:49141, old:56484, img:'cat-closet.jpg', pos:'15% 80%' },
  { id:'l8', cat:'living', sub:'poufs',   ru:'Банкетка Alanno',            en:'Alanno bench',              price:70691, img:'cat-bedroom.jpg', pos:'60% 85%', badge:'new' },

  /* ---------- bedroom ---------- */
  { id:'b1', cat:'bedroom', sub:'beds',    ru:'Кровати Notte 180',         en:'Notte 180 bed',             price:389540, img:'cat-bedroom.jpg', pos:'50% 30%', badge:'new' },
  { id:'b2', cat:'bedroom', sub:'beds',    ru:'Кровать Tosca',             en:'Tosca bed',                 price:341200, old:402150, img:'cat-bedroom.jpg', pos:'15% 60%' },
  { id:'b3', cat:'bedroom', sub:'beds',    ru:'Кровать Medici',            en:'Medici bed',                price:465800, img:'hero.jpg', pos:'50% 30%' },
  { id:'b4', cat:'bedroom', sub:'dressers',ru:'Комод Firenze',             en:'Firenze dresser',           price:187400, img:'cat-bedroom.jpg', pos:'80% 45%' },
  { id:'b5', cat:'bedroom', sub:'dressers',ru:'Тумба прикроватная Siena',  en:'Siena nightstand',          price:68900, old:81400, img:'cat-bedroom.jpg', pos:'90% 20%' },
  { id:'b6', cat:'bedroom', sub:'benches', ru:'Банкетка Veneto',           en:'Veneto bench',              price:96500, img:'cat-bedroom.jpg', pos:'45% 80%', badge:'new' },

  /* ---------- closet ---------- */
  { id:'c1', cat:'closet', sub:'systems',   ru:'Система хранения Ordo',    en:'Ordo storage system',       price:512300, img:'cat-closet.jpg', pos:'50% 40%', badge:'new' },
  { id:'c2', cat:'closet', sub:'systems',   ru:'Гардеробная Linea',        en:'Linea walk-in closet',      price:648900, img:'cat-closet.jpg', pos:'20% 60%' },
  { id:'c3', cat:'closet', sub:'wardrobes', ru:'Шкаф Sei Ante',            en:'Sei Ante wardrobe',         price:423750, old:498500, img:'cat-closet.jpg', pos:'80% 30%' },
  { id:'c4', cat:'closet', sub:'wardrobes', ru:'Шкаф Porta',               en:'Porta wardrobe',            price:356200, img:'cat-closet.jpg', pos:'60% 15%' },
  { id:'c5', cat:'closet', sub:'libraries', ru:'Библиотека Scribe',        en:'Scribe bookcase',           price:274400, img:'svc-dizayn-3.jpg', pos:'30% 40%', badge:'new' },
  { id:'c6', cat:'closet', sub:'libraries', ru:'Стеллаж Arco',             en:'Arco shelving',             price:198700, old:234300, img:'cat-closet.jpg', pos:'10% 20%' },

  /* ---------- dining ---------- */
  { id:'d1', cat:'dining', sub:'tables',    ru:'Стол Sala da Pranzo 280',  en:'Sala da Pranzo 280 table',  price:438900, img:'cat-dining.jpg', pos:'50% 60%', badge:'new' },
  { id:'d2', cat:'dining', sub:'tables',    ru:'Стол Carrara',             en:'Carrara table',             price:512640, old:598400, img:'cat-dining.jpg', pos:'25% 40%' },
  { id:'d3', cat:'dining', sub:'tables',    ru:'Стол круглый Tondo',       en:'Tondo round table',         price:298100, img:'cat-dining.jpg', pos:'75% 50%' },
  { id:'d4', cat:'dining', sub:'chairs-d',  ru:'Стул Brera',               en:'Brera chair',               price:58400, img:'cat-dining.jpg', pos:'85% 75%', badge:'new' },
  { id:'d5', cat:'dining', sub:'chairs-d',  ru:'Стул Vittoria',            en:'Vittoria chair',            price:64900, old:76200, img:'cat-dining.jpg', pos:'10% 70%' },
  { id:'d6', cat:'dining', sub:'sideboards',ru:'Буфет Credenza Oro',       en:'Credenza Oro sideboard',    price:342500, img:'cat-dining.jpg', pos:'40% 15%' },
  { id:'d7', cat:'dining', sub:'sideboards',ru:'Консоль Rialto',           en:'Rialto console',            price:156800, img:'cat-dining.jpg', pos:'65% 25%' },

  /* ---------- light ---------- */
  { id:'s1', cat:'light', sub:'chandeliers',ru:'Люстра Murano Grande',     en:'Murano Grande chandelier',  price:486300, img:'cat-light.jpg', pos:'50% 25%', badge:'new' },
  { id:'s2', cat:'light', sub:'chandeliers',ru:'Люстра Laguna',            en:'Laguna chandelier',         price:298450, old:351000, img:'cat-light.jpg', pos:'20% 50%' },
  { id:'s3', cat:'light', sub:'sconces',    ru:'Бра Laguna',               en:'Laguna wall light',         price:42700, img:'cat-light.jpg', pos:'75% 60%' },
  { id:'s4', cat:'light', sub:'sconces',    ru:'Бра Ottone',               en:'Ottone wall light',         price:38900, img:'cat-light.jpg', pos:'90% 30%' },
  { id:'s5', cat:'light', sub:'lamps',      ru:'Торшер Colonna',           en:'Colonna floor lamp',        price:134200, img:'cat-light.jpg', pos:'35% 75%', badge:'new' },
  { id:'s6', cat:'light', sub:'decor',      ru:'Зеркало Specchio Sole',    en:'Specchio Sole mirror',      price:98700, old:117500, img:'design-for-an-interior-wall-decoration-of.jpg', pos:'50% 50%' },

  /* ---------- bath ---------- */
  { id:'v1', cat:'bath', sub:'vanities',  ru:'Тумба Bagno Marmo 120',      en:'Bagno Marmo 120 vanity',    price:264300, img:'cat-bath.jpg', pos:'50% 55%', badge:'new' },
  { id:'v2', cat:'bath', sub:'vanities',  ru:'Тумба двойная Riva',         en:'Riva double vanity',        price:342800, old:402100, img:'cat-bath.jpg', pos:'25% 40%' },
  { id:'v3', cat:'bath', sub:'fixtures',  ru:'Смеситель Ottone Oro',       en:'Ottone Oro faucet',         price:52300, img:'cat-bath.jpg', pos:'70% 30%' },
  { id:'v4', cat:'bath', sub:'fixtures',  ru:'Ванна Pietra',               en:'Pietra bathtub',            price:598400, img:'cat-bath.jpg', pos:'80% 65%' },
  { id:'v5', cat:'bath', sub:'mirrors',   ru:'Зеркало Bagno 90',           en:'Bagno 90 mirror',           price:78900, old:92800, img:'cat-bath.jpg', pos:'15% 75%' },

  /* ---------- kitchen ---------- */
  { id:'k1', cat:'kitchen', sub:'sets',    ru:'Кухня Cucina Nera',         en:'Cucina Nera kitchen',       price:1240000, img:'cat-kitchen.jpg', pos:'50% 45%', badge:'new' },
  { id:'k2', cat:'kitchen', sub:'sets',    ru:'Кухня Noce',                en:'Noce kitchen',              price:986500, old:1154700, img:'cat-kitchen.jpg', pos:'20% 60%' },
  { id:'k3', cat:'kitchen', sub:'islands', ru:'Остров Isola 220',          en:'Isola 220 island',          price:412700, img:'cat-kitchen.jpg', pos:'75% 50%' },
  { id:'k4', cat:'kitchen', sub:'barstools',ru:'Барный стул Alto',         en:'Alto bar stool',            price:67400, img:'cat-kitchen.jpg', pos:'85% 80%' },
  { id:'k5', cat:'kitchen', sub:'barstools',ru:'Стул барный Mezzo',        en:'Mezzo bar stool',           price:59800, old:70400, img:'cat-kitchen.jpg', pos:'10% 30%' },

  /* ---------- business ---------- */
  { id:'o1', cat:'business', sub:'lobby',     ru:'Диван лобби Atrio',      en:'Atrio lobby sofa',          price:486200, img:'cat-office.jpg', pos:'50% 50%', badge:'new' },
  { id:'o2', cat:'business', sub:'lobby',     ru:'Стойка ресепшн Banco',   en:'Banco reception desk',      price:724300, old:851200, img:'svc-biznes.jpg', pos:'50% 40%' },
  { id:'o3', cat:'business', sub:'restaurant',ru:'Кресло ресторанное Trama',en:'Trama restaurant chair',   price:78600, img:'cat-terrace.jpg', pos:'40% 55%' },
  { id:'o4', cat:'business', sub:'restaurant',ru:'Диван для ресторана Nido',en:'Nido restaurant sofa',     price:298400, img:'cat-terrace.jpg', pos:'70% 35%' },
  { id:'o5', cat:'business', sub:'office',    ru:'Кресло рабочее Doge',    en:'Doge office chair',         price:156300, img:'cat-office.jpg', pos:'75% 65%' },
  { id:'o6', cat:'business', sub:'office',    ru:'Стол переговоров Tavolo', en:'Tavolo meeting table',     price:398700, img:'svc-biznes.jpg', pos:'25% 60%', badge:'new' },
];

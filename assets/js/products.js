/* Prime Complect — catalogue data (demo catalogue, structure mirrors globus.world/store) */
window.PC_CATS = [
  { id: 'living',   ru: 'Диваны и кресла',    en: 'Sofas & armchairs',   img: 'cat-living.webp',
    links: [ ['sofas','Диваны для гостиной','Living room sofas'], ['chairs','Дизайнерские кресла','Designer armchairs'], ['chairs','Кресла для отдыха','Lounge chairs'], ['benches','Скамьи и банкетки','Benches & banquettes'] ],
    groups: [
      { ru: 'Диваны и кушетки', en: 'Sofas & daybeds', subs: [ ['sofas','Диваны прямые','Straight sofas'], ['corner','Диваны угловые','Corner sofas'], ['modular','Диваны модульные','Modular sofas'] ] },
      { ru: 'Кресла и пуфы', en: 'Armchairs & poufs', subs: [ ['chairs','Кресла','Armchairs'], ['poufs','Пуфы','Poufs'], ['benches','Банкетки','Benches'] ] },
    ] },
  { id: 'bedroom',  ru: 'Кровати и спальня',  en: 'Beds & bedroom',      img: 'cat-bedroom.webp',
    links: [ ['beds','Мягкие кровати','Upholstered beds'], ['dressers','Прикроватные тумбы','Nightstands'], ['dressers','Комоды в спальню','Bedroom dressers'], ['benches','Банкетки в спальню','Bedroom benches'] ],
    groups: [
      { ru: 'Кровати', en: 'Beds', subs: [ ['beds','Кровати','Beds'] ] },
      { ru: 'Хранение и банкетки', en: 'Storage & benches', subs: [ ['dressers','Комоды и тумбы','Dressers & nightstands'], ['benches','Банкетки','Benches'] ] },
    ] },
  { id: 'closet',   ru: 'Шкафы и хранение',   en: 'Wardrobes & storage', img: 'cat-closet.webp',
    links: [ ['wardrobes','Распашные шкафы','Hinged wardrobes'], ['wardrobes','Платяные шкафы','Clothes wardrobes'], ['libraries','Стеллажи и библиотеки','Shelving & bookcases'], ['systems','Гардеробные комнаты','Walk-in closets'] ],
    groups: [
      { ru: 'Системы хранения', en: 'Storage systems', subs: [ ['systems','Системы хранения','Storage systems'], ['wardrobes','Шкафы','Wardrobes'] ] },
      { ru: 'Библиотеки', en: 'Bookcases', subs: [ ['libraries','Библиотеки','Bookcases'] ] },
    ] },
  { id: 'dining',   ru: 'Столы и стулья',     en: 'Tables & chairs',     img: 'cat-dining.webp',
    links: [ ['tables','Журнальные столики','Coffee tables'], ['tables','Столы для кухни','Kitchen tables'], ['chairs-d','Обеденные стулья','Dining chairs'], ['sideboards','Консоли','Consoles'], ['chairs-d','Стулья для ресторана','Restaurant chairs'] ],
    groups: [
      { ru: 'Столы', en: 'Tables', subs: [ ['tables','Обеденные столы','Dining tables'] ] },
      { ru: 'Стулья и буфеты', en: 'Chairs & sideboards', subs: [ ['chairs-d','Стулья','Chairs'], ['sideboards','Буфеты и консоли','Sideboards & consoles'] ] },
    ] },
  { id: 'light',    ru: 'Освещение и декор',  en: 'Lighting & decor',    img: 'cat-light.webp',
    links: [ ['lamps','Настольные лампы','Table lamps'], ['lamps','Торшеры','Floor lamps'], ['sconces','Настенные светильники','Wall lights'], ['decor','Декоративные предметы','Decorative objects'], ['chandeliers','Подвесные светильники','Pendant lights'] ],
    groups: [
      { ru: 'Освещение', en: 'Lighting', subs: [ ['chandeliers','Люстры','Chandeliers'], ['sconces','Бра','Wall lights'], ['lamps','Торшеры и лампы','Floor & table lamps'] ] },
      { ru: 'Декор', en: 'Decor', subs: [ ['decor','Декор','Decor'] ] },
    ] },
  { id: 'bath',     ru: 'Ванная комната',     en: 'Bathroom',            img: 'cat-bath.webp',
    links: [ ['vanities','Тумбы под раковину','Vanity cabinets'], ['fixtures','Смесители','Taps & mixers'], ['mirrors','Зеркала в ванную','Bathroom mirrors'] ],
    groups: [
      { ru: 'Мебель', en: 'Furniture', subs: [ ['vanities','Мебель для ванной','Vanity units'], ['mirrors','Зеркала','Mirrors'] ] },
      { ru: 'Сантехника', en: 'Fixtures', subs: [ ['fixtures','Сантехника','Fixtures'] ] },
    ] },
  { id: 'kitchen',  ru: 'Кухни',              en: 'Kitchens',            img: 'cat-kitchen.webp',
    links: [ ['sets','Модульные кухни','Modular kitchens'], ['barstools','Барные табуреты','Bar stools'], ['islands','Кухонные острова','Kitchen islands'] ],
    groups: [
      { ru: 'Гарнитуры', en: 'Kitchen sets', subs: [ ['sets','Кухонные гарнитуры','Kitchen sets'], ['islands','Острова','Islands'] ] },
      { ru: 'Стулья', en: 'Stools', subs: [ ['barstools','Барные стулья','Bar stools'] ] },
    ] },
  { id: 'business', ru: 'Мебель для бизнеса', en: 'Contract furniture',  img: 'cat-office.webp',
    links: [ ['restaurant','Мебель для кафе','Café furniture'], ['lobby','Мебель для гостиниц','Hotel furniture'], ['office','Рабочие кабинеты','Work offices'] ],
    groups: [
      { ru: 'Проекты', en: 'Projects', subs: [ ['lobby','Лобби и ресепшн','Lobby & reception'], ['restaurant','Рестораны','Restaurants'], ['office','Офисы','Offices'] ] },
    ] },
  { id: 'panels',   ru: 'Панели и отделка',   en: 'Panels & millwork',   img: 'design-for-an-interior-wall-decoration-of.webp',
    links: [ ['veneer','Панели из шпона','Veneer panels'], ['slats','Рейки на стену','Wall slats'], ['boiserie','Буазери классические','Classic boiserie'], ['mouldings','Карнизы и плинтусы','Cornices & skirting'] ],
    groups: [
      { ru: 'Стеновые панели', en: 'Wall panels', subs: [ ['veneer','Шпонированные панели','Veneer panels'], ['boiserie','Буазери','Boiserie'] ] },
      { ru: 'Рейки и профили', en: 'Slats & mouldings', subs: [ ['slats','Рейки','Slats'], ['mouldings','Молдинги и профили','Mouldings & profiles'] ] },
    ] },
];

/* flat list of subcategories per category */
window.PC_CATS.forEach(c => {
  c.subs = c.groups.reduce((a, g) => a.concat(g.subs), []);
});

/* filterable attributes: seats, material */
window.PC_ATTRS = {
  textile: { ru: 'Текстиль', en: 'Fabric' },
  leather: { ru: 'Кожа', en: 'Leather' },
  velvet:  { ru: 'Бархат', en: 'Velvet' },
  boucle:  { ru: 'Букле', en: 'Bouclé' },
  marble:  { ru: 'Мрамор', en: 'Marble' },
  wood:    { ru: 'Массив дерева', en: 'Solid wood' },
  metal:   { ru: 'Латунь и металл', en: 'Brass & metal' },
  glass:   { ru: 'Стекло Murano', en: 'Murano glass' },
};

const PC_ATTR_MAP = {
  l1:{seats:3,mat:'velvet'}, l2:{seats:3,mat:'textile'}, l3:{seats:5,mat:'textile'}, l4:{seats:4,mat:'boucle'},
  l5:{seats:1,mat:'leather'}, l6:{seats:1,mat:'velvet'}, l7:{seats:1,mat:'textile'}, l8:{seats:2,mat:'leather'},
  b1:{mat:'textile'}, b2:{mat:'velvet'}, b3:{mat:'leather'}, b4:{mat:'wood'}, b5:{mat:'wood'}, b6:{mat:'textile'},
  c1:{mat:'wood'}, c2:{mat:'wood'}, c3:{mat:'wood'}, c4:{mat:'wood'}, c5:{mat:'wood'}, c6:{mat:'wood'},
  d1:{seats:8,mat:'marble'}, d2:{seats:6,mat:'marble'}, d3:{seats:6,mat:'wood'}, d4:{seats:1,mat:'leather'},
  d5:{seats:1,mat:'textile'}, d6:{mat:'wood'}, d7:{mat:'wood'},
  s1:{mat:'glass'}, s2:{mat:'glass'}, s3:{mat:'metal'}, s4:{mat:'metal'}, s5:{mat:'metal'}, s6:{mat:'glass'},
  v1:{mat:'marble'}, v2:{mat:'marble'}, v3:{mat:'metal'}, v4:{mat:'marble'}, v5:{mat:'glass'},
  k1:{mat:'wood'}, k2:{mat:'wood'}, k3:{mat:'marble'}, k4:{seats:1,mat:'leather'}, k5:{seats:1,mat:'textile'},
  o1:{seats:4,mat:'leather'}, o2:{mat:'wood'}, o3:{seats:1,mat:'textile'}, o4:{seats:3,mat:'textile'}, o5:{seats:1,mat:'leather'}, o6:{seats:8,mat:'wood'},
  p1:{mat:'wood'}, p2:{mat:'wood'}, p3:{mat:'wood'}, p4:{mat:'wood'}, p5:{mat:'wood'}, p6:{mat:'wood'},
};

/* pos — object-position crop so one photo yields several distinct card views */
window.PC_PRODUCTS = [
  /* ---------- living ---------- */
  { id:'l1', st:'ref', cat:'living', sub:'sofas',   ru:'Диван Salone Impero',        en:'Salone Impero sofa',        price:519766, img:'prod-2.webp', pos:'50% 55%', badge:'new' },
  { id:'l2', st:'stock', cat:'living', sub:'sofas',   ru:'Диван Vende 240',            en:'Vende 240 sofa',            price:412480, old:503946, img:'prod.webp', pos:'62% 72%' },
  { id:'l3', st:'ref', cat:'living', sub:'corner',  ru:'Диван угловой Palazzo',      en:'Palazzo corner sofa',       price:647748, img:'prod.webp', pos:'12% 68%' },
  { id:'l4', st:'order', cat:'living', sub:'modular', ru:'Диван модульный Arno',       en:'Arno modular sofa',         price:438120, img:'prod-10.webp', pos:'52% 55%', badge:'new' },
  { id:'l5', st:'ref', cat:'living', sub:'chairs',  ru:'Кресло Seralvo',             en:'Seralvo armchair',          price:112110, old:162478, img:'prod-4.webp', pos:'50% 55%' },
  { id:'l6', st:'order', cat:'living', sub:'chairs',  ru:'Кресло Blake',               en:'Blake armchair',            price:318529, img:'prod.webp', pos:'90% 82%' },
  { id:'l7', st:'order', cat:'living', sub:'poufs',   ru:'Пуф Corvine',                en:'Corvine pouf',              price:49141, old:56484, img:'prod.webp', pos:'50% 90%' },
  { id:'l8', st:'order', cat:'living', sub:'poufs',   ru:'Банкетка Alanno',            en:'Alanno bench',              price:70691, img:'cat-bedroom.webp', pos:'60% 85%', badge:'new' },

  /* ---------- bedroom ---------- */
  { id:'b1', st:'stock', cat:'bedroom', sub:'beds',    ru:'Кровати Notte 180',         en:'Notte 180 bed',             price:389540, img:'prod-10.webp', pos:'14% 62%', badge:'new' },
  { id:'b2', st:'ref', cat:'bedroom', sub:'beds',    ru:'Кровать Tosca',             en:'Tosca bed',                 price:341200, old:402150, img:'cat-bedroom.webp', pos:'15% 60%' },
  { id:'b3', st:'ref', cat:'bedroom', sub:'beds',    ru:'Кровать Medici',            en:'Medici bed',                price:465800, img:'prod-10.webp', pos:'30% 65%' },
  { id:'b4', st:'order', cat:'bedroom', sub:'dressers',ru:'Комод Firenze',             en:'Firenze dresser',           price:187400, img:'cat-bedroom.webp', pos:'80% 45%' },
  { id:'b5', st:'order', cat:'bedroom', sub:'dressers',ru:'Тумба прикроватная Siena',  en:'Siena nightstand',          price:68900, old:81400, img:'cat-bedroom.webp', pos:'90% 20%' },
  { id:'b6', st:'order', cat:'bedroom', sub:'benches', ru:'Банкетка Veneto',           en:'Veneto bench',              price:96500, img:'cat-bedroom.webp', pos:'45% 82%', badge:'new' },

  /* ---------- closet ---------- */
  { id:'c1', st:'ref', cat:'closet', sub:'systems',   ru:'Система хранения Ordo',    en:'Ordo storage system',       price:512300, img:'prod-8.webp', pos:'14% 55%', badge:'new' },
  { id:'c2', st:'order', cat:'closet', sub:'systems',   ru:'Гардеробная Linea',        en:'Linea walk-in closet',      price:648900, img:'prod-8.webp', pos:'8% 55%' },
  { id:'c3', st:'stock', cat:'closet', sub:'wardrobes', ru:'Шкаф Sei Ante',            en:'Sei Ante wardrobe',         price:423750, old:498500, img:'cat-closet.webp', pos:'80% 30%' },
  { id:'c4', st:'order', cat:'closet', sub:'wardrobes', ru:'Шкаф Porta',               en:'Porta wardrobe',            price:356200, img:'cat-closet.webp', pos:'60% 15%' },
  { id:'c5', st:'ref', cat:'closet', sub:'libraries', ru:'Библиотека Scribe',        en:'Scribe bookcase',           price:274400, img:'svc-dizayn-3.webp', pos:'30% 45%', badge:'new' },
  { id:'c6', st:'order', cat:'closet', sub:'libraries', ru:'Стеллаж Arco',             en:'Arco shelving',             price:198700, old:234300, img:'cat-closet.webp', pos:'10% 20%' },

  /* ---------- dining ---------- */
  { id:'d1', st:'stock', cat:'dining', sub:'tables',    ru:'Стол Sala da Pranzo 280',  en:'Sala da Pranzo 280 table',  price:438900, img:'prod-6.webp', pos:'50% 55%', badge:'new' },
  { id:'d2', st:'ref', cat:'dining', sub:'tables',    ru:'Стол Carrara',             en:'Carrara table',             price:512640, old:598400, img:'prod-6.webp', pos:'60% 70%' },
  { id:'d3', st:'ref', cat:'dining', sub:'tables',    ru:'Стол круглый Tondo',       en:'Tondo round table',         price:298100, img:'prod-6.webp', pos:'50% 75%' },
  { id:'d4', st:'stock', cat:'dining', sub:'chairs-d',  ru:'Стул Brera',               en:'Brera chair',               price:58400, img:'prod-7.webp', pos:'30% 55%', badge:'new' },
  { id:'d5', st:'order', cat:'dining', sub:'chairs-d',  ru:'Стул Vittoria',            en:'Vittoria chair',            price:64900, old:76200, img:'prod-7.webp', pos:'70% 55%' },
  { id:'d6', st:'ref', cat:'dining', sub:'sideboards',ru:'Буфет Credenza Oro',       en:'Credenza Oro sideboard',    price:342500, img:'cat-dining.webp', pos:'40% 15%' },
  { id:'d7', st:'order', cat:'dining', sub:'sideboards',ru:'Консоль Rialto',           en:'Rialto console',            price:156800, img:'cat-dining.webp', pos:'65% 25%' },

  /* ---------- light ---------- */
  { id:'s1', st:'stock', cat:'light', sub:'chandeliers',ru:'Люстра Murano Grande',     en:'Murano Grande chandelier',  price:486300, img:'prod-2.webp', pos:'50% 45%', badge:'new' },
  { id:'s2', st:'ref', cat:'light', sub:'chandeliers',ru:'Люстра Laguna',            en:'Laguna chandelier',         price:298450, old:351000, img:'prod-3.webp', pos:'50% 40%' },
  { id:'s3', st:'order', cat:'light', sub:'sconces',    ru:'Бра Laguna',               en:'Laguna wall light',         price:42700, img:'prod-2.webp', pos:'15% 50%' },
  { id:'s4', st:'order', cat:'light', sub:'sconces',    ru:'Бра Ottone',               en:'Ottone wall light',         price:38900, img:'prod-2.webp', pos:'85% 40%' },
  { id:'s5', st:'order', cat:'light', sub:'lamps',      ru:'Торшер Colonna',           en:'Colonna floor lamp',        price:134200, img:'prod.webp', pos:'85% 55%', badge:'new' },
  { id:'s6', st:'order', cat:'light', sub:'decor',      ru:'Зеркало Specchio Sole',    en:'Specchio Sole mirror',      price:98700, old:117500, img:'prod-8.webp', pos:'50% 30%' },

  /* ---------- bath ---------- */
  { id:'v1', st:'stock', cat:'bath', sub:'vanities',  ru:'Тумба Bagno Marmo 120',      en:'Bagno Marmo 120 vanity',    price:264300, img:'prod-8.webp', pos:'62% 65%', badge:'new' },
  { id:'v2', st:'ref', cat:'bath', sub:'vanities',  ru:'Тумба двойная Riva',         en:'Riva double vanity',        price:342800, old:402100, img:'prod-8.webp', pos:'70% 70%' },
  { id:'v3', st:'order', cat:'bath', sub:'fixtures',  ru:'Смеситель Ottone Oro',       en:'Ottone Oro faucet',         price:52300, img:'prod-8.webp', pos:'74% 62%' },
  { id:'v4', st:'order', cat:'bath', sub:'fixtures',  ru:'Ванна Pietra',               en:'Pietra bathtub',            price:598400, img:'prod.webp', pos:'50% 60%' },
  { id:'v5', st:'order', cat:'bath', sub:'mirrors',   ru:'Зеркало Bagno 90',           en:'Bagno 90 mirror',           price:78900, old:92800, img:'prod-8.webp', pos:'48% 28%' },

  /* ---------- kitchen ---------- */
  { id:'k1', st:'ref', cat:'kitchen', sub:'sets',    ru:'Кухня Cucina Nera',         en:'Cucina Nera kitchen',       price:1240000, img:'cat-kitchen.webp', pos:'50% 45%', badge:'new' },
  { id:'k2', st:'ref', cat:'kitchen', sub:'sets',    ru:'Кухня Noce',                en:'Noce kitchen',              price:986500, old:1154700, img:'cat-kitchen.webp', pos:'20% 60%' },
  { id:'k3', st:'order', cat:'kitchen', sub:'islands', ru:'Остров Isola 220',          en:'Isola 220 island',          price:412700, img:'cat-kitchen.webp', pos:'75% 50%' },
  { id:'k4', st:'order', cat:'kitchen', sub:'barstools',ru:'Барный стул Alto',         en:'Alto bar stool',            price:67400, img:'cat-kitchen.webp', pos:'85% 80%' },
  { id:'k5', st:'order', cat:'kitchen', sub:'barstools',ru:'Стул барный Mezzo',        en:'Mezzo bar stool',           price:59800, old:70400, img:'cat-kitchen.webp', pos:'10% 30%' },

  /* ---------- business ---------- */
  { id:'o1', st:'stock', cat:'business', sub:'lobby',     ru:'Диван лобби Atrio',      en:'Atrio lobby sofa',          price:486200, img:'prod.webp', pos:'50% 60%', badge:'new' },
  { id:'o2', st:'ref', cat:'business', sub:'lobby',     ru:'Стойка ресепшн Banco',   en:'Banco reception desk',      price:724300, old:851200, img:'svc-biznes.webp', pos:'50% 40%' },
  { id:'o3', st:'order', cat:'business', sub:'restaurant',ru:'Кресло ресторанное Trama',en:'Trama restaurant chair',   price:78600, img:'cat-terrace.webp', pos:'40% 55%' },
  { id:'o4', st:'ref', cat:'business', sub:'restaurant',ru:'Диван для ресторана Nido',en:'Nido restaurant sofa',     price:298400, img:'prod-10.webp', pos:'50% 55%' },
  { id:'o5', st:'order', cat:'business', sub:'office',    ru:'Кресло рабочее Doge',    en:'Doge office chair',         price:156300, img:'prod-4.webp', pos:'50% 60%' },
  { id:'o6', st:'order', cat:'business', sub:'office',    ru:'Стол переговоров Tavolo', en:'Tavolo meeting table',     price:398700, img:'prod-10.webp', pos:'82% 68%', badge:'new' },

  /* ---------- panels & millwork ---------- */
  { id:'p1', st:'ref', cat:'panels', sub:'veneer',   ru:'Стеновая панель Pannello Noce', en:'Pannello Noce wall panel',   price:95400, img:'design-for-the-elevation-of-a-wall.webp', pos:'50% 45%', badge:'new' },
  { id:'p2', st:'order', cat:'panels', sub:'veneer',  ru:'Панели шпон Palazzo',          en:'Palazzo veneer panels',      price:128700, old:152300, img:'design-for-an-interior-wall.webp', pos:'50% 40%' },
  { id:'p3', st:'ref', cat:'panels', sub:'boiserie', ru:'Буазери Boiserie Classica',   en:'Boiserie Classica',          price:182000, img:'design-for-an-interior-wall-decoration-of.webp', pos:'50% 45%' },
  { id:'p4', st:'order', cat:'panels', sub:'boiserie', ru:'Буазери con Specchio',        en:'Boiserie with mirror',       price:145300, img:'design-for-the-elevation-of-a-palace.webp', pos:'50% 40%' },
  { id:'p5', st:'stock', cat:'panels', sub:'slats',    ru:'Рейки Slat Rovere',           en:'Slat Rovere wall slats',     price:38400, img:'palazzo-spada-capodiferro-right-half-elevation-details.webp', pos:'50% 45%' },
  { id:'p6', st:'order', cat:'panels', sub:'mouldings',ru:'Карнизы и молдинги Cornice',  en:'Cornice mouldings set',      price:29600, old:34200, img:'design-for-the-elevation-of-a-palace.webp', pos:'50% 75%' },
];

window.PC_PRODUCTS.forEach(p => Object.assign(p, PC_ATTR_MAP[p.id] || {}));

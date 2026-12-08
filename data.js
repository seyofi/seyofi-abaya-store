// Sample catalogue of a concept brand. Pairs are [Arabic, English].
export const SIZES = [50, 52, 54, 56, 58, 60];

export const FABRICS = {
  crepe: { name: ['كريب ملكي', 'Royal crepe'], text: ['حبيبات دقيقة وانسدال ثقيل لا يلتصق، ويقاوم التجعّد.', 'A fine pebbled grain and a weighty drape that resists creasing.'], care: ['غسيل هادئ بماء بارد، وكيّ بالبخار من الظهر.', 'Gentle cold wash; steam from the reverse.'], swatch: true },
  satin: { name: ['ساتان حرير', 'Silk satin'], text: ['لمعة سائلة هادئة، تُستخدم غالبًا للفستان الداخلي.', 'A quiet liquid shine, often used for the inner dress.'], care: ['تنظيف جاف، وتُعلَّق بعيدًا عن الشمس.', 'Dry clean; hang away from sunlight.'], swatch: true },
  nida: { name: ['نِدا ياباني', 'Japanese nida'], text: ['أسود عميق ناعم وخفيف، خيار الدوام اليومي.', 'Deep, soft and light black: the everyday choice.'], care: ['غسيل هادئ دون عصر قوي.', 'Gentle wash without wringing.'], swatch: true },
  chiffon: { name: ['شيفون', 'Chiffon'], text: ['شفافية طبقية للأكمام والشيلة، تتحرك مع الهواء.', 'Layered sheerness for sleeves and shaylas that moves with the air.'], care: ['غسيل يدوي، وتجفيف في الظل.', 'Hand wash; dry in the shade.'], swatch: true },
  linen: { name: ['لينن', 'Linen'], text: ['خامة طبيعية تتنفّس، لأيام الصيف.', 'A natural cloth that breathes, for summer days.'], care: ['غسيل بارد، وكيّ وهو رطب قليلًا.', 'Cold wash; iron while slightly damp.'] },
};

export const COLOURS = {
  wine: ['عنّابي', 'Burgundy', '#5f0f26'],
  black: ['أسود', 'Black', '#17151a'],
  ivory: ['عاجي', 'Ivory', '#ede5d3'],
  green: ['أخضر', 'Green', '#0f4a37'],
  brown: ['ترابي', 'Taupe', '#a08573'],
  blue: ['أزرق', 'Blue', '#7f99ad'],
};

export const PRODUCTS = [
  { id: 'bisht', name: ['بشت العنّاب', 'Burgundy Bisht'], occasion: ['للمناسبات', 'Occasions'], group: 'event', colour: 'wine', fabric: 'crepe', price: 890,
    line: ['كريب ملكي وزريّ ذهبي', 'Royal crepe, gold zari'], text: ['عباية بقصّة البشت وأكمام فراشة، بحاشية زري على الطرفين، فوق فستان داخلي عاجي.', 'A bisht cut with butterfly sleeves and a zari border down both edges, over an ivory inner dress.'],
    palette: ['#5f0f26', '#c8a25a', '#efe6d6'], crops: [[0.66, 0.58], [0.47, 0.42], [0.5, 0.82]] },
  { id: 'sadu', name: ['سدو', 'Sadu'], occasion: ['للدوام والزيارات', 'Work and visits'], group: 'daily', colour: 'black', fabric: 'nida', price: 720,
    line: ['نِدا أسود وتطريز السدو', 'Black nida, Sadu embroidery'], text: ['نِدا ياباني أسود بشريط تطريز مستوحى من السدو على الأطراف والأكمام، وداخلي رملي.', 'Black nida with Sadu-inspired bands on the edges and cuffs, and a sand inner dress.'],
    palette: ['#17151a', '#b59a6e', '#cdb89c'], crops: [[0.55, 0.45], [0.27, 0.54], [0.5, 0.8]] },
  { id: 'noor', name: ['نور', 'Noor'], occasion: ['للأعياد', 'Eid'], group: 'event', colour: 'ivory', fabric: 'crepe', price: 780,
    line: ['كريب عاجي وتطريز نباتي', 'Ivory crepe, botanical embroidery'], text: ['عاجي دافئ بأغصان مطرزة بالأخضر الغامق، وفستان داخلي وشيلة بالدرجة نفسها.', 'Warm ivory with deep-green embroidered vines, and a matching green inner dress and shayla.'],
    palette: ['#ede5d3', '#1f4434', '#a9b49a'], crops: [[0.44, 0.55], [0.66, 0.5], [0.52, 0.8]] },
  { id: 'zumurrud', name: ['زمرّد', 'Emerald'], occasion: ['للسهرة', 'Evening'], group: 'event', colour: 'green', fabric: 'crepe', price: 940,
    line: ['تطريز ذهبي وخرز', 'Gold embroidery and beading'], text: ['أخضر زمردي بأغصان مطرزة بالخيط الذهبي والخرز، فوق فستان ساتان بالدرجة نفسها.', 'Emerald with vines in gold thread and beads, over a satin dress in the same shade.'],
    palette: ['#0f4a37', '#d4b672', '#f1ece0'], crops: [[0.42, 0.42], [0.29, 0.52], [0.5, 0.8]] },
  { id: 'qahwa', name: ['قهوة', 'Qahwa'], occasion: ['للاستقبال', 'Receiving guests'], group: 'daily', colour: 'brown', fabric: 'satin', price: 760,
    line: ['دانتيل كروشيه وساتان', 'Crochet lace and satin'], text: ['ترابي هادئ بحاشية دانتيل كروشيه عريضة، فوق داخلي ساتان بلون القهوة.', 'A calm taupe with a wide crochet lace border over a coffee satin inner dress.'],
    palette: ['#a08573', '#6b4a3a', '#d9c7b4'], crops: [[0.52, 0.55], [0.68, 0.45], [0.55, 0.8]] },
  { id: 'sama', name: ['سماء', 'Sama'], occasion: ['للنهار', 'Daytime'], group: 'daily', colour: 'blue', fabric: 'linen', price: 480,
    line: ['لينن مطبوع وشيلة شيفون', 'Printed linen, chiffon shayla'], text: ['أزرق مغبّر بزهر أبيض صغير، خفيف لأيام الصيف، مع شيلة شيفون مطابقة.', 'Dusty blue with small white blossom, light for summer, with a matching chiffon shayla.'],
    palette: ['#7f99ad', '#eef0ee', '#4f6b82'], crops: [[0.46, 0.6], [0.62, 0.42], [0.5, 0.8]] },
];

// colour try-on shades for the Emerald piece (rgb: null keeps the photograph as it is)
export const TINTS = [
  { key: 'emerald', name: ['زمرّدي', 'Emerald'], hex: '#0f4a37', rgb: null },
  { key: 'wine', name: ['عنّابي', 'Burgundy'], hex: '#651128', rgb: [101, 17, 40] },
  { key: 'black', name: ['أسود', 'Black'], hex: '#1b191d', rgb: [31, 29, 34] },
  { key: 'navy', name: ['كحلي', 'Navy'], hex: '#1d2b52', rgb: [30, 44, 84] },
  { key: 'plum', name: ['برقوقي', 'Plum'], hex: '#472349', rgb: [74, 36, 76] },
  { key: 'mocha', name: ['موكا', 'Mocha'], hex: '#6a4a38', rgb: [108, 76, 57] },
];

export const DELIVERY = [
  { key: 'standard', name: ['شحن قياسي', 'Standard delivery'], note: ['من 3 إلى 5 أيام', '3 to 5 days'], fee: 25 },
  { key: 'express', name: ['شحن سريع', 'Express delivery'], note: ['من يوم إلى يومين', '1 to 2 days'], fee: 45 },
];

(function () {
  'use strict';

  // Each translated field is ordered English, Chinese, Malay.
  // SH numbers are AnaCoo photo references, independent of supplier SKUs.
  const categories = {
    cheongsam: ['Cheongsams', '旗袍', 'Cheongsam'],
    dress: ['Dresses & Skirts', '连衣裙与半裙', 'Gaun & Skirt'],
    vest: ['Vests', '马甲', 'Ves'],
    top: ['Tops', '上衣', 'Baju'],
    longSleeve: ['Long Sleeve', '长袖', 'Lengan Panjang']
  };
  const colours = {
    red: ["Red", "红色", "Merah"],
    pink: ["Pink & rose", "粉色与玫瑰色", "Merah jambu"],
    gold: ["Gold, yellow & orange", "金色、黄色与橙色", "Emas, kuning & jingga"],
    green: ["Green & teal", "绿色与青色", "Hijau & teal"],
    blue: ["Blue", "蓝色", "Biru"],
    purple: ["Purple", "紫色", "Ungu"],
    neutral: ["White & neutrals", "白色与中性色", "Putih & neutral"],
    black: ["Black & grey", "黑色与灰色", "Hitam & kelabu"]
  };
  // Display order runs from festive reds through cool shades to neutrals.
  const items = [
    {"id": "sh72", "family": "red", "category": "cheongsam", "photos": ["72"], "name": ["Charcoal Rose Cheongsam", "墨玫瑰旗袍", "Cheongsam Mawar Kelabu"], "colour": ["Scarlet", "猩红色", "Merah terang"]},
    {"id": "sh53", "family": "red", "category": "cheongsam", "photos": ["53"], "name": ["Golden Blossom Cheongsam", "金花旗袍", "Cheongsam Bunga Emas"], "colour": ["Deep red", "深红色", "Merah tua"]},
    {"id": "sh75", "family": "red", "category": "cheongsam", "photos": ["75"], "name": ["Pearl Button Cheongsam", "珍珠扣绣花旗袍", "Cheongsam Butang Mutiara"], "colour": ["Crimson", "绯红色", "Merah tua"]},
    {"id": "sh62", "family": "red", "category": "cheongsam", "photos": ["62"], "name": ["Peony Cheongsam", "牡丹旗袍", "Cheongsam Peoni"], "colour": ["Ruby red", "宝石红", "Merah delima"]},
    {"id": "sh76", "family": "red", "category": "cheongsam", "photos": ["76"], "name": ["Tonal Floral Cheongsam", "暗花盘扣旗袍", "Cheongsam Bunga Senada"], "colour": ["Wine red", "酒红色", "Merah wain"]},
    {"id": "sh71", "family": "red", "category": "cheongsam", "photos": ["71"], "name": ["Flowering Branch Cheongsam", "繁花枝叶旗袍", "Cheongsam Ranting Berbunga"], "colour": ["Vermilion", "朱红色", "Merah jingga"]},
    {"id": "sh64", "family": "red", "category": "cheongsam", "photos": ["64"], "name": ["Festival Bloom Cheongsam", "锦花纹旗袍", "Cheongsam Bunga Perayaan"], "colour": ["Red & gold", "红金色", "Merah dan emas"]},
    {"id": "sh32", "family": "red", "category": "longSleeve", "photos": ["32"], "name": ["Golden Leaf Top", "金叶盘扣上衣", "Baju Daun Emas"], "colour": ["Ruby red", "宝石红", "Merah delima"]},
    {"id": "sh08", "family": "red", "category": "longSleeve", "photos": ["08", "09"], "name": ["Crimson Collar Top", "绛红翻领上衣", "Baju Berkolar Merah"], "colour": ["Scarlet", "朱红色", "Merah terang"]},
    {"id": "sh10", "family": "red", "category": "longSleeve", "photos": ["10"], "name": ["Contrast Piping Top", "撞色滚边上衣", "Baju Tepi Kontras"], "colour": ["Bright red", "正红色", "Merah terang"]},
    {"id": "sh18", "family": "red", "category": "vest", "photos": ["18"], "name": ["Ruby Knot Waistcoat", "红色盘扣马甲", "Ves Simpulan Delima"], "colour": ["Wine red", "酒红色", "Merah wain"]},
    {"id": "sh31", "family": "red", "category": "vest", "photos": ["31"], "name": ["Mosaic Waistcoat", "几何团花马甲", "Ves Mozek"], "colour": ["Red & gold", "红金色", "Merah dan emas"]},
    {"id": "sh46", "family": "red", "category": "vest", "photos": ["46", "47"], "name": ["Red Trim Scallop Vest", "红边波浪马甲", "Ves Beralun Tepi Merah"], "colour": ["Rose & red", "玫瑰红拼深红", "Merah mawar"]},
    {"id": "sh60", "family": "pink", "category": "cheongsam", "photos": ["60"], "name": ["Rose Garden Cheongsam", "玫瑰花园旗袍", "Cheongsam Taman Mawar"], "colour": ["Rose pink", "玫瑰粉", "Merah jambu"]},
    {"id": "sh11", "family": "pink", "category": "longSleeve", "photos": ["11", "12"], "name": ["Hooded Floral Top", "花园连帽上衣", "Baju Bunga Bertudung"], "colour": ["Coral pink", "珊瑚粉", "Merah jambu karang"]},
    {"id": "sh06", "family": "pink", "category": "top", "photos": ["06"], "name": ["Copper Blossom Blouse", "铜色花卉上衣", "Blaus Bunga Tembaga"], "colour": ["Rose copper", "玫瑰铜", "Tembaga mawar"]},
    {"id": "sh25", "family": "pink", "category": "top", "photos": ["25"], "name": ["Blush Mandarin Blouse", "粉色立领上衣", "Blaus Kolar Mandarin"], "colour": ["Blush pink", "浅粉色", "Merah jambu muda"]},
    {"id": "sh42", "family": "pink", "category": "vest", "photos": ["42", "43"], "name": ["Pastel Landscape Vest", "山水花卉马甲", "Ves Landskap Pastel"], "colour": ["Blush & sky blue", "粉色拼天蓝", "Merah jambu dan biru muda"]},
    {"id": "sh65", "family": "gold", "category": "cheongsam", "photos": ["65"], "name": ["Diamond Motif Cheongsam", "菱纹旗袍", "Cheongsam Corak Belah Ketupat"], "colour": ["Burnt orange", "橙红色", "Jingga tua"]},
    {"id": "sh59", "family": "gold", "category": "cheongsam", "photos": ["59"], "name": ["Butterfly Cheongsam", "蝶舞旗袍", "Cheongsam Rama-rama"], "colour": ["Golden ochre", "赭金色", "Kuning keemasan"]},
    {"id": "sh57", "family": "gold", "category": "cheongsam", "photos": ["57"], "name": ["Folding Fan Cheongsam", "折扇纹旗袍", "Cheongsam Corak Kipas"], "colour": ["Champagne", "香槟色", "Champagne"]},
    {"id": "sh78", "family": "gold", "category": "cheongsam", "photos": ["78"], "name": ["Wisteria Cheongsam", "紫藤旗袍", "Cheongsam Wisteria"], "colour": ["Butter yellow", "奶黄色", "Kuning lembut"]},
    {"id": "sh24", "family": "gold", "category": "top", "photos": ["24"], "name": ["Amber Medallion Top", "团花立领上衣", "Baju Medali Jingga"], "colour": ["Burnt orange", "橙棕色", "Jingga gelap"]},
    {"id": "sh23", "family": "gold", "category": "top", "photos": ["23"], "name": ["Trailing Vine Top", "藤蔓斜襟上衣", "Baju Sulur Bunga"], "colour": ["Ochre & blue", "赭黄配蓝", "Kuning tua dan biru"]},
    {"id": "sh07", "family": "gold", "category": "top", "photos": ["07"], "name": ["Golden Blossom Blouse", "金色小花上衣", "Blaus Bunga Kuning"], "colour": ["Mustard", "芥末黄", "Kuning sawi"]},
    {"id": "sh26", "family": "gold", "category": "top", "photos": ["26"], "name": ["Golden Butterfly Top", "金蝶斜襟上衣", "Baju Rama-rama Emas"], "colour": ["Sunflower yellow", "向日葵黄", "Kuning terang"]},
    {"id": "sh44", "family": "gold", "category": "vest", "photos": ["44", "45"], "name": ["Gilded Floral Vest", "金边花卉马甲", "Ves Bunga Tepi Emas"], "colour": ["Yellow & ivory", "黄色拼象牙白", "Kuning dan gading"]},
    {"id": "sh74", "family": "green", "category": "cheongsam", "photos": ["74"], "name": ["Mist Cheongsam", "薄雾旗袍", "Cheongsam Kabus"], "colour": ["Mint green", "薄荷绿", "Hijau pudina"]},
    {"id": "sh66", "family": "green", "category": "cheongsam", "photos": ["66"], "name": ["Bird & Cloud Cheongsam", "云鸟纹旗袍", "Cheongsam Burung dan Awan"], "colour": ["Jade green", "翡翠绿", "Hijau jed"]},
    {"id": "sh69", "family": "green", "category": "cheongsam", "photos": ["69"], "name": ["Songbird Cheongsam", "花鸟旗袍", "Cheongsam Burung dan Bunga"], "colour": ["Turquoise", "绿松石色", "Biru firus"]},
    {"id": "sh58", "family": "green", "category": "vest", "photos": ["58"], "name": ["Beaded Blossom Vest", "珠绣花卉马甲", "Ves Bunga Bermanik"], "colour": ["Forest green", "森林绿", "Hijau hutan"]},
    {"id": "sh40", "family": "green", "category": "vest", "photos": ["40", "41"], "name": ["Butterfly Garden Vest", "花蝶波边马甲", "Ves Taman Rama-rama"], "colour": ["Mint green", "薄荷绿", "Hijau pudina"]},
    {"id": "sh34", "family": "green", "category": "top", "photos": ["34", "35"], "name": ["Floral Yoke Blouse", "花卉圆领上衣", "Blaus Kolar Bunga"], "colour": ["Emerald", "祖母绿", "Hijau zamrud"]},
    {"id": "sh29", "family": "green", "category": "vest", "photos": ["29"], "name": ["Contrast Border Vest", "彩边斜襟马甲", "Ves Tepi Berwarna"], "colour": ["Forest green", "森林绿", "Hijau hutan"]},
    {"id": "sh20", "family": "green", "category": "top", "photos": ["20"], "name": ["Diamond Check Top", "菱格短袖上衣", "Baju Corak Berlian"], "colour": ["Green & black", "绿黑色", "Hijau dan hitam"]},
    {"id": "sh21", "family": "green", "category": "top", "photos": ["21"], "name": ["Mandarin Collar Top", "立领盘扣上衣", "Baju Kolar Mandarin"], "colour": ["Deep teal", "深青色", "Hijau kebiruan"]},
    {"id": "sh54", "family": "blue", "category": "cheongsam", "photos": ["54"], "name": ["Ink Blossom Cheongsam", "水墨花枝旗袍", "Cheongsam Bunga Dakwat"], "colour": ["Blue & ivory", "蓝白色", "Biru dan gading"]},
    {"id": "sh67", "family": "blue", "category": "cheongsam", "photos": ["67"], "name": ["Gilded Motif Cheongsam", "金纹旗袍", "Cheongsam Corak Emas"], "colour": ["Navy blue", "藏青色", "Biru tua"]},
    {"id": "sh77", "family": "blue", "category": "cheongsam", "photos": ["77"], "name": ["Rose Vine Cheongsam", "藤蔓玫瑰旗袍", "Cheongsam Sulur Mawar"], "colour": ["Slate blue", "灰蓝色", "Biru kelabu"]},
    {"id": "sh68", "family": "blue", "category": "dress", "photos": ["68"], "name": ["Cherry A-Line Dress", "樱桃斜褶连衣裙", "Gaun Kembang Ceri"], "colour": ["Indigo blue", "靛蓝色", "Biru nila"]},
    {"id": "sh17", "family": "blue", "category": "top", "photos": ["17"], "name": ["Turquoise Motif Shirt", "蓝色翻领衬衫", "Kemeja Bermotif"], "colour": ["Turquoise", "孔雀蓝", "Biru firus"]},
    {"id": "sh13", "family": "blue", "category": "longSleeve", "photos": ["13"], "name": ["Medallion Cuff Top", "团花拼袖上衣", "Baju Medali Lengan Emas"], "colour": ["Silver blue & gold", "银蓝配金", "Biru perak dan emas"]},
    {"id": "sh27", "family": "blue", "category": "vest", "photos": ["27", "28"], "name": ["Woodland Waistcoat", "林间马甲", "Ves Rimba"], "colour": ["Midnight blue", "深蓝色", "Biru tua"]},
    {"id": "sh51", "family": "blue", "category": "vest", "photos": ["51", "52"], "name": ["Blossom Button Vest", "花卉红扣马甲", "Ves Bunga Butang Merah"], "colour": ["Navy", "藏蓝色", "Biru navy"]},
    {"id": "sh70", "family": "purple", "category": "cheongsam", "photos": ["70"], "name": ["Watercolour Cheongsam", "水彩花卉旗袍", "Cheongsam Bunga Cat Air"], "colour": ["Lilac", "丁香紫", "Ungu lembut"]},
    {"id": "sh61", "family": "purple", "category": "dress", "photos": ["61"], "name": ["Blossom Vest & Skirt", "花饰马甲与长裙", "Ves Bunga dan Skirt"], "colour": ["Plum", "梅紫色", "Ungu plum"]},
    {"id": "sh01", "family": "purple", "category": "vest", "photos": ["01", "02"], "name": ["Medallion Waistcoat", "团花马甲", "Ves Medali"], "colour": ["Mulberry", "桑紫色", "Ungu beri"]},
    {"id": "sh03", "family": "purple", "category": "vest", "photos": ["03"], "name": ["Mandala Waistcoat", "团纹立领马甲", "Ves Mandala"], "colour": ["Plum", "梅紫色", "Ungu plum"]},
    {"id": "sh15", "family": "purple", "category": "vest", "photos": ["15", "16"], "name": ["Floral Scallop Vest", "花卉波边马甲", "Ves Bunga Beralun"], "colour": ["Lavender", "薰衣草紫", "Ungu lembut"]},
    {"id": "sh30", "family": "purple", "category": "vest", "photos": ["30"], "name": ["Gilt Pattern Vest", "金纹圆领马甲", "Ves Corak Emas"], "colour": ["Lilac & gold", "淡紫配金", "Ungu dan emas"]},
    {"id": "sh63", "family": "neutral", "category": "cheongsam", "photos": ["63"], "name": ["Watercolour Dot Cheongsam", "彩色圆点旗袍", "Cheongsam Polka Warna-warni"], "colour": ["Ivory", "象牙白", "Putih gading"]},
    {"id": "sh73", "family": "neutral", "category": "top", "photos": ["73"], "name": ["Embroidered Garden Top", "花园刺绣上衣", "Baju Sulaman Bunga"], "colour": ["Ivory & pink", "象牙白配粉色", "Gading dan merah jambu"]},
    {"id": "sh38", "family": "neutral", "category": "top", "photos": ["38", "39"], "name": ["Golden Bloom Top", "金花无袖上衣", "Baju Bunga Emas"], "colour": ["Champagne", "香槟金", "Emas champagne"]},
    {"id": "sh49", "family": "neutral", "category": "vest", "photos": ["49", "50"], "name": ["Panda & Bamboo Vest", "熊猫竹叶马甲", "Ves Panda dan Buluh"], "colour": ["Cream", "奶油白", "Krim"]},
    {"id": "sh36", "family": "neutral", "category": "top", "photos": ["36", "37"], "alternate": "detail", "name": ["Garden Border Top", "花朵饰边上衣", "Baju Bunga Bertepi"], "colour": ["Ivory", "象牙白", "Gading"]},
    {"id": "sh48", "family": "neutral", "category": "top", "photos": ["48"], "name": ["Ruffle Collar Blouse", "荷叶领上衣", "Blaus Kolar Beropol"], "colour": ["Ivory", "象牙白", "Gading"]},
    {"id": "sh14", "family": "neutral", "category": "longSleeve", "photos": ["14"], "name": ["Red Blossom Cuff Top", "红花袖口上衣", "Baju Bunga Merah"], "colour": ["White", "白色", "Putih"]},
    {"id": "sh04", "family": "neutral", "category": "vest", "photos": ["04", "05"], "name": ["Floral Vine Vest", "藤花马甲", "Ves Sulur Bunga"], "colour": ["Pearl white", "珍珠白", "Putih mutiara"]},
    {"id": "sh55", "family": "black", "category": "cheongsam", "photos": ["55"], "name": ["Amber Blossom Cheongsam", "琥珀花影旗袍", "Cheongsam Bunga Ambar"], "colour": ["Black & amber", "黑色配琥珀色", "Hitam dan ambar"]},
    {"id": "sh56", "family": "black", "category": "cheongsam", "photos": ["56"], "name": ["Peony Medallion Cheongsam", "团花牡丹旗袍", "Cheongsam Medallion Peoni"], "colour": ["Black & gold", "黑金色", "Hitam dan emas"]},
    {"id": "sh19", "family": "black", "category": "vest", "photos": ["19"], "name": ["Red Knot Waistcoat", "红结马甲", "Ves Simpulan Merah"], "colour": ["Charcoal", "炭灰色", "Kelabu arang"]},
    {"id": "sh33", "family": "black", "category": "longSleeve", "photos": ["33"], "name": ["Peacock Bloom Top", "孔雀花卉上衣", "Baju Merak Berbunga"], "colour": ["Black", "黑色", "Hitam"]},
    {"id": "sh22", "family": "black", "category": "top", "photos": ["22"], "name": ["Butterfly Top", "蝴蝶纹上衣", "Baju Rama-rama"], "colour": ["Black & teal", "黑色配青绿", "Hitam dan hijau"]}
  ];
  const languages = ['en', 'zh', 'ms'];
  // Stock is shared by all languages and all views of a style. Unlisted styles
  // are enquiry-only, never confirmed in stock.
  function stockList(codes) {
    if (!Array.isArray(codes)) throw new Error('Expected an array of SH references');
    return new Set(codes.map(code => String(code).trim().toLowerCase()));
  }

  function listedItems(filter, saved, unavailable, colour = 'all') {
    return items.filter(item => colour === 'all' || item.family === colour)
      .filter(item => filter === 'all' || filter === item.category ||
      (filter === 'saved' && saved.has(item.id)))
      .sort((a,b) => Number(unavailable.has(a.id)) - Number(unavailable.has(b.id)));
  }

  function enquiry(item, lang, alter, soldOut) {
    const i = languages.indexOf(lang);
    const piece = item.name[i] + ' · ' + item.colour[i] + ' · ' + item.id.toUpperCase();
    const link = 'https://anacoo.com/shang/#' + item.id;
    const question = soldOut ? [
      'Hi AnaCoo, I saw that ' + piece + ' is sold out. Do you have any similar SHANG styles?',
      '您好，裳 SHANG 的这款服饰（' + piece + '）已售罄。请问有类似款式吗？',
      'Hai AnaCoo, ' + piece + ' sudah habis dijual. Ada rekaan SHANG yang serupa?'
    ] : [
      'Hi AnaCoo, I’m interested in this SHANG piece · ' + piece + '. Could you confirm the price and which sizes and colours are available?' + (alter ? ' Could you also advise on alterations?' : ''),
      '您好，我想了解裳 SHANG 的这款服饰（' + piece + '）。请问价格是多少？目前有哪些尺码和颜色？' + (alter ? '也想咨询能否修改尺寸。' : ''),
      'Hai AnaCoo, saya berminat dengan ' + piece + ' daripada SHANG. Boleh saya tahu harga, saiz dan warna yang masih ada?' + (alter ? ' Boleh saya tanya tentang khidmat ubah suai juga?' : '')
    ];
    return 'https://wa.me/6587857890?text=' + encodeURIComponent(question[i] + '\n' + link);
  }
  function alternateView(item) {
    return item.photos[1] ? item.alternate || 'back' : null;
  }

  // Mobile browsers may drop :active during a long press. Track the physical
  // press separately from loading the second photo, including single views.
  function bindPressGlow(doc, win) {
    let held, pointer;
    const clear = () => {
      held?.classList.remove('holding');
      held = pointer = null;
    };
    doc.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' || e.isPrimary === false) return;
      clear();
      const control = e.target.closest('.card, #zoom, .previewCue');
      if (!control) return;
      held = control.closest('.card, .media');
      pointer = e.pointerId;
      held.classList.add('holding');
    }, {passive:true});
    for (const event of ['pointerup','pointercancel','lostpointercapture']) {
      doc.addEventListener(event, e => {
        if (e.pointerId === pointer) clear();
      }, true);
    }
    win.addEventListener('blur', clear);
    doc.addEventListener('visibilitychange', clear);
  }

  // Keep the hit area fixed while the two photos turn. A late load must never
  // reveal the second image after the pointer has left.
  function bindPreview(target, photo, card = false) {
    const other = photo.querySelector('[data-alternate]');
    if (!other) return;
    let requested = false;
    const sync = () => {
      photo.classList.toggle('previewing', requested && other.complete && other.naturalWidth > 0);
    };
    const show = () => {
      requested = true;
      if (!other.src) other.src = other.dataset.alternate;
      sync();
    };
    const reset = () => {
      requested = false;
      sync();
    };
    other.addEventListener('load', sync);
    other.addEventListener('error', reset);
    target.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse' || (e.pointerType === 'pen' && !e.buttons)) show();
    });
    target.addEventListener('pointerleave', reset);
    target.addEventListener('pointercancel', reset);
    if (card) return;
    target.addEventListener('lostpointercapture', reset);
    target.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse') show();
    });
    target.addEventListener('pointerup', e => {
      if (e.pointerType !== 'mouse') reset();
    });
    target.addEventListener('focus', () => {
      if (target.matches(':focus-visible')) show();
    });
    target.addEventListener('blur', reset);
    // The open product has just one alternate image. Warm it for instant preview.
    other.src = other.dataset.alternate;
  }

  if (typeof module === 'object' && module.exports) {
    module.exports = { items, colours, languages, enquiry, categories, stockList, listedItems, alternateView, bindPreview, bindPressGlow };
    return;
  }

  const $ = selector => document.querySelector(selector);
  const dialog = $('dialog');
  const popUp = AnaCooShang.isActive(AnacooVacationRules.businessDay(new Date()));
  const saved = new Set();
  let unavailable = new Set();
  let loadingStock = false;
  let lang = 'en';
  let filter = 'cheongsam';
  let colour = 'all';
  try {
    const pref = localStorage.getItem('anacoo-lang');
    if (languages.includes(pref)) lang = pref;
    const ids = JSON.parse(localStorage.getItem('anacoo-shang-saved'));
    if (Array.isArray(ids)) items.forEach(item => { if (ids.includes(item.id)) saved.add(item.id); });
  } catch (_) { /* Storage is optional. */ }
  const tr = (...copy) => copy[languages.indexOf(lang)];
  const all = () => tr('All pieces','全部款式','Semua');
  const savedLabel = () => tr('Saved','已收藏','Disimpan');
  const ref = item => tr(...categories[item.category]) + ' · ' + item.id.toUpperCase();
  const src = (id, small = false) => '/assets/shang/looks/' + id + (small ? '-small' : '') + '.png' + (['02','13','15','16'].includes(id) ? '?v=2' : '');
  const soldLabel = () => tr('Sold out','已售罄','Habis dijual');
  const reference = () => tr('Images are for reference only.','图片仅供参考。','Gambar untuk rujukan sahaja.');
  const limited = () => tr('Limited sizes and colours available.','尺码和颜色有限。','Pilihan saiz dan warna terhad.');
  function photo(item, full = false) {
    const [front, other] = item.photos;
    const view = alternateView(item);
    const fullLength = item.category === 'cheongsam' || item.category === 'dress';
    return `<span class="photo${fullLength ? ' full-length' : ''}${view ? ' paired preview-' + view : ''}">
      <span class="face"><img data-view="${front}" src="${src(front, !full)}" alt="${tr(...item.colour)} · ${tr(...item.name)}"
        ${full ? '' : 'loading="lazy"'} decoding="async"></span>
      ${view ? `<span class="face alternate" aria-hidden="true"><img data-view="${other}" data-alternate="${src(other)}" alt="" decoding="async"></span>` : ''}
    </span>`;
  }

  function previewCue(item) {
    const view = alternateView(item);
    if (!view) return '';
    const detail = view === 'detail';
    const hover = detail ? tr('Hover for detail','悬停查看细节','Layang untuk butiran') : tr('Hover for back view','悬停查看背面','Layang untuk lihat belakang');
    const hold = detail ? tr('Hold for detail','按住查看细节','Tekan lama untuk butiran') : tr('Hold for back view','按住查看背面','Tekan lama untuk lihat belakang');
    const label = detail ? tr('Detail','细节','Butiran') : tr('Back view','背面','Pandangan belakang');
    return `<span class="previewCue" tabindex="0" role="img" aria-label="${tr(...item.name)} · ${label}">
      <svg viewBox="0 0 24 24" aria-hidden="true">${detail
        ? '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/><circle cx="12" cy="12" r="4"/>'
        : '<path d="M8 17c-4-.6-6-2.5-6-5 0-3 4-5.5 10-5.5S22 9 22 12s-4 5.5-10 5.5m3.5-3.5L12 17.5l3.5 3.5"/>'}</svg>
      <span class="hoverText">${hover}</span><span class="holdText">${hold}</span>
    </span>`;
  }

  function translate() {
    document.documentElement.lang = lang;
    $('#language').value = lang;
    $('.brand').setAttribute('aria-label',tr('Back to AnaCoo','返回 AnaCoo','Kembali ke AnaCoo'));
    if (!popUp) $('.brand').href = '/';
    $('#saved span').textContent = savedLabel();
    $('.intro .eyebrow').textContent = popUp ? tr('Lunar New Year · 2027','农历新年 · 2027','Tahun Baharu Cina · 2027') : 'AnaCoo × 裳 SHANG';
    $('nav').setAttribute('aria-label',tr('Shop by category','按类别筛选','Pilih kategori'));
    $('.grid').setAttribute('aria-label',tr('Garments','服饰','Pakaian'));
    $('.close').setAttribute('aria-label',tr('Close','关闭','Tutup'));
    $('footer a').textContent = tr('← AnaCoo alterations','← AnaCoo 衣物修改','← Khidmat ubah suai AnaCoo');
    if (popUp) {
      const venue = tr('TANGS at VivoCity','怡丰城 TANGS','TANGS di VivoCity');
      const dates = tr('29 Dec 2026 – 18 Feb 2027','2026年12月29日至2027年2月18日','29 Dis 2026 – 18 Feb 2027');
      $('.strip').innerHTML = venue + '<span>✧</span>' + dates;
      $('.visit h2').textContent = tr('Visit 裳 SHANG at TANGS, VivoCity','欢迎莅临裳 SHANG · 怡丰城 TANGS','Kunjungi 裳 SHANG di TANGS, VivoCity');
      $('.visit p').textContent = dates;
      $('.visit a').textContent = tr('Get directions','查看路线','Lihat arah');
      $('.strip').hidden = $('.visit').hidden = false;
    }
    render();
  }

  function render() {
    const showingSaved = filter === 'saved';
    $('#count').textContent = saved.size;
    $('#saved').setAttribute('aria-label', savedLabel() + ' (' + saved.size + ')');
    $('#saved').setAttribute('aria-pressed',showingSaved);
    $('h1').innerHTML = showingSaved ? tr('Saved <i>pieces</i>','我的收藏','Koleksi <i>disimpan</i>') : tr('The <i>Festive</i> Edit','新春精选','Koleksi <i>Perayaan</i>');
    $('.intro p').textContent = reference() + ' ' + limited();
    const filters = Object.entries(categories).map(([key,names]) => [key,tr(...names)]);
    filters.push(['all', all()]);
    $('nav').innerHTML = Array.from(filters, ([key,title]) =>
      `<button data-filter="${key}" aria-pressed="${key === filter}">${title}</button>`).join('');
    const choices = listedItems(filter, saved, unavailable);
    const families = new Set(choices.map(item => item.family));
    if (!families.has(colour)) colour = 'all';
    const picker = $('#colour');
    picker.parentElement.hidden = families.size < 2;
    picker.setAttribute('aria-label', tr('Filter by colour','按颜色筛选','Tapis mengikut warna'));
    const options = [['all',tr('All colours','全部颜色','Semua warna')], ...Object.entries(colours)
      .filter(([key]) => families.has(key)).map(([key,names]) => [key,tr(...names)])];
    picker.innerHTML = options.map(([key,label]) => `<option value="${key}">${label}</option>`).join('');
    picker.value = colour;
    picker.parentElement.dataset.colour = colour;
    const visible = listedItems(filter, saved, unavailable, colour);
    $('.grid').innerHTML = visible.map(item => `<article>
      <button class="card" data-open="${item.id}" aria-haspopup="dialog">
        <span class="productView">${photo(item)}${unavailable.has(item.id) ? '<span class="sold">' + soldLabel() + '</span>' : ''}</span>
        <span class="eyebrow">${ref(item)}</span>
        <span class="title">${tr(...item.name)}</span>
        <span class="hint">${tr(...item.colour)} <b aria-hidden="true">→</b></span>
      </button>
      <button class="heart" data-save="${item.id}" aria-label="${tr('Save','收藏','Simpan')} ${tr(...item.name)}" aria-pressed="${saved.has(item.id)}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#heart"/></svg>
      </button>
    </article>`).join('') || `<div class="empty">${tr('Tap a heart to save a piece here.','轻触爱心收藏喜欢的款式。','Tekan ikon hati untuk menyimpan pilihan.')}<br>
      <button data-filter="all">${all()}</button></div>`;
    for (const image of $('.grid').querySelectorAll('.paired')) bindPreview(image, image, true);
  }

  function showPiece() {
    const item = items.find(entry => '#' + entry.id === location.hash);
    if (!item) { if (dialog.open) dialog.close(); return; }
    const soldOut = unavailable.has(item.id);
    $('.detail').innerHTML = `<div class="media">
      <button aria-label="${tr('Zoom garment detail','放大细节','Zum butiran pakaian')}" aria-pressed="false" id="zoom">
        ${photo(item, true)}
        <span class="zoomicon"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M6 10h8"/><path class="vertical" d="M10 6v8"/></svg></span>
      </button>
      ${previewCue(item)}
      </div>
      <div class="info"><div class="eyebrow">${ref(item)}</div>
      <h2 id="name">${tr(...item.name)}</h2>
      <div>${tr(...item.colour)} · ${soldOut ? '<strong>' + soldLabel() + '</strong>' : tr('Price on request','询价','Tanya harga')}</div>
      <p class="story">${soldOut ? tr('This style has sold out. Ask us about similar pieces.', '此款已售罄。欢迎咨询相似款式。', 'Rekaan ini sudah habis dijual. Tanya kami tentang rekaan serupa.') : limited()}</p>
      <span class="fine">${reference()}</span>
      <div class="enquiry">
        ${soldOut ? '' : '<label><input type="checkbox" id="alter">' + tr('Ask about alterations too','同时咨询衣物修改','Tanya juga tentang ubah suai') + '</label>'}
        <a class="cta" target="_blank" rel="noopener noreferrer">${soldOut ? tr('Ask about similar styles on WhatsApp','通过 WhatsApp 咨询相似款式','Tanya rekaan serupa di WhatsApp') : tr('Enquire on WhatsApp','通过 WhatsApp 咨询','Tanya melalui WhatsApp')} →</a>
      </div>
      <span class="fine">${tr('Review your message in WhatsApp before sending.','您可在 WhatsApp 确认内容后再发送。','Semak mesej di WhatsApp sebelum menghantar.')}</span></div>`;
    const update = () => {
      $('.cta').href = enquiry(item, lang, $('#alter')?.checked, soldOut);
    };
    $('#zoom').onclick = e => e.currentTarget.setAttribute('aria-pressed',$('#zoom .photo').classList.toggle('zoom'));
    if (alternateView(item)) bindPreview($('.previewCue'), $('#zoom .photo'));
    if (!soldOut) $('#alter').onchange = update;
    update();
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  // Recheck when a customer returns from WhatsApp or restores a cached page.
  async function refreshStock() {
    if (loadingStock) return;
    loadingStock = true;
    try {
      const response = await fetch('/assets/shang/sold-out.json', {cache:'no-store'});
      if (!response.ok) return;
      const next = stockList(await response.json());
      if (next.size === unavailable.size && [...next].every(id => unavailable.has(id))) return;
      const openId = location.hash.slice(1);
      const changed = unavailable.has(openId) !== next.has(openId);
      unavailable = next;
      render();
      if (dialog.open && changed) showPiece();
    } catch (_) {
      // Keep the last known list. No enquiry implies a reservation.
    } finally {
      loadingStock = false;
    }
  }
  window.addEventListener('pageshow', event => { if (event.persisted) refreshStock(); });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refreshStock();
  });

  $('#colour').onchange = e => {
    colour = e.target.value;
    render();
  };
  $('#language').onchange = e => {
    lang = e.target.value;
    try { localStorage.setItem('anacoo-lang',lang); } catch (_) {}
    translate();
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'saved' || b.dataset.filter === 'all') colour = 'all';
    if (b.id === 'saved') filter = filter === 'saved' ? 'all' : 'saved';
    else if (b.dataset.filter) filter = b.dataset.filter;
    else if (b.dataset.save) {
      const id = b.dataset.save;
      if (saved.has(id)) saved.delete(id);
      else saved.add(id);
      try { localStorage.setItem('anacoo-shang-saved', JSON.stringify([...saved])); } catch (_) {}
    } else if (b.dataset.open) {
      location.hash = b.dataset.open;
      return;
    } else return;
    render();
    if (b.dataset.save) ($('[data-save="' + b.dataset.save + '"]') || $('#saved')).focus({preventScroll:true});
    if (b.dataset.filter) $('nav [aria-pressed=true]').focus({preventScroll:true});
  });
  $('.close').onclick = () => dialog.close();
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
  dialog.onclose = () => {
    if (location.hash && !dialog.open) history.replaceState(null, '', location.pathname + location.search);
  };
  window.addEventListener('hashchange', showPiece);
  bindPressGlow(document, window);
  refreshStock();
  translate();
  showPiece();
})();

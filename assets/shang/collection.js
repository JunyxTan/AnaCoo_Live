(function () {
  'use strict';

  // Each translated field is ordered English, Chinese, Malay.
  // SH numbers are AnaCoo photo references, independent of supplier SKUs.
  const categories = {
    vest: ['Vests', '马甲', 'Ves'],
    top: ['Tops', '上衣', 'Baju'],
    jacket: ['Long Sleeve', '长袖', 'Lengan Panjang']
  };
  const items = [
    {"id": "sh15", "category": "vest", "photos": ["15", "16"], "name": ["Floral Scallop Vest", "花卉波边马甲", "Ves Bunga Beralun"], "colour": ["Lavender", "薰衣草紫", "Ungu lembut"]},
    {"id": "sh32", "category": "jacket", "photos": ["32"], "name": ["Golden Leaf Jacket", "金叶盘扣外套", "Jaket Daun Emas"], "colour": ["Ruby red", "宝石红", "Merah delima"]},
    {"id": "sh27", "category": "vest", "photos": ["27", "28"], "name": ["Woodland Waistcoat", "林间马甲", "Ves Rimba"], "colour": ["Midnight blue", "深蓝色", "Biru tua"]},
    {"id": "sh34", "category": "top", "photos": ["34", "35"], "name": ["Floral Yoke Blouse", "花卉圆领上衣", "Blaus Kolar Bunga"], "colour": ["Emerald", "祖母绿", "Hijau zamrud"]},
    {"id": "sh36", "category": "top", "photos": ["36", "37"], "name": ["Garden Border Top", "花朵饰边上衣", "Baju Bunga Bertepi"], "colour": ["Ivory", "象牙白", "Gading"]},
    {"id": "sh01", "category": "vest", "photos": ["01", "02"], "name": ["Medallion Waistcoat", "团花马甲", "Ves Medali"], "colour": ["Mulberry", "桑紫色", "Ungu beri"]},
    {"id": "sh08", "category": "jacket", "photos": ["08", "09"], "name": ["Crimson Collar Jacket", "绛红翻领外套", "Jaket Berkolar Merah"], "colour": ["Scarlet", "朱红色", "Merah terang"]},
    {"id": "sh40", "category": "vest", "photos": ["40", "41"], "name": ["Butterfly Garden Vest", "花蝶波边马甲", "Ves Taman Rama-rama"], "colour": ["Mint green", "薄荷绿", "Hijau pudina"]},
    {"id": "sh13", "category": "jacket", "photos": ["13"], "name": ["Medallion Cuff Jacket", "团花拼袖外套", "Jaket Medali Lengan Emas"], "colour": ["Silver blue & gold", "银蓝配金", "Biru perak dan emas"]},
    {"id": "sh04", "category": "vest", "photos": ["04", "05"], "name": ["Floral Vine Vest", "藤花马甲", "Ves Sulur Bunga"], "colour": ["Pearl white", "珍珠白", "Putih mutiara"]},
    {"id": "sh11", "category": "jacket", "photos": ["11", "12"], "name": ["Garden Hooded Jacket", "花园连帽外套", "Jaket Bunga Bertudung"], "colour": ["Coral pink", "珊瑚粉", "Merah jambu karang"]},
    {"id": "sh49", "category": "vest", "photos": ["49", "50"], "name": ["Panda & Bamboo Vest", "熊猫竹叶马甲", "Ves Panda dan Buluh"], "colour": ["Cream", "奶油白", "Krim"]},
    {"id": "sh26", "category": "top", "photos": ["26"], "name": ["Golden Butterfly Top", "金蝶斜襟上衣", "Baju Rama-rama Emas"], "colour": ["Sunflower yellow", "向日葵黄", "Kuning terang"]},
    {"id": "sh03", "category": "vest", "photos": ["03"], "name": ["Mandala Waistcoat", "团纹立领马甲", "Ves Mandala"], "colour": ["Plum", "梅紫色", "Ungu plum"]},
    {"id": "sh33", "category": "jacket", "photos": ["33"], "name": ["Peacock Bloom Jacket", "孔雀花卉外套", "Jaket Merak Berbunga"], "colour": ["Black", "黑色", "Hitam"]},
    {"id": "sh06", "category": "top", "photos": ["06"], "name": ["Copper Blossom Blouse", "铜色花卉上衣", "Blaus Bunga Tembaga"], "colour": ["Rose copper", "玫瑰铜", "Tembaga mawar"]},
    {"id": "sh46", "category": "vest", "photos": ["46", "47"], "name": ["Red Trim Scallop Vest", "红边波浪马甲", "Ves Beralun Tepi Merah"], "colour": ["Rose & red", "玫瑰红拼深红", "Merah mawar"]},
    {"id": "sh21", "category": "top", "photos": ["21"], "name": ["Mandarin Collar Top", "立领盘扣上衣", "Baju Kolar Mandarin"], "colour": ["Deep teal", "深青色", "Hijau kebiruan"]},
    {"id": "sh14", "category": "jacket", "photos": ["14"], "name": ["Red Blossom Cuff Jacket", "红花袖口外套", "Jaket Bunga Merah"], "colour": ["White", "白色", "Putih"]},
    {"id": "sh38", "category": "top", "photos": ["38", "39"], "name": ["Golden Bloom Top", "金花无袖上衣", "Baju Bunga Emas"], "colour": ["Champagne", "香槟金", "Emas champagne"]},
    {"id": "sh51", "category": "vest", "photos": ["51", "52"], "name": ["Blossom Button Vest", "花卉红扣马甲", "Ves Bunga Butang Merah"], "colour": ["Navy", "藏蓝色", "Biru navy"]},
    {"id": "sh25", "category": "top", "photos": ["25"], "name": ["Blush Mandarin Blouse", "粉色立领上衣", "Blaus Kolar Mandarin"], "colour": ["Blush pink", "浅粉色", "Merah jambu muda"]},
    {"id": "sh17", "category": "top", "photos": ["17"], "name": ["Turquoise Motif Shirt", "蓝色翻领衬衫", "Kemeja Bermotif"], "colour": ["Turquoise", "孔雀蓝", "Biru firus"]},
    {"id": "sh31", "category": "vest", "photos": ["31"], "name": ["Mosaic Waistcoat", "几何团花马甲", "Ves Mozek"], "colour": ["Red & gold", "红金色", "Merah dan emas"]},
    {"id": "sh42", "category": "vest", "photos": ["42", "43"], "name": ["Pastel Landscape Vest", "山水花卉马甲", "Ves Landskap Pastel"], "colour": ["Blush & sky blue", "粉色拼天蓝", "Merah jambu dan biru muda"]},
    {"id": "sh10", "category": "jacket", "photos": ["10"], "name": ["Contrast Piping Jacket", "撞色滚边外套", "Jaket Tepi Kontras"], "colour": ["Bright red", "正红色", "Merah terang"]},
    {"id": "sh19", "category": "vest", "photos": ["19"], "name": ["Red Knot Waistcoat", "红结马甲", "Ves Simpulan Merah"], "colour": ["Charcoal", "炭灰色", "Kelabu arang"]},
    {"id": "sh07", "category": "top", "photos": ["07"], "name": ["Golden Blossom Blouse", "金色小花上衣", "Blaus Bunga Kuning"], "colour": ["Mustard", "芥末黄", "Kuning sawi"]},
    {"id": "sh23", "category": "top", "photos": ["23"], "name": ["Trailing Vine Top", "藤蔓斜襟上衣", "Baju Sulur Bunga"], "colour": ["Ochre & blue", "赭黄配蓝", "Kuning tua dan biru"]},
    {"id": "sh44", "category": "vest", "photos": ["44", "45"], "name": ["Gilded Floral Vest", "金边花卉马甲", "Ves Bunga Tepi Emas"], "colour": ["Yellow & ivory", "黄色拼象牙白", "Kuning dan gading"]},
    {"id": "sh48", "category": "top", "photos": ["48"], "name": ["Ruffle Collar Blouse", "荷叶领上衣", "Blaus Kolar Beropol"], "colour": ["Ivory", "象牙白", "Gading"]},
    {"id": "sh29", "category": "vest", "photos": ["29"], "name": ["Contrast Border Vest", "彩边斜襟马甲", "Ves Tepi Berwarna"], "colour": ["Forest green", "森林绿", "Hijau hutan"]},
    {"id": "sh18", "category": "vest", "photos": ["18"], "name": ["Ruby Knot Waistcoat", "红色盘扣马甲", "Ves Simpulan Delima"], "colour": ["Wine red", "酒红色", "Merah wain"]},
    {"id": "sh22", "category": "top", "photos": ["22"], "name": ["Butterfly Top", "蝴蝶纹上衣", "Baju Rama-rama"], "colour": ["Black & teal", "黑色配青绿", "Hitam dan hijau"]},
    {"id": "sh30", "category": "vest", "photos": ["30"], "name": ["Gilt Pattern Vest", "金纹圆领马甲", "Ves Corak Emas"], "colour": ["Lilac & gold", "淡紫配金", "Ungu dan emas"]},
    {"id": "sh20", "category": "top", "photos": ["20"], "name": ["Diamond Check Top", "菱格短袖上衣", "Baju Corak Berlian"], "colour": ["Green & black", "绿黑色", "Hijau dan hitam"]},
    {"id": "sh24", "category": "top", "photos": ["24"], "name": ["Amber Medallion Top", "团花立领上衣", "Baju Medali Jingga"], "colour": ["Burnt orange", "橙棕色", "Jingga gelap"]}
  ];
  const languages = ['en', 'zh', 'ms'];
  // Stock is shared by all languages and all views of a style. Unlisted styles
  // are enquiry-only, never confirmed in stock.
  function stockList(codes) {
    if (!Array.isArray(codes)) throw new Error('Expected an array of SH references');
    return new Set(codes.map(code => String(code).trim().toLowerCase()));
  }

  function listedItems(filter, saved, unavailable) {
    return items.filter(item => filter === 'all' || filter === item.category ||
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
  if (typeof module === 'object' && module.exports) {
    module.exports = { items, languages, enquiry, categories, stockList, listedItems };
    return;
  }

  const $ = selector => document.querySelector(selector);
  const dialog = $('dialog');
  const popUp = AnaCooShang.isActive(AnacooVacationRules.businessDay(new Date()));
  const saved = new Set();
  let unavailable = new Set();
  let loadingStock = false;
  let lang = 'en';
  let filter = 'all';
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
  const photo = (item, full = false) => `<span class="photo">
    <img data-view="${item.photos[0]}" src="${src(item.photos[0], !full)}" alt="${tr(...item.colour)} · ${tr(...item.name)}"
      ${full ? '' : 'loading="lazy"'} decoding="async">
  </span>`;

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
      $('.visit .eyebrow').textContent = tr('The pop-up booth','快闪专柜','Gerai pop-up');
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
    const filters = [['all',all()], ...Object.entries(categories).map(([key,names]) => [key,tr(...names)])];
    $('nav').innerHTML = Array.from(filters, ([key,title]) =>
      `<button data-filter="${key}" aria-pressed="${key === filter}">${title}</button>`).join('');
    const visible = listedItems(filter, saved, unavailable);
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
      ${item.photos.length > 1 ? `<div class="gallery">
        ${item.photos.map((id,i) => `<button data-shot="${i}" aria-pressed="${i === 0}">${i === 0 ? tr('Front','正面','Depan') : id === '37' ? tr('Detail','细节','Butiran') : tr('Back','背面','Belakang')}</button>`).join('')}
      </div>` : ''}
      </div>
      <div class="info"><div class="eyebrow">${ref(item)}</div>
      <h2 id="name">${tr(...item.name)}</h2>
      <div>${tr(...item.colour)} · ${soldOut ? '<strong>' + soldLabel() + '</strong>' : tr('Price on request','询价','Tanya harga')}</div>
      <p class="story">${soldOut ? tr('This style has sold out. Ask us about similar pieces.', '此款已售罄。欢迎咨询相似款式。', 'Rekaan ini sudah habis dijual. Tanya kami tentang rekaan serupa.') : limited()}</p>
      <span class="fine">${reference()} ${tr('AI retouching may affect colours and fine details.','图片经 AI 修饰，颜色和细节请以实物为准。','Suntingan AI boleh mempengaruhi warna dan butiran halus.')}</span>
      <div class="enquiry">
        ${soldOut ? '' : '<label><input type="checkbox" id="alter">' + tr('Ask about alterations too','同时咨询衣物修改','Tanya juga tentang ubah suai') + '</label>'}
        <a class="cta" target="_blank" rel="noopener noreferrer">${soldOut ? tr('Ask about similar styles on WhatsApp','通过 WhatsApp 咨询相似款式','Tanya rekaan serupa di WhatsApp') : tr('Enquire on WhatsApp','通过 WhatsApp 咨询','Tanya melalui WhatsApp')} →</a>
      </div>
      <span class="fine">${tr('Review your message in WhatsApp before sending.','您可在 WhatsApp 确认内容后再发送。','Semak mesej di WhatsApp sebelum menghantar.')}</span></div>`;
    const update = () => {
      $('.cta').href = enquiry(item, lang, $('#alter')?.checked, soldOut);
    };
    $('#zoom').onclick = e => e.currentTarget.setAttribute('aria-pressed',$('#zoom .photo').classList.toggle('zoom'));
    const gallery = $('.gallery');
    if (gallery) gallery.onclick = e => {
      if (!e.target.matches('button')) return;
      for (const b of gallery.children) b.setAttribute('aria-pressed', b === e.target);
      const img = $('#zoom img');
      img.dataset.view = item.photos[e.target.dataset.shot];
      img.src = src(img.dataset.view);
      img.alt = tr(...item.name) + ' · ' + e.target.textContent;
      $('#zoom').setAttribute('aria-pressed', 'false');
      $('#zoom .photo').classList.remove('zoom');
    };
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

  $('#language').onchange = e => {
    lang = e.target.value;
    try { localStorage.setItem('anacoo-lang',lang); } catch (_) {}
    translate();
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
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
  refreshStock();
  translate();
  showPiece();
})();

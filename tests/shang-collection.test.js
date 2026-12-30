const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {items, languages, enquiry, categories, stockList, listedItems} = require('../assets/shang/collection.js');

test('All garment references are distinct, translated and available locally', () => {
  assert.equal(new Set(items.flatMap(item => item.photos)).size, 78);
  assert.equal(new Set(items.map(item => item.id)).size, items.length);
  for (const item of items) {
    for (const photo of [...item.photos, item.photos[0] + '-small']) assert.ok(fs.existsSync(path.join(__dirname,'../assets/shang/looks',photo + '.png')));
    for (const field of [item.name, categories[item.category], item.colour]) {
      assert.equal(field.length, languages.length);
      assert.ok(field.every(s => s.trim()));
    }
  }
});

test('WhatsApp asks for available options without preselecting a size', () => {
  const source = fs.readFileSync(path.join(__dirname, '../assets/shang/collection.js'), 'utf8');
  assert.doesNotMatch(source,/data-size=|Preferred size|Saiz pilihan|意向尺码/);
  assert.match(source,/Images are for reference only/);
  assert.match(source,/Limited sizes and colours available/);
  for (const item of items) languages.forEach((lang, index) => {
    const url = new URL(enquiry(item, lang, true, false));
    assert.equal(url.origin + url.pathname, 'https://wa.me/6587857890');
    const text = url.searchParams.get('text');
    for (const part of [item.name[index], item.id.toUpperCase(), item.colour[index],
      'https://anacoo.com/shang/#' + item.id, ['alterations','修改','ubah suai'][index],
      ['sizes and colours','尺码和颜色','saiz dan warna'][index]]) {
      assert.ok(text.includes(part), part);
    }
    const normal = new URL(enquiry(item, lang, false, false)).searchParams.get('text');
    assert.doesNotMatch(normal,/XL|alterations|修改|ubah suai|undefined/);
    const similar = new URL(enquiry(item, lang, true, true)).searchParams.get('text');
    assert.ok(similar.includes(['similar SHANG styles','类似款式','rekaan SHANG yang serupa'][index]));
    assert.doesNotMatch(similar,/price|价格|harga|alterations|修改|ubah suai/);
  });
});

test('Sold-out styles sort last in all, filtered and saved views, and can be restored', () => {
  const [first, second] = items;
  const saved = new Set([first.id, second.id]);
  const sold = stockList([' ' + first.id.toUpperCase() + ' ',first.id]);
  assert.equal(sold.size,1);
  assert.equal(listedItems('all',saved,sold).at(-1),first);
  assert.equal(listedItems(first.category,saved,sold).at(-1),first);
  assert.deepEqual(listedItems('saved',saved,sold),[second,first]);
  assert.deepEqual(listedItems('saved',saved,stockList([])),[first,second]);
  assert.throws(() => stockList(null));
});

test('The published stock list only includes known style codes', () => {
  const codes = require('../assets/shang/sold-out.json');
  const sold = stockList(codes);
  assert.equal(sold.size,codes.length);
  for (const id of sold) assert.ok(items.some(item => item.id === id),id);
});

test('Both campaign entry points open the collection', () => {
  const campaign = fs.readFileSync(path.join(__dirname, '../assets/shang/campaign.js'), 'utf8');
  assert.equal((campaign.match(/href="\/shang\/"/g) || []).length, 2);
  assert.ok(fs.existsSync(path.join(__dirname, '../shang/index.html')));
});

const {alternateView, bindPreview} = require('../assets/shang/collection.js');

test('Only true front/back pairs turn and SH36 previews a close-up', () => {
  for (const item of items) {
    const view = alternateView(item);
    if (item.id === 'sh36') assert.equal(view, 'detail');
    else assert.equal(view, item.photos.length > 1 ? 'back' : null);
  }
  const js = fs.readFileSync(path.join(__dirname, '../assets/shang/collection.js'), 'utf8');
  assert.doesNotMatch(js, /data-shot|class="gallery"/);
});

function previewFixture(card = false) {
  const target = new EventTarget();
  target.matches = () => true;
  const other = Object.assign(new EventTarget(), {dataset:{alternate:'back.png'}, complete:false, naturalWidth:0});
  let previewing = false;
  const photo = {querySelector: () => other, classList:{toggle(name, on) {
    assert.equal(name,'previewing');
    previewing = on;
  }}};
  bindPreview(target, photo, card);
  return {
    other,
    enter(type, pointerType = 'mouse') {
      target.dispatchEvent(Object.assign(new Event(type), {pointerType}));
    },
    load() {
      other.complete = true;
      other.naturalWidth = 520;
      other.dispatchEvent(new Event('load'));
    },
    showing: () => previewing
  };
}

test('Card loads on demand and a late image cannot flip a card after exit', () => {
  const p = previewFixture(true);
  p.enter('pointerenter','touch');
  assert.equal(p.other.src, undefined);
  p.enter('pointerenter');
  assert.equal(p.other.src, 'back.png');
  assert.equal(p.showing(), false);
  p.enter('pointerleave');
  p.load();
  assert.equal(p.showing(), false);
  p.enter('pointerenter');
  assert.equal(p.showing(), true);
  p.enter('pointerleave');
  assert.equal(p.showing(), false);
});

test('Product preview returns on mouse exit, touch release, cancellation or keyboard blur', () => {
  const p = previewFixture();
  p.load();
  for (const [start, end, device] of [['pointerenter','pointerleave','mouse'],
    ['pointerdown','pointerup','touch'], ['pointerdown','pointercancel','touch'], ['focus','blur']]) {
    p.enter(start,device);
    assert.equal(p.showing(),true);
    p.enter(end,device);
    assert.equal(p.showing(),false);
  }
});

test('SHANG visit information omits booth wording in all languages', () => {
  for (const file of ['campaign.js','collection.js']) {
    const js = fs.readFileSync(path.join(__dirname,'../assets/shang',file),'utf8');
    assert.doesNotMatch(js,/pop[- ]up booth|快闪专柜|gerai pop-up/i);
    assert.match(js,/TANGS at VivoCity/);
    assert.match(js,/29 Dec 2026 – 18 Feb 2027/);
  }
});

test('Colour families group all pieces and combine with category, saved and stock filters', () => {
  const {colours} = require('../assets/shang/collection.js');
  const groups = Object.keys(colours);
  const all = groups.flatMap(key => listedItems('all',new Set(),new Set(),key));
  assert.deepEqual(all,items);
  assert.equal(all.length,63);
  for (const family of groups) {
    assert.equal(colours[family].length,languages.length);
    assert.ok(items.some(item => item.family === family));
  }
  const reds = listedItems('longSleeve',new Set(),stockList(['SH32']),'red');
  assert.deepEqual(reds.map(item => item.id),['sh08','sh10','sh32']);
  const saved = new Set(['sh15','sh04','sh36']);
  assert.deepEqual(listedItems('saved',saved,new Set(),'purple').map(i=>i.id),['sh15']);
});

test('SHANG product names, feature and customer enquiries use the updated wording', () => {
  const removed = /\bjackets?\b|\bjaket\b|外套|\bAI\b/i;
  for (const file of ['campaign.js','collection.js']) {
    assert.doesNotMatch(fs.readFileSync(path.join(__dirname,'../assets/shang',file),'utf8'),removed);
  }
  for (const item of items) for (const lang of languages) {
    assert.doesNotMatch(decodeURIComponent(enquiry(item,lang,false,false)),removed);
  }
});

test('Touch glow lasts until the same pointer releases, scrolls or loses capture', () => {
  const {bindPressGlow} = require('../assets/shang/collection.js');
  const doc = new EventTarget(), win = new EventTarget();
  let active = false;
  const control = {classList:{
    add: key => { active = key === 'holding'; },
    remove: key => { if (key === 'holding') active = false; }
  }};
  control.closest = () => control;
  doc.closest = () => control;
  const fire = (type, pointerId=1, pointerType='touch') =>
    doc.dispatchEvent(Object.assign(new Event(type), {pointerType, pointerId}));
  bindPressGlow(doc, win);
  fire('pointerdown',1,'mouse');
  assert.equal(active,false);
  for (const end of ['pointerup','pointercancel','lostpointercapture','visibilitychange','blur']) {
    fire('pointerdown');
    assert.equal(active,true);
    fire('pointerup',2);
    assert.equal(active,true);
    if (end === 'blur') win.dispatchEvent(new Event('blur'));
    else fire(end);
    assert.equal(active,false,end);
  }
  doc.closest = () => null;
  fire('pointerdown');
  assert.equal(active,false);
});

test('Losing pointer capture during a touch also exits the alternate photo', () => {
  const p = previewFixture();
  p.load();
  p.enter('pointerdown','touch');
  assert.equal(p.showing(),true);
  p.enter('lostpointercapture','touch');
  assert.equal(p.showing(),false);
});

test('Single-photo styles have unique references and the correct category filters', () => {
  const newItems = items.filter(item => Number(item.id.slice(2)) >= 53);
  assert.equal(newItems.length, 26);
  for (const item of newItems) assert.deepEqual(item.photos, [item.id.slice(2)]);
  const filter = key => listedItems(key, new Set(), new Set());
  assert.equal(filter('cheongsam').length, 22);
  assert.deepEqual(filter('dress').map(item => item.id), ['sh68', 'sh61']);
  assert.ok(filter('vest').some(item => item.id === 'sh58'));
  assert.ok(filter('top').some(item => item.id === 'sh73'));
});

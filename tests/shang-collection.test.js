const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {items, languages, enquiry, categories, stockList, listedItems} = require('../assets/shang/collection.js');

test('All garment references are distinct, translated and available locally', () => {
  assert.equal(new Set(items.flatMap(item => item.photos)).size, 52);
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

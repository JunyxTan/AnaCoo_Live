const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {items, languages, enquiry, categories} = require('../assets/shang/collection.js');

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

test('Each translated enquiry carries the selected style, size, optional alteration and share link', () => {
  for (const item of items) languages.forEach((lang, index) => {
    const url = new URL(enquiry(item, lang, 'XL', true));
    assert.equal(url.origin + url.pathname, 'https://wa.me/6587857890');
    const text = url.searchParams.get('text');
    for (const part of [item.name[index], item.id.toUpperCase(), item.colour[index], 'XL',
      'https://anacoo.com/shang/#' + item.id, ['alterations','修改','ubah suai'][index]]) {
      assert.ok(text.includes(part), part);
    }
    const unsure = new URL(enquiry(item, lang, '', false)).searchParams.get('text');
    assert.doesNotMatch(unsure,/XL|alterations|修改|ubah suai|undefined/);
  });
});

test('Both campaign entry points open the collection', () => {
  const campaign = fs.readFileSync(path.join(__dirname, '../assets/shang/campaign.js'), 'utf8');
  assert.equal((campaign.match(/href="\/shang\/"/g) || []).length, 2);
  assert.ok(fs.existsSync(path.join(__dirname, '../shang/index.html')));
});

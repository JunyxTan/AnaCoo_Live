const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const rules = require("../assets/vacation-rules.js");

test("old October holiday stays blocked but Singapore appointments stay available", () => {
  for(let d=3; d<=10; d++) assert.equal(rules.isUnavailableDate("2026-10-" + String(d).padStart(2,"0")), true);
  assert.equal(rules.SHOP_TIME_ZONE,"Asia/Singapore");
  assert.equal(rules.isUnavailableDate("2026-10-11"),false);
  assert.equal(rules.isUnavailableDate("2026-11-30"),false);
  assert.equal(rules.isUnavailableDate("2026-12-01"),false);
  assert.equal(rules.isUnavailableDate("2027-01-01"),false);
  assert.equal(rules.nextBookableDay("2026-10-08"),"2026-10-11");
  assert.equal(rules.nextBookableDay("2026-12-01"),"2026-12-01");
});

test("relocation announcement follows the Singapore time zone and dismissal", () => {
  assert.equal(rules.businessDay(new Date("2026-10-31T15:59:59Z")),"2026-10-31");
  assert.equal(rules.businessDay(new Date("2026-10-31T16:00:00Z")),"2026-11-01");
  assert.equal(rules.shouldShowAnnouncement(new Date("2026-11-23T01:00:00Z"),false),true);
  assert.equal(rules.shouldShowAnnouncement(new Date("2026-11-23T01:00:00Z"),true),false);
});

test("website updates address, number, Google Maps, dates and Singapore-only pricing", () => {
  const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
  assert.match(html,/Blk 838 Yishun Street 81, Singapore 760838/);
  const mapQuery = encodeURIComponent("AnaCoo Tailor, Singapore");
  assert.ok(html.includes('href="https://maps.app.goo.gl/7mgkJyC14zxMSuup9"'));
  assert.ok(html.includes('src="https://www.google.com/maps?q=' + mapQuery + '&amp;z=17&amp;output=embed"'));
  assert.doesNotMatch(html, /Ang Mo Kio|560536|1\.3745%2C103\.8541|u8zYBiL8jD2Awq9P8/);
  assert.match(html,/https:\/\/wa\.me\/6587857890/);
  assert.match(html,/var WA = "6587857890"/);
  assert.match(html,/isUnavailableDate\(d\)/);
  assert.ok(html.includes('"anacoo-relocation-2026-dismissed"'));
  assert.ok(html.includes('"anacoo-lunar-shang-27-dismissed"'));
  assert.ok(html.includes('sessionStorage.setItem(noticeKey, "1")'));
  assert.match(html,/role="dialog" aria-modal="true"/);
  assert.doesNotMatch(html,/R&amp;F Princess Cove, Block A7-1, Johor Bahru/);
  assert.doesNotMatch(html,/60123608968|1\.4592273|1\.4590,103\.7679|LAST_JB_SERVICE_DAY/);
  assert.doesNotMatch(html,/>RM\d+/);
});

test("published Singapore alteration price list shows clear SGD guide rates", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const start = html.indexOf('<section id="pricing"');
  assert.ok(start >= 0, "pricing section should exist");
  const end = html.indexOf("</section>", start);
  const pricing = html.slice(start, end);
  assert.ok(pricing, "pricing section should exist");
  const [standard, jeans] = pricing.split('<h3 data-en="Jeans Alterations"');
  assert.ok(jeans, "separate Jeans price card should exist");
  const rowPrice = (section, label, price) => {
    const i = section.indexOf('data-en="' + label + '"');
    assert.ok(i >= 0, label + " should be listed");
    const row = section.slice(i, section.indexOf("</div></div>", i));
    assert.ok(row.includes('data-en="' + price + '"'), label + " should show " + price);
  };
  rowPrice(standard, "Shorten / Hemming", "S$8–S$10");
  rowPrice(standard, "Shorten (2 layers)", "S$12–S$15");
  rowPrice(standard, "Tapering (2 layers)", "S$12");
  rowPrice(standard, "Let out waist", "S$15");
  rowPrice(standard, "Replace zipper", "S$12–S$20");
  rowPrice(jeans, "Shorten / Hemming", "S$13");
  rowPrice(jeans, "Tapering", "S$8–S$10");
  rowPrice(jeans, "Take in waist", "S$13");
  rowPrice(jeans, "Let out waist", "S$20");
  rowPrice(jeans, "Repair hole", "S$5–S$10");
  assert.equal((pricing.match(/<div class="prow">/g) || []).length, 16);
  assert.doesNotMatch(pricing, /Quotes in SGD \(Singapore Dollars\)/);
});

test("SHANG announcement starts a day before the booth and ends after 18 February in Singapore", () => {
  const shang = require("../assets/shang/campaign.js");
  const active = date => shang.isActive(rules.businessDay(new Date(date)));
  assert.equal(active("2026-12-27T15:59:59Z"), false);
  assert.equal(active("2026-12-27T16:00:00Z"), true);
  assert.equal(active("2026-12-29T01:00:00Z"), true);
  assert.equal(active("2027-02-18T15:59:59Z"), true);
  assert.equal(active("2027-02-18T16:00:00Z"), false);
  assert.equal(rules.shouldShowAnnouncement(new Date("2027-02-18T16:00:00Z"), false), true);
});

test("SHANG feature and notice share the booth dates, directions and translated venue", () => {
  const js = fs.readFileSync(path.join(__dirname, "../assets/shang/campaign.js"), "utf8");
  for (const phrase of ["29 Dec 2026 – 18 Feb 2027", "2026年12月29日至2027年2月18日",
    "29 Dis 2026 – 18 Feb 2027", "TANGS at VivoCity", "怡丰城 TANGS", "TANGS di VivoCity",
    "query=TANGS%20VivoCity%20Singapore"]) {
    assert.ok(js.split(phrase).length >= 3, phrase);
  }
  assert.equal((js.match(/<details name="fabric"/g) || []).length, 3);
  assert.doesNotMatch(js, /AI illustration|Pratonton AI|AI (款式)?示意图/i);
});

test("All SHANG fabrics share the supplied Instagram Reel", () => {
  const js = fs.readFileSync(path.join(__dirname, "../assets/shang/campaign.js"), "utf8");
  const reel = "https://www.instagram.com/reel/DEWbgCQvG3F/?lqvp=M2h5ZWJvbWRqZjdq";
  assert.ok(js.includes('href="' + reel + '"'));
  assert.equal(js.split("instagram.com/").length - 1, 1);
  const switcher = js.slice(js.indexOf("function switchProduct("), js.indexOf("folds.forEach(el=>"));
  assert.ok(switcher.includes("img.alt"));
  assert.doesNotMatch(switcher, /href/);
});

test("Xiangyun silk leads the notice and opens with the waistcoat", () => {
  const js = fs.readFileSync(path.join(__dirname, "../assets/shang/campaign.js"), "utf8");
  const fabrics = [...js.matchAll(/<details name="fabric" data-look="(\d)"( open)?>\s*<summary><span\s+data-en="([^"]+)"/g)];
  assert.deepEqual(fabrics.map(m => [m[3], m[1], Boolean(m[2])]), [
    ["Xiangyun silk", "1", true], ["Mulberry silk", "0", false], ["Song brocade", "2", false]
  ]);
  for (const phrase of ["Discover Xiangyun silk, mulberry silk", "香云纱、桑蚕丝", "Kenali sutera Xiangyun, sutera mulberi",
    'class="silkArch" data-look="1"', 'alt="Burgundy embroidered Xiangyun silk waistcoat"']) {
    assert.ok(js.includes(phrase), phrase);
  }
});

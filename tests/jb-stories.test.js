const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = file => fs.readFileSync(require('node:path').join(__dirname,'..',file),'utf8');

test('JB excerpts sit between services and pricing with only individual ratings', () => {
  const html = read('index.html');
  const section = html.match(/<section id="jb-stories"[\s\S]*?<\/section>/)[0];
  assert.ok(html.indexOf('id="services"') < html.indexOf(section));
  assert.ok(html.indexOf(section) < html.indexOf('id="pricing"'));
  assert.match(section,/query_place_id=ChIJGwnWH_kT2jERy77h8aMowL8/);
  assert.doesNotMatch(section, /<button|summarised|[←→↗]/);
  assert.match(section, /class="jb-track" tabindex="0"/);
  assert.match(section, /id="jb-source" data-en="[^"]+" data-zh="[^"]+" data-ms="[^"]+"/);
  const cards = [...section.matchAll(/<article>([\s\S]*?)<\/article>/g)];
  assert.equal(cards.length,4);
  for (const [,card] of cards) {
    assert.match(card,/aria-label="5 \/ 5">★★★★★/);
    assert.match(card, /<blockquote lang="en">“[^”]+”<\/blockquote>/);
    assert.doesNotMatch(card, /data-en=/);
    assert.match(card,/Google Maps · Johor Bahru/);
    assert.doesNotMatch(card,/Singapore|新加坡|Singapura/);
  }
  assert.doesNotMatch(section.replace(/<article>[\s\S]*?<\/article>/g,''),/★|4\.8|\d+ reviews|aggregateRating/i);
});

function setup(reduced) {
  const events = {};
  const on = (name,fn) => { events[name]=fn; };
  const track = {
    scrollWidth:1260,clientWidth:300,scrollLeft:0,
    children:[{offsetLeft:0},{offsetLeft:320}],
    addEventListener:on,matches:()=>false,
    scrollTo({left,behavior}) { this.scrollLeft=left; this.behavior=behavior; }
  };
  const root = {querySelector:()=>track};
  const clock = {};
  vm.runInNewContext(read('assets/jb-stories.js'), {
    document:{querySelector:root.querySelector,addEventListener:on},
    matchMedia:()=>({matches:reduced,addEventListener:on}),
    IntersectionObserver:class {
      constructor(cb){this.cb=cb;}
      observe(){this.cb([{intersectionRatio:1}]);}
    },
    setInterval:fn=>{clock.tick=fn;},clearInterval:()=>{clock.tick=null;}
  });
  return {clock,track,events};
}

test('automatic rotation wraps and stops on manual interaction',()=>{
  for(const event of ['pointerdown','focusin','wheel']){
    const {clock,track,events}=setup(false);
    for(const left of [320,640,960,0]){
      clock.tick();
      assert.equal(track.scrollLeft,left);
    }
    events[event]();
    events.mouseleave();
    assert.equal(clock.tick,null);
  }
});

test('reduced motion keeps cards stationary',()=>{
  assert.equal(setup(true).clock.tick,null);
});

test('review colours follow the site palette',()=>{
  const css=read('assets/jb-stories.css');
  assert.doesNotMatch(css,/#[a-f0-9]{3,8}\b|\.jb-actions button/i);
  assert.match(css,/var\(--gold-deep\)/);
  assert.match(css,/var\(--brass\)/);
});

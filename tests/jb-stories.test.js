const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = file => fs.readFileSync(require('node:path').join(__dirname,'..',file),'utf8');

test('JB summaries sit between services and pricing with only individual ratings', () => {
  const html = read('index.html');
  const section = html.match(/<section id="jb-stories"[\s\S]*?<\/section>/)[0];
  assert.ok(html.indexOf('id="services"') < html.indexOf(section));
  assert.ok(html.indexOf(section) < html.indexOf('id="pricing"'));
  assert.match(section,/query_place_id=ChIJGwnWH_kT2jERy77h8aMowL8/);
  const cards = [...section.matchAll(/<article>([\s\S]*?)<\/article>/g)];
  assert.equal(cards.length,4);
  for (const [,card] of cards) {
    assert.match(card,/aria-label="5 \/ 5">★★★★★/);
    assert.match(card,/data-en="[^"]+" data-zh="[^"]+" data-ms="[^"]+"/);
    assert.match(card,/Google Maps · Johor Bahru/);
    assert.doesNotMatch(card,/Singapore|新加坡|Singapura/);
  }
  assert.doesNotMatch(section.replace(/<article>[\s\S]*?<\/article>/g,''),/★|4\.8|\d+ reviews|aggregateRating/i);
});

function setup(reduced) {
  const events = {};
  const on = (name,fn) => { events[name]=fn; };
  const controls = {children:[{},{setAttribute(){}},{}]};
  const track = {
    scrollWidth:1260,clientWidth:300,scrollLeft:0,
    children:[{offsetLeft:0},{offsetLeft:320}],
    addEventListener:on,matches:()=>false,
    scrollTo({left,behavior}) { this.scrollLeft=left; this.behavior=behavior; }
  };
  const root = {querySelector:s=>s==='.jb-track'?track:controls};
  const clock = {};
  vm.runInNewContext(read('assets/jb-stories.js'), {
    document:{getElementById:()=>root,addEventListener:on},
    matchMedia:()=>({matches:reduced,addEventListener:on}),
    IntersectionObserver:class {
      constructor(cb){this.cb=cb;}
      observe(){this.cb([{isIntersecting:true}]);}
    },
    setInterval:fn=>{clock.tick=fn;},clearInterval:()=>{clock.tick=null;}
  });
  return {clock,track,events,buttons:controls.children};
}

test('rotation, manual wrapping, pause and touch',()=>{
  const {clock,track,events,buttons:[prev,pause,next]}=setup(false);
  clock.tick();
  assert.equal(track.scrollLeft,320);
  prev.onclick();
  assert.equal(clock.tick,null);
  prev.onclick();
  assert.equal(track.scrollLeft,960);
  next.onclick();
  assert.equal(track.scrollLeft,0);
  pause.onclick();
  assert.ok(clock.tick);
  events.pointerdown();
  assert.equal(clock.tick,null);
});

test('reduced motion starts paused and skips smooth transitions',()=>{
  const {clock,track,buttons}=setup(true);
  assert.equal(clock.tick,null);
  buttons[2].onclick();
  assert.equal(track.behavior,'instant');
});

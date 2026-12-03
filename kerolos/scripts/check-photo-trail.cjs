const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');
const root = path.resolve(__dirname, '../dist');
const flush = () => new Promise(resolve => setImmediate(resolve));

async function scene({fine = true, reduced = false, delayed = false, failed = false} = {}) {
  const dom = new JSDOM(fs.readFileSync(path.join(root,'index.html'),'utf8'), {url:'https://kerolos.test/',runScripts:'outside-only',pretendToBeVisual:true});
  const w=dom.window,d=w.document,art=d.querySelector('[data-photo-trail]');
  const ticks=new Set(),intersections=[],resizes=[];
  let hidden=false,box={left:0,top:0,width:600,height:600,right:600,bottom:600},geometryReads=0;
  const decodes=[];
  Object.defineProperty(d,'hidden',{get:()=>hidden});
  art.getBoundingClientRect=()=>{geometryReads++;return box;};
  w.matchMedia=()=>({matches:fine});
  w.gsap={ticker:{add:fn=>ticks.add(fn),remove:fn=>ticks.delete(fn)}};
  w.IntersectionObserver=class{constructor(fn){this.fn=fn;intersections.push(this);}observe(){}disconnect(){this.disconnected=true;}};
  w.ResizeObserver=class{constructor(fn){this.fn=fn;resizes.push(this);}observe(){}disconnect(){this.disconnected=true;}};
  if(reduced)d.documentElement.classList.add('reduced-motion');
  w.HTMLImageElement.prototype.decode=function(){
    if(failed && this.dataset.src==='/assets/details.jpg')return Promise.reject(new Error('Image load failed'));
    return delayed?new Promise(resolve=>{decodes.push(resolve);}):Promise.resolve();
  };
  w.eval(fs.readFileSync(path.join(root,'photo-trail.js'),'utf8'));
  await flush();
  const cards=()=>[...art.querySelectorAll('.hero-trail-card')];
  const poses=()=>cards().map(card=>card.style.transform);
  const points=()=>poses().map(p=>{
    const [,x,y,z]=p.match(/translate3d\(([-.\d]+)px, ([-.\d]+)px, ([-.\d]+)px\)/).map(Number);
    const projection=1100/(1100-z);
    return {x:box.width*.5+(x-box.width*.5)*projection,y:box.height*.5+(y-box.height*.5)*projection};
  });
  return {w,d,art,ticks,cards,poses,points,geometryReads:()=>geometryReads,
    enter(value=true){intersections[0].fn([{isIntersecting:value}]);},
    step(frames=60,delta=1000/60){for(let i=0;i<frames;i++)[...ticks].forEach(fn=>fn(0,delta));},
    move(x,y,pointerType='mouse'){const event=new w.MouseEvent('pointermove',{clientX:x,clientY:y,bubbles:true,cancelable:true});Object.defineProperty(event,'pointerType',{value:pointerType});art.dispatchEvent(event);return event;},
    leave(){art.dispatchEvent(new w.Event('pointerleave'));},
    hoverControl(value){art.querySelector('.hero-trail-controls').dispatchEvent(new w.Event(value?'pointerenter':'pointerleave'));},
    motion(value){d.documentElement.classList.toggle('reduced-motion',value);d.dispatchEvent(new w.CustomEvent('kerolos:motion',{detail:{reduced:value}}));},
    visibility(value){hidden=!value;d.dispatchEvent(new w.Event('visibilitychange'));},
    resize(width,height){box={left:0,top:0,width,height,right:width,bottom:height};resizes[0].fn();},
    finishDecode(amount=decodes.length){decodes.splice(0,amount).forEach(resolve=>resolve());},
    close(){w.dispatchEvent(new w.PageTransitionEvent('pagehide',{persisted:false}));assert.equal(ticks.size,0);assert(intersections[0].disconnected && resizes[0].disconnected);w.close();}
  };
}

(async()=>{
  const s=await scene();
  assert(s.art.classList.contains('has-photo-trail'));
  assert.equal(s.cards().length,10);
  assert.equal(s.ticks.size,0,'Offscreen rendering is stopped');
  for(const image of s.art.querySelectorAll('.hero-trail img')) assert(fs.existsSync(path.join(root,image.getAttribute('src'))));
  s.enter();assert.equal(s.ticks.size,1);
  const initial=s.poses();s.step();assert.notDeepEqual(s.poses(),initial,'The composition moves automatically without pointer input');
  assert.equal(new Set(s.poses()).size,10,'The cards retain separate positions and depth');
  s.move(420,430);s.step(90);
  const moved=s.poses();assert.notDeepEqual(moved,initial,'Pointer movement changes the trail');
  assert(moved.every(p=>!p.includes('NaN')&&!p.includes('Infinity')));
  s.d.querySelector('.hero-trail-play').click();assert.equal(s.ticks.size,0);
  s.step(120);assert.deepEqual(s.poses(),moved,'User pause freezes the composition');
  s.enter(false);s.enter();assert.equal(s.ticks.size,0,'A manual pause survives visibility changes');
  s.d.querySelector('.hero-trail-play').click();assert.equal(s.ticks.size,1);
  s.d.querySelector('.hero-trail-open').focus();assert.equal(s.ticks.size,0,'Keyboard focus on the image control stops movement');
  s.d.querySelector('.hero-trail-play').focus();await flush();assert.equal(s.ticks.size,1,'Playback control focus does not prevent playing');
  const dialog=s.d.getElementById('lightbox');dialog.setAttribute('open','');s.d.dispatchEvent(new s.w.Event('kerolos:dialog-change'));assert.equal(s.ticks.size,0);
  dialog.removeAttribute('open');s.d.dispatchEvent(new s.w.Event('kerolos:dialog-change'));assert.equal(s.ticks.size,1);
  s.visibility(false);assert.equal(s.ticks.size,0);s.visibility(true);assert.equal(s.ticks.size,1);
  s.d.querySelector('main').setAttribute('inert','');await flush();assert.equal(s.ticks.size,0,'Opening the navigation pauses the art');
  s.d.querySelector('main').removeAttribute('inert');await flush();assert.equal(s.ticks.size,1);
  s.hoverControl(true);assert.equal(s.ticks.size,0,'Hovering a stable control holds the composition still');
  s.hoverControl(false);assert.equal(s.ticks.size,1);
  s.resize(300,400);s.step(20);assert.equal(s.art.style.getPropertyValue('--trail-card-width'),'200px');
  assert(s.poses().every(p=>!p.includes('NaN')),'Resizing keeps finite card transforms');
  s.motion(true);assert.equal(s.ticks.size,0);assert(!s.art.classList.contains('has-photo-trail'));
  assert(s.art.querySelector('.hero-trail').hidden && s.art.querySelector('.hero-trail-controls').hidden);
  assert([...s.art.querySelectorAll('.hero-plane-main,.hero-plane-detail')].every(el=>!el.inert && !el.hasAttribute('aria-hidden')),'Reduced motion restores the accessible photographs');
  assert.equal(s.d.activeElement,s.art.querySelector('.hero-image'),'Focus returns from the removed controls');
  s.d.querySelector('.header-cta').focus();s.motion(false);await flush();assert.equal(s.ticks.size,1);
  s.close();

  const touch=await scene({fine:false}),idle=await scene({fine:false});touch.enter();idle.enter();
  assert(!touch.move(100,300,'touch').defaultPrevented,'Touch scrolling is never intercepted');
  touch.step(120);idle.step(120);assert.deepEqual(touch.poses(),idle.poses(),'Touch input leaves automatic movement unchanged');
  touch.close();idle.close();

  const loading=await scene({delayed:true});loading.enter();
  loading.finishDecode(9);await flush();assert(!loading.art.classList.contains('has-photo-trail'),'The last image must be decoded before the composition appears');
  loading.finishDecode();await flush();assert(loading.art.classList.contains('has-photo-trail'));loading.close();
  const failed=await scene({failed:true});failed.enter();assert(!failed.art.classList.contains('has-photo-trail'),'An image failure preserves the working photographic fallback');failed.close();
  const late=await scene({delayed:true});late.enter();late.motion(true);late.finishDecode();await flush();
  assert(!late.art.classList.contains('has-photo-trail') && late.ticks.size===0,'An image load cannot re-enable reduced motion');late.close();
  const quiet=await scene({reduced:true});quiet.enter();assert.equal(quiet.ticks.size,0);assert(!quiet.art.classList.contains('has-photo-trail'));quiet.close();
  // The same pointer segment delivered in many events must not change the trail.
  const sparse=await scene(),dense=await scene();sparse.enter();dense.enter();
  sparse.move(220,400);
  for(let i=1;i<=30;i++)dense.move(378+(220-378)*i/30,150+(400-150)*i/30);
  sparse.step(45);dense.step(45);assert.deepEqual(sparse.poses(),dense.poses(),'History follows the visible head, not browser event frequency');
  sparse.close();dense.close();

  const speeds=[];
  for(const fps of [30,60,120]){
    const motion=await scene();motion.enter();motion.move(240,420);motion.step(fps,1000/fps);speeds.push(motion.points());motion.close();
  }
  for(const points of speeds) for(let i=0;i<points.length;i++){
    assert(Math.hypot(points[i].x-speeds[1][i].x,points[i].y-speeds[1][i].y)<2,'Equal elapsed time produces the same path within two CSS pixels at 30/60/120 Hz');
  }

  const handoff=await scene();handoff.enter();
  const reads=handoff.geometryReads();handoff.step(60);assert.equal(handoff.geometryReads(),reads,'Animation frames never measure layout');
  handoff.move(200,430);handoff.step(8);const before=handoff.poses();
  handoff.leave();assert.deepEqual(handoff.poses(),before,'Leaving the art does not teleport any card');
  let previous=handoff.points(),largestStep=0;
  for(let frame=0;frame<130;frame++){
    handoff.step(1);const current=handoff.points();
    current.forEach((point,index)=>{largestStep=Math.max(largestStep,Math.hypot(point.x-previous[index].x,point.y-previous[index].y));});previous=current;
  }
  assert(largestStep<20,'The return preserves continuity instead of snapping to the resting curve');
  assert.equal(handoff.art.dataset.trailMode,'auto');
  handoff.move(370,400);handoff.step(300);assert.equal(handoff.art.dataset.trailMode,'auto','A stationary pointer returns to automatic motion');
  for(const point of handoff.points())assert(point.x>=0 && point.x<=600 && point.y>=0 && point.y<=600,'The resting curve stays in its own visual column');
  for(let i=0;i<120;i++){handoff.move(i%2?400:200,i%2?150:450);handoff.step(2);}
  handoff.step(1,5000);assert(handoff.poses().every(p=>!p.includes('NaN')&&!p.includes('Infinity')),'Reversals and long frames remain stable');
  handoff.close();
  console.log('PASS: continuous history, 30/60/120 Hz consistency, smooth return, idle recovery, complete-image readiness, autoplay, controls, lifecycle pauses, touch scrolling, reduced motion and cleanup.');
})().catch(error=>{console.error(error);process.exit(1);});

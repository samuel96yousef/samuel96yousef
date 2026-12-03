/* A local Swedish date picker; the native date input remains the form's data source.
 * Calendar dates describe a preference only, never photographer availability.
 */
(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const input = $('#date'), trigger = $('#date-trigger'), dialog = $('#date-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const days = $('#calendar-days'), monthSelect = $('#calendar-month'), yearSelect = $('#calendar-year');
  const previous = $('#calendar-prev'), next = $('#calendar-next'), unknown = $('#date-unknown');
  const gsap = window.gsap;
  let reduced = document.documentElement.classList.contains('reduced-motion');
  const longDate = new Intl.DateTimeFormat('sv-SE', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
  const shortDate = new Intl.DateTimeFormat('sv-SE', { day:'numeric', month:'long', year:'numeric' });
  const monthDate = new Intl.DateTimeFormat('sv-SE', { month:'long', year:'numeric' });
  const monthNames = Array.from({length:12}, (_,m) => new Intl.DateTimeFormat('sv-SE',{month:'long'}).format(new Date(2024,m,1,12)));
  const make = (y,m,d=1) => new Date(y,m,d,12);
  const iso = date => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
  function parse(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return null;
    const [y,m,d]=value.split('-').map(Number), date=make(y,m-1,d);
    return iso(date)===value ? date : null;
  }
  function today() { const d=new Date();return make(d.getFullYear(),d.getMonth(),d.getDate()); }
  let minimum=today(), view=make(minimum.getFullYear(),minimum.getMonth()), focused=iso(minimum);
  function clamp(date) { return date<minimum ? new Date(minimum) : date; }
  function monthDay(y,m,d) { return clamp(make(y,m,Math.min(d,new Date(y,m+1,0).getDate()))); }
  function sync() {
    const value=parse(input.value);
    trigger.disabled=input.disabled;
    trigger.classList.toggle('has-date',Boolean(value));
    $('#date-trigger-value').textContent=input.disabled ? 'Datumet är öppet' : value ? shortDate.format(value) : 'Välj ett datum';
    trigger.removeAttribute('aria-invalid');trigger.removeAttribute('aria-describedby');$('#date-error').hidden=true;
  }
  function position() {
    if (!dialog.open) return;
    if (innerWidth<=600) { dialog.style.left='';dialog.style.top='';return; }
    const anchor=trigger.getBoundingClientRect(), rect=dialog.getBoundingClientRect();
    const left=Math.max(16,Math.min(anchor.left,innerWidth-rect.width-16));
    let top=anchor.bottom+12;
    if (top+rect.height>innerHeight-16) top=anchor.top-rect.height-12;
    if (top<16) top=Math.max(16,(innerHeight-rect.height)/2);
    dialog.style.left=`${left}px`;dialog.style.top=`${top}px`;
  }
  function focusDay() { days.querySelector(`[data-date="${focused}"]`)?.focus({preventScroll:true}); }
  function render(direction=0,moveFocus=false) {
    gsap?.killTweensOf(days);days.style.opacity='';days.style.transform='';
    const year=view.getFullYear(), month=view.getMonth();
    const heading=monthDate.format(view);
    $('#calendar-month-label').textContent=heading;
    monthSelect.replaceChildren(...monthNames.map((name,m)=>{
      const option=document.createElement('option');option.value=m;option.textContent=name;
      option.disabled=year===minimum.getFullYear() && m<minimum.getMonth();return option;
    }));monthSelect.value=month;
    const endYear=Math.min(9999,Math.max(minimum.getFullYear()+12,year+2));
    const years=[];
    for(let y=minimum.getFullYear();y<=endYear;y++){const option=document.createElement('option');option.value=y;option.textContent=y;years.push(option);}
    yearSelect.replaceChildren(...years);yearSelect.value=year;
    previous.disabled=year===minimum.getFullYear() && month===minimum.getMonth();
    next.disabled=year===9999 && month===11;
    const offset=(view.getDay()+6)%7, last=new Date(year,month+1,0).getDate();
    const focus=parse(focused);
    if(!focus || focus.getMonth()!==month || focus.getFullYear()!==year) focused=iso(clamp(make(year,month,1)));
    const fragment=document.createDocumentFragment();
    for(let row=0;row<6;row++){
      const tr=document.createElement('tr');
      for(let column=0;column<7;column++){
        const td=document.createElement('td');td.setAttribute('role','gridcell');
        const day=row*7+column-offset+1;
        if(day>0 && day<=last){
          const date=make(year,month,day), value=iso(date), button=document.createElement('button');
          button.type='button';button.textContent=day;button.dataset.date=value;button.disabled=date<minimum;
          button.tabIndex=value===focused && !button.disabled ? 0 : -1;
          button.setAttribute('aria-label',longDate.format(date));
          if(value===iso(minimum))button.setAttribute('aria-current','date');
          td.setAttribute('aria-selected',String(value===input.value));
          button.addEventListener('click',()=>commit(value));td.append(button);
        }
        tr.append(td);
      }
      fragment.append(tr);
    }
    days.replaceChildren(fragment);$('#calendar-clear').disabled=!input.value;
    if(moveFocus)focusDay();
    if(direction && gsap && !reduced)gsap.fromTo(days,{opacity:.2,x:direction*12},{opacity:1,x:0,duration:.28,ease:'power3.out',clearProps:'transform,opacity'});
    position();
  }
  function commit(value) {
    if(value && (!parse(value) || value<iso(minimum)))return;
    input.disabled=false;unknown.checked=false;input.value=value;input.setCustomValidity('');
    input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));
    sync();dialog.close();
  }
  function open() {
    if(trigger.disabled)return;
    minimum=today();input.min=iso(minimum);
    const selected=clamp(parse(input.value)||minimum);
    view=make(selected.getFullYear(),selected.getMonth());focused=iso(selected);render();
    trigger.setAttribute('aria-expanded','true');
    document.dispatchEvent(new Event('kerolos:open-calendar'));
    position();focusDay();
  }
  function changeMonth(delta) {
    const old=parse(focused)||minimum;
    const target=monthDay(view.getFullYear(),view.getMonth()+delta,old.getDate());
    if(target.getFullYear()>9999)return;
    view=make(target.getFullYear(),target.getMonth());focused=iso(target);render(delta);
    if(previous.disabled && document.activeElement===previous)focusDay();
  }
  trigger.addEventListener('click',open);
  previous.addEventListener('click',()=>changeMonth(-1));next.addEventListener('click',()=>changeMonth(1));
  monthSelect.addEventListener('change',()=>{
    const nextMonth=Number(monthSelect.value),direction=nextMonth>view.getMonth()?1:-1;
    const target=monthDay(view.getFullYear(),nextMonth,(parse(focused)||minimum).getDate());
    view=make(target.getFullYear(),target.getMonth());focused=iso(target);render(direction);
  });
  yearSelect.addEventListener('change',()=>{
    const nextYear=Number(yearSelect.value),direction=nextYear>view.getFullYear()?1:-1;
    const target=monthDay(nextYear,view.getMonth(),(parse(focused)||minimum).getDate());
    view=make(target.getFullYear(),target.getMonth());focused=iso(target);render(direction);
  });
  days.addEventListener('keydown',event=>{
    const current=parse(event.target.dataset.date);if(!current)return;
    let target;
    const moves={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7};
    if(event.key in moves)target=make(current.getFullYear(),current.getMonth(),current.getDate()+moves[event.key]);
    else if(event.key==='Home'||event.key==='End'){
      const weekday=(current.getDay()+6)%7;
      target=make(current.getFullYear(),current.getMonth(),current.getDate()+(event.key==='Home'?-weekday:6-weekday));
    }else if(event.key==='PageUp'||event.key==='PageDown'){
      const d=event.key==='PageDown'?1:-1;
      target=monthDay(current.getFullYear()+(event.shiftKey?d:0),current.getMonth()+(event.shiftKey?0:d),current.getDate());
    }else return;
    event.preventDefault();target=clamp(target);if(target.getFullYear()>9999)return;
    const changed=target.getMonth()!==view.getMonth()||target.getFullYear()!==view.getFullYear();
    const direction=target>current?1:-1;
    view=make(target.getFullYear(),target.getMonth());focused=iso(target);render(changed?direction:0,true);
  });
  $('#calendar-today').addEventListener('click',()=>commit(iso(minimum)));
  $('#calendar-clear').addEventListener('click',()=>commit(''));
  dialog.addEventListener('close',()=>{trigger.setAttribute('aria-expanded','false');gsap?.killTweensOf(days);days.style.opacity='';days.style.transform='';});
  input.addEventListener('input',sync);input.addEventListener('change',sync);
  input.addEventListener('invalid',event=>{event.preventDefault();trigger.setAttribute('aria-invalid','true');trigger.setAttribute('aria-describedby','date-error');$('#date-error').hidden=false;trigger.focus();});
  unknown.addEventListener('change',()=>{sync();if(dialog.open)dialog.close();});
  window.addEventListener('resize',position,{passive:true});
  document.addEventListener('kerolos:motion',event=>{reduced=event.detail.reduced;if(reduced){gsap?.killTweensOf(days);days.style.opacity='';days.style.transform='';}});
  input.hidden=true;trigger.hidden=false;$('#date-label').setAttribute('for','date-trigger');
  sync();
})();

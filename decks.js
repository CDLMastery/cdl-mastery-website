(() => {
'use strict'
const root=document.getElementById('decks')
const key='cdlm.flash.v1'
const labels=['Again','Hard','Good','Easy']
const colors=[['#a3253d','#ffedf1'],['#974500','#fff2db'],['#1a50ba','#eaf2ff'],['#096442','#e2f8ed'],['#653bb1','#f2ebff']]
const icons=[
'M3 5Q7 3 12 6Q17 3 21 5V19Q17 17 12 20Q7 17 3 19ZM12 6V20',
'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 12l4-4M6 15h12',
'M4 20v-4l8-8 8 8v4M12 8V3M8 7l4-4 4 4',
'M12 3L2 21h20ZM12 10v4M12 17v.1',
'M12 2Q5 11 5 15a7 7 0 0 0 14 0Q19 11 12 2ZM9 15q0 3 3 3',
'M3 5h8v11H3zM14 5h7v11h-7zM5 18h3M16 18h3',
'M4 18V5q0-2 8-2t8 2v13H4M4 11h16M7 15h1M16 15h1M6 18v3M18 18v3',
'M3 18V8h3V4h13v14H3M6 10h13M10 4v6M15 4v6M6 18v3M16 18v3M6 14h2M15 14h2',
'M8 5H4v16h16V5h-4M8 3h8v4H8ZM8 14l3 3 5-6']
const deckNames=[...cdlTitles,'CDL dictionary','Weak cards']
const descriptions=['CDL fundamentals and road safety','Brake systems and inspections','Coupling, backing and turns','Placards, papers and emergencies','Liquid surge and tank safety','Multiple-trailer control','Passenger safety and inspections','Student loading and safe stops','Inspection steps and vehicle defects']
const cards=new Map()
const decks=bank.map((rows,d)=>rows.map(([q,options,k,why],n)=>{
 const id=d+'-'+n
 cards.set(id,{d,q,a:options[k],why,lesson:d})
 return id
}))
decks.push(terms.map(([q,a,why,lesson],n)=>{
 const id='9-'+n
 cards.set(id,{d:9,q,a,why,lesson})
 return id
}))
const total=bank.reduce((sum,b)=>sum+b.length,0)
let db={history:{},mastery:{},sessions:{},last:null,streak:0,day:0}
try{const saved=JSON.parse(localStorage.getItem(key));if(saved?.history&&saved?.sessions&&saved?.mastery)db=saved}catch{}
function save(){
 try{localStorage.setItem(key,JSON.stringify(db))}
 catch{$('deckWarning').textContent='Browser storage is unavailable. Progress will last only while this page is open.'}
}
function today(){const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
const weak=()=>Object.keys(db.history).filter(id=>cards.has(id)&&db.history[id].rating<2)
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const meter=p=>`<span class="fc-track"><i style="width:${p}%"></i></span>`
const paint=i=>`--fg:${colors[i][0]};--bg:${colors[i][1]}`
const art=`<svg class="fc-art" aria-hidden="true" viewBox="0 0 220 160" fill="none"><g transform="rotate(-16 85 88)"><rect x="30" y="21" width="112" height="121" rx="14" fill="#649cf9" stroke="#a6c9ff" stroke-width="2"/></g><g transform="rotate(-3 112 80)"><rect x="50" y="16" width="112" height="126" rx="14" fill="#b7d6ff"/></g><g transform="rotate(12 135 76)"><rect x="75" y="16" width="112" height="127" rx="14" fill="#fff"/><path d="M92 36h34M92 121h78" stroke="#c3dafe" stroke-width="6" stroke-linecap="round"/><path d="M100 63h38v27h-38zM138 70h13l12 12v8h-25z" fill="#2062df"/><path d="M142 74h7l6 7h-13" fill="#d3e3ff"/><g fill="#183760" stroke="#fff" stroke-width="3"><circle cx="112" cy="90" r="7"/><circle cx="151" cy="90" r="7"/></g></g><path d="M28 12v20M18 22h20M200 113v18M191 122h18" stroke="#ffd675" stroke-width="4" stroke-linecap="round"/></svg>`
let active=null,back=false,ignoreClick=0
function show(html,top=true){
 root.innerHTML=html
 root.focus({preventScroll:true})
 if(top)window.scrollTo(0,0)
}
function home(){
 active=null
 const tough=weak().length,last=db.sessions[db.last],streak=today()-db.day<=1?db.streak:0
 const mastered=Object.entries(db.history).filter(([id,h])=>cards.get(id)?.d<9&&h.rating>=2).length
 show(`<section class="fc-hero"><h1>CDL Flashcards</h1><p>Flip a card, check your answer and rate your recall.</p><div class="fc-stats"><span><b>${total.toLocaleString('en-US')}</b>CDL cards</span><span><b>${mastered}</b>Good or easy</span><span><b>${streak} ${streak===1?'day':'days'}</b>Study streak</span></div>${art}</section>
 ${last?`<div class="fc-banner"><div><b>${esc(deckNames[db.last])}</b><p>Card ${last.at+1} of ${last.ids.length} · ${Object.keys(last.rated).length} rated</p></div><button class="primary" data-resume="${db.last}">Resume →</button></div>`:''}
 ${tough?`<div class="fc-banner"><div><b>${tough} weak ${tough===1?'card':'cards'}</b><p>Review cards you rated Again or Hard.</p></div><button class="fc-link" data-open="10">Review weak cards →</button></div>`:''}
 <div class="fc-line"><h2>Choose a deck</h2><button class="fc-link" data-open="9">Dictionary · ${terms.length} cards →</button></div>
 <div class="fc-grid">${bank.map((rows,i)=>{
 const m=db.mastery[i]||0,session=db.sessions[i],color=colors[[2,1,4,0,2,4,3,1,3][i]]
 const status=m>=75?'Strong':m>=45?'Improving':m||session||decks[i].some(id=>db.history[id])?'Learning':'Not started'
 return `<article class="fc-tile" style="--accent:${color[0]};--pale:${color[1]}"><div class="fc-row"><span class="fc-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="${icons[i]}"/></svg></span><span>${rows.length} cards</span></div>
 <div><h3>${deckNames[i]}</h3><p>${descriptions[i]}</p></div><div class="fc-meter"><div class="fc-row"><span>${status}</span><span>${m}% mastery</span></div>${meter(m)}</div>
 <button data-open="${i}" aria-label="Study ${deckNames[i]}">${session?'Continue · '+(session.at+1)+' / '+session.ids.length:'Study'} →</button></article>`
 }).join('')}</div><p class="fc-note">Harder cards come first in new sessions. Mastery reflects your ratings. Progress is saved in this browser.</p>`)
}
function choose(i){
 const n=i===10?weak().length:decks[i].length,s=db.sessions[i]
 const picks=[[20,'Quick review'],[50,'Study session'],[100,'Deep review']].filter(([limit])=>limit<n)
 picks.push([n,i===10?'All weak cards':'Entire deck'])
 pop(`<small>Choose a session</small><h2>${deckNames[i]}</h2>
 ${s?`<button class="fc-pick" data-resume="${i}">Resume<span>Card ${s.at+1} of ${s.ids.length}</span></button><p>A new session replaces this deck’s current position. Your ratings stay saved.</p>`:''}
 ${picks.map(([limit,title])=>`<button class="fc-pick" data-start="${i}" data-limit="${limit}">${title}<span>${limit} ${limit===1?'card':'cards'} →</span></button>`).join('')}`)
}
function begin(i,limit,specific){
 const pool=specific||(i===10?weak():decks[i])
 if(!pool.length)return home()
 const weight=id=>db.history[id]?.weakness||0
 const order=i===9&&!specific&&Array.isArray(state.deck)&&state.deck.length===pool.length&&new Set(state.deck).size===pool.length&&state.deck.every(n=>Number.isInteger(n)&&n>=0&&n<pool.length)&&!db.dictionaryStarted?state.deck.map(n=>pool[n]):shuffle(pool)
 if(i===9)db.dictionaryStarted=true
 const ids=order.sort((a,b)=>weight(b)-weight(a)).slice(0,limit)
 db.sessions[i]={ids,at:0,rated:{}}
 resume(i)
}
function resume(i){
 if(modal.open)modal.close()
 active=i;db.last=i;back=false;ignoreClick=0;save();render()
}
function render(flip=false){
 const s=db.sessions[active],id=s.ids[s.at],c=cards.get(id),rating=s.rated[id]
 const link=c.lesson===8?'inspection.html':'guides.html#g'+c.lesson
 const last=s.at===s.ids.length-1
 show(`<div class="fc-stage"><div class="fc-top"><button class="fc-link" data-do="home">← Decks</button><span class="fc-row">${Object.keys(s.rated).length} rated</span></div>
 <section class="fc-session"><div class="fc-row"><h2>${deckNames[active]}</h2><span style="white-space:nowrap">${s.at+1} / ${s.ids.length}</span></div>${meter(100*(s.at+1)/s.ids.length)}
 <button class="fc-face ${back?'is-back':''} ${flip?'fc-flip':''}" data-do="flip" aria-live="polite"><span>${back?'Correct answer':c.d===9?'Term':'Question'}</span><b>${esc(back?c.a:c.q)}</b><em>${back?'Tap to see question':'Tap to reveal answer'} ↻</em></button>
 ${back?`<details class="fc-why"><summary>Why?</summary><p>${esc(c.why)}</p><a href="${link}">Review lesson →</a></details>
 <p class="fc-note">${rating===undefined?'How well did you know this?':'Rated '+labels[rating]+' this session'}</p>
 <div class="fc-rate">${labels.map((l,i)=>`<button style="${paint(i)}" data-rate="${i}" aria-pressed="${i===rating}" ${rating===undefined?'':'disabled'}>${l}</button>`).join('')}</div>`:''}
 <div class="fc-actions"><button data-do="prev" ${s.at===0?'disabled':''}>← Previous</button><button class="primary" data-do="next">${last?'Finish':'Next →'}</button></div>
 </section><p class="fc-note">Swipe or use ← and → to move. Space flips the card.</p></div>`,!flip)
}
function move(step){
 const s=db.sessions[active]
 if(s.at+step<0)return
 if(s.at+step>=s.ids.length)return summary()
 s.at+=step;back=false;save();render()
}
function rateCard(r){
 const s=db.sessions[active],id=s.ids[s.at],d=cards.get(id).d
 if(!back||s.rated[id]!==undefined)return
 s.rated[id]=r
 db.mastery[d]=Math.min(100,Math.max(0,(db.mastery[d]||0)+[-5,-2,4,7][r]))
 db.history[id]={rating:r,weakness:Math.max(0,(db.history[id]?.weakness||0)+(r<2?1:-1))}
 const now=today()
 if(now!==db.day){db.streak=db.day===now-1?db.streak+1:1;db.day=now}
 move(1)
}
function summary(){
 const i=active,s=db.sessions[i],rated=Object.values(s.rated),review=s.ids.filter(id=>s.rated[id]<2),skipped=s.ids.filter(id=>s.rated[id]===undefined)
 delete db.sessions[i];db.last=Object.keys(db.sessions).at(-1)??null;active=null;save()
 show(`<section class="fc-summary"><small>${deckNames[i]}</small><h2>Session complete</h2><p>You rated ${rated.length} of ${s.ids.length} cards.${skipped.length?' Skipped '+skipped.length+'.':''}</p><div class="fc-total">${labels.map((l,j)=>`<div style="${paint(j)}"><b>${rated.filter(x=>x===j).length}</b>${l}</div>`).join('')}</div>
 ${review.length?`<button id="redoWeak" class="primary">Review ${review.length} weak ${review.length===1?'card':'cards'} →</button>`:''}
 ${skipped.length?'<button id="redoSkipped" class="fc-link" style="display:block">Study skipped cards →</button>':''}
 <div class="fc-actions"><button data-do="home">All decks</button><button class="primary" id="restart">Restart deck</button></div></section>`)
 $('restart').onclick=()=>begin(i,s.ids.length,s.ids)
 if(review.length)$('redoWeak').onclick=()=>begin(i,review.length,review)
 if(skipped.length)$('redoSkipped').onclick=()=>begin(i,skipped.length,skipped)
}
function flipCard(){back=!back;render(true);root.querySelector('.fc-face').focus({preventScroll:true})}
function handle(e){
 const el=e.target.closest('button')
 if(!el||el.disabled)return
 const d=el.dataset
 if(d.open!==undefined)choose(+d.open)
 else if(d.start!==undefined)begin(+d.start,+d.limit)
 else if(d.resume!==undefined)resume(+d.resume)
 else if(d.rate!==undefined)rateCard(+d.rate)
 else if(d.do==='home')home()
 else if(d.do==='flip'&&(!e.detail||Date.now()>ignoreClick))flipCard()
 else if(d.do==='prev')move(-1)
 else if(d.do==='next')move(1)
}
root.addEventListener('click',handle)
inside.addEventListener('click',handle)
document.addEventListener('keydown',e=>{
 if(active===null||modal.open||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}
 else if(e.code==='Space'&&!e.target.closest('button,summary,a,input')){e.preventDefault();flipCard()}
})
let touch=null
root.addEventListener('pointerdown',e=>{const target=e.target.closest('.fc-face');if(target&&e.isPrimary){touch=[e.clientX,e.clientY,e.pointerId]}})
root.addEventListener('pointercancel',()=>touch=null)
root.addEventListener('pointerup',e=>{
 if(!touch||e.pointerId!==touch[2]||active===null)return
 const dx=e.clientX-touch[0],dy=e.clientY-touch[1];touch=null
 if(e.pointerType==='touch'&&Math.abs(dx)<10&&Math.abs(dy)<10){ignoreClick=Date.now()+350;flipCard();return}
 if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.4){ignoreClick=Date.now()+300;move(dx<0?1:-1)}
})
home()
})()





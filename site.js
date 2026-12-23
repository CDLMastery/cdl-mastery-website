function sign(i){
let r='#d31f2b',y='#ffca09',w='white',k='#111',o='#ff8621',g='#087549',
p=(d,f=k,s='none',b=0)=>'<path stroke-linejoin="round" d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+b+'"/>',
rect=(x,Y,a,b,f,s=k,v=2)=>'<rect x="'+x+'" y="'+Y+'" width="'+a+'" height="'+b+'" rx="4" fill="'+f+'" stroke="'+s+'" stroke-width="'+v+'"/>',
t=(a,Y,z,f=k,x=60)=>'<text text-anchor="middle" x="'+x+'" y="'+Y+'" font-size="'+z+'" font-family="Arial" font-weight="bold" fill="'+f+'">'+a+'</text>',
c=(f,s=k,b=2)=>'<circle cx="60" cy="60" r="52" fill="'+f+'" stroke="'+s+'" stroke-width="'+b+'"/>',
d=f=>'<g transform="rotate(45 60 60)">'+rect(20,20,80,80,f,f,5)+rect(20,20,80,80,f)+'</g>',
oct='M38 7H82L113 38V82L82 113H38L7 82V38Z',
cross=[45,-45].map((a,j)=>'<g transform="rotate('+a+' 60 60)">'+rect(2,51,116,18,w,k,1)+t(j?'RAIL       ROAD':'CROSSING',65,13)+'</g>').join('')
return '<svg viewBox="0 0 120 120" aria-hidden="true">'+[
p(oct,r,r,7)+p(oct,r,w,3)+t('STOP',72,35,w),
p('M8 17H112L60 107Z',w,r,14)+t('YIELD',52,20,r),
d(y)+p('M60 15l-9 12h6v9h6v-9h6ZM60 105l-9-12h6v-9h6v9h6Z')+t('12′ 6″',69,26),
rect(22,6,76,108,w,k,3)+t('SPEED',31,18)+t('LIMIT',51,18)+t('55',99,51),
c(y)+p('M26 26L94 94M26 94L94 26','none',k,8)+t('R',68,21,k,29)+t('R',68,21,k,91),
d(o)+t('ROAD',49,16)+t('WORK',66,16)+t('AHEAD',83,16),
c(r,w)+rect(16,52,88,16,w,w)+t('DO NOT',44,18,w)+t('ENTER',90,19,w),
c(w,r,9)+p('M80 96V65Q80 43 59 43H47V31L26 49L47 67V55H58Q68 55 68 66V96Z')+p('M24 24L96 96','none',r,9),
d(y)+p('M42 90V61Q42 40 64 40V28L85 46L64 64V52Q54 52 54 63V90Z'),
d(y)+p('M49 91V44H39L55 21L71 44H61V52Q73 61 74 80H64L61 68V91Z'),
d(y)+p('M35 61V47L42 32H73L80 47V61H73V56H42V61ZM43 45H72L69 37H47Z','black')+p('M39 63Q20 70 48 76T49 94M76 63Q56 70 78 76T72 94','none',k,4),
rect(3,32,114,56,g,w)+t('EXIT 42 ↗',67,21,w),
rect(2,28,116,64,g,w)+t('REST AREA',54,18,w)+t('1 MILE',78,17,w),
p('M10 18Q35 25 60 13Q85 25 110 18Q122 92 60 112Q-2 92 10 18','#194996',w,3)+p('M10 18Q35 25 60 13Q85 25 110 18L111 44H9Z',r,w,2)+t('INTERSTATE',37,13,w)+t('80',87,48,w),
cross,d(o)+t('RIGHT',48,15)+t('LANE',65,15)+t('CLOSED',82,15),
rect(3,32,114,56,o)+t('DETOUR',56,21)+p('M24 66H78V60L96 71L78 82V76H24Z'),
'<g transform="translate(12 -6) scale(.8)">'+cross+'</g>'+rect(19,83,82,25,w)+t('2 TRACKS',100,15)
,d(y)+p('M36 34H30L43 18L56 34H50V87H36ZM70 33H84V86H90L77 102L64 86H70Z'),
d(y)+p('M55 39Q60 26 65 39V96H55ZM32 67H26L38 83L50 67H44V47L54 30H41L32 46ZM76 80H88V46L81 33L87 30L67 25L65 46L71 42L76 51Z')
][i]+'</svg>'}
const $=id=>document.getElementById(id),page=+document.body.dataset.page,params=new URLSearchParams(location.search),modal=$('modal'),inside=$('inside')
let state={saved:[],checked:[],deck:[],scores:{}}
try{Object.assign(state,JSON.parse(localStorage.getItem('cdlm1')))}catch{}
function persist(){try{localStorage.setItem('cdlm1',JSON.stringify(state))}catch{}}


function pop(s){inside.innerHTML=s;if(!modal.open)modal.showModal();modal.scrollTop=0;inside.tabIndex=-1;inside.focus()}
function btn(n,f,c='primary'){return '<button class="'+c+'" onclick="'+f+'">'+n+'</button>'}
function info(i){pop('<h2>'+['About CDL Mastery','Contact','Learning site privacy','Terms of use'][i]+'</h2><p>'+['CDL Mastery is an independent learning project for U.S. car and commercial drivers. These lessons pair original study examples with practice material from the CDL Mastery app. This site does not issue licenses or training certificates. <a href="https://cdlmasteryapp.com/about.html">About the publisher ↗</a>','For corrections, include the topic, question wording and your state. Leave out license numbers and personal records. <a href="https://cdlmasteryapp.com/contact.html">Contact CDL Mastery ↗</a>','Study progress, quiz history and preferences are saved in this browser. Clear site data to reset them. Our hosts process requests, which can include IP addresses and page URLs. The app preview offers optional analytics and email signup. <a href="/privacy.html#website">Read the website privacy policy and manage your choices ↗</a>','Use these exercises for personal study. They are unofficial and cannot guarantee a passing score or replace supervised training, official manuals or current regulations. Use only while safely parked. <a href="https://cdlmasteryapp.com/terms.html">Publisher terms ↗</a>'][i]+'</p>')}
function findAll(){pop('<h2>Search resources</h2><input id="query" aria-label="Search resources" placeholder="Try air brakes"><div id="results"></div>');let q=$('query');q.focus();q.oninput=()=>$('results').innerHTML=search.filter(([n])=>n.toLowerCase().includes(q.value.trim().toLowerCase())).slice(0,15).map(([n,url])=>'<a href="'+url+'" onclick="modal.close()">'+n+'</a>').join('')||'No results';q.oninput()}
document.addEventListener('keydown',e=>{if(e.key==='/'&&!$('replaceExam')?.open&&!modal.open&&e.target.tagName!=='INPUT'){e.preventDefault();findAll()}})
function flip(arr,i){arr.includes(i)?arr.splice(arr.indexOf(i),1):arr.push(i);persist()}
function save(i){flip(state.saved,i);refresh()}
function refresh(){document.querySelectorAll('.save').forEach(b=>{let on=state.saved.includes(+b.dataset.i);b.setAttribute('aria-pressed',on);if(page===9)b.parentElement.hidden=!on});if(page===9)$('empty').hidden=!!state.saved.length}
refresh()
function filterSigns(b){let n=0;document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('.tile').forEach(x=>{x.hidden=b.textContent!=='All signs'&&b.textContent!==x.dataset.cat;if(!x.hidden)n++});$('count').textContent=n+' signs'}
function showSign(i){let [n,c,m,e]=signs[i];pop('<small>'+c+'</small>'+sign(i)+'<h2>'+n+'</h2><p>'+m+'</p><b>Behind the wheel</b><p>'+e+'</p>'+btn('Next sign →','showSign('+((i+1)%signs.length)+')')+'　<a href="guides.html#g0">Study guide</a>')}
if(page===1&&signs[params.get('sign')]&&Number.isInteger(+params.get('sign'))&&params.has('sign'))showSign(+params.get('sign'))
function shuffle(arr){let a=arr.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let qs,at,results,mode,end,timer,key
function quiz(){start(shuffle(signs.map(([n,c,m,e],i)=>[sign(i)+'What does this sign mean?',shuffle([n,...shuffle(signs.filter(s=>s[0]!==n).map(s=>s[0])).slice(0,3)]),n,m+' '+e,0])).slice(0,10),'Sign quiz',quiz)}
const cdlLengths=[50,25,20,30,20,20,20,20,20]
const cdlTitles=["General Knowledge","Air Brakes","Combination Vehicles","HazMat","Tank Vehicles","Doubles and Triples","Passenger Transport","School Bus","Pre-Trip Inspection"]
let cdlTitle=""
let newAttempt
function take(i,n,seen=new Set()){
 const distinct=new Map(bank[i].map(row=>[row[0].trim().toLowerCase(),row]))
 const selected=shuffle([...distinct.entries()].filter(([key])=>!seen.has(key))).slice(0,n)
 return selected.map(([key,[q,o,k,e]])=>{
  seen.add(key)
  return [q,shuffle(o),o[k],e,i]
 })
}
function practice(i){
 start(take(i,i===8?30:cdlLengths[i]),cdlTitles[i],()=>practice(i))
}
function exam(kind='0'){
 kind=String(kind)
 let list
 const seen=new Set()
 if(kind==='classA')list=shuffle([...take(0,50,seen),...take(2,20,seen)])
 else if(kind==='mixed')list=shuffle(bank.slice(0,8).flatMap((_,i)=>take(i,i===0?15:5,seen)))
 else list=take(+kind,cdlLengths[+kind])
 cdlTitle=examName(kind)
 const rows=list.map(([q,o,,,i])=>{
  const j=bank[i].findIndex(r=>r[0]===q&&r[1].includes(o[0])&&o.every(v=>r[1].includes(v)))
  return [i,j,o.map(v=>bank[i][j][1].indexOf(v))]
 })
 start(list,'Exam',()=>exam(kind),{kind,rows,minutes:Number($('examTime').value),at:0,picks:[]})
}
function start(list,name,again,session=null){
 clearInterval(timer)
 qs=list;mode=name;at=0;results=[]
 newAttempt=again||(()=>start(shuffle(qs).map(([q,o,...rest])=>[q,shuffle(o),...rest]),mode))
 const minutes=Number($('examTime')?.value||0)
 liveAttempt=session
 if(session){
  at=session.at
  results=session.picks.map((p,i)=>qs[i][1][p])
 }
 end=minutes?Date.now()+(session.remaining??minutes*60000):null
 ask()
 if(mode==='Exam'&&end&&liveAttempt)timer=setInterval(tick,500)
}
function tick(){let t=Math.ceil((end-Date.now())/1000);if(t<=0)finish();else if($('clock'))$('clock').textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
modal.onclose=()=>{if(!modal.open){clearInterval(timer);pauseExam()}}
function isLong(){return page===10&&qs?.length===50}
function ask(){
 if(at>=qs.length)return finish()
 const [q,options]=qs[at]
 pop('<small style="padding-right:25px">'+(mode==='Exam'?cdlTitle:mode)+' · '+(at+1)+' / '+qs.length+'　<span id="clock"></span></small><progress max="'+qs.length+'" value="'+at+'"></progress><div style="font-weight:700;margin:12px 0">'+q+'</div>'+
 options.map((v,i)=>'<button class="option answerChoice" aria-pressed="false" onclick="answer('+i+')"><span>'+'ABCD'[i]+'</span>'+v+'</button>').join('')+
 (mode==='Exam'?'<div id="tally" style="display:flex;justify-content:space-between;text-align:center;gap:5px;background:#eff5ff;border-radius:12px;padding:10px;font-size:14px"></div>':'')+'<div class="examNav" style="justify-content:flex-end"><button id="advance" class="primary" disabled style="opacity:.5;cursor:default" onclick="at++;ask()">'+(at===qs.length-1?(mode==='Exam'?'Submit exam':'See results'):'Next →')+'</button></div><div id="feedback" aria-live="polite"></div>')
 if(mode==='Exam'){
  if(results[at]!==undefined)answer(options.indexOf(results[at]))
  updateTally();rememberExam()
  if(end)tick();else $('clock').textContent='Untimed'
 }
}
function explain(i){let [q,o,c,e,j]=qs[i];return '<p><b>'+(results[i]===c?'Correct':'Your answer — '+(results[i]??'Unanswered'))+'</b></p><b>Answer — '+c+'</b><p>'+e+'</p>'+(qs[i][8]!=null?'<a href="index.html?sign='+qs[i][8]+'">Review sign →</a>':qs[i][5]?localSources(qs[i]):j===8&&page!==10?'<a href="inspection.html">Review pre-trip inspection →</a>':page===10?'<a href="#lesson'+j+'" onclick="modal.close()">Review '+carLessons[j][0]+' →</a>':'<a href="guides.html#g'+j+'">'+guides[j][0]+' guide ↗</a>')}
function updateTally(){
 const count=qs.filter((r,i)=>results[i]===r[2]).length
 const left=qs.length-results.length
 $('tally').innerHTML=[[count,'Correct'],[left,'Remaining'],[Math.max(0,Math.ceil(qs.length*.8)-count),'To pass']].map(([v,t])=>'<div style="flex:1"><strong style="font-size:19px">'+v+'</strong><br>'+t+'</div>').join('')
}
function answer(j){
 const examMode=mode==='Exam'
 if(!examMode&&results[at]!==undefined)return
 results[at]=qs[at][1][j]
 if(!examMode)student.practice(qs[at],results[at],mode)
 if(isLong())saveLocal()
 inside.querySelectorAll('.answerChoice').forEach((b,i)=>{
  b.setAttribute('aria-pressed',i===j)
  if(!examMode){
   b.disabled=true
   if(qs[at][1][i]===qs[at][2])b.style.cssText='background:#e6faef;border-color:#168150;color:#095c36'
   else if(i===j)b.style.cssText='background:#fff1ef;border-color:#be433b;color:#93251d'
  }
 })
 inside.querySelector('progress').value=at+1
 $('advance').disabled=false
 $('advance').removeAttribute('style')
 if(examMode){updateTally();rememberExam()}
 if(!examMode)$('feedback').innerHTML=explain(at)
}
function finish(){clearInterval(timer);student.finishTest();
 if(liveAttempt){liveAttempt=null;try{localStorage.removeItem(attemptKey)}catch{}displayResume()}
 if(isLong())return finishLocal();let score=qs.filter((q,i)=>q[2]===results[i]).length+' / '+qs.length;state.scores[mode]=score;persist();if(page===10)carScores();const correct=qs.filter((r,i)=>r[2]===results[i]).length
const target=Math.ceil(qs.length*.8)
const summary=mode==='Exam'||cdlTitles.includes(mode)?'<p><b>'+(correct>=target?'Passed':'Did not pass')+'</b> · '+Math.round(correct*100/qs.length)+'% · '+target+' correct required</p>':''
pop('<h2>'+(mode==='Exam'?cdlTitle:mode)+' · '+score+'</h2>'+summary+btn('Try again','newAttempt()')+' <a href="dashboard.html">My Dashboard →</a>'+qs.map((q,i)=>'<hr>'+q[0]+explain(i)).join(''))}
if(page===4)guides.forEach(([n],i)=>{if(state.scores[n])$('g'+i).innerHTML+='<p>Last score '+state.scores[n]+'</p>'})
function flash(reveal=false){if(!state.deck.length)state.deck=shuffle(terms.map((_,i)=>i));let [n,d,e,i]=terms[state.deck[0]];$('flash').innerHTML='<small>Recall the definition</small><h2>'+n+'</h2>'+(reveal?d+'<p>'+e+'</p><a href="guides.html#g'+i+'">Review lesson</a><p>'+btn('Review soon','rate(3)')+'　'+btn('Got it','rate(999)')+'</p>':btn('Reveal answer','flash(true)'))}
function rate(n){state.deck.splice(n,0,state.deck.shift());persist();flash()}
if(page===5)flash()
if(page===3){let q=$('lookup');q.value=params.get('q')||'';q.oninput=()=>{let count=0;document.querySelectorAll('.term').forEach((x,i)=>{x.hidden=!terms[i].slice(0,3).join(' ').toLowerCase().includes(q.value.toLowerCase().trim());if(!x.hidden)count++});$('empty').hidden=!!count};q.oninput()}
function inspectPart(i){let [n,file,d]=parts[i];document.querySelectorAll('.filters button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('detail').innerHTML='<small>'+state.checked.length+' of 6 reviewed</small><h2>'+n+'</h2>'+d+'<p>'+btn(state.checked.includes(i)?'✓ Reviewed · Undo':'Mark reviewed','flip(state.checked,'+i+');inspectPart('+i+')')+'</p><a href="'+file+'.webp"><img alt="'+n+' inspection illustration. Open to enlarge." src="'+file+'.webp"></a>'}
if(page===2){$('truck').innerHTML='<svg viewBox="0 0 600 200" aria-label="Tractor trailer side view"><rect x="182" y="13" width="405" height="122" rx="5" fill="#c2d4ea" stroke="#8ca7c8" stroke-width="3"/><path fill="#223957" d="M16 130H580V155H16Z"/><path fill="#3176db" d="M10 145V98L48 83L72 33H112V14H155V145Z"/><path fill="#193253" d="M57 83L78 42H105V83Z"/><path stroke="white" stroke-width="5" d="M20 110H147M191 124H580" stroke-dasharray="27 9"/>'+[55,155,212,490,549].map(x=>'<circle cx="'+x+'" cy="157" r="29" fill="#172942"/><circle cx="'+x+'" cy="157" r="14" fill="#9db1ca"/>').join('')+'</svg>'+[[92,78],[35,77],[28,52],[14,51],[81,69],[3,62]].map(([x,y],i)=>'<button style="left:'+x+'%;top:'+y+'%" onclick="inspectPart('+i+')" aria-label="'+parts[i][0]+'">'+(i+1)+'</button>').join('');inspectPart(0)}
const formats={"AL":[30,24,"https://getpermitpal.com/how-many-questions"],"AK":[20,16,"https://online.dmv.alaska.gov/practiceknowledgetest/"],"AZ":[30,24,"https://azdot.gov/mvd/services/driver-license-ID/permit-test"],"AR":[25,20,"https://getpermitpal.com/how-many-questions"],"CA":[46,38,"https://www.dmv.ca.gov/portal/driver-licenses-identification-cards/learners-permits/"],"CO":[25,20,"https://www.drivesafecolorado.com/other-services-list"],"CT":[25,20,"https://portal.ct.gov/dmv/-/media/DMV/DMV-PDFs/Drivers-Manual-English.pdf#page=7"],"DE":[32,26,"https://dmv.de.gov/DriverServices/drivers_license/index.shtml?dc=dr_lic_written"],"DC":[30,24,"https://public.dmv.washingtondc.gov/BusinessPages/GS/KnowledgeTest/TestInfo.aspx"],"FL":[50,40,"https://www.flhsmv.gov/pdf/handbooks/englishdriverhandbook.pdf#page=28"],"GA":[40,30,"https://dds.georgia.gov/testing-and-training/test-and-exams-information"],"HI":[30,24,"https://roadtopermit.com/hawaii/"],"ID":[40,34,"https://itd.idaho.gov/wp-content/uploads/2026/04/driver_manual.pdf#page=32"],"IL":[35,28,"https://www.ilga.gov/agencies/JCAR/EntirePart?titlepart=09201030"],"IN":[50,41,"https://www.in.gov/bmv/licenses-permits-ids/files/Drivers_Manual_Chapter_9.pdf#page=1"],"IA":[25,20,"https://iowadot.gov/dmv-services/frequently-asked-questions-dmv"],"KS":[25,20,"https://www.ksrevenue.gov/pdf/dlhb.pdf#page=13"],"KY":[40,32,"https://capxule.com/blog/kentucky-permit-test-how-many-questions-can-you-miss"],"LA":[40,32,"https://expresslane.la.gov/omv/drivers/personal-driver-s-licenses/permits/"],"ME":[30,24,"https://www.maine.gov/sos/bmv/driver-licenses-and-ids/car-license/drivers-license-exam"],"MD":[25,22,"https://mva.maryland.gov/licenses-ids/prepare-drivers-license-test/knowledge-tests"],"MA":[25,18,"https://www.mass.gov/how-to/apply-for-a-passenger-class-d-learners-permit"],"MI":[80,56,"https://www.michigan.gov/sos/license-id/new-drivers-under-18"],"MN":[40,32,"https://assets.dps.mn.gov/files/dvs/dvs-class-d-drivers-manual-english.pdf#page=14"],"MS":[30,24,"https://getpermitpal.com/how-many-questions"],"MO":[25,20,"https://dor.mo.gov/forms/Driver%20Guide.pdf#page=4"],"MT":[33,27,"https://getpermitpal.com/how-many-questions"],"NE":[25,20,"https://dmv.nebraska.gov/sites/default/files/doc/DLE%20ENTIRE%20MANUAL%2026Nov2025.pdf#page=33"],"NV":[25,20,"https://dmv.nv.gov/wtestteens.htm"],"NH":[40,32,"https://www.dmv.nh.gov/sites/g/files/ehbemt416/files/inline-documents/nhdm.pdf#page=9"],"NJ":[50,40,"https://www.nj.gov/mvc/license/sample_knowledge_test.htm"],"NM":[25,18,"https://getpermitpal.com/how-many-questions"],"NY":[20,14,"https://dmv.ny.gov/brochure/mv21.pdf#page=10"],"NC":[37,29,"https://dmvzone.org/blog/how-to-pass-the-north-carolina-ncdmv-permit-test"],"ND":[25,20,"https://getpermitpal.com/how-many-questions"],"OH":[40,30,"https://codes.ohio.gov/ohio-administrative-code/rule-4501%3A1-1-08"],"OK":[20,15,"https://oklahoma.gov/service/popular-services/written-test.html"],"OR":[35,28,"https://www.oregon.gov/odot/DMV/pages/driverid/licensepermit.aspx"],"PA":[18,15,"https://www.pa.gov/agencies/dmv/driver-services/pennsylvania-drivers-manual/online-drivers-manual/testing"],"RI":[40,28,"https://drivingtestchamp.com/dmv-practice-test/rhode-island/"],"SC":[30,24,"https://dmvexplained.com/south-carolina/faq"],"SD":[25,20,"https://getpermitpal.com/how-many-questions"],"TN":[30,24,"https://www.tn.gov/content/tn/safety/driver-services/classd/teengdl/knowledge-test-online.html"],"TX":[30,21,"https://www.dps.texas.gov/InternetForms/Forms/DL-7.pdf#page=13"],"UT":[50,40,"https://dld.utah.gov/written-knowledge-test/"],"VT":[20,16,"https://dmv.vermont.gov/sites/dmv/files/documents/VN-007-Drivers_Manual.pdf#page=19"],"VA":[40,34,"https://www.dmv.virginia.gov/licenses-ids/exams/know-exam"],"WA":[40,32,"https://dol.wa.gov/driver-licenses-and-permits/driver-training-and-testing/do-i-need-take-test"],"WV":[25,19,"https://webapps.transportation.wv.gov/TWS/DMV/Drivers_Licensing_Handbook.pdf#page=34"],"WI":[65,52,"https://www.wisconsindot.gov/Documents/dmv/shared/bds126-motorists-handbook.pdf#page=5"],"WY":[25,20,"https://permitfluent.com/wy/guide/how-many-questions/"]},notes={"AL":"30 and 24 are common practice figures. The exact state format was not confirmed.","AR":"The police testing page did not confirm the exact count and cutoff.","CA":"California DMV specifies 80%. These older age-based lengths and cutoffs are practice estimates. Current test forms can vary.","CO":"The 25-question format is reported by a Colorado driving school.","DC":"D.C. publishes these lengths for its sample tests. The 80% practice target is an estimate.","HI":"County procedures can vary. This uses the reported 30-question format.","IN":"Indiana requires 80% on each part. The estimated 16-sign and 34-rule split uses the minimum whole numbers meeting 80%.","KY":"Kentucky requires 80%. The state did not confirm the 40-question length.","MS":"The reported lengths vary. This uses 30 questions and an 80% practice target.","MT":"33 questions and 27 correct are reported practice figures.","NM":"The published 70% rule is applied to a 25-question practice test.","NC":"The knowledge test and the separate sign check are combined for practice. The exact knowledge-test length was not confirmed.","ND":"The 25-question length and 80% target are practice estimates.","RI":"The handbook lists 40 questions. The 70% target comes from a secondary source.","SC":"The 30-question format and 80% target are reported practice figures.","SD":"The 25-question length is a practice estimate.","TX":"Texas requires 70%. The 30-question practice length can differ from the actual exam.","WY":"The practice length is 25 questions. Published comparisons differ on length."},extraFormatSources={"CA":"https://getpermitpal.com/how-many-questions","DC":"https://public.dmv.washingtondc.gov/BusinessPages/GS/KnowledgeTest/TestInfo.aspx","IN":"https://dmvzone.org/blog/how-to-pass-the-indiana-bmv-permit-test","MI":"https://www.michigan.gov/-/media/Project/Websites/sos/01preston/DES__201_Driver_Education_Curriculum_Guide.pdf#page=46","OH":"https://www.bmv.ohio.gov/dl-gdl.aspx","IL":"https://www.ilsos.gov/content/dam/publications/pdf_publications/dsd_ds9.pdf?os=io__DgfhdGS3#page=6","TX":"https://www.getmypermit.com/blog/us/all-states/how-hard-is-dmv-permit-test-pass-rates-by-state","RI":"https://dmv.ri.gov/media/966/download?language=en","KY":"https://www.getmypermit.com/blog/us/all-states/how-hard-is-dmv-permit-test-pass-rates-by-state","NC":"https://www.getmypermit.com/blog/us/all-states/how-hard-is-dmv-permit-test-pass-rates-by-state","MS":"https://getpermitpal.com/how-many-questions"}
const pathways={CA:['Under 18','18 or older'],DC:['GRAD · ages 16–20','Standard · age 21+'],MI:['Segment 1 · under 18','Adult · age 18+']}
function examFormat(code,variant=state.paths?.[code]||0){
let [n,min,url]=formats[code],note=notes[code],extra=extraFormatSources[code]
if(variant&&code==='CA'){n=36;min=30}
if(variant&&code==='DC'){n=25;min=20}
if(variant&&code==='MI'){n=50;min=40;note='The adult SOS test includes knowledge and signs. The 50-question length and 80% target are practice estimates.';extra='https://dmvzone.org/blog/how-to-pass-the-michigan-sos-permit-test';url=extra}
const [signs=0,signMin=0,lawMin=0]=({GA:[20,15,15],VA:[10,10,24],NY:[4,2],OH:[20,15,15],WI:[15,12,40],IN:[16,13,28],NC:[12,9,20],IL:[15]})[code]||[]
if(lawMin)min=lawMin+signMin
const rules=n-signs
const desc=lawMin?signMin+' of '+signs+' signs and '+lawMin+' of '+rules+' knowledge questions':min+' of '+n+' correct'+(signMin?', including '+signMin+' of '+signs+' signs':'')
return {code,variant,n,min,url,note,extra,signs,signMin,lawMin,rules,desc,first:code!=='NC',key:code+'-v3-'+variant}
}
function evaluatePaper(f,correct,signCorrect){
const signOK=signCorrect>=f.signMin,lawOK=correct-signCorrect>=f.lawMin
return {passed:correct>=f.min&&signOK&&lawOK,signOK,lawOK}
}
function changePath(v){state.paths??={};state.paths[$('region').value]=+v;persist();drawState()}
function formatDetails(f){
const opts=pathways[f.code]
return (opts?'<label for="pathway">Applicant type</label><select id="pathway" onchange="changePath(this.value)">'+opts.map((label,i)=>'<option value="'+i+'" '+(i===f.variant?'selected':'')+'>'+label+'</option>').join('')+'</select>':'')+'<div class="formatInfo"><b>'+f.n+' questions</b><p>'+(f.note?'Practice target':'To pass')+' · '+f.desc+'</p>'+(f.note?'<p class="estimate">Estimated format · '+f.note+'</p>':'')+'<a target="_blank" rel="noopener" href="'+f.url+'">Format source ↗</a>'+(f.extra&&f.extra!==f.url?'　<a target="_blank" rel="noopener" href="'+f.extra+'">More details ↗</a>':'')+'</div>'
}
function carKey(i){return i===undefined?'Car practice':'Car · '+carLessons[i][0]}
function carTest(i){
const selected=carLessons.flatMap((_,j)=>i===undefined||i===j?shuffle(carQuestions.filter(q=>+q[0]===j)).slice(0,i===undefined?2:4):[])
start(shuffle(selected).map(([j,q,c,a,b,e])=>[q,shuffle([c,a,b,alternatives.car[carQuestions.findIndex(item=>item[1]===q)]]),c,e,+j]),carKey(i),()=>carTest(i))
}
function carScores(){
if($('region').value)drawState()
const score=i=>state.scores[carKey(i)]?'Last score · '+state.scores[carKey(i)]:''
$('recent').textContent=score()
document.querySelectorAll('.lessonScore').forEach((p,i)=>p.textContent=score(i))
}
if(page===10){
const picker=$('region')
picker.value=regions.some(r=>r[1]===params.get('state'))?params.get('state'):state.carRegion||''
picker.onchange=()=>{
state.carRegion=picker.value
persist()
drawState()
}
picker.onchange()
state.carSkills??=[]
document.querySelectorAll('.skill input').forEach(b=>{b.checked=state.carSkills.includes(b.value);b.onchange=()=>flip(state.carSkills,b.value)})
carScores()
}
const rules={"AL":["15 years",6,50,"midnight",1,2,1,1,70],"AK":["14 years",6,40,"1 a.m.",0,2,1,0,55],"AZ":["15 years 6 months",6,30,"midnight",1,1,0,1,65],"AR":["14 years",6,0,"11 p.m.",1,1,1,2,65],"CA":["15 years 6 months",6,50,"11 p.m.",0,2,1,1,65],"CO":["15 years",12,50,"midnight",0,1,0,1,65],"CT":["16 years",6,40,"11 p.m.",0,2,1,1,55],"DE":["16 years",6,50,"10 p.m.",1,2,1,1,55],"DC":["16 years",6,40,"11 p.m.",0,2,1,1,55],"FL":["15 years",12,50,"11 p.m.",-1,1,1,2,65],"GA":["15 years",12,40,"midnight",0,1,1,1,70],"HI":["15 years 6 months",6,50,"11 p.m.",1,2,1,1,60],"ID":["14 years 6 months",6,50,"special",1,2,0,1,75],"IL":["15 years",9,50,"10 p.m.",1,2,1,1,55],"IN":["15 years",6,50,"10 p.m.",0,2,1,1,55],"IA":["14 years",12,20,"12:30 a.m.",-1,1,1,1,65],"KS":["14 years",12,50,"9 p.m.",1,2,1,2,75],"KY":["15 years",6,60,"midnight",1,2,1,0,65],"LA":["15 years",6,50,"11 p.m.",1,2,1,1,70],"ME":["15 years",6,70,"midnight",0,2,1,1,75],"MD":["15 years 9 months",9,60,"midnight",0,2,1,1,70],"MA":["16 years",6,40,"12:30 a.m.",0,2,0,1,65],"MI":["14 years 9 months",6,50,"10 p.m.",1,1,1,1,70],"MN":["15 years",6,50,"midnight",1,2,1,1,65],"MS":["15 years",12,0,"10 p.m.",-1,2,1,0,70],"MO":["15 years",6,40,"1 a.m.",1,1,0,1,60],"MT":["14 years 6 months",6,50,"11 p.m.",1,2,0,0,65],"NE":["15 years",6,50,"midnight",1,1,0,0,70],"NV":["15 years 6 months",6,50,"10 p.m.",0,2,0,1,65],"NH":["15 years 6 months",0,40,"1 a.m.",1,0,0,1,65],"NJ":["16 years",6,50,"11 p.m.",1,2,1,1,55],"NM":["15 years",6,50,"midnight",1,2,1,0,75],"NY":["16 years",6,50,"9 p.m.",1,2,1,1,65],"NC":["15 years",9,60,"9 p.m.",1,2,1,0,70],"ND":["14 years",12,50,"later",-1,2,1,0,75],"OH":["15 years 6 months",6,50,"midnight",1,1,0,3,65],"OK":["15 years",6,50,"10 p.m.",1,1,1,2,70],"OR":["15 years",6,100,"midnight",0,2,1,1,55],"PA":["16 years",6,65,"11 p.m.",1,1,0,1,70],"RI":["16 years",6,50,"1 a.m.",1,2,1,1,55],"SC":["15 years",6,40,"6 p.m.",2,2,1,1,70],"SD":["14 years",9,50,"10 p.m.",0,1,0,0,80],"TN":["15 years",6,50,"11 p.m.",1,1,1,1,70],"TX":["15 years",6,30,"midnight",1,2,1,2,75],"UT":["15 years",6,40,"midnight",0,2,1,0,70],"VT":["15 years",12,40,"none",0,2,0,1,55],"VA":["15 years 6 months",9,45,"midnight",1,2,0,1,70],"WA":["15 years",6,50,"1 a.m.",0,2,1,1,60],"WV":["15 years",6,50,"10 p.m.",0,1,1,1,55],"WI":["15 years",6,50,"midnight",1,2,1,2,70],"WY":["15 years",10,50,"11 p.m.",1,2,0,0,75]},references=["https://www.iihs.org/research-areas/teenagers/graduated-licensing-laws-table","https://www.iihs.org/research-areas/seat-belts/seat-belt-law-table","https://www.iihs.org/research-areas/distracted-driving/electronic-device-laws","https://www.iihs.org/research-areas/speed/speed-limit-laws"]
const alternatives=fourthChoices()
function stateBank(code,mix=shuffle){
const [name,,url]=regions.find(r=>r[1]===code)
const [age,hold,hours,night,pass,belt,primary,phone,speed]=rules[code]
const output=[]
function item(source,question,correct,others,why){
const pool=mix([...new Set(others)].filter(s=>s!==correct)),answers=pool.slice(0,2)
if(answers.length!==2||!correct)throw Error(code+question)
output.push([question,four(mix([correct,...answers]),pool[2]||alternatives.rules[[correct,...answers].sort().join("|")],question),correct,why,null,references[source],url,name])
}
const minAge={NH:'supervised practice without a formal learner permit',AZ:'a graduated instruction permit outside instructor-only lessons',ID:'the supervised instruction permit program',NE:'a standard learner permit, excluding school permits',NJ:'a special learner permit through a driving school',MT:'the approved traffic education route',MI:'a Level 1 learner license',WA:'the driver education route',OK:'a learner permit with qualifying driver education',IN:'a learner permit with driver education',IL:'a learner permit with driver education',SD:'an instruction permit'}[code]||'the regular teen learner stage'
item(0,'A teen meets all training and consent requirements. What is the earliest age listed for '+minAge+' in '+name+'?',age,['14 years','15 years','15 years 6 months','16 years','17 years'],'The learner stage starts at '+age+' on this pathway. This is supervised driving. Special programs, training and school enrollment can change eligibility.')
const wait={IN:'180 days',WY:'10 days',NH:'No fixed permit holding period',KY:'180 days',CT:'180 days',SD:'275 days',GA:'One year and one day'}[code]||'About '+hold+' months'
const veto=x=>['CT','KY','IN'].includes(code)&&x==='About 6 months'
const route={CT:'without taking driver education',SD:'without the driver education reduction',ND:'starting at age 14',AR:'with a clean driving record',NH:'who is learning with a qualified supervisor',KY:'who obtained a permit at 16',GA:'seeking a Class D provisional license'}[code]||'on the standard licensing path'
item(0,'For a minor '+route+' in '+name+', what is the usual minimum learner period before progressing, assuming other requirements are met?',wait,['30 days','About 3 months','About 6 months','About 9 months','About 12 months','About 18 months'].filter(x=>!(veto(x))&&!(code==='GA'&&x==='About 12 months')&&!(code==='SD'&&x==='About 9 months')),'Learner period — '+wait+'. '+({CT:'Approved training can reduce this to 120 days.',SD:'Approved driver education can reduce this to 180 days.',NH:'Supervised driving and driver education requirements still apply.',AR:'The driver must also be crash- and violation-free during the qualifying period.',ND:'The timing changes for older applicants.'}[code]||'Check the exact day count with your licensing office before booking. Age and testing requirements also apply.'))
const track={AL:'using supervised hours instead of a driver education waiver',AZ:'using the supervised practice route',KS:'counting both 25-hour phases together',MN:'whose parent skips the approved parent class',OR:'without approved driver education',NE:'using the driving log option',NV:'taking standard driver education',WV:'using the log instead of an education waiver',ND:'applying before age 16',DC:'in the learner phase alone',TX:'in addition to formal behind-the-wheel instruction',MA:'without an approved skills program reduction'}[code]||'on the standard path without optional reductions'
if(hours)item(0,'In '+name+', how many supervised practice hours are normally required for a minor '+track+'?',hours+' hours',[20,30,40,45,50,60,65,70,100].map(v=>v+' hours'),'Plan for '+hours+' hours. '+({MN:'With the qualifying parent class, the total can drop to 40. Both options include 15 nighttime hours.',OR:'Approved driver education can reduce the total to 50.',SD:'Include at least 10 nighttime hours and 10 hours in inclement weather.',GA:'Include at least six hours after dark.',PA:'Include ten hours at night and five in poor weather.',VA:'At least 15 hours must be after sunset.',CA:'Include at least ten hours at night. Professional instruction is separate.',NY:'Include 15 hours after sunset.',DC:'There is a separate nighttime requirement at the provisional stage.'}[code]||'Check local instructions for eligible supervisors, special conditions and how to certify your hours.'))
else item(0,'What minimum age does '+name+' list for a regular intermediate license after the learner stage?','16 years',['14 years','15 years','18 years'],'The intermediate stage begins at 16 for eligible applicants. Learner privileges alone do not authorize unsupervised trips.')
let scope={DC:'on a Tuesday in February',FL:'at age 16',SC:'during Eastern Standard Time',NY:'in upstate New York outside NYC and Long Island',ND:'when the sun sets at 8 p.m.',KS:'on a less restricted license at age 16',MS:'on a Tuesday',IL:'on a Tuesday',IN:'during the first six months',OH:'in the first year',DE:'during months 7 through 12'}[code]||'on an ordinary Tuesday in the first month of solo driving'
let startTime=code==='ND'?'9 p.m.':night
if(code==='ID')item(0,'In Idaho, which condition applies to a licensed 15-year-old planning a routine trip at 2 a.m.?','An eligible adult must accompany the driver',['Any teenage friend is enough','No supervision is needed after passing the road test'],'A 2 a.m. trip falls within the nighttime restriction for drivers under 16. Check the required adult qualifications before planning the trip.')
else if(code==='VT')item(0,'Which nighttime restriction does Vermont list for junior drivers under its statewide graduated licensing system?','No general nighttime curfew',['No driving after 9 p.m.','No driving after midnight'],'Passenger and supervision limits still matter. Avoid driving when tired and follow any local restrictions.')
else item(0,'In '+name+', a teen subject to intermediate restrictions plans a solo social trip '+scope+'. When does the nighttime restriction begin if no exception applies?',startTime,['8 p.m.','9 p.m.','10 p.m.','11 p.m.','midnight','1 a.m.'],'The restricted period starts at '+startTime+' in this case. '+({SC:'The start moves to 8 p.m. during daylight saving time.',ND:'Use the later of sunset or 9 p.m.',FL:'At age 17 the starting time changes to 1 a.m.',IL:'Friday and Saturday begin an hour later.',NY:'NYC and Long Island have separate junior license rules.'}[code]||'Plan the return trip before then. Work, family and supervised travel may have different rules.'))
const passengerScope={DE:'in month seven of the learner program, after supervision is lifted',KS:'at 16 with a less restricted license',ID:'at age 16 in the first month',LA:'at 7 p.m. in the first month',NY:'in upstate New York during the day',SC:'during daylight outside school travel',NJ:'during daylight with no dependents',AL:'at age 16 in the first month'}[code]||'in the first month of intermediate driving during daylight'
if(pass>=0)item(0,'In '+name+', a teen driver '+passengerScope+' wants to give unrelated 16-year-old friends a ride for fun. With no adult or exemption, how many such friends are allowed?', ['None','One','Two'][pass],['None','One','Two','Three'],'The limit for this trip is '+pass+'. All the friends are young, unrelated passengers. Limits may change with age, supervision or time licensed.')
else item(0,'What does the '+name+' graduated licensing summary say about a fixed statewide cap on teenage friends for ordinary intermediate drivers?',code==='IA'?'Parental choice can affect the limit':'No separate teen passenger cap listed',['Exactly one friend on every trip','No friends until age 18'],'Seat capacity and restraint rules still apply. '+(code==='IA'?'Check the parent’s choice for the first six months.':'Fewer passengers can help a new driver avoid distractions.'))
const seats=['No general adult belt mandate','Front seats only','Front and rear seats']
item(1,'Where does the '+name+' seat belt law generally require a 30-year-old passenger to buckle up in a private car?',seats[belt],seats,'Adult coverage — '+seats[belt].toLowerCase()+'. Always wear your belt in every seat. Younger passengers have separate protections.')
const en=['No general adult mandate','Secondary enforcement','Primary enforcement']
item(1,'Which enforcement category applies to the seat belt rule for a 30-year-old driver in '+name+'?',en[belt?primary+1:0],en,!belt?'New Hampshire still has requirements for minors. Buckling up is safer at every age.':primary?'Primary enforcement means the belt violation itself can justify a stop. Rear passenger rules can differ.':'Secondary enforcement generally requires another lawful reason for the stop. Wearing a belt is still required.')
const ph=['No general statewide ban on handheld voice calls for this driver','A general statewide handheld call ban','A ban limited to specific zones or situations for this driver','An exception for holding the phone near the ear']
item(2,'Which description fits '+name+' rules on routine handheld voice calls for an experienced 35-year-old driving a private car? Ignore emergencies and local ordinances.',ph[phone],ph,'For this driver, the rule is best described as “'+ph[phone].toLowerCase()+'”. '+({TX:'School crossing zones are an important exception to ordinary road rules.',FL:'Watch for school and active work zones.',WI:'Restrictions cover specified work and response areas.',OH:'The exception does not authorize typing messages.',KS:'Pay particular attention to active school and work zones.',AL:'Distracted operation is a key part of enforcement.'}[code]||'Texting, younger drivers and local rules can carry additional restrictions.')+' Park safely before handling a phone.')
item(3,'For passenger cars, what general urban Interstate maximum does the IIHS table list for '+name+', excluding special segments?',speed+' mph',[50,55,60,65,70,75,80].map(v=>v+' mph'),'The urban Interstate figure is '+speed+' mph. '+(['ID','WY'].includes(code)?'Some designated stretches allow a higher posting. ':'')+'Read the sign on your road. A lower posted limit controls, and weather or traffic may require slowing further.')
extendRules(code,name,item)
expandLocal(code,name,output,item);return output
}

function localSources(row){
return '<p class="sources"><a target="_blank" rel="noopener" href="'+row[5]+'">'+sourceNames[references.indexOf(row[5])]+' ↗</a>　<a target="_blank" rel="noopener" href="'+row[6]+'">'+row[7]+' resources ↗</a></p>'
}
function drawState(){
const place=regions.find(r=>r[1]===$('region').value)
if(!place){$('stateInfo').innerHTML='<p class="resumeHint">All 50 states and Washington, D.C. · Progress saves on this device.</p>';return}
let [name,code,url]=place,score=state.scores[name+' · State practice'],attempt=state.stateOnlyV1?.[code]


const f=examFormat(code)
function examButton(local){
 const key=testKey(f,local),pending=state.permitV3?.[key],last=state.scores[key+'-permit']
 return btn(pending?'Resume · '+pending.picks.filter(x=>x!==null).length+' of '+f.n+' answered':local?'Start '+name+' test':'Start mixed test','showPermit(false,'+local+')',local?'primary':'outlineBtn')+(last?'<p>Last score · '+last+'</p>':'')
}
$('stateInfo').innerHTML=formatDetails(f)+'<div class="examStart">'+examButton(true)+'<p class="resumeHint">Local rules'+(f.signs?' and signs':'')+'. Close to pause. Review explanations after submission.</p></div><div class="roadStart lawStart"><b>Mixed permit test</b><p>Same length and scoring, with extra driving scenarios.</p>'+examButton(false)+'</div><div class="lawStart instant"><b>Extra practice · 50 questions</b><p>Review the full state question bank with immediate feedback. This drill has no passing score.</p>'+btn(attempt?attempt.answers.length===50?'View results':'Resume drill · Question '+(attempt.answers.length+1):'Practice state laws','beginLocal()','outlineBtn')+(score?'<p>Last drill · '+score+'</p>':'')+'</div><a target="_blank" rel="noopener" href="'+url+'">'+name+' driving resources ↗</a>'
}
const moreRules={"AL":["16 years",0,70,1,0,"$25",1],"AK":["16 years",10,65,0,0,"$50",1],"AZ":["16 years",10,75,1,0,"$50",1],"AR":["16 years",0,75,1,0,"$100",1],"CA":["16 years",10,70,1,1,"$100",1],"CO":["16 years",10,75,0,1,"$81",1],"CT":["16 years 4 months",0,65,1,0,"$50",1],"DE":["16 years 6 months",10,65,1,1,"none",0],"DC":["16 years 6 months",10,0,1,0,"$75",1],"FL":["16 years",10,70,0,0,"$60",1],"GA":["16 years",6,70,0,1,"$50",1],"HI":["16 years",10,60,1,0,"$100",1],"ID":["15 years",10,75,0,0,"$84",1],"IL":["16 years",10,70,1,0,"$75",1],"IN":["16 years",10,70,1,0,"$25",0],"IA":["16 years",2,70,0,0,"$135",1],"KS":["16 years",10,75,1,0,"$60",1],"KY":["16 years",10,65,1,0,"$50",0],"LA":["16 years",15,75,1,1,"$100",0],"ME":["16 years",10,75,1,1,"$50",0],"MD":["16 years 6 months",10,70,1,0,"$50",1],"MA":["16 years 6 months",0,65,1,0,"$25",1],"MI":["16 years",10,70,0,1,"$10",1],"MN":["16 years",15,70,1,1,"$50",1],"MS":["16 years",0,70,0,0,"$25",0],"MO":["16 years",10,75,0,0,"$50",1],"MT":["15 years",10,80,0,0,"$100",0],"NE":["16 years",10,75,1,1,"$25",1],"NV":["16 years",10,80,0,1,"$500",0],"NH":["16 years",10,65,1,0,"$50",1],"NJ":["17 years",10,65,1,1,"$75",1],"NM":["15 years 6 months",10,75,1,1,"$25",1],"NY":["16 years 6 months",15,65,0,0,"$100",1],"NC":["16 years",10,70,1,1,"$25",1],"ND":["16 years",0,80,1,0,"$25",0],"OH":["16 years",10,70,1,0,"$75",0],"OK":["16 years",10,75,0,0,"$50",1],"OR":["16 years",0,65,1,0,"$115",1],"PA":["16 years 6 months",10,70,0,0,"$75",1],"RI":["16 years 6 months",10,65,1,1,"$100",0],"SC":["15 years 6 months",10,70,0,1,"$150",1],"SD":["14 years 9 months",10,80,1,0,"$25",0],"TN":["16 years",10,70,1,1,"$50",0],"TX":["16 years",10,75,1,0,"$250",1],"UT":["16 years",10,75,1,0,"$45",1],"VT":["16 years",10,65,1,1,"$25",1],"VA":["16 years 3 months",15,70,0,1,"$50",1],"WA":["16 years",10,70,1,1,"$250",1],"WV":["16 years",10,70,1,0,"$20",1],"WI":["16 years",10,70,1,1,"$75",0],"WY":["16 years",10,75,0,1,"$50",1]}
references.push('https://www.iihs.org/research-areas/alcohol-and-drugs','https://www.iihs.org/research-areas/alcohol-and-drugs/alcohol-interlock-laws-by-state')
function extendRules(code,name,item){
const [solo,dark,rural,novice,rear,fee,lock]=moreRules[code]
const [age,hold,hours,night,,,,,speed]=rules[code]
const stage={KS:'less restricted privileges after the early restricted stage',CT:'the intermediate stage with qualifying driver education',SD:'the restricted minor permit without driver education',ND:'the regular intermediate stage, excluding an early parent-requested license',NY:'junior driving privileges in upstate New York',DE:'the unsupervised phase of the graduated permit',NJ:'a probationary license on the special learner route'}[code]||'the intermediate stage of graduated licensing'
if(code==='IN')item(0,'In Indiana, which part of a teen’s training history can change the earliest probationary license date?','Completion of approved driver education',['The number of different cars used','The date of the first freeway trip'],'Driver education can shorten the age requirement. Calculate the date with the BMV and check the separate permit period.')
else item(0,'A family in '+name+' is planning for '+stage+'. Assuming all other requirements are met, what minimum age does the IIHS summary list?',solo,['15 years','15 years 6 months','16 years','16 years 6 months','17 years','18 years'],'The listed starting age is '+solo+'. This stage has restrictions on independent driving. School, hardship and other special permits may have different ages.')
if(dark){
let conditions=({AK:'at night or in poor weather',DC:'at night during the provisional stage',KS:'at night across both practice phases',AZ:'at night on the supervised log route',NE:'at night on the practice log route',NV:'at night with standard driver education',WV:'at night using the practice log',SD:'at night, in addition to meeting the bad-weather requirement'}[code]||'at night')
item(0,'On the standard teen practice plan in '+name+', how many hours must be logged '+conditions+'?',dark+' hours',[2,5,6,10,15,20].map(x=>x+' hours'),'Record at least '+dark+' hours '+conditions+'. Keep dates, times and supervisor details so the qualifying practice can be verified.')
}else if(code==='OR')item(0,'An Oregon teen completes approved traffic safety education. How many supervised practice hours are normally needed on that route?','50 hours',['25 hours','100 hours'],'The approved course reduces the supervised practice total from 100 hours to 50.')
else if(code==='CT')item(0,'A Connecticut teen completes the qualifying commercial or high school program. How long is the shorter learner period?','120 days',['30 days','180 days'],'The qualifying training path uses 120 days. Home training generally requires 180 days.')
else {
const end={AL:'6 a.m.',AR:'4 a.m.',MA:'5 a.m.',MS:'6 a.m.',ND:'5 a.m.'}[code]
item(0,'When does the usual overnight restriction end on Wednesday morning for a '+name+' teen still subject to intermediate driving limits?',end,['4 a.m.','5 a.m.','6 a.m.','7 a.m.'],'The restricted period ends at '+end+' on this weekday. Other passenger and supervision limits may still apply.')
}
if(rural)item(3,'A route takes you onto a rural Interstate in '+name+'. What general passenger-car maximum is listed before any special segment exceptions?',rural+' mph',[55,60,65,70,75,80].map(x=>x+' mph'),'The general rural Interstate figure is '+rural+' mph. '+(['ID','KY','MI','NH','OK','OR','TX','UT','WA','WY'].includes(code)?'Some designated roads allow higher postings. ':'')+'Always follow the signs on your road and reduce speed when necessary.')
else item(3,'Which Interstate category has no listed speed maximum for the District of Columbia in the IIHS comparison?','Rural Interstate',['Urban Interstate','Both categories'],'The District has an urban Interstate entry only. Read the posted signs when crossing into Maryland or Virginia.')
const limits=['Some novice drivers face a broader ban that includes hands-free calls','No separate total novice ban is listed','All drivers can make handheld calls anywhere']
item(2,'A new driver in '+name+' wants to make a routine hands-free call. How does IIHS classify additional novice restrictions?',limits[novice?0:1],limits,(novice?'The broader restriction can depend on age, permit status or time licensed.':'The absence of a total novice ban does not cancel restrictions on specific actions.')+' Check the rules for your license and park safely before calling.')
const seating=['A rear placement rule applies to at least some children','The state summary lists no specific rear-seat preference','The front seat is required for infants']
item(1,'When choosing a seating position for a child in '+name+', what does the state restraint summary say?',seating[rear?0:1],seating,(rear?'The requirement can depend on age, size, airbag status or rear-seat availability.':'The lack of a placement preference does not remove the child restraint requirement.')+' Choose a suitable restraint in the back and never place a rear-facing seat in front of an active front airbag.')
if(fee==='none')item(1,'What first-offense base fine does the IIHS child seat summary list for Delaware?','No base fine listed',['$25','$100'],'The entry lists no first-offense base fine. Delaware still has child restraint requirements.')
else item(1,'For an unrestrained infant in '+name+', what maximum base fine does IIHS list for a first child seat offense, before fees?',fee,['$10','$25','$50','$75','$100','$150','$250'],'The listed base maximum is '+fee+'. Fees and case details can change the total. This entry concerns infant restraints, distinct from adult belt violations.')
const bac=code==='UT'?'0.05%':'0.08%'
item(4,'For a fully licensed 30-year-old driving a personal car in '+name+', what blood alcohol concentration generally establishes an offense by itself?',bac,['0.02%','0.05%','0.08%','0.10%'],'The per se threshold is '+bac+'. Impairment can occur and lead to charges below that level. Plan a sober ride before drinking.')
const locks=['Required in this category','No general requirement listed in this category','Required only for commercial trucks']
item(5,'For a repeat impaired-driving conviction in '+name+(code==='TX'?' with a prior conviction within five years':'')+', how does IIHS classify ignition interlocks as a penalty or condition of reinstatement?',locks[lock?0:1],locks,(lock?'An interlock requirement is listed for this category.':'Other interlock rules can still apply, including rules for driving during a suspension.')+' The device checks a breath sample before the vehicle can start.')
const compare={FL:'1 a.m.',IL:'11 p.m.',SC:'8 p.m.',MS:'11:30 p.m.',DC:'12:01 a.m.'}[code]
if(compare)item(0,'In '+name+', when does the usual intermediate nighttime restriction start '+({FL:'for a 17-year-old',IL:'on Friday night',SC:'during daylight saving time',MS:'on Saturday night',DC:'on a summer night in July'}[code])+'?',compare,['8 p.m.','10 p.m.','11 p.m.','midnight','1 a.m.'],'For this case the cutoff is '+compare+'. The time differs from the regular '+night+' scenario. Check the applicable exceptions before making plans.')
else {
const entry=rules[code][4]
if(entry>=0&&['CO','GA','MN','MO','MT','OR','SD','VT','WA','WV'].includes(code)){
const cap=({CO:1,GA:1,MN:3,MO:3,MT:3,OR:3,SD:1,VT:0,WA:3,WV:1})[code]
item(0,'A '+name+' teen is in month '+(code==='VT'?'four':'seven')+' of intermediate driving. How many unrelated 16-year-old friends may ride on a daytime social trip without an adult or special exception?', ['None','One','Two','Three'][cap],['None','One','Two','Three'],'The cap for this phase is '+cap+'. The passenger rules change as the driver gains experience. Every rider still needs a safe seating position.')
}else {
const isNH=code==='NH'
const amount=rules[code][5]===2?1:0
const choices=['Both adults must buckle up under the general law','Only the driver is covered by the general adult rule','Neither adult is covered by a general belt mandate']
item(1,'In '+name+', a 32-year-old driver picks up a 26-year-old passenger in the back of a private car. Which statement applies to this trip?',choices[isNH?2:amount?0:1],choices,'The driver sits in front and the passenger in back. '+(isNH?'New Hampshire has separate requirements for minors.':amount?'Both seating positions fall under the adult belt rule.':'The general adult requirement applies to the front seats.')+' Both riders should buckle up on every trip.')
}
}
}
const localFacts={"AL":{"h":[2,500,1,500,200],"hs":"head","pk":[15,20,30,50,0],"ps":"park","turn":true,"stop":0,"busCam":true,"exempt":false,"cam":["yes","yes"],"point":true,"agency":"ALEA","test":0,"minutes":0,"yr":"4","term":null,"v":0,"vage":0,"remote":"online","limits":[25,50,25],"als":2,"first":false,"fine":25,"device":1,"other":65,"access":65,"bike":3,"child":false,"grad":"17 years","rear":true,"under":true,"testPass":0,"rr":-1,"left":1,"move":0},"AK":{"h":[2,1000,0,500,300],"hs":"head","pk":[15,20,30,50,20],"ps":"park","turn":true,"stop":0,"busCam":false,"exempt":false,"cam":["no","no"],"point":true,"agency":"DMV","test":20,"minutes":25,"yr":"8","term":null,"v":2,"vage":69,"remote":"both","limits":[50,100,25],"als":1,"first":true,"fine":15,"device":0,"other":55,"access":65,"bike":0,"child":false,"grad":"16 years 6 months","rear":false,"under":true,"testPass":16,"rr":0,"left":2,"move":0},"AZ":{"h":[1,0,0,500,200],"hs":"head","pk":[15,20,0,50,0],"ps":"park","turn":true,"stop":0,"busCam":false,"exempt":false,"cam":["yes","yes"],"point":true,"agency":"ADOT","test":30,"minutes":30,"yr":null,"term":["5","60"],"v":1,"vage":0,"remote":"no","limits":[25,50,15],"als":0,"first":true,"fine":10,"device":1,"other":65,"access":65,"bike":3,"child":false,"grad":"16 years 6 months","rear":false,"under":true,"testPass":24,"rr":0,"left":1,"move":1},"AR":{"h":[2,500,1,500,200],"hs":"head","pk":[15,20,30,50,20],"ps":"park","turn":false,"stop":30,"busCam":true,"exempt":false,"cam":["no","yes"],"point":true,"agency":"Arkansas State Police","test":0,"minutes":0,"yr":"8","term":null,"v":3,"vage":0,"remote":"no","limits":[25,50,25],"als":1,"first":true,"fine":25,"device":0,"other":65,"access":75,"bike":3,"child":false,"grad":null,"rear":false,"under":false,"testPass":0,"rr":0,"left":-1,"move":0},"CA":{"h":[2,1000,1,500,300],"hs":"head","pk":[15,20,0,0,15],"ps":"park","turn":false,"stop":0,"busCam":false,"exempt":true,"cam":["yes","yes"],"point":true,"agency":"DMV","test":0,"minutes":0,"yr":"5","term":null,"v":2,"vage":70,"remote":"both","limits":[30,60,15],"als":0,"first":false,"fine":20,"device":0,"other":65,"access":70,"bike":3,"child":true,"grad":"17 years","rear":false,"under":true,"testPass":0,"rr":0,"left":1,"move":1},"CO":{"h":[1,1000,0,500,200],"hs":"head","pk":[15,0,30,30,0],"ps":"park","turn":false,"stop":20,"busCam":true,"exempt":false,"cam":["yes","yes"],"point":true,"agency":"DMV","test":0,"minutes":60,"yr":"5","term":null,"v":1,"vage":0,"remote":"both","limits":[25,50,15],"als":1,"first":false,"fine":71,"device":1,"other":65,"access":65,"bike":3,"child":true,"grad":"17 years","rear":false,"under":false,"testPass":0,"rr":0,"left":1,"move":1},"CT":{"h":[0,0,1,0,0],"hs":"head","pk":[10,0,25,0,0],"ps":"park","turn":false,"stop":10,"busCam":true,"exempt":false,"cam":["yes","yes"],"point":true,"agency":"DMV","test":25,"minutes":0,"yr":"8","term":null,"v":0,"vage":0,"remote":"both","limits":[25,50,25],"als":2,"first":true,"fine":50,"device":1,"other":55,"access":65,"bike":3,"child":true,"grad":null,"rear":true,"under":true,"testPass":20,"rr":0,"left":0,"move":1},"DE":{"h":[1,1000,1,500,200],"hs":"head","pk":[15,20,30,50,20],"ps":"park","turn":false,"stop":0,"busCam":false,"exempt":true,"cam":["yes","yes"],"point":true,"agency":"DMV","test":32,"minutes":0,"yr":"8","term":null,"v":1,"vage":0,"remote":"no","limits":[25,50,10],"als":2,"first":false,"fine":25,"device":0,"other":55,"access":65,"bike":0,"child":true,"grad":"17 years","rear":false,"under":true,"testPass":26,"rr":0,"left":1,"move":1},"DC":{"h":[0,0,0,0,0],"hs":"head","pk":[10],"ps":"spDC","turn":true,"stop":15,"busCam":false,"exempt":false,"cam":["yes","yes"],"point":true,"agency":"DMV","test":0,"minutes":75,"yr":"8","term":null,"v":1,"vage":0,"remote":"both","limits":[25,50,10],"als":1,"first":true,"fine":50,"device":0,"other":0,"access":0,"bike":3,"child":true,"grad":"18 years","rear":false,"under":true,"testPass":0,"rr":0,"left":0,"move":0},"FL":{"h":[1,0,0,500,300],"hs":"head","pk":[15,0,30,50,20],"ps":"park","turn":false,"stop":0,"busCam":true,"exempt":false,"cam":["yes","yes"],"point":true,"agency":"FLHSMV","test":50,"minutes":0,"yr":"8","term":["6","80"],"v":2,"vage":80,"remote":"both","limits":[0,0,10],"als":0,"first":false,"fine":30,"device":0,"other":65,"access":70,"bike":3,"child":false,"grad":null,"rear":false,"under":true,"testPass":40,"rr":1,"left":1,"move":1},"GA":{"h":[2,0,0,500,200],"hs":"head","pk":[15,20,30,50,20],"ps":"park","turn":false,"stop":0,"busCam":true,"exempt":false,"cam":["yes","yes"],"point":true,"agency":"DDS","test":40,"minutes":0,"yr":"8","term":null,"v":1,"vage":0,"remote":"both","limits":[25,50,25],"als":0,"first":false,"fine":15,"device":1,"other":65,"access":65,"bike":0,"child":false,"grad":null,"rear":false,"under":true,"testPass":30,"rr":0,"left":1,"move":0},"HI":{"h":[2],"hs":"extHI2","pk":[0,0,0,0,0],"ps":"park","turn":false,"stop":20,"busCam":false,"exempt":true,"cam":["yes","yes"],"point":false,"agency":"County driver licensing offices","test":0,"minutes":60,"yr":"8","term":null,"v":1,"vage":0,"remote":"both","limits":[40,80,20],"als":1,"first":true,"fine":45,"device":1,"other":45,"access":55,"bike":3,"child":true,"grad":"17 years","rear":false,"under":true,"testPass":0,"rr":1,"left":1,"move":-1},"ID":{"h":[1,500,0,0,0],"hs":"head","pk":[15,20,30,50,20],"ps":"park","turn":true,"stop":0,"busCam":true,"exempt":true,"cam":["no","no"],"point":true,"agency":"ITD","test":40,"minutes":0,"yr":"4 or 8","term":["4","63"],"v":1,"vage":0,"remote":"by mail","limits":[25,50,15],"als":0,"first":true,"fine":10,"device":0,"other":70,"access":70,"bike":0,"child":false,"grad":null,"rear":false,"under":true,"testPass":34,"rr":0,"left":2,"move":0},"IL":{"h":[0,0,0,500,300],"hs":"extIL2","pk":[15,20,30,0,20],"ps":"extIL","turn":true,"stop":0,"busCam":true,"exempt":true,"cam":["yes","yes"],"point":true,"agency":"SOS","test":35,"minutes":0,"yr":"4","term":null,"v":2,"vage":79,"remote":"both","limits":[25,50,20],"als":1,"first":false,"fine":25,"device":0,"other":55,"access":65,"bike":3,"child":true,"grad":null,"rear":false,"under":true,"testPass":28,"rr":1,"left":1,"move":1},"IN":{"h":[1,500,0,500,200],"hs":"head","pk":[15,20,30,50],"ps":"spIN","turn":false,"stop":0,"busCam":true,"exempt":false,"cam":["no","yes"],"point":true,"agency":"BMV","test":0,"minutes":0,"yr":"6","term":null,"v":2,"vage":75,"remote":"both","limits":[25,50,25],"als":0,"first":false,"fine":25,"device":1,"other":55,"access":60,"bike":0,"child":false,"grad":null,"rear":false,"under":true,"testPass":0,"rr":1,"left":1,"move":1},"IA":{"h":[1,500,0,0,0],"hs":"head","pk":[5,0,10,50,20],"ps":"park","turn":false,"stop":15,"busCam":false,"exempt":true,"cam":["yes","yes"],"point":false,"agency":"Iowa DOT","test":0,"minutes":0,"yr":"8","term":["2","78"],"v":2,"vage":70,"remote":"online","limits":[20,40,15],"als":1,"first":false,"fine":70,"device":1,"other":65,"access":70,"bike":0,"child":false,"grad":"17 years","rear":false,"under":false,"testPass":0,"rr":-1,"left":1,"move":1},"KS":{"h":[0,0,1,0,0],"hs":"head","pk":[15,0,30,50,20],"ps":"park","turn":true,"stop":0,"busCam":false,"exempt":false,"cam":["no","no"],"point":false,"agency":"KDOR","test":25,"minutes":0,"yr":"6","term":["4","65"],"v":1,"vage":0,"remote":"online","limits":[25,50,25],"als":1,"first":true,"fine":30,"device":0,"other":65,"access":75,"bike":3,"child":false,"grad":"16 years 6 months","rear":true,"under":true,"testPass":20,"rr":1,"left":1,"move":1},"KY":{"h":[2,0,0,500,300],"hs":"head","pk":[15,20,0,50],"ps":"spKY","turn":true,"stop":0,"busCam":true,"exempt":false,"cam":["no","yes"],"point":true,"agency":"KSP","test":0,"minutes":0,"yr":"4 or 8","term":null,"v":1,"vage":0,"remote":"both","limits":[25,50,25],"als":3,"first":false,"fine":25,"device":0,"other":55,"access":65,"bike":0,"child":false,"grad":"17 years","rear":false,"under":true,"testPass":0,"rr":0,"left":1,"move":1},"LA":{"h":[1,500,1,500,200],"hs":"head","pk":[15,20,20,50,20],"ps":"park","turn":true,"stop":30,"busCam":false,"exempt":false,"cam":["yes","yes"],"point":false,"agency":"OMV","test":40,"minutes":0,"yr":"6","term":null,"v":2,"vage":70,"remote":"both","limits":[15,30,25],"als":0,"first":false,"fine":50,"device":1,"other":65,"access":70,"bike":3,"child":false,"grad":null,"rear":false,"under":true,"testPass":32,"rr":1,"left":1,"move":-1},"ME":{"h":[1,1000,1,500,300],"hs":"head","pk":[0,0,0,0,0],"ps":"park","turn":true,"stop":0,"busCam":true,"exempt":false,"cam":["no","no"],"point":true,"agency":"BMV","test":30,"minutes":0,"yr":"6","term":["4","65"],"v":3,"vage":62,"remote":"both","limits":[50,100,25],"als":0,"first":false,"fine":50,"device":0,"other":60,"access":75,"bike":3,"child":false,"grad":"16 years 9 months","rear":false,"under":true,"testPass":24,"rr":0,"left":0,"move":0},"MD":{"h":[0,1000,1,500,300],"hs":"head","pk":[0,0,0,0,0],"ps":"park","turn":false,"stop":20,"busCam":true,"exempt":false,"cam":["yes","yes"],"point":true,"agency":"MVA","test":25,"minutes":20,"yr":"8","term":null,"v":2,"vage":40,"remote":"both","limits":[30,60,15],"als":0,"first":true,"fine":50,"device":0,"other":55,"access":70,"bike":3,"child":true,"grad":null,"rear":true,"under":true,"testPass":22,"rr":-1,"left":1,"move":1},"MA":{"h":[2,500,1,500,200],"hs":"head","pk":[10,0,0,0,0],"ps":"park","turn":true,"stop":0,"busCam":true,"exempt":false,"cam":["no","no"],"point":false,"agency":"RMV","test":25,"minutes":25,"yr":"5","term":null,"v":2,"vage":75,"remote":"online","limits":[25,50,30],"als":2,"first":false,"fine":25,"device":1,"other":55,"access":65,"bike":4,"child":false,"grad":null,"rear":false,"under":true,"testPass":18,"rr":1,"left":1,"move":0},"MI":{"h":[2,500,0,500,0],"hs":"head","pk":[15,20,30,50,20],"ps":"park","turn":false,"stop":20,"busCam":true,"exempt":false,"cam":["no","no"],"point":true,"agency":"SOS","test":0,"minutes":0,"yr":"4","term":null,"v":2,"vage":0,"remote":"both","limits":[50,100,10],"als":3,"first":false,"fine":25,"device":1,"other":55,"access":70,"bike":0,"child":false,"grad":null,"rear":false,"under":false,"testPass":0,"rr":1,"left":2,"move":0},"MN":{"h":[1,500,0,1000,200],"hs":"head","pk":[10,20,30,50,0],"ps":"park","turn":false,"stop":20,"busCam":false,"exempt":false,"cam":["no","yes"],"point":false,"agency":"DVS","test":0,"minutes":0,"yr":"4","term":null,"v":1,"vage":0,"remote":"no","limits":[30,60,10],"als":0,"first":false,"fine":25,"device":1,"other":60,"access":65,"bike":3,"child":true,"grad":"16 years 6 months","rear":false,"under":true,"testPass":0,"rr":2,"left":1,"move":1},"MS":{"h":[1,500,0,500,500],"hs":"head","pk":[10,20,30,15,20],"ps":"park","turn":false,"stop":10,"busCam":false,"exempt":false,"cam":["no","no"],"point":false,"agency":"DPS","test":0,"minutes":0,"yr":"4 or 8","term":null,"v":0,"vage":0,"remote":"online","limits":[25,50,25],"als":1,"first":false,"fine":25,"device":0,"other":65,"access":70,"bike":3,"child":false,"grad":"16 years 6 months","rear":false,"under":true,"testPass":0,"rr":-1,"left":1,"move":0},"MO":{"h":[2,0,1,500,300],"hs":"head","pk":[0,0,0,0,0],"ps":"park","turn":true,"stop":0,"busCam":false,"exempt":true,"cam":["no","no"],"point":true,"agency":"DOR","test":25,"minutes":0,"yr":"6","term":["3","70"],"v":1,"vage":0,"remote":"no","limits":[25,50,25],"als":0,"first":false,"fine":10,"device":1,"other":65,"access":75,"bike":0,"child":false,"grad":null,"rear":false,"under":false,"testPass":20,"rr":-1,"left":0,"move":-1},"MT":{"h":[2,500,0,1000,500],"hs":"head","pk":[15,20,30,50,20],"ps":"park","turn":false,"stop":0,"busCam":false,"exempt":false,"cam":["no","no"],"point":true,"agency":"MVD","test":0,"minutes":0,"yr":"12","term":["4","75"],"v":1,"vage":0,"remote":"both","limits":[25,50,20],"als":3,"first":false,"fine":20,"device":0,"other":70,"access":75,"bike":0,"child":true,"grad":"16 years","rear":false,"under":true,"testPass":0,"rr":0,"left":1,"move":0},"NE":{"h":[1,0,0,0,200],"hs":"head","pk":[15,20,30,50,0],"ps":"park","turn":false,"stop":0,"busCam":false,"exempt":false,"cam":["no","no"],"point":true,"agency":"DMV","test":25,"minutes":0,"yr":"5","term":null,"v":2,"vage":72,"remote":"online","limits":[25,50,25],"als":0,"first":true,"fine":25,"device":0,"other":65,"access":70,"bike":3,"child":true,"grad":"17 years","rear":false,"under":false,"testPass":20,"rr":0,"left":1,"move":1},"NV":{"h":[2,1000,0,500,300],"hs":"head","pk":[15,20,0,50,20],"ps":"park","turn":false,"stop":0,"busCam":true,"exempt":false,"cam":["no","no"],"point":true,"agency":"DMV","test":25,"minutes":60,"yr":"8","term":["4","65"],"v":2,"vage":71,"remote":"both","limits":[25,50,20],"als":0,"first":false,"fine":25,"device":0,"other":70,"access":70,"bike":3,"child":true,"grad":null,"rear":false,"under":true,"testPass":20,"rr":0,"left":1,"move":1},"NH":{"h":[2,1000,0,0,0],"hs":"head","pk":[15,20,30,50,20],"ps":"park","turn":false,"stop":25,"busCam":false,"exempt":false,"cam":["no","no"],"point":true,"agency":"DMV","test":0,"minutes":60,"yr":"5","term":null,"v":1,"vage":0,"remote":"online","limits":[25,50,25],"als":2,"first":false,"fine":0,"device":0,"other":55,"access":55,"bike":0,"child":true,"grad":null,"rear":false,"under":false,"testPass":0,"rr":-1,"left":0,"move":-1},"NJ":{"h":[2,500,1,0,0],"hs":"head","pk":[10,25,50,50,20],"ps":"park","turn":false,"stop":25,"busCam":false,"exempt":false,"cam":["no","no"],"point":true,"agency":"MVC","test":50,"minutes":0,"yr":"4","term":null,"v":3,"vage":0,"remote":"both","limits":[35,70,25],"als":3,"first":true,"fine":20,"device":0,"other":55,"access":65,"bike":0,"child":true,"grad":"18 years","rear":true,"under":true,"testPass":40,"rr":-1,"left":0,"move":1},"NM":{"h":[0,0,0,0,200],"hs":"head","pk":[15,25,30,50,20],"ps":"park","turn":false,"stop":10,"busCam":false,"exempt":false,"cam":["no","yes"],"point":true,"agency":"MVD","test":0,"minutes":0,"yr":"4 or 8","term":null,"v":2,"vage":75,"remote":"online","limits":[25,50,10],"als":1,"first":true,"fine":25,"device":0,"other":55,"access":65,"bike":0,"child":false,"grad":"16 years 6 months","rear":false,"under":true,"testPass":0,"rr":0,"left":1,"move":-1},"NY":{"h":[2,1000,1,500,200],"hs":"head","pk":[15,20,30,50,20],"ps":"park","turn":true,"stop":0,"busCam":true,"exempt":false,"cam":["yes","yes"],"point":true,"agency":"DMV","test":20,"minutes":0,"yr":"8","term":null,"v":1,"vage":0,"remote":"both","limits":[25,50,10],"als":3,"first":true,"fine":50,"device":0,"other":55,"access":65,"bike":0,"child":false,"grad":"17 years","rear":false,"under":true,"testPass":14,"rr":0,"left":1,"move":1},"NC":{"h":[1,400,1,0,0],"hs":"head","pk":[15,0,0,0,15],"ps":"park","turn":true,"stop":0,"busCam":true,"exempt":false,"cam":["no","no"],"point":true,"agency":"NCDMV","test":0,"minutes":0,"yr":"8","term":["5","66"],"v":1,"vage":0,"remote":"online","limits":[50,100,50],"als":0,"first":false,"fine":25.5,"device":0,"other":55,"access":70,"bike":0,"child":false,"grad":"16 years 6 months","rear":true,"under":true,"testPass":0,"rr":0,"left":0,"move":0},"ND":{"h":[1,1000,0,500,300],"hs":"head","pk":[10,10,15,0,0],"ps":"park","turn":false,"stop":0,"busCam":false,"exempt":false,"cam":["no","no"],"point":true,"agency":"NDDOT","test":0,"minutes":0,"yr":"6","term":["4","78"],"v":1,"vage":0,"remote":"both","limits":[25,50,25],"als":0,"first":false,"fine":20,"device":0,"other":65,"access":70,"bike":3,"child":false,"grad":null,"rear":false,"under":true,"testPass":0,"rr":1,"left":1,"move":1},"OH":{"h":[1,1000,1],"hs":"extOH2","pk":[10,20,30,50],"ps":"extOH","turn":true,"stop":10,"busCam":true,"exempt":true,"cam":["yes","yes"],"point":true,"agency":"BMV","test":40,"minutes":0,"yr":"4 or 8","term":["4","65"],"v":2,"vage":65,"remote":"online","limits":[25,50,25],"als":0,"first":false,"fine":30,"device":0,"other":55,"access":70,"bike":3,"child":false,"grad":"18 years","rear":false,"under":false,"testPass":30,"rr":2,"left":1,"move":1},"OK":{"h":[2,0,0,1000,600],"hs":"head","pk":[15,20,30,50,20],"ps":"park","turn":true,"stop":0,"busCam":true,"exempt":false,"cam":["no","no"],"point":true,"agency":"Service Oklahoma","test":20,"minutes":60,"yr":"4 or 8","term":null,"v":0,"vage":0,"remote":"both","limits":[25,50,25],"als":1,"first":true,"fine":20,"device":2,"other":70,"access":70,"bike":3,"child":false,"grad":null,"rear":false,"under":false,"testPass":15,"rr":-1,"left":1,"move":1},"OR":{"h":[1,1000,0,500,350],"hs":"head","pk":[10,20,0,50,15],"ps":"park","turn":false,"stop":0,"busCam":true,"exempt":false,"cam":["yes","yes"],"point":false,"agency":"DMV","test":35,"minutes":0,"yr":"8","term":null,"v":0,"vage":50,"remote":"online","limits":[25,50,20],"als":0,"first":true,"fine":115,"device":1,"other":65,"access":65,"bike":0,"child":true,"grad":"17 years","rear":false,"under":true,"testPass":28,"rr":1,"left":2,"move":1},"PA":{"h":[1,1000,1,500,300],"hs":"head","pk":[15,20,30,50,20],"ps":"park","turn":false,"stop":0,"busCam":true,"exempt":false,"cam":["yes","yes"],"point":true,"agency":"PennDOT","test":18,"minutes":0,"yr":"4","term":null,"v":0,"vage":0,"remote":"both","limits":[15,30,5],"als":3,"first":false,"fine":10,"device":1,"other":55,"access":70,"bike":4,"child":true,"grad":"17 years","rear":false,"under":false,"testPass":15,"rr":1,"left":1,"move":-1},"RI":{"h":[0,0,0,0,0],"hs":"head","pk":[8,20,30,50,0],"ps":"park","turn":true,"stop":0,"busCam":true,"exempt":false,"cam":["yes","yes"],"point":false,"agency":"DMV","test":40,"minutes":90,"yr":"5","term":["2","75"],"v":1,"vage":0,"remote":"online","limits":[25,50,25],"als":3,"first":false,"fine":40,"device":0,"other":55,"access":55,"bike":0,"child":true,"grad":"17 years 6 months","rear":false,"under":true,"testPass":0,"rr":2,"left":0,"move":-1},"SC":{"h":[0,0,0,500,200],"hs":"head","pk":[15,20,30,50],"ps":"spSC","turn":true,"stop":0,"busCam":true,"exempt":true,"cam":["no","no"],"point":true,"agency":"SCDMV","test":0,"minutes":0,"yr":"8","term":null,"v":1,"vage":0,"remote":"both","limits":[25,50,25],"als":3,"first":true,"fine":25,"device":1,"other":55,"access":60,"bike":0,"child":true,"grad":"16 years 6 months","rear":false,"under":true,"testPass":0,"rr":1,"left":1,"move":0},"SD":{"h":[0,0,0,500,500],"hs":"head","pk":[15,20,30],"ps":"spSD","turn":false,"stop":15,"busCam":true,"exempt":true,"cam":["no","no"],"point":true,"agency":"DPS","test":0,"minutes":0,"yr":"5","term":null,"v":2,"vage":65,"remote":"both","limits":[25,50,25],"als":3,"first":false,"fine":20,"device":0,"other":70,"access":70,"bike":0,"child":false,"grad":null,"rear":false,"under":false,"testPass":0,"rr":0,"left":0,"move":-1},"TN":{"h":[2,200,1,500,500],"hs":"head","pk":[15,20,30,50,20],"ps":"park","turn":false,"stop":0,"busCam":true,"exempt":false,"cam":["yes","yes"],"point":true,"agency":"TDOSHS","test":30,"minutes":60,"yr":"8","term":null,"v":0,"vage":0,"remote":"both","limits":[25,50,25],"als":3,"first":false,"fine":30,"device":1,"other":65,"access":70,"bike":3,"child":false,"grad":"17 years","rear":false,"under":false,"testPass":24,"rr":-1,"left":1,"move":1},"TX":{"h":[2,1000,0,500,300],"hs":"head","pk":[15,20,30,50,20],"ps":"park","turn":true,"stop":0,"busCam":false,"exempt":false,"cam":["yes","no"],"point":false,"agency":"DPS","test":0,"minutes":0,"yr":"8","term":["2","85"],"v":2,"vage":79,"remote":"both","limits":[30,60,25],"als":0,"first":false,"fine":200,"device":0,"other":75,"access":75,"bike":0,"child":false,"grad":null,"rear":false,"under":true,"testPass":0,"rr":-1,"left":1,"move":0},"UT":{"h":[1,1000,0,500,300],"hs":"head","pk":[15,20,30,50,20],"ps":"park","turn":false,"stop":0,"busCam":true,"exempt":false,"cam":["no","no"],"point":true,"agency":"DLD","test":50,"minutes":0,"yr":"8","term":null,"v":2,"vage":65,"remote":"online","limits":[30,65,25],"als":1,"first":true,"fine":45,"device":0,"other":65,"access":75,"bike":3,"child":false,"grad":null,"rear":false,"under":true,"testPass":40,"rr":0,"left":1,"move":1},"VT":{"h":[2,0,0,0,0],"hs":"head","pk":[6,20,30,50,20],"ps":"park","turn":true,"stop":0,"busCam":false,"exempt":false,"cam":["no","no"],"point":true,"agency":"DMV","test":20,"minutes":0,"yr":"2 or 4","term":null,"v":0,"vage":0,"remote":"by mail","limits":[25,50,10],"als":1,"first":false,"fine":25,"device":1,"other":50,"access":50,"bike":0,"child":true,"grad":null,"rear":false,"under":true,"testPass":16,"rr":2,"left":1,"move":0},"VA":{"h":[1,500,1,500,200],"hs":"head","pk":[15,0,0,50,15],"ps":"park","turn":false,"stop":0,"busCam":true,"exempt":false,"cam":["yes","yes"],"point":true,"agency":"DMV","test":40,"minutes":0,"yr":"8","term":["5","75"],"v":2,"vage":75,"remote":"both","limits":[50,100,25],"als":2,"first":false,"fine":25,"device":1,"other":55,"access":65,"bike":3,"child":true,"grad":null,"rear":false,"under":true,"testPass":0,"rr":2,"left":1,"move":1},"WA":{"h":[2,0,0,500,300],"hs":"head","pk":[15,0,30,50,0],"ps":"park","turn":true,"stop":0,"busCam":true,"exempt":true,"cam":["yes","yes"],"point":false,"agency":"DOL","test":40,"minutes":0,"yr":"6 or 8","term":null,"v":1,"vage":0,"remote":"both","limits":[25,50,10],"als":1,"first":true,"fine":250,"device":1,"other":60,"access":60,"bike":0,"child":true,"grad":"17 years","rear":false,"under":true,"testPass":32,"rr":1,"left":2,"move":0},"WV":{"h":[1,500,0,500,200],"hs":"head","pk":[15,20,30,50,0],"ps":"park","turn":true,"stop":0,"busCam":true,"exempt":false,"cam":["no","no"],"point":true,"agency":"DMV","test":25,"minutes":0,"yr":"8","term":null,"v":1,"vage":0,"remote":"online","limits":[25,50,25],"als":3,"first":false,"fine":25,"device":1,"other":55,"access":65,"bike":3,"child":false,"grad":"17 years","rear":false,"under":true,"testPass":19,"rr":-1,"left":1,"move":1},"WI":{"h":[2,500,0,0,0],"hs":"head","pk":[0,0,0,0,0],"ps":"park","turn":false,"stop":20,"busCam":false,"exempt":false,"cam":["no","no"],"point":true,"agency":"WisDOT","test":50,"minutes":0,"yr":"8","term":null,"v":1,"vage":0,"remote":"no","limits":[25,50,10],"als":0,"first":false,"fine":10,"device":0,"other":55,"access":70,"bike":3,"child":false,"grad":"16 years 9 months","rear":false,"under":true,"testPass":40,"rr":-1,"left":1,"move":1},"WY":{"h":[2,1000,0,500,300],"hs":"head","pk":[15,0,0,0,0],"ps":"park","turn":false,"stop":0,"busCam":true,"exempt":false,"cam":["no","no"],"point":false,"agency":"WYDOT","test":0,"minutes":0,"yr":"5","term":null,"v":1,"vage":0,"remote":"by mail","limits":[25,50,20],"als":0,"first":false,"fine":25,"device":0,"other":70,"access":70,"bike":3,"child":false,"grad":"16 years 6 months","rear":false,"under":true,"testPass":0,"rr":-1,"left":1,"move":0}},localLinks={"head":"https://passlydmv.com/guides/headlights","park":"https://passlydmv.com/guides/parking-distances","bus":"https://www.schoolslow.com/blog/when-to-stop-for-a-school-bus","bus2":"https://liveroadsusa.com/guides/school-bus-stop-law-by-state","cam":"https://www.iihs.org/research-areas/red-light-running/safety-camera-laws","points":"https://www.trafficlawyers.com/blog/driver-license-point-systems-by-state/","state":"https://passlydmv.com/permit-test-rules","renew":"https://www.iihs.org/research-areas/older-drivers/license-renewal-laws-table","ins2":"https://www.carinsurance.com/Articles/minimum-liability-car-insurance-requirements-by-state.aspx","signals":"https://passlydmv.com/guides/signaling-before-a-turn","extOH":"https://codes.ohio.gov/ohio-revised-code/section-4511.68/6-30-2025","extIL":"https://www.ilga.gov/Documents/legislation/ilcs/documents/062500050K11-1303.htm","spDC":"https://dmv.dc.gov/page/ticket-services-frequently-asked-questions-faqs","spSD":"https://sdlegislature.gov/Statutes/32-30-6","spSC":"https://www.scstatehouse.gov/Archives/CodeofLaws2025/t56c005","spKY":"https://transportation.ky.gov/Organizational-Resources/Policy%20Manuals%20Library/Traffic%20Operations.pdf#page=158","spIN":"https://secure.in.gov/doe/files/Bus-Stop-Location-Guidance-2022.pdf#page=10","extOH2":"https://codes.ohio.gov/ohio-revised-code/chapter-4513","extIL2":"https://my.ilga.gov/legislation/ILCS/details?ActID=1815&ActName=Illinois+Vehicle+Code.&ChapAct=625+ILCS+5%2F&Chapter=VEHICLES&ChapterID=49&MajorTopic=TRANSPORTATION&Print=True&SeqEnd=156400000&SeqStart=144600000","extHI2":"https://data.capitol.hawaii.gov/hrscurrent/Vol05_Ch0261-0319/HRS0291/HRS_0291-0025.htm","hil":"https://data.capitol.hawaii.gov/hrscurrent/Vol05_Ch0261-0319/HRS0291C/HRS_0291C-0082.htm","dcd":"https://ddot.dc.gov/page/speeding-laws-fines-and-safety-tips","dcr":"https://dmv.dc.gov/page/point-system-chart?mf_ct_campaign=yahoo-synd-feed","bike":"https://www.ncsl.org/transportation/safely-passing-bicyclists-chart?maptype=tile","right":"https://liveroadsusa.com/guides/right-on-red-by-state","move":"https://liveroadsusa.com/guides/move-over-law-by-state","wisc":"https://wisconsindot.gov/Pages/dmv/teen-driver/yr-frst-lcns/gdlpoints.aspx","wyo":"https://www.dot.state.wy.us/home/driver_license_records/driver-license/learner-permits.html","haw":"https://hidot.hawaii.gov/highways/files/2017/01/GDL-Brochure.pdf#page=2","miso":"https://dor.mo.gov/driver-license/issuance/graduated-driver-license/parent-guardian-role.html","specialHI":"https://www.honolulu.gov/csd/wp-content/uploads/sites/6/2026/01/Road-Test-Brochure-CS-L-DL-230-REV-01-2026A.pdf#page=2","specialWI":"https://www.wisconsindot.gov/Documents/dmv/shared/bds126-motorists-handbook.pdf#page=25","specialMO":"https://dor.mo.gov/forms/Driver%20Guide.pdf?wdac-test-default-page-59884=a#page=26","specialKY":"https://drive.ky.gov/Drivers/Pages/GDLP.aspx","specialNH":"https://www.dmv.nh.gov/sites/g/files/ehbemt416/files/inline-documents/nhdm.pdf#page=9","specialNM":"https://www.mvd.newmexico.gov/chapter-4-provisional-drivers-license/","specialSD":"https://www.sd.gov/sys_attachment.do?sys_id=08dae2c947d7ba10fc1303dc426d43a2&sysparm_viewer_id=6fca62c947d7ba10fc1303dc426d43cd&sysparm_viewer_table=kb_knowledge#page=8","ind":"https://www.in.gov/bmv/licenses-permits-ids/learners-permits-and-drivers-licenses-overview/learners-permit/"}
const sourceNames=['Teen licensing','Seat belts','Phone use','Speed limits','Alcohol laws','Interlock laws'].map(x=>'IIHS · '+x)
for(const [key,href] of Object.entries(localLinks)){
 references.push(href)
 sourceNames.push(({head:'Handbook comparison · Lights',park:'Handbook comparison · Parking',bus:'School bus laws',bus2:'School bus enforcement',cam:'IIHS · Safety cameras',points:'License points comparison',state:'Permit test reference',renew:'IIHS · License renewal',ins2:'Auto liability comparison',signals:'Turn signal reference',right:'Turns on red',move:'Move-over rules',bike:'NCSL · Passing bicycles'})[key]||'Government reference')
}
function expandLocal(code,name,output,item){
const d=localFacts[code], [age,months,hours,night,pass,belt,primary,phone,urban]=rules[code]
const add=(s,q,c,o,e)=>item(typeof s==='number'?s:references.indexOf(localLinks[s]),q,c,o,e)
function choose(s,q,options,i,why){add(s,q,options[i],options,why)}
const ft=x=>x+' feet',mph=x=>x+' mph',money=x=>'$'+x.toLocaleString('en-US'),dist=[5,8,10,15,20,25,30,40,50,75,100],vel=[20,25,35,45,50,55,60,65,70,75,80]
function number(s,q,x,list,format,e){add(s,q,format(x),list.map(format),e)}
const times=['Sunset to sunrise','Half an hour after sunset until half an hour before sunrise','Only after midnight']
const [when,visibility,wipers,oncoming,following]=d.h
if(when)choose(d.hs,'On a clear evening in '+name+', which period does the nighttime headlight rule cover?',times,when-1,'The nighttime interval is '+times[when-1].toLowerCase()+'. Turn lights on earlier whenever conditions require it.')
if(visibility)number(d.hs,'In '+name+', daytime haze is getting worse. What visibility distance does the headlight rule use?',visibility,[200,300,400,500,800,1000],ft,'If you cannot clearly distinguish traffic at '+ft(visibility)+', switch on your low beams. Do not wait for darkness.')
if(wipers)choose(d.hs,'On a rainy afternoon in '+name+', you need continuous windshield wipers. What lighting rule applies?', ['Use headlights with the wipers','Wait until the streetlights come on','Use only parking lights'],0,'Precipitation requiring wipers triggers the headlight rule. Check that the rear lights are on too.')
if(oncoming)number(d.hs,'While using high beams in '+name+', at what distance from an approaching car should you already be switching to low beams?',oncoming,[100,200,300,500,1000],ft,'The oncoming threshold is '+ft(oncoming)+'. Dim sooner if your beams could trouble another driver.')
if(following)number(d.hs,'You catch up to a car at night in '+name+'. What high-beam dimming distance applies when following it?',following,[100,200,300,350,400,500,600],ft,'Use low beams when following within '+ft(following)+'. The driver ahead can be dazzled through the mirrors.')
const spaces=['a fire hydrant','a crosswalk on the approach to an intersection','a stop sign on the approach side','the nearest rail of a railroad crossing','a fire station driveway on the same side of the street']
const reasons=['Fire crews need immediate access to the water connection.','Leaving the approach open helps drivers see people about to cross.','Keep the traffic control visible to approaching drivers.','Keep the track area open so drivers and rail crews have a clear view.','Fire engines need room to turn out into the street.']
d.pk.forEach((v,i)=>{if(!v)return
const place=spaces[i],condition=code==='CA'&&i===1?' without a curb extension':''
if(i%2)number(d.ps,'You find a space '+(v-5)+' feet from '+place+condition+' in '+name+'. What general minimum clearance should you use instead?',v,dist,ft,'Allow at least '+ft(v)+' unless local controls require more. '+reasons[i])
else number(d.ps,'In '+name+', what is the usual no-parking distance from '+place+' when no exception applies?',v,dist,ft,'Keep at least '+ft(v)+' clear. '+reasons[i]+' Check the curb and signs for additional restrictions.')})
if(d.turn)number('signals','In '+name+', how far before an ordinary city-street turn should you signal continuously at a minimum?',100,[25,50,75,100,200],ft,'Signal through at least the last 100 feet. Higher speeds or special roads may call for earlier notice.')
if(d.bike)number('bike','In '+name+', a cyclist is traveling in your direction on a wide, single-lane city street at a posted 25 mph. With a broken centerline, ample space and no adjacent travel lane going your way, what minimum passing clearance applies?',d.bike,[1,2,3,4,6],ft,'Give at least '+ft(d.bike)+' of lateral space under these conditions. Slow down, leave extra room and wait if a safe pass is impossible.')
const actions=['Stop and wait for the bus signals to clear','The opposing side is exempt from the bus stop requirement','Only vehicles directly behind the bus must stop']
choose('bus','A school bus in a residential area has red lights flashing on an undivided road in '+name+' with two lanes each way, no turn lane and no median. You approach in the far opposite lane. Which rule applies?',actions,d.exempt?1:0,(d.exempt?'This road configuration qualifies for an opposing-traffic exception.':'Four through lanes alone do not excuse you from stopping here.')+' Traffic behind the bus must stop. Watch for children and obey crossing guards.')
const divided=['NY','RI','WV'].includes(code)?0:code==='NJ'?2:1
choose('bus','In '+name+', a school bus is loading with red lights flashing across a 30-foot grassy median and concrete barrier. There are two lanes each way, no crosswalk and no controlled access. What does opposing traffic do?', ['Stop for the bus despite the divider','Proceed cautiously under the separate-roadway exception','Slow to no more than 10 mph under the special divided-road rule'],divided,['The physical divider does not remove the stop requirement in this situation.','These are physically separate roadways. The exemption applies only on the opposite side. Keep watching for children.','New Jersey requires opposite traffic across a safety island or physical separation to slow to 10 mph or less.'][divided])
if(d.stop)number('bus','In '+name+', you are overtaking a school bus from behind as its red lights begin flashing for a stop. How far back must you stop at a minimum?',d.stop,dist,ft,'Stay at least '+ft(d.stop)+' back. Leave more room when needed and wait until it is legal and safe to proceed.')
if(d.other)number(3,'Which general daytime passenger-car ceiling appears for '+name+' in the IIHS “other roads” category, outside Interstates and limited-access routes?',d.other,vel,mph,'The category ceiling is '+mph(d.other)+'. This is not a default neighborhood limit. Local limits and road conditions can require a much lower speed.')
if(d.access)number(3,'A route in '+name+' uses a limited-access road outside the Interstate system. What daytime maximum does the IIHS comparison list for this category?',d.access,vel,mph,'The comparison lists '+mph(d.access)+' for other limited-access roads. Use the posted speed where you are driving.')
if(code==='DC'){
number('dcd','In the District of Columbia, what default speed applies on an ordinary street with no different designation?',20,vel,mph,'The general District street limit is 20 mph. Special locations such as alleys have their own rules.')
number('dcd','You turn into a District of Columbia alley. What maximum does DDOT give for alleys?',15,[10,15,20,25],mph,'The alley maximum is 15 mph. Blind doorways and pedestrians may call for much less.')
number('dcr','A driver in the District of Columbia accumulates 11 points. How long is the resulting license suspension?',90,[15,30,60,90],v=>v+' days','Ten or eleven points trigger 90 days of suspension. Twelve or more lead to revocation.')
}
if(code==='HI')number('hil','On a curve in Hawaii, what minimum sight distance must approaching drivers in either direction have of your car before you consider a U-turn?',500,[100,200,300,500],ft,'A U-turn is prohibited at a curve or near a crest if you cannot be seen within 500 feet. Check local prohibitions as well.')
if(d.left>=0)choose('right','In '+name+(code==='NY'?' outside New York City':'')+', where can a driver generally turn left at a solid circular red light after stopping and yielding, assuming no special local rules or signs?', ['No general left-on-red permission','From a one-way street onto a one-way street running left','From either a two-way or one-way street onto a one-way street running left'],d.left,['Wait for a signal permitting the turn. Local signage or a specific ordinance may change the rule.','Both streets must be one-way for this exception. Verify direction and check the crosswalk before turning.','The destination must be one-way in your intended direction. The street you leave can carry two-way traffic.'][d.left])
if(d.rr>=0)choose('right','In '+name+(code==='NY'?' outside New York City':'')+', a steady red arrow points right. With no special signs or local overrides, what does the driver guidance say?', ['Wait for a signal permitting the turn','A right turn is generally allowed after a complete stop and yielding','You must turn immediately without stopping'],d.rr===1?1:0,d.rr===1?'A full stop and yielding are essential. Check for pedestrians, bicycles and posted restrictions before deciding whether to turn.':d.rr===2?'An express sign is needed for a right turn on the red arrow. Without it, wait.':'The red arrow restricts movement in its direction. Do not assume a circular red light rule applies.')
if(d.move>=0)choose('move','On a rural four-lane controlled-access highway in '+name+', a disabled private car sits on the shoulder with its hazard lights on. Does the move-over comparison specifically include ordinary stopped cars in these conditions?', ['No general extension to ordinary cars is listed','Yes, the rule extends to private vehicles under these conditions','Only vehicles towing a trailer count'],d.move,'The comparison '+(d.move?'includes stopped private vehicles in this situation.':'does not list ordinary cars under that protection.')+' Give the stopped car room anyway. Check mirrors before changing lanes and slow safely.')
let reductions={AL:15,CO:20,DE:20,FL:20,IN:10,MI:10,OR:5,PA:20,SD:20,TX:20,WY:20}
if(reductions[code])number('move','On a two-lane road posted at 55 mph in '+name+', you cannot safely change lanes away from a stopped police vehicle with warning lights flashing. What speed corresponds to the required minimum reduction?',55-reductions[code],[30,35,40,45,50],mph,'Subtract '+reductions[code]+' mph from the posted 55 mph. Slow further as needed and be prepared to stop.')
if(code==='DC')number('dcd','In the District of Columbia, what limit applies alongside a signed playground in use under the DDOT rule?',15,[10,15,20,25],mph,'The signed playground limit is 15 mph while in use. Slow further if children might enter the road.')
if(code==='HI')number('renew','A Hawaii resident turns 80 and renews a regular license. How long is the usual new term?',2,[1,2,4,8],x=>x+' years','The IIHS table distinguishes a four-year term from age 72 through 79 and a two-year term beginning at 80.')
if(code==='SD')number('bus2','A South Dakota school bus ahead begins flashing amber lights. What speed ceiling applies as you approach?',15,[10,15,20,25],mph,'Slow to 15 mph or less. Be ready to stop when the red lights activate.')
if(code==='WI')choose('bus2','You are in a Wisconsin city area where a school bus may legally load without flashing red lights. Which maneuver is prohibited when passing that bus?', ['Turning right in front of it','Waiting behind the bus','Slowing to watch for children'],0,'Where this exception applies, pass only on the left when safe. Do not turn right across the front of the loading bus.')


const camera=['Both red-light and speed cameras','Red-light cameras only','Speed cameras only','Neither type is listed as in use']
const ci=(d.cam[0]==='yes'?0:2)+(d.cam[1]==='yes'?0:1)
choose('cam','Which traffic camera systems does IIHS report in use somewhere in '+name+' in its December 2026 comparison?',camera,ci,'The reported coverage is “'+camera[ci]+'”. A system in one town does not imply statewide use. Obey controls whether or not a camera is present.')
choose('points','How does '+name+' generally track moving violations for licensing consequences?', ['A driver license point system','A system without standard license points','Only insurance companies keep a record'],d.point?0:1,d.point?'Convictions can add license points. Accumulation may lead to a warning or loss of driving privileges.':'The state can still suspend a license based on offenses or convictions. Insurance ratings are separate.')
const routes={online:'Online, subject to eligibility',both:'Both mail and online options for eligible drivers','by mail':'By mail, subject to eligibility',no:'No routine remote option listed'}
if(d.yr)number('renew','For a typical 35-year-old with a standard full-term license in '+name+', what renewal cycle does IIHS list?',d.yr,['2','4','5','6','8','4 or 8','10','12'],x=>x+' years','The general cycle is '+d.yr+' years. Your actual expiration date controls, especially for a limited-term credential.')
if(d.term)number('renew','A '+name+' driver is now '+d.term[1]+'. Which regular renewal cycle does IIHS list at that age?',d.term[0],[1,2,3,4,5,6,8],x=>x+(+x===1?' year':' years'),'The listed cycle changes to '+d.term[0]+(+d.term[0]===1?' year at age ':' years at age ')+d.term[1]+'. Check whether a new photo or vision screening is also needed.')
if(d.v!==3)choose('renew','What is the routine vision-proof policy at renewal for a 30-year-old in '+name+', according to IIHS?', ['No routine proof listed','Proof at every renewal','Proof when renewing in person'],d.v,['The general table lists no routine requirement. An individual medical review can still apply.','The general renewal rule calls for proof of adequate vision at each renewal.','For this age group the listed vision check applies when renewing in person.'][d.v])
if(d.vage&&code!=='OR')number('renew','At which age does '+name+' begin requiring proof of adequate vision at every renewal under the older-driver rule?',d.vage,[40,60,65,70,75,80],x=>'Age '+x,'The listed threshold is '+d.vage+'. Confirm what documentation the licensing office accepts.')
if(!['AZ','DE','AR','MN','WI','MO'].includes(code))add('renew','For ordinary adult renewals in '+name+', which remote options does the IIHS table list, even if only available on certain cycles?',routes[d.remote],Object.values(routes),'The listed route is “'+routes[d.remote]+'”. Photo age, address changes, testing or a prior remote renewal may require an office visit.')
add('state','Which agency or office is associated with regular driver permit testing in '+name+'?',d.agency,['DMV','BMV','RMV','MVA','DPS','Secretary of Transportation in Washington, D.C.'].filter(x=>!d.agency.includes(x)),'Start with '+d.agency+' for the local testing pathway. Use the linked official resource to confirm locations and appointments.')
if(d.test)number('state','How many questions are listed for the regular '+name+' permit knowledge test in the linked comparison?',d.test,[15,20,25,30,35,40,50],x=>x+' questions','The listed exam contains '+d.test+' questions. Check separate sign sections and passing rules. This practice set always has 50.')
if(d.minutes&&code!=="NH")number('state','How much testing time does the permit comparison report for the standard knowledge exam in '+name+'?',d.minutes,[20,25,30,45,60,75,90],x=>x+' minutes','The reported allowance is '+d.minutes+' minutes. Confirm timing and accommodations before the appointment.')
const [one,total,pd]=d.limits,policy=({MI:'a policy with the lower injury limits chosen by signed election',NJ:'a standard policy rather than the basic option',NH:'a liability policy purchased voluntarily',NY:'a standard policy for nonfatal injuries',KY:'a split-limit policy',UT:'the split-limit option',FL:'ordinary registration without an added financial responsibility order'})[code]||'an ordinary minimum split-limit policy'
const cash=(q,x,e)=>number('ins2',q,x,[5000,10000,15000,20000,25000,30000,35000,40000,50000,65000,100000],money,e)
if(one){
cash('In '+name+', what is the minimum bodily injury liability limit per injured person for '+policy+'?',one*1000,'The per-person limit is '+money(one*1000)+'. This covers liability for injury to another person. It is separate from coverage for your own injuries.')
cash('Several people suffer nonfatal injuries in one crash in '+name+'. For '+policy+', what is the combined minimum bodily injury limit per accident?',total*1000,'The accident limit is '+money(total*1000)+'. Each claim also has a separate per-person ceiling.')
}else{
choose('ins2','Which combination is normally required to register a private car in Florida without additional financial responsibility orders?', ['Personal injury protection and property damage liability','Collision and comprehensive only','Rental reimbursement and towing'],0,'Florida generally requires PIP and property damage liability for registration. A driving record or crash can trigger additional obligations.')
cash('How much personal injury protection is generally required for an ordinary Florida private car registration?',10000,'The standard Florida PIP minimum is $10,000. This coverage is separate from property damage liability.')
}
cash('You damage a fence while driving in '+name+'. What property damage liability minimum applies to '+policy+'?',pd*1000,'The property damage amount is '+money(pd*1000)+' per accident. It concerns damage to other people’s property, not repairs to your own car.')
if(d.fine)number(1,'What first-offense maximum base fine does IIHS report for a 30-year-old driver without a seat belt in '+name+', before fees?',d.fine,[10,15,20,25,30,40,50,60,75,100,200],money,'The listed base amount is '+money(d.fine)+'. Court fees or other charges may change the bill. Buckle up before the vehicle moves.')
if(d.child)choose(1,'Does the '+name+' child restraint rule specify a rear-facing seat for a 15-month-old weighing 20 pounds and measuring 29 inches, still within the seat limits?', ['Yes, rear-facing is specified','A booster alone is sufficient','A lap belt alone is sufficient'],0,'This child falls within the rear-facing category. Check both the restraint label and the vehicle manual. Keep a rear-facing seat away from an active front airbag.')
if(d.rear)choose(1,'How does '+name+' enforce the belt rule for an unbelted 30-year-old rear passenger?', ['Secondary enforcement for this passenger','No adult rear-seat requirement','Primary enforcement in every seat'],0,'The rear passenger is covered, but the stop ordinarily requires a separate basis. The front-seat rule can be enforced differently.')
choose(2,'An experienced driver in '+name+' holds a phone while moving without calling or typing. How does IIHS categorize the statewide rule about holding the device itself?', ['No separate general prohibition on holding alone is listed','Holding is covered by the prohibition','A holding restriction is listed for school and work zones'],d.device,'The distinction is between holding the device and using it for a specific activity. '+(d.device===1?'The law addresses holding.':d.device===2?'Location changes the rule.':'Separate limits on calls, typing or distraction can still apply.')+' Leave the device stowed.')
const interOptions=['No blanket interlock requirement in this category','An interlock is required under the listed rule','No driving option during that suspension','No administrative suspension listed for a first failed test']
add(5,'After a first failed alcohol test in '+name+', how does IIHS describe interlock requirements for driving during an administrative suspension? Assume a standard case at the adult threshold without aggravating factors.',interOptions[d.als],interOptions,'The administrative stage is separate from a criminal conviction. '+(d.als===2?'An interlock does not create permission to drive during this suspension.':d.als===3?'Other court or licensing consequences can still follow.':'Eligibility for restricted driving and conditions for reinstatement are separate. Never drive without authorization.'))
if(code!=='CO')choose(5,'For a first alcohol-impaired driving conviction at the ordinary adult threshold in '+name+', does IIHS list an interlock as a standard penalty or reinstatement condition? Exclude high-BAC and repeat cases.', ['No general mandate in this category','Yes, it is listed for first convictions','Only a passenger may operate the device'],d.first?1:0,'This refers to the penalty or reinstatement stage. '+(d.first?'An interlock is listed for this first-offense category.':'A court order, higher alcohol level or restricted driving request can change the answer.'))
if(d.grad&&code!=='DC')number(0,'For an eligible teen on the earliest standard pathway in '+name+', what minimum age is listed for ending the graduated nighttime restriction, assuming all time and training requirements are satisfied?',d.grad,['16 years','16 years 6 months','17 years','17 years 6 months','18 years'],v=>v,'The listed minimum is '+d.grad+'. A later licensing date, violation or missing course may delay the change.')
if(d.testPass&&code!=='GA'&&code!=='OH'&&code!=='NY')number('state','How many correct responses are listed as the overall passing requirement on the '+d.test+'-question '+name+' knowledge test?',d.testPass,[12,15,16,18,20,22,24,25,28,30,32,35,40].filter(v=>v<d.test),v=>v+' correct','Aim for at least '+d.testPass+' of '+d.test+' on the listed format. Separate section minimums may apply.')
choose('bus2','Does the school bus enforcement comparison list stop-arm camera authorization for '+name+'?', ['No statewide authorization listed by the comparison','Yes, the comparison identifies camera authorization','Cameras are mandatory on every private car'],d.busCam?1:0,'The comparison '+(d.busCam?'identifies camera authority. Deployment depends on the local program.':'does not flag authorization. Officers may still enforce the law.')+' Never use the presence of a camera to decide whether to stop.')
const pointRules={
AR:[10,'triggers the initial point warning letter','A warning comes before the automatic hearing stage at 14 points.'],
CT:[6,'triggers a point warning letter','A warning is separate from the suspension threshold above ten points.'],
GA:[15,'over 24 months can suspend a 30-year-old’s license','Younger drivers can face stricter consequences.'],
KY:[12,'within two years puts an adult at risk of suspension or probation','A hearing can lead to a suspension or probation with training.'],
MI:[12,'in two years triggers a driver assessment reexamination','A reexamination can lead to restrictions, suspension or revocation.'],
MO:[8,'in 18 months triggers suspension','Revocation has different thresholds and lookback periods.'],
NH:[12,'in one calendar year can suspend a driver aged 21 or older','Longer periods have their own cumulative totals.'],
NM:[12,'in twelve consecutive months triggers a one-year suspension','A judge may recommend action at a lower total.'],
NC:[12,'within three years can trigger an initial suspension','A lower threshold can apply after reinstatement.'],
ND:[12,'triggers a points suspension','Additional points can lengthen the suspension.'],
SC:[12,'can lead to a points suspension','This is the total at risk, not a guarantee that lesser violations have no consequences.'],
SD:[15,'in twelve consecutive months triggers suspension','There is also a separate two-year total.'],
VT:[10,'within two years triggers a points suspension','Check your driving record for the dates of the violations.'],
WI:[12,'in twelve months triggers a suspension','The period is based on violation dates.']}
if(pointRules[code]){let [x,q,e]=pointRules[code];number('points','In '+name+', which point total '+q+'?',x,[4,6,8,10,12,15,18],v=>v+' points','The threshold here is '+x+'. '+e)}
const stopConsequences={AR:[250,'minimum fine'],CT:[450,'fine'],DC:[500,'fine'],KY:[200,'minimum fine'],NH:[150,'base fine before assessments for an ordinary violation, excluding passing on the right'],NC:[500,'minimum fine'],RI:[300,'maximum fine'],SC:[500,'minimum fine'],WI:[500,'minimum fine']}
if(stopConsequences[code]){let [x,q]=stopConsequences[code];number('bus2','For a first, officer-cited violation involving passing a stopped school bus in '+name+', what '+q+' does the comparison list, excluding injury cases?',x,[100,150,200,250,300,450,500,750],money,'The cited amount is '+money(x)+'. Court costs, license sanctions and camera citations may follow different rules.')}
const cutoff={AR:18,CT:18,GA:18,MO:18,NH:18,ND:16,SD:16}
if(cutoff[code])number(0,'At what age does the usual nighttime restriction end for a '+name+' teen who meets all other graduation requirements?',cutoff[code],[16,17,18,21],v=>'Age '+v,'The age threshold is '+cutoff[code]+'. Check for outstanding restrictions before driving late.')
function custom(source,q,answer,b,c,e){add(source,q,answer,[b,c],e)}
if(code==='DC'){
custom('dcr','A District of Columbia driver reaches 12 points. What changes compared with a driver who has 11?','Revocation replaces the 90-day suspension','Only a written warning applies','No change until 18 points','At 12 or more points, reinstatement after revocation cannot occur for at least six months.')
custom('dcr','How many points does the District of Columbia assign for following another vehicle too closely?','Two','Four','Six','The District lists tailgating as a two-point offense. Increase your gap before conditions get worse.')}
if(code==='GA')custom(0,'In Georgia, what changes for a teen entering the second six months of a provisional license?','One nonfamily passenger under 21 may ride','Only family members may ride for two full years','Three unrelated teens may ride immediately','The first six months have tighter limits. The next six allow one such passenger.')
if(code==='HI'){
custom('haw','Who may supervise a Hawaii instruction permit holder on an ordinary weekday afternoon?','A properly licensed driver aged 21 or older seated beside the learner','A licensed 18-year-old sibling alone','A licensed adult in a separate following vehicle','The supervising driver must qualify for that vehicle type and sit next to the learner.')
custom('haw','A Hawaii instruction permit holder practices at midnight. Who must be beside the learner?','A qualified licensed parent or guardian','Any licensed coworker','Another instruction permit holder','During the 11 p.m. to 5 a.m. period the supervising adult must also be a parent or guardian.')
custom('haw','Which document supports a Hawaii provisional driver’s late-night trip home from work without a licensed parent present?','A signed employer statement verifying employment and hours','A parking receipt','A permission text from a friend','Carry the required signed work verification. A job alone does not authorize unrelated late-night travel.')
custom('specialHI','For a Honolulu road test in Hawaii, when does the city ask applicants to cancel or reschedule to avoid a no-show?','Before 6 a.m. on the test date','By noon after the missed test','At any time that week','Honolulu sets an early cancellation deadline. Confirm the instructions for your county.')}
if(code==='IA'){
custom('points','In Iowa, how many qualifying moving violations in twelve months can lead to habitual violator action?','Three','Six','Ten','Iowa counts qualifying violations for this action. Suspension or driver improvement may follow.')
custom(0,'In Iowa, a teen has held an intermediate license for a full year but is still 16. Is the usual age requirement for full privileges satisfied?','No, the minimum age is 17','Yes, time licensed is the only condition','Yes, after six months at any age','The ordinary route combines a year at the intermediate stage with the age requirement.')}
if(code==='KY')custom('specialKY','In Kentucky, where must the licensed supervisor aged 21 or older sit while you drive with a permit?','In the front passenger seat','Anywhere in the back','In another car immediately ahead','The supervisor must be seated next to you throughout the drive.')
if(code==='MO'){
custom('miso','A Missouri instruction permit holder aged 16 practices with an unrelated licensed neighbor. What minimum age applies to that supervisor?','21','18','19','At 16 or older the learner may practice with a licensed adult of at least 21 in the front seat beside them.')
custom('miso','In Missouri, a 15-year-old learner wants to practice with a designated adult who is not family or an instructor. What age and licensing experience apply to that designated adult?','At least 25 with at least three licensed years','At least 18 with six months of experience','Any adult who has passed the knowledge test','This route also requires the appropriate written permission. Younger learners have a narrower list of supervisors.')
custom('specialMO','In Missouri, what is different about a school bus in a designated school loading zone where students may not cross the road?','The special school loading-zone exception can apply','Adjacent drivers must always reverse','Only traffic leaving the school must stop','This narrow exception concerns a loading zone at school with no student crossing. Follow directions from staff and watch for children.')
custom('points','In Missouri, a driver reaches 12 points in 12 months. How does this differ from a standard points suspension?','It triggers a one-year revocation','It triggers only a letter','The total resets immediately','Missouri sets a separate revocation threshold for points accumulated within a single year.')}
if(code==='NH')custom('specialNH','A New Hampshire learner aged 15½ practices before obtaining a license. How old must the accompanying licensed responsible adult be?','At least 25','At least 18','At least 20','The person supervising the learner must be a qualified adult of 25 or older.')
if(code==='NM'){
custom('specialNM','How does a qualifying traffic conviction during the New Mexico instruction permit period affect the wait for a provisional license?','Adds 30 days per conviction','Subtracts a week','Has no effect on the period','The state adds 30 days for each qualifying adjudication or conviction to the normal waiting period.')
custom('specialNM','Which adult can accompany a New Mexico provisional license holder after midnight under the supervision exception?','A licensed driver aged at least 21','Any driver aged 17','Any adult with an expired permit','A qualified accompanying driver is one route. Other exceptions may require signed documentation.')}
if(code==='NC')custom('points','A North Carolina license was reinstated after a points suspension. Which new total within three years can lead to another suspension?','Eight points','Fifteen points','Twenty points','The applicable repeat threshold is lower than the initial twelve-point threshold.')
if(code==='ND')custom(0,'A North Dakota teen uses a parent-requested restricted license. Whose car is covered by this special privilege?','A parent’s or guardian’s vehicle','Any rental vehicle','Any vehicle owned by a classmate','The restricted license limits the vehicle as well as night travel.')
if(code==='RI')custom('points','Which Rhode Island lookback period does the state comparison identify for repeated moving convictions that can lead to retraining?','18 months','Three months','Ten years','Multiple convictions within that period can also lead to other sanctions.')
if(code==='SC')custom(0,'What is the earliest age listed for ending South Carolina intermediate nighttime restrictions through the normal time-licensed route?','16 years 6 months','15 years','18 years 6 months','The standard route can end the restriction after a qualifying year. A later start changes the date.')
if(code==='WI'){
custom('wisc','Which moving convictions can trigger doubled demerit points for a Wisconsin probationary driver?','Second and later moving convictions','Every first equipment violation','Only the tenth conviction','The doubling provision applies to subsequent moving convictions during probationary or instructional status.')
custom('wisc','A Wisconsin probationary driver accumulates 16 points in one year. What suspension does WisDOT list?','Six months','Seven days','Two years','A total of 12 through 30 in a twelve-month period falls in the six-month range.')
custom('specialWI','About how early does the Wisconsin handbook recommend signaling a normal city turn?','Three seconds, roughly 100 feet','Only after starting the turn','A full mile on every road','The handbook uses roughly three seconds as a guide. Avoid signaling so early that it suggests a different intersection.')}
if(code==='WY'){
custom('points','What is the Wyoming consequence described for a fourth moving conviction in 12 months?','A 90-day suspension','A written reminder only','An automatic five-year ban','The state comparison tracks conviction count for this suspension.')
custom('wyo','A Wyoming intermediate permit holder must drive home from work after hours. Who signs the exception form?','The employer','Any passenger','A classmate','Carry the signed exception form in the vehicle during the qualifying commute.')
custom('wyo','Who signs the Wyoming intermediate permit exception form for travel to a school activity outside ordinary hours?','A parent or legal guardian','The student alone','A teammate','School and qualifying activity trips use a parent or guardian signature. Work trips have different requirements.')
custom('wyo','In Wyoming, which front passenger can lift intermediate permit restrictions while seated next to the driver?','A fully licensed driver aged at least 18','A learner aged 21','A 16-year-old intermediate driver','The passenger must have full driving privileges and sit beside the driver.')}


if(code==='IN')custom('ind','In Indiana, how old must a licensed spouse be to supervise a learner under the spouse provision?','At least 21','At least 18','At least 19','The spouse must be licensed and at least 21. Separate conditions govern instructors and other supervising drivers.')
if(code==='SD')custom('specialSD','How long must a South Dakota applicant aged 16 or 17 be free of traffic convictions immediately before qualifying for an operator’s license?','Six months','One month','Three months','The six-month condition applies along with the applicable permit requirements.')
if(code==='NH')custom('specialNH','What accommodation does the New Hampshire driver manual describe for applicants needing an oral knowledge test?','Automated audio through headphones','A passenger may read answers aloud','A separate road test replaces the knowledge test','The manual describes an automated oral option. Ask the licensing office for assistance.')
if(output.length<50)throw Error('Incomplete '+code)
output.splice(50)
}
function carPool(code,seed){
function mix(list){const arr=list.slice();for(let i=arr.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=Math.floor(seed/4294967296*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr}
return stateBank(code,mix)
}
function beginLocal(fresh=false){
const code=$('region').value, name=regions.find(r=>r[1]===code)[0]
state.stateOnlyV1??={}
const old=state.stateOnlyV1[code]
let ids=Array.from({length:50},(_,i)=>i)
if(fresh||!old||old.seed===undefined||old.ids.length!==50)state.stateOnlyV1[code]={ids:shuffle(ids),answers:[],seed:Math.floor(Math.random()*4294967296)}
const a=state.stateOnlyV1[code],pool=carPool(code,a.seed)
clearInterval(timer)
mode=name+' · State practice'
qs=a.ids.map(i=>pool[i])
results=a.answers.map((index,i)=>(a.four?qs[i][1]:qs[i][1].original).slice().sort()[index])
at=results.length
persist()
drawState()
ask()
}
function saveLocal(){
const attempt=state.stateOnlyV1[$('region').value]
attempt.four=true;attempt.answers=results.map((v,i)=>qs[i][1].slice().sort().indexOf(v))
persist()
drawState()
}
function finishLocal(){
const code=$('region').value,name=regions.find(r=>r[1]===code)[0]
delete state.stateOnlyV1[code]
const correct=i=>results[i]===qs[i][2],score=qs.filter((_,i)=>correct(i)).length
state.scores[mode]=score+' / 50'
persist()
drawState()
let summary='',review=''
function topic(q){
const n=references.indexOf(q[5])
if([0,11,12,13,14].includes(n))return 'Licensing & records'
if(n===1||n===2||n===4||n===5)return 'Safety & impairment'
return 'Road rules'
}
for(const title of ['Road rules','Safety & impairment','Licensing & records']){
let match=q=>topic(q)===title
let items=qs.map((q,i)=>i).filter(i=>match(qs[i]))
summary+='<p>'+title+' <strong>'+items.filter(correct).length+' / '+items.length+'</strong></p>'
}
for(const good of [false,true]){
let items=qs.map((_,i)=>i).filter(i=>correct(i)===good)
if(items.length)review+='<details '+(good?'':'open')+'><summary>'+(good?'Correct':'Review missed questions')+' ('+items.length+')</summary>'+items.map(i=>'<article class="review"><hr>'+qs[i][0]+explain(i)+'</article>').join('')+'</details>'
}
pop('<small>'+name+' · Car license</small><h2>'+score+' / 50 · '+score*2+'%</h2>'+summary+btn('Try again','beginLocal(true)')+review)
}
let testSession
function shortLaw(row,i,code){
let [q,o,c,e]=row
const [name]=regions.find(x=>x[1]===code)
const [age,hold,hours,night,pass,belt,primary,phone]=rules[code]
if(i===0)q=q.replace('A teen meets all training and consent requirements. What is the earliest age listed for ','With training and consent requirements met, how old must you be to enter ').replace(' in '+name+'?','?')
if(i===1)q=q.replace('For a minor ','For a teen ').replace(' in '+name,'').replace('what is the usual minimum learner period before progressing, assuming other requirements are met?','how long must you usually hold a learner permit?')
if(i===2&&hours)q=q.replace('In '+name+', how many','How many').replace('normally required for a minor','required for a teen')
if(i===3&&!['ID','VT'].includes(code))q=q.replace('In '+name+', a teen subject to intermediate restrictions plans a solo social trip ','A teen with an intermediate license plans to drive alone ').replace('When does the nighttime restriction begin if no exception applies?','When must a trip for fun end?')
if(i===4&&pass>=0)q=q.replace('In '+name+', a teen driver ','A driver ').replace('wants to give unrelated 16-year-old friends a ride for fun. With no adult or exemption, how many such friends are allowed?','is driving without adult supervision. How many unrelated 16-year-old friends can ride for fun?')
if(i===5)q='A 30-year-old passenger is riding in a private car. In which seats does state law generally require a seat belt?'
if(i===6)q='Which seat belt enforcement rule generally applies to a 30-year-old driver?'
if(i===7)q='Which statewide rule covers routine handheld calls by an experienced 35-year-old driving a private car?'
if(i===8)q='What is the general maximum posted speed for cars on urban Interstates, outside specially designated sections?'
if(i===9&&code!=='IN')q=q.replace('A family in '+name+' is planning for ','What is the minimum age for ').replace('. Assuming all other requirements are met, what minimum age does the IIHS summary list?',' if all other requirements are met?')
if(i===11&&code!=='DC')q='Outside specially designated stretches, what is the general maximum posted speed for cars on rural Interstates?'
if(i===12)q='How do the state’s additional rules for novice drivers affect hands-free phone calls?'
if(i===15)q='A 30-year-old is driving a private car. What blood alcohol concentration is illegal even without other evidence of impairment?'
if(q.startsWith('A school bus in a residential'))q='You are in the far opposite lane on a residential street with two lanes each way and no divider. A school bus flashes red lights. What must you do?'
if(q.includes('30-foot grassy median'))q='A school bus flashes red lights across a 30-foot median with a concrete barrier. There are two lanes each way, no crosswalk and no controlled access. What must you do?'
if(q.includes('a solid circular red'))q='After stopping and yielding at a steady circular red light, when is a left turn generally allowed'+(code==='NY'?' outside New York City':'')+'? Assume no special signs or local restrictions.'
if(q.includes('steady red arrow'))q='A steady red arrow points right. There are no special signs or local restrictions'+(code==='NY'?' and you are outside New York City':'')+'. What should you do?'
if(q.includes('cyclist is traveling'))q='You pass a cyclist on a wide city road posted at 25 mph, with a broken centerline and one lane each way. What minimum clearance applies?'
if(q.includes('move-over comparison'))q='A private car has broken down on the shoulder of a rural four-lane freeway with its hazards flashing. Does the move-over law specifically cover it?'
if(q.includes('which point total'))q=q.replace('In '+name+', which','Which')

q=q.replace('what is the usual no-parking distance','what is the usual no-parking distance').replace('What does the driver guidance say?','What should you do?')
if(i===13)q='Does the law require some children to ride in a rear seat when one is available?'
if(i===14)q='What is the maximum base fine for a first offense involving an unrestrained infant?'
if(i===16)q='After a repeat impaired-driving conviction'+(code==='TX'?' within five years of a prior conviction':'')+', is an ignition interlock required as a penalty or to regain driving privileges?'
if(q.includes('Which traffic camera systems'))q='Which automated traffic cameras were in use in this jurisdiction as of December 2026?'
if(q.includes('general daytime passenger-car ceiling'))q='What general daytime maximum applies to cars in the “other roads” category outside Interstates and limited-access highways?'
if(q.includes('limited-access road outside'))q='What general daytime speed limit ceiling applies to a limited-access highway outside the Interstate system?'
if(q.includes('typical 35-year-old'))q='You are 35 and renewing a regular full-term license. How long is the usual term?'
if(q.includes('routine vision-proof'))q='You are 30 and renewing your license. When must you normally show proof of adequate vision?'
if(q.includes('which remote options'))q='If you qualify to renew without visiting a licensing office, which options are listed?'
if(q.includes('What first-offense maximum'))q='A 30-year-old driver is cited for a first seat belt violation. What is the maximum base fine before fees?'
if(q.includes('Which agency or office'))q='Which office handles or oversees the regular learner permit test here?'
if(q.includes('An experienced driver in'))q='An adult driver is holding a phone without calling or typing. What rule applies to holding it while driving?'
if(q.includes('After a first failed alcohol'))q='After a first failed alcohol test at the adult threshold, what interlock rule applies during an administrative suspension?'
if(q.includes('For a first alcohol-impaired'))q='For a first DUI at the adult threshold, is an ignition interlock normally required as a penalty or to regain driving privileges?'
if(q.includes('Does the school bus enforcement'))q='Does the state comparison identify authorization for school bus stop-arm cameras?'
if(q.includes('What does the '+name+' graduated'))q='How does the intermediate license limit the number of teenage friends a driver may carry?'
if(q.includes('on the earliest standard pathway'))q='What is the earliest age the nighttime restriction can end if a teen completes every required step on time?'
if(q.includes('overtaking a school bus'))q='A school bus ahead stops with its red lights flashing. What minimum distance must you leave behind it?'

if(q.includes('wants to make a routine'))q='Are there extra restrictions on hands-free calls for beginning drivers?'
if(q.includes('at what distance from an approaching'))q='You are using high beams. At what distance must you dim them for an oncoming driver?'
if(q.includes('high-beam dimming distance'))q='You approach a car from behind at night. When must you switch from high beams to low beams?'



row[0]=q
return row
}
function makePaper(code,seed,local=false){
let rand=seed
const mix=list=>{let arr=list.slice();for(let i=arr.length-1;i>0;i--){rand=(Math.imul(rand,1664525)+1013904223)>>>0;let j=Math.floor(rand/4294967296*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr}
const [name,,url]=regions.find(r=>r[1]===code)
let laws=carPool(code,seed).map((row,i)=>shortLaw(row,i,code))
if(local)return mix(laws.map(row=>{
const n=references.indexOf(row[5])
return {row,topic:[0,11,12,13,14].includes(n)?'Licensing & records':[1,2,4,5].includes(n)?'Safety & impairment':'Road rules'}
}))
const choices=laws.map((q,i)=>i),road=choices.filter(i=>i>=18&&/light|high.beam|parking|clearance|hydrant|crosswalk|school bus|turn |cyclist|move-over|lane|wipers|visibility|dimming|playground|alley|police vehicle|unrestrained|rear-facing|speed ceiling/i.test(laws[i][0])&&!/fine|camera|comparison|point|fee|penalty|system|renewal/i.test(laws[i][0]))
let priority=[...road.filter(i=>/school bus|turn |cyclist|flashing|police vehicle/.test(laws[i][0])),5,15,3,7, ...mix(road),...mix([0,1,2,4,6,8,10,12,9]),...choices.filter(i=>i>=18&&/permit|driving|qualifying|speed|license/.test(laws[i][0])&&!/fine|interlock|renewal|camera|comparison|fee|IIHS/.test(laws[i][0]))]
let ids=[...new Set(priority)].filter(i=>!(/IIHS|comparison|summary|no separate teen passenger/i.test(laws[i][0])||i===4&&rules[code][4]<0)).slice(0,22)
let selected=ids.map(i=>({row:laws[i],topic:'Local rules'}))
for(let [tag,amount,title] of [['sign',8,'Road signs'],['J',7,'Right-of-way'],['L',7,'Road skills'],['S',50-selected.length-22,'Safe driving']]){
const pool=permitItems.filter(([type])=>tag==='sign'?!isNaN(+type):type===tag)
for(let [type,q,c,a,b,e] of mix(pool).slice(0,amount)){
const pic=tag==='sign'?+type:null
selected.push({row:[q,permitOptions(q,mix([c,a,b])),c,e,null,null,url,name],topic:title,pic})
}}
if(selected.length!==50)throw Error('Incomplete paper '+code+' '+selected.length)
return mix(selected)
}
function formatPaper(code,seed,local,f){
let rand=seed
const mix=list=>{let arr=list.slice();for(let i=arr.length-1;i>0;i--){rand=(Math.imul(rand,1664525)+1013904223)>>>0;const j=Math.floor(rand/4294967296*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr}
const [name,,url]=regions.find(r=>r[1]===code)
const laws=makePaper(code,seed,true).filter(x=>!(/questions are listed|testing time does|overall passing requirement|knowledge exam in|knowledge test in the linked/i.test(x.row[0])))
const regular=makePaper(code,seed,false)
const useful=regular.filter(x=>x.topic==='Local rules')
const combined=[...useful,...laws.filter(x=>!useful.some(z=>z.row[0]===x.row[0]))]
const skills=[],pictures=[]
for(const [tag,q,c,a,b,e] of mix(permitItems)){
const pic=isNaN(+tag)?null:+tag
const topic=pic!==null?'Road signs':({J:'Right-of-way',L:'Road skills',S:'Safe driving'})[tag]
;(pic!==null?pictures:skills).push({row:[q,permitOptions(q,mix([c,a,b])),c,e,null,null,url,name],topic,pic})
}
const signCount=f.signs||Math.max(0,f.n-combined.length-skills.length,local&&f.n<60?0:Math.round(f.n*.16))
const required=f.n-signCount
const localCount=Math.min(combined.length,local?required:Math.max(required-skills.length,Math.round(required*.55)))
const selectedSigns=pictures.slice(0,signCount)
const selectedRules=mix([...combined.slice(0,localCount),...skills.slice(0,required-localCount)])
if(selectedRules.length+selectedSigns.length!==f.n)throw Error('Incomplete exam '+code)
if(f.signs)return f.first?[...selectedSigns,...selectedRules]:[...selectedRules,...selectedSigns]
return mix([...selectedRules,...selectedSigns])
}
function gradePaper(f,paper,good){
const correct=paper.filter((_,i)=>good(i)).length
const signCorrect=paper.filter((x,i)=>x.pic!=null&&good(i)).length
const check=evaluatePaper(f,correct,signCorrect)
let summary='<div class="verdict '+(check.passed?'pass':'retry')+'">'+(check.passed?'Passed practice test':'Did not pass')+'</div><p>'+(f.note?'Estimated practice target':'Required')+' · '+f.desc+'</p>'
if(f.signMin)summary+='<p class="sections">Signs · '+signCorrect+' / '+f.signs+(check.signOK?' ✓':' · need '+f.signMin)+(f.lawMin?'<br>Knowledge · '+(correct-signCorrect)+' / '+f.rules+(check.lawOK?' ✓':' · need '+f.lawMin):'')+'</p>'
return {summary,passed:check.passed,correct}
}
function testKey(f,local){return f.key+(local?'-laws':'-road')}
function showPermit(fresh=false,local=false){
const code=$('region').value
if(!code)return
const f=examFormat(code),key=testKey(f,local)
state.permitV3??={}
if(fresh||!state.permitV3[key]||state.permitV3[key].picks.length!==f.n)state.permitV3[key]={seed:Math.floor(Math.random()*4294967296),cursor:0,picks:Array(f.n).fill(null),flags:[]}
const session=state.permitV3[key]
testSession={key,local,code,session,f,paper:formatPaper(code,session.seed,local,f)}
if(!session.four){
 session.picks=session.picks.map((pick,i)=>{
  const choices=testSession.paper[i].row[1]
  return pick===null?null:choices.indexOf(choices.original[pick])
 })
 session.four=true
}
persist();drawState();paperPage(session.cursor)
}

function paperPage(i){
const {session:s,paper,code,f}=testSession
s.cursor=i
persist()
if(i===paper.length)return paperCheck()
let {row:[q,o],topic,pic}=paper[i]
let picked=s.picks[i],flag=s.flags.includes(i)
pop('<div class="examBody"><small>'+code+' · '+(f.signs?(pic!=null?'SIGNS':'KNOWLEDGE'):'PERMIT TEST')+'　'+(i+1)+' / '+paper.length+'</small><progress max="'+paper.length+'" value="'+s.picks.filter(v=>v!==null).length+'"></progress>'+(pic!=null?'<div class="examSign" role="img" aria-label="'+'Road sign illustration'+'">'+sign(pic)+'</div>':'')+'<h2>'+q+'</h2>'+o.map((v,j)=>'<button class="option answerChoice" aria-pressed="'+(picked===j)+'" onclick="paperPick('+j+')"><span>'+'ABCD'[j]+'</span>'+v+'</button>').join('')+'<div class="examNav">'+(i?btn('Back','paperPage('+(i-1)+')','plain'):'')+btn(flag?'Unflag':'Flag','paperFlag()','plain')+btn(i===paper.length-1?'Review →':'Next →','paperPage('+(i+1)+')')+'</div><button class="linkBtn" onclick="paperPage(testSession.paper.length)">Review answers · '+s.flags.length+' flagged</button></div>')
}
function paperPick(j){
const s=testSession.session
s.picks[s.cursor]=j;persist();drawState()
inside.querySelectorAll('.answerChoice').forEach((b,k)=>b.setAttribute('aria-pressed',k===j))
inside.querySelector('progress').value=s.picks.filter(x=>x!==null).length
if(s.cursor<s.picks.length-1)inside.querySelector('.examNav .primary').textContent='Next →'
}
function paperFlag(){
const s=testSession.session
flip(s.flags,s.cursor);paperPage(s.cursor)
}
function paperCheck(){
let {session:s,code}=testSession,empty=s.picks.indexOf(null)
pop('<small>'+code+' · PERMIT TEST</small><h2>Review answers</h2><p>'+s.picks.filter(v=>v!==null).length+' of '+s.picks.length+' answered · '+s.flags.length+' flagged</p><p>Choose a number to revisit it. Blue means answered and gold marks a flag.</p><div class="numberGrid">'+s.picks.map((v,j)=>'<button class="'+(v!==null?'filled ':'')+(s.flags.includes(j)?'marked':'')+'" aria-label="Question '+(j+1)+(v!==null?' answered':' skipped')+(s.flags.includes(j)?' flagged':'')+'" onclick="paperPage('+j+')">'+(j+1)+'</button>').join('')+'</div>'+ (empty===-1?btn('Submit test','paperFinish()'):btn('Go to first unanswered →','paperPage('+empty+')')))
}
function paperFinish(){
const {paper,session:s,code,key,local,f}=testSession
const good=i=>paper[i].row[1][s.picks[i]]===paper[i].row[2]
const score=paper.filter((_,i)=>good(i)).length
const name=paper[0].row[7]
const grade=gradePaper(f,paper,good)
student.permit(paper,s.picks,code,local,f,score)
state.scores[key+'-permit']=score+' / '+f.n+' · '+(grade.passed?'Passed':'Did not pass')
delete state.permitV3[key]
persist();drawState()
const groups=[...new Set(paper.map(x=>x.topic))].sort()
const subset=fn=>paper.map((a,i)=>i).filter(fn)
let body='<small>'+name+' · PERMIT PRACTICE</small><h2>'+score+' / '+f.n+' · '+Math.round(score*1000/f.n)/10+'%</h2>'+grade.summary+groups.map(g=>{const set=subset(i=>paper[i].topic===g);return '<div class="topicScore">'+g+'<b>'+set.filter(good).length+' / '+set.length+'</b></div>'}).join('')+'<p>Practice score only. Your licensing office sets the passing requirements.</p>'+btn('Take another test','showPermit(true,'+local+')')
for(let ok of [false,true]){
let set=subset(i=>good(i)===ok)
if(!set.length)continue
body+='<details '+(ok?'':'open')+'><summary>'+(ok?'Correct':'Review missed questions')+' ('+set.length+')</summary>'+set.map(i=>{
const {row:[q,o,c,e,j,ref,url],pic}=paper[i]
return '<article class="review"><hr><small>QUESTION '+(i+1)+(s.flags.includes(i)?' · FLAGGED':'')+'</small>'+(pic!=null?sign(pic):'')+'<b>'+q+'</b>'+(ok?'':'<p>Your answer · '+o[s.picks[i]]+'</p>')+'<p><strong>Correct answer · '+c+'</strong></p><p>'+e+'</p>'+(ref?localSources(paper[i].row):'<a href="'+url+'" target="_blank" rel="noopener">'+name+' driver resources ↗</a>')+'</article>'
}).join('')+'</details>'
}
pop(body)
}
function fourthChoices(){return {"rules":{"Front and rear seats|Front seats only|No general adult belt mandate":"Rear seats only","No general adult mandate|Primary enforcement|Secondary enforcement":"Only after a collision","All drivers can make handheld calls anywhere|No separate total novice ban is listed|Some novice drivers face a broader ban that includes hands-free calls":"A ban only during daylight hours","A rear placement rule applies to at least some children|The front seat is required for infants|The state summary lists no specific rear-seat preference":"Only the middle seat is legal for all children","No general requirement listed in this category|Required in this category|Required only for commercial trucks":"Required only on commercial vehicles","Both adults must buckle up under the general law|Neither adult is covered by a general belt mandate|Only the driver is covered by the general adult rule":"Only the rear passenger must buckle up","Half an hour after sunset until half an hour before sunrise|Only after midnight|Sunset to sunrise":"From midnight until sunrise","Use headlights with the wipers|Use only parking lights|Wait until the streetlights come on":"Use the hazard flashers instead","Only vehicles directly behind the bus must stop|Stop and wait for the bus signals to clear|The opposing side is exempt from the bus stop requirement":"Stop only for a bus facing you","Proceed cautiously under the separate-roadway exception|Slow to no more than 10 mph under the special divided-road rule|Stop for the bus despite the divider":"Stop until the bus driver waves you across the median","From a one-way street onto a one-way street running left|From either a two-way or one-way street onto a one-way street running left|No general left-on-red permission":"From a one-way street onto a two-way street","No general extension to ordinary cars is listed|Only vehicles towing a trailer count|Yes, the rule extends to private vehicles under these conditions":"Only vehicles parked in a travel lane qualify","A driver license point system|A system without standard license points|Only insurance companies keep a record":"Automatic suspension for every moving violation","No routine proof listed|Proof at every renewal|Proof when renewing in person":"Only after a failed road test","No adult rear-seat requirement|Primary enforcement in every seat|Secondary enforcement for this passenger":"Enforcement only for out-of-state drivers","A holding restriction is listed for school and work zones|Holding is covered by the prohibition|No separate general prohibition on holding alone is listed":"Holding a phone is restricted only on toll roads","No general mandate in this category|Only a passenger may operate the device|Yes, it is listed for first convictions":"Only during the road test","Cameras are mandatory on every private car|No statewide authorization listed by the comparison|Yes, the comparison identifies camera authorization":"Authorized only for railroad crossings","A right turn is generally allowed after a complete stop and yielding|Wait for a signal permitting the turn|You must turn immediately without stopping":"Proceed after sounding the horn without stopping","A booster alone is sufficient|A lap belt alone is sufficient|Yes, rear-facing is specified":"A forward-facing booster is required","120 days|180 days|30 days":"90 days","$100|$25|No base fine listed":"$200","Both categories|Rural Interstate|Urban Interstate":"Neither category","No change until 18 points|Only a written warning applies|Revocation replaces the 90-day suspension":"An additional 30-day suspension only","Four|Six|Two":"Eight","Exactly one friend on every trip|No friends until age 18|No separate teen passenger cap listed":"Two friends on every trip regardless of age","Collision and comprehensive only|Personal injury protection and property damage liability|Rental reimbursement and towing":"Uninsured motorist coverage alone","One nonfamily passenger under 21 may ride|Only family members may ride for two full years|Three unrelated teens may ride immediately":"Up to four unrelated teens may ride","A licensed 18-year-old sibling alone|A licensed adult in a separate following vehicle|A properly licensed driver aged 21 or older seated beside the learner":"An unlicensed adult in the front seat","A qualified licensed parent or guardian|Another instruction permit holder|Any licensed coworker":"A licensed neighbor aged 17","A parking receipt|A permission text from a friend|A signed employer statement verifying employment and hours":"A copy of the vehicle registration","At any time that week|Before 6 a.m. on the test date|By noon after the missed test":"Within two days after the appointment","An eligible adult must accompany the driver|Any teenage friend is enough|No supervision is needed after passing the road test":"A school ID waives the restriction","Completion of approved driver education|The date of the first freeway trip|The number of different cars used":"The number of written test attempts","At least 18|At least 19|At least 21":"At least 25","Exactly one friend on every trip|No friends until age 18|Parental choice can affect the limit":"Three friends regardless of parental approval","Six|Ten|Three":"Twelve","No, the minimum age is 17|Yes, after six months at any age|Yes, time licensed is the only condition":"Yes, if the driver has never driven at night","Anywhere in the back|In another car immediately ahead|In the front passenger seat":"In the back seat directly behind the learner","18|19|21":"25","Any adult who has passed the knowledge test|At least 18 with six months of experience|At least 25 with at least three licensed years":"At least 16 with a learner permit","Adjacent drivers must always reverse|Only traffic leaving the school must stop|The special school loading-zone exception can apply":"Only vehicles in the bus lane must stop","It triggers a one-year revocation|It triggers only a letter|The total resets immediately":"It doubles the next registration fee","At least 18|At least 20|At least 25":"At least 16","A passenger may read answers aloud|A separate road test replaces the knowledge test|Automated audio through headphones":"A friend may translate the questions without approval","Adds 30 days per conviction|Has no effect on the period|Subtracts a week":"Reduces the period by 30 days","A licensed driver aged at least 21|Any adult with an expired permit|Any driver aged 17":"A passenger with a learner permit","Eight points|Fifteen points|Twenty points":"Thirty points","A parent’s or guardian’s vehicle|Any rental vehicle|Any vehicle owned by a classmate":"Only a vehicle owned by the driving school","100 hours|25 hours|50 hours":"10 hours","12 correct|15 correct|16 correct":"14 correct","18 months|Ten years|Three months":"Five years","15 years|16 years 6 months|18 years 6 months":"14 years","One month|Six months|Three months":"Twelve months","No driving after 9 p.m.|No driving after midnight|No general nighttime curfew":"No driving after 6 p.m.","Slowing to watch for children|Turning right in front of it|Waiting behind the bus":"Leaving extra space beside the bus","Every first equipment violation|Only the tenth conviction|Second and later moving convictions":"Every parking ticket","Seven days|Six months|Two years":"Three years","A full mile on every road|Only after starting the turn|Three seconds, roughly 100 feet":"Only once the wheels begin to turn","A 90-day suspension|A written reminder only|An automatic five-year ban":"A mandatory written test with no suspension","A classmate|Any passenger|The employer":"The insurance agent","A parent or legal guardian|A teammate|The student alone":"The vehicle dealer","A 16-year-old intermediate driver|A fully licensed driver aged at least 18|A learner aged 21":"An unlicensed parent aged 25"},"permit":["Stop beyond the crosswalk","Speed up to enter ahead of traffic","The load limit for a bridge","The lowest legal speed in rain","A drawbridge","A permanent truck route","Use the shoulder to enter the ramp","A lane change to the right","Move across the center line","A narrow bridge ahead","When the engine overheats","At a highway exit","The shoulder becomes a travel lane","It identifies a hospital entrance","Whether your navigation system shows a delay","The driver with the larger car","Turn immediately if you signaled first","Pass on the shoulder","Reverse to the nearest stop line","Both must wait for a traffic officer","Enter first if you are turning right","Follow the car ahead without a separate stop","Yield only to traffic from the left","Wait beside the first vehicle in the intersection","Only if you remain in the opposing lane after passing","Flash the high beams instead of checking","Enter at half the speed of traffic","Make a U-turn across the median","Make the turn from the lane to your left","Move alongside the truck on its right","Watch only the mirror on the driver side","At a right angle to the roadway","On the first rail","Signal left to discourage passing","Angle them left halfway into the turn","Set cruise control to hold speed","Hazard lights instead of headlights","Pull the parking brake","Apply the parking brake before the pedal","Flash your brake lights repeatedly to warn them off","At the dashboard until the car passes","Accelerate along the shoulder","Follow another vehicle closely to stay alert","Take a larger dose to finish the trip sooner","A meal immediately after drinking","A minimum speed","A toll plaza","A county road","Only bicycles can approach from ahead","The pavement ends"],"car":["Continue at the posted speed if the road is empty","Keep a minimum speed","Follow the car ahead into the intersection","A permanent speed limit increase","Pass using the shoulder","Turn on the assumption the lane is clear","Wave the opposing driver through first","Follow the nearest vehicle without checking the other lane","Look only at the road directly ahead","Stop in the travel lane to recheck your route","Use the shoulder to get around the other car","Enter at a fixed speed regardless of traffic","Count vehicles in the next lane","Use cruise control to maintain the same speed","Move toward the middle of two lanes","Wait until you hear a horn","Interior lights","Accelerate through the water","Only the left side mirror","Increase speed to get through the fog sooner","Check only the view through the windshield","Flash the headlights to warn cyclists behind you","Turn the wheel and reverse in a different direction","Leave the engine running in Drive","Pull alongside the cab on its right","When the rear of your car can stay on the tracks","Move into the bike lane beside the cyclist","Enough room to share the lane side by side","Read it during a turn at low speed","Drive faster to shorten the trip","Take it with coffee and drive immediately","While backing out of a driveway"]}}


// Keep the original seeded shuffle sequence so saved tests retain their questions.
function four(options,extra,question){
 if(!extra||options.includes(extra))throw Error('Check alternatives for '+question)
 const position=Array.from(question+options.join('|')).reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261)>>>30
 const choices=options.slice()
 choices.splice(position,0,extra)
 choices.original=options
 return choices
}
function permitOptions(q,options){
 return four(options,alternatives.permit[permitItems.findIndex(x=>x[1]===q)],q)
}

let liveAttempt=null
const attemptKey='cdlm-exam-1'
function rememberExam(){
 if(!liveAttempt)return
 const remaining=end===null?null:Math.max(0,end-Date.now())
 const saved={...liveAttempt,remaining,at,picks:results.map((v,i)=>qs[i][1].indexOf(v))}
 try{localStorage.setItem(attemptKey,JSON.stringify(saved))}catch{}
}
function savedExam(){
 try{
  const s=JSON.parse(localStorage.getItem(attemptKey))
  if(!s||!['0','1','2','3','4','5','6','7','8','mixed','classA'].includes(s.kind))return
  if(s.rows.length!==(cdlLengths[+s.kind]||(s.kind==='mixed'?50:70))||!Number.isInteger(s.at)||s.at<0||s.at>=s.rows.length)return
  if(![0,10,15,30].includes(s.minutes)||s.remaining!==null&&(!Number.isFinite(s.remaining)||s.remaining<=0))return
  if(!s.rows.every(([i,j,order])=>Number.isInteger(i)&&Number.isInteger(j)&&bank[i]?.[j]&&order.length===4&&order.slice().sort().join('')==='0123'))return
  if(!Array.isArray(s.picks)||s.picks.length<s.at||s.picks.length>s.at+1||!s.picks.every(v=>[0,1,2,3].includes(v)))return
  return s
 }catch{}
}
function examName(kind){return cdlTitles[+kind]||(kind==='mixed'?'Mixed review':'Pennsylvania Class A')}
function displayResume(){
 const el=$('resumeExam')
 if(!el)return
 const s=savedExam()
 el.hidden=!s
 if(s){
  const seconds=Math.ceil(s.remaining/1000)
  $('resumeInfo').textContent=examName(s.kind)+' · Question '+(s.at+1)+' of '+s.rows.length+' · '+(s.remaining===null?'Untimed':Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')+' left')
 }
}
function resumeExam(){
 const s=savedExam()
 if(!s)return displayResume()
 $('examTime').value=String(s.minutes)
 const list=s.rows.map(([i,j,order])=>{
  const [q,o,k,e]=bank[i][j]
  return [q,order.map(n=>o[n]),o[k],e,i]
 })
 cdlTitle=examName(s.kind)
 start(list,'Exam',()=>exam(s.kind),s)
}
function beginExam(kind){
 const saved=savedExam()
 if(!saved)return exam(kind)
 const prompt=$('replaceExam')
 if(!prompt){
  if(confirm('Start a new exam and replace your saved attempt?'))exam(kind)
  return
 }
 if(prompt.open)return
 $('newSubject').textContent=examName(kind)
 $('oldSubject').textContent=examName(saved.kind)
 $('savedAt').textContent=(saved.at+1)+' of '+saved.rows.length
 prompt.returnValue='cancel'
 prompt.onclose=()=>{
  if(prompt.returnValue==='replace')exam(kind)
 }
 prompt.showModal()
}
function pauseExam(){
 if(!liveAttempt)return
 clearInterval(timer)
 rememberExam()
 liveAttempt=null
 displayResume()
}
window.addEventListener('pagehide',pauseExam)
window.addEventListener('pageshow',e=>{if(e.persisted&&mode==='Exam'&&modal.open&&!liveAttempt&&$('advance'))modal.close();displayResume()})
displayResume()


// Local student progress shared across learning pages.
const student=(()=>{
 const key='cdlm.student.v1',day=()=>{let d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
 const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}}
 let memory
 const get=()=>memory||Object.assign({days:[],right:0,total:0,miss:[],cleared:0,perfect:false},read(key))
 function update(fn){
  const data=get(),today=day()
  if(!data.days.includes(today))data.days.push(today)
  fn?.(data)
  try{localStorage.setItem(key,JSON.stringify(data))}catch{
   memory=data
   if(!document.getElementById('saveWarning')){
    let p=document.createElement('p');p.id='saveWarning';p.role='alert';p.textContent='Browser storage unavailable or full. New progress may be lost when leaving this page.';document.querySelector('header').after(p)
   }
  }
 }
 const nav=document.querySelector('#side nav')
 if(nav&&!nav.querySelector('[href="dashboard.html"]'))nav.insertAdjacentHTML('afterbegin','<a aria-label="My Dashboard" title="My Dashboard" href="dashboard.html"><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M3 3h7v10H3zM14 3h7v6h-7zM3 17h7v4H3zM14 13h7v8h-7z"/></svg><span>My Dashboard</span></a>')
 const academy=$('academy')
 if(academy)new MutationObserver(()=>{if(academy.querySelector('.ac-unlocked'))update()}).observe(academy,{childList:true})
 document.addEventListener('click',e=>{if(e.target.closest('.fc-rate button[data-rate]:enabled'))update()},true)
 function record(data,[q,o,c,e],choice,topic){
  if(choice==null)return
  data.total++
  let index=data.miss.findIndex(x=>x.q===q&&x.c===c&&x.topic===topic)
  if(choice===c){
   data.right++
   if(index>=0){data.miss.splice(index,1);data.cleared++}
  }else if(index<0)data.miss.push({q,o,c,e,topic})
 }
 function practice(row,choice,label){update(d=>{
  record(d,row,choice,label)
  const i=cdlTitles.indexOf(label)
  if(i>=0)trackStudy(d,'cdl'+i,choice===row[2])
 })}
 function finishTest(){
  update(d=>{
   if(mode==='Exam'&&liveAttempt)trackStudy(d,'cdl'+liveAttempt.kind,null,{hits:qs.filter((r,i)=>r[2]===results[i]).length,size:qs.length})
   if(mode==='Exam')qs.forEach((row,i)=>record(d,row,results[i],cdlTitles[row[4]]))
   if(mode!=='Exam'&&qs.length&&qs.every((row,i)=>row[2]===results[i]))d.perfect=true
  })
 }
 function permit(paper,picks,code,local,f,score){
  if(!local)update(d=>trackStudy(d,"car-"+code+"-"+Number(f.variant||0)+"-"+paper.length,null,{hits:score,size:paper.length}))
  update(d=>paper.forEach(({row,pic},i)=>{
   const copy=row.slice()
   if(Number.isInteger(pic))copy[0]=sign(pic)+copy[0]
   record(d,copy,row[1][picks[i]],code+' permit')
  }))
 }
 function trackStudy(data,id,answer,exam){
 const all=data.readiness??={}
 const entry=all[id]??={practice:[],exams:[]}
 if(exam)entry.exams=[...entry.exams,exam].slice(-3)
 else entry.practice=[...entry.practice,Number(answer)].slice(-50)
 data.recentTrack=id
}
function drawReadiness(d){
 const all=d.readiness||{}
 const tracks=cdlTitles.map((title,i)=>['cdl'+i,title])
 tracks.push(['cdlmixed','Mixed review'],['cdlclassA','Pennsylvania Class A'])
 tracks.unshift(['car','Regular car license (Class C)'])
 const select=$('readySubject')
 for(const [id,label] of tracks)select.add(new Option(label,id))
 const recent=selectedTrack||d.recentTrack||'cdl0'
 const previous=recent.match(/^car-([A-Z]{2})-(\d+)-\d+$/)
 select.value=previous?'car':tracks.some(t=>t[0]===recent)?recent:'cdl0'
 const box=document.createElement('div')
 box.className='permitChoice'
 box.innerHTML='<label for="readyState">State</label><select id="readyState"></select><div id="readyType"><label for="readyPath">Applicant type</label><select id="readyPath"></select></div>'
 $('readyReport').before(box)
 const region=$('readyState'),path=$('readyPath')
 region.innerHTML="<option value=\"\">Choose your state or D.C.</option><option value=\"AL\">Alabama</option><option value=\"AK\">Alaska</option><option value=\"AZ\">Arizona</option><option value=\"AR\">Arkansas</option><option value=\"CA\">California</option><option value=\"CO\">Colorado</option><option value=\"CT\">Connecticut</option><option value=\"DE\">Delaware</option><option value=\"DC\">District of Columbia</option><option value=\"FL\">Florida</option><option value=\"GA\">Georgia</option><option value=\"HI\">Hawaii</option><option value=\"ID\">Idaho</option><option value=\"IL\">Illinois</option><option value=\"IN\">Indiana</option><option value=\"IA\">Iowa</option><option value=\"KS\">Kansas</option><option value=\"KY\">Kentucky</option><option value=\"LA\">Louisiana</option><option value=\"ME\">Maine</option><option value=\"MD\">Maryland</option><option value=\"MA\">Massachusetts</option><option value=\"MI\">Michigan</option><option value=\"MN\">Minnesota</option><option value=\"MS\">Mississippi</option><option value=\"MO\">Missouri</option><option value=\"MT\">Montana</option><option value=\"NE\">Nebraska</option><option value=\"NV\">Nevada</option><option value=\"NH\">New Hampshire</option><option value=\"NJ\">New Jersey</option><option value=\"NM\">New Mexico</option><option value=\"NY\">New York</option><option value=\"NC\">North Carolina</option><option value=\"ND\">North Dakota</option><option value=\"OH\">Ohio</option><option value=\"OK\">Oklahoma</option><option value=\"OR\">Oregon</option><option value=\"PA\">Pennsylvania</option><option value=\"RI\">Rhode Island</option><option value=\"SC\">South Carolina</option><option value=\"SD\">South Dakota</option><option value=\"TN\">Tennessee</option><option value=\"TX\">Texas</option><option value=\"UT\">Utah</option><option value=\"VT\">Vermont</option><option value=\"VA\">Virginia</option><option value=\"WA\">Washington</option><option value=\"WV\">West Virginia</option><option value=\"WI\">Wisconsin</option><option value=\"WY\">Wyoming</option>"
 region.value=chosenState??previous?.[1]??state.carRegion??''
 function setOptions(){
  const code=region.value,options=pathways[code]||[]
  $('readyType').hidden=!options.length
  path.replaceChildren()
  for(const [i,label] of options.entries())path.add(new Option(label,i))
  const v=chosenPaths[code]??(previous?.[1]===code?Number(previous[2]):state.paths?.[code])
  if(options[v])path.value=String(v)
 }
 setOptions()
 region.onchange=()=>{chosenState=region.value;setOptions();report()}
 path.onchange=()=>{chosenPaths[region.value]=Number(path.value);report()}
 function report(){
  const isCar=select.value==='car',code=region.value
  box.hidden=!isCar
  if(isCar&&!code){
   $('readyReport').innerHTML='<p>Choose your state to start a regular car permit practice test. License names vary by state.</p>'
   return
  }
  const f=isCar?examFormat(code,Number(path.value)||0):null
  const id=isCar?'car-'+code+'-'+f.variant+'-'+f.n:select.value,solo=isCar||['cdlmixed','cdlclassA'].includes(id)
  const pending=isCar&&state.permitV3?.[testKey(f,false)]?.picks?.length===f.n
  const {practice:p,exams:x}=all[id]||{practice:[],exams:[]}
  const count=p.length,hits=p.reduce((a,b)=>a+b,0),avg=x.length?x.reduce((sum,test)=>sum+test.hits/test.size,0)/x.length:null
  const accuracy=count>=10?hits/count:null
  const score=avg==null?accuracy:accuracy==null?avg:0.6*avg+0.4*accuracy
  const value=score==null?null:Math.round(score*100)
  const stage=value===null?'Getting started':solo?'Exam average':accuracy==null?'Preliminary · exams only':avg==null?'Preliminary · practice only':'Practice + exams'
  const usePractice=!solo&&(count<10||avg!==null&&accuracy<avg)
  const action=isCar?(pending?'Resume':'Start')+' '+region.selectedOptions[0].text+' practice test':usePractice?'Practice this subject':'Take a mock exam'
  const href=isCar?'car.html?state='+code+'&permit='+f.variant:(usePractice?'practice.html':'exam.html')+'?subject='+encodeURIComponent(id.slice(3))
  const advice=isCar?f.n+' questions · Submit this test to update your readiness.':usePractice?(count<10?'Answer '+(10-count)+' more practice '+(count===9?'question':'questions')+' for a practice score.':'Focus on questions you missed in this subject.'):avg===null?'Submit a mock exam for this subject.':'Take another exam to check your consistency.'
  const breakdown=(!solo?'<p>Practice <b>'+hits+' / '+count+' correct</b></p>':'')+'<p>Mock exams <b>'+(x.length?x.map(t=>t.hits+'/'+t.size).join(' · '):'None yet')+'</b></p>'
  $('readyReport').innerHTML='<div class="readyLine"><strong>'+(value===null?'—':value+'%')+'</strong><span>'+stage+'</span></div><div class="readyBar"><div style="width:'+(value??0)+'%"></div></div>'+breakdown+'<p>'+advice+'</p><a href="'+href+'">'+action+' →</a><details><summary>How this estimate works</summary><p>'+(solo?'This format uses the average percentage from up to three recent submitted mock exams.':'Your last 50 practice answers count for 40% after 10 answers. The average of your last three submitted mock exams counts for 60%. If only one is available, it supplies the preliminary score.')+' Timed-out questions count as incorrect on exams. Lesson XP and mistake retries are excluded. Tracking starts with this update.</p></details>'
  if(isCar){const reportBox=$('readyReport');reportBox.prepend(reportBox.querySelector('a'))}
 }
 select.onchange=()=>{selectedTrack=select.value;report()}
 report()
}
let chosenState,chosenPaths={},selectedTrack


 const panel=$('studentHome')
 if(panel){
  const names=["Air Brakes","Pre-Trip Inspection","Road Signs","HazMat Placards","Intersections","Turns","Railroad Crossings","Work Zones","Following Distance","Speed Management","Lane Positioning","Parking & Backing","Curves & Downgrades","Night Driving","Bad Weather Driving","Hazard Perception","Emergency Actions"]
  const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  const icon=path=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>'
  const glyphs=['M12 21V6M3 4q5-2 9 2 4-4 9-2v15q-5-2-9 2-4-4-9-2z','M12 2c1 6-8 9-7 14a7 7 0 0014-1q0-4-4-8l-1 4z','M21 12a9 9 0 11-18 0 9 9 0 0118 0M8 12l3 3 5-6','M3 12a9 9 0 109-9q-5 0-8 5m0-5v5h5M9 12l2 2 4-4','M6 3h12v5a6 6 0 01-12 0zM6 5H2q0 6 5 6m11-6h4q0 6-5 6m-5 3v6m-5 1h10','M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z']
  const home=()=>{
   const d=get(),a=read('cdlm.academy.1'),done=a.done||{},today=day(),dates=new Set(d.days)
   let run=0,best=0,streak=0
   for(const t of dates)if(!dates.has(t-1)){run=1;while(dates.has(t+run))run++;best=Math.max(best,run)}
   let end=dates.has(today)?today:today-1
   while(dates.has(end-streak))streak++
   let lessons=0,xp=0
   const courses=names.map((name,n)=>{
    const size=n<2?20:6
    let count=0,next=-1
    for(let i=0;i<size;i++){if(done[n+'-'+i]){count++;lessons++;xp+=i===size-1?(n<2?20:15):10}else if(next<0)next=i}
    return {name,n,count,next,size}
   })
   const active=courses.find(c=>c.n===Number(a.last?.split('-')[0])&&c.next>=0)||courses.find(c=>c.count&&c.next>=0)||courses.find(c=>c.next>=0)
   const badges=[['First step','Finish a lesson',lessons>0],['On a roll','Study 7 days in a row',best>=7],['Perfect score','Ace a practice quiz',d.perfect],['Comeback','Correct a past mistake',d.cleared>0],['Course finisher','Complete one course',courses.some(c=>c.count===c.size)],['CDL Master','Finish all 130 lessons',lessons===130]]
   const earned=badges.filter(b=>b[2]).length
   const week=Array.from({length:7},(_,i)=>{
    let t=today-6+i,label=new Date(t*86400000).toLocaleDateString('en-US',{weekday:'short',timeZone:'UTC'})
    return '<span class="'+(dates.has(t)?'studied':'')+'" aria-label="'+label+(dates.has(t)?' studied':' no activity')+'">'+(i===6?'Today':label)+'<i>'+(dates.has(t)?'✓':'·')+'</i></span>'
   }).join('')
   panel.innerHTML=`<div class="dashTop"><h1>My Dashboard</h1><a href="guides.html">All courses →</a></div>
    <section class="journey"><div><small>STUDY ACADEMY</small><h2>${active?active.name:'All courses complete'}</h2>
    <p>${active?'Lesson '+(active.next+1)+' of '+active.size:'Review any lesson'} · ${xp} XP earned</p>
    <a href="guides.html#${active?'lesson-'+active.n+'-'+active.next:'academy'}">${active?(a.last||lessons?'Continue studying':'Start studying'):'Review courses'} →</a></div>
    <div class="ring" style="--pct:${lessons/130*100}%"><div><strong>${lessons} / 130</strong>Lessons</div></div></section>
    <section class="readyCard"><div class="readyTitle"><h2>Exam readiness</h2><select id="readySubject" aria-label="Exam subject"></select></div><div id="readyReport" aria-live="polite"></div><p class="readyNote">Study estimate only. Your actual exam can have different rules and section minimums. Car permit scores are separate for each state and test format.</p></section>
    <div class="dashGrid"><section><h2>${icon(glyphs[1])} ${streak}-day streak</h2><div class="week">${week}</div>
    <p>Best streak · ${best} days</p><p>Finish a lesson, rate a flashcard, answer a practice or review question, or submit a test each day.</p></section>
    <section><h2>${icon(glyphs[3])} Mistake review</h2>
    <div class="summary"><b>${d.miss.length} to review</b><b>${d.total?Math.round(100*d.right/d.total)+'% correct':'No scores yet'}</b></div>
    <p>${d.right} of ${d.total} practice and test answers correct. Review attempts don’t change this score.</p>
    ${d.miss.length?'<button id="reviewNow" class="primary">Review mistakes →</button>':'<a href="practice.html">Start a practice test →</a>'}
    </section></div>
    <div class="dashTop"><h2>Badges</h2><b>${earned} of 6 earned</b></div>
    <div class="awards">${badges.map(([name,goal,on],i)=>`<article class="${on?'earned':''}"><i>${icon(glyphs[i])}</i><div><strong>${name}</strong><p>${goal}</p><small>${on?'✓ Earned':'Locked'}</small></div></article>`).join('')}</div>
    <p class="localNote">Free · No account needed. Lessons and XP carry over. Activity dates, accuracy and missed questions count from your first session with this dashboard update. Progress stays in this browser. Clearing site data resets it. <a href="privacy.html">Privacy</a></p>`
   drawReadiness(d)
   if($('reviewNow'))$('reviewNow').onclick=()=>review(shuffle(d.miss),0,0)
  }
  // Only reconstruct basic shapes and text from locally saved picture questions.
  function promptContent(raw){
   const tpl=document.createElement('template');tpl.innerHTML=raw
   function clean(node){
    if(node.nodeType===3)return document.createTextNode(node.data)
    
    if(!['svg','path','rect','circle','ellipse','g','polygon','polyline','line','text','tspan'].includes(node.localName))return document.createTextNode('')
    const el=document.createElementNS('http://www.w3.org/2000/svg',node.localName)
    for(const attr of node.attributes)if(/^(viewBox|d|points|x|y|x1|y1|x2|y2|cx|cy|rx|ry|r|fill|stroke|stroke-width|stroke-linecap|stroke-linejoin|stroke-dasharray|transform|font-family|font-size|font-weight|text-anchor|opacity|aria-label|role|width|height)$/.test(attr.name)&&!/[\\]|url\s*\(/i.test(attr.value))el.setAttribute(attr.name,attr.value)
    for(const child of node.childNodes)el.append(clean(child))
    return el
   }
   const box=document.createElement('div')
   for(const svg of tpl.content.querySelectorAll('svg')){const drawing=clean(svg),alt=svg.closest('[aria-label]')?.getAttribute('aria-label');if(alt){drawing.setAttribute('aria-label',alt);drawing.setAttribute('role','img')}box.append(drawing);svg.remove()}
   box.append(document.createTextNode(tpl.content.textContent))
   return box
  }
  function review(list,n,correct){
   if(n>=list.length){
    home();pop('<h2>Review complete</h2><p>'+correct+' of '+list.length+' correct. '+get().miss.length+' remaining.</p><button class="primary" id="returnDash">Back to dashboard</button>')
    $('returnDash').onclick=()=>modal.close();return
   }
   const item=list[n],options=shuffle(item.o)
   pop('<small>'+esc(item.topic)+' · '+(n+1)+' / '+list.length+'</small><h2 id="retryPrompt"></h2>'+options.map((v,i)=>'<button class="option answerChoice"><span>'+('ABCD'[i])+'</span>'+esc(v)+'</button>').join('')+'<div id="retryNote" role="status"></div><button class="primary" disabled id="retryNext">'+(n+1===list.length?'Finish':'Next →')+'</button>')
   $('retryPrompt').append(promptContent(item.q))
   const buttons=inside.querySelectorAll('.answerChoice')
   buttons.forEach((b,i)=>b.onclick=()=>{
    const good=options[i]===item.c
    buttons.forEach((el,k)=>{el.disabled=true;if(options[k]===item.c)el.style.background='#dcfce7';else if(k===i)el.style.background='#ffe6e3'})
    update(data=>{if(good){
     const pos=data.miss.findIndex(x=>x.q===item.q&&x.c===item.c&&x.topic===item.topic)
     if(pos>=0){data.miss.splice(pos,1);data.cleared++}
    }})
    $('retryNote').innerHTML='<p><b>'+(good?'Correct! Removed from review.':'Keep practicing. Correct answer — '+esc(item.c))+'</b></p><p>'+esc(item.e)+'</p>'
    $('retryNext').disabled=false
    $('retryNext').onclick=()=>review(list,n+1,correct+Number(good))
    home()
   })
  }
  home()
  window.addEventListener('storage',home)
  window.addEventListener('pageshow',home)
 }
 return {practice,finishTest,permit}
})()


// Launch the same shuffled session as the corresponding test card.
;(()=>{
 const subject=params.get('subject')
 if(!subject||![4,6].includes(page))return
 const standard=cdlTitles.some((_,i)=>String(i)===subject)
 if(!standard&&!(page===6&&['mixed','classA'].includes(subject)))return
 const destination=new URL(location.href)
 destination.searchParams.delete('subject')
 history.replaceState(history.state,'',destination)
 if(page===4)practice(Number(subject))
 else if(String(savedExam()?.kind)===subject)resumeExam()
 else beginExam(subject)
})()

if(page===10&&params.has('permit'))window.addEventListener('DOMContentLoaded',()=>{
 const code=params.get('state'),variant=params.get('permit')
 if(!code||$('region').value!==code||!regions.some(r=>r[1]===code))return
 if(variant!=='0'&&!(variant==='1'&&pathways[code]?.[1]))return
 if((state.paths?.[code]||0)!==Number(variant))changePath(variant)
 const url=new URL(location.href)
 url.searchParams.delete('permit')
 history.replaceState(history.state,'',url)
 showPermit(false,false)
},{once:true})

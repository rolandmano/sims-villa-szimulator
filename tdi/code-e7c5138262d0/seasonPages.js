// A contest is not a result until the broadcast has shown its outcome.
// Some reward and sudden-death episodes resolve after the arena closes.
function trialResult(sh,range,seen){
 const {shots,ep:{n}}=sh
 const j=n-1
 const reveal=shots.findIndex(s=>teamFinal.isShot(s)||s.kind==='gold')
 const end=sh.finale?shots.findIndex(s=>s.finalCut==='name'):sh.dare?shots.findIndex(s=>s.dareCut==='result'):sh.way||sh.banquet||sh.bike||sh.horror?range.last:reveal>=0?reveal:[18,19,24,25].includes(n)?shots.length-1:range.last
 if((sh.finale||sh.dare||sh.way||sh.banquet||sh.endurance||sh.keys||sh.hide||sh.bike||sh.horror||sh.wild||sh.duet)&&j===episode&&cut===end&&elapsed<4)return null
 if(seen<end||j===episode&&cut===end&&teamFinal.isShot(shots[end])&&elapsed<teamFinal.reveal)return null
 const game=j===1?season.opening.match:sh.watch||sh.dodge||sh.talent||sh.forest||sh.courage||sh.canoe||sh.paint||sh.kitchen||sh.trust||sh.drill||sh.extreme
 const team=game?.winner??(n<=13?Number(shots[range.last].people[0]>=11):undefined)
 return {j,team,end,game,name:range.name}
}

function seasonPages({icon,team,face,objective,jump,personLine,panelButton}){
 const root=el('panelData')
 const art=menuArt
 const button=(action,id,html,attr='')=>'<button data-page-action="'+action+'" data-id="'+id+'" '+attr+'>'+html+'</button>'
 const heading=(key,title,count='')=>'<h3>'+art(key)+title+(count!==''?'<span class="bookCount">'+count+'</span>':'')+'</h3>'
 const pair=(a,b)=>'<span class="duo">'+face(a)+face(b)+'</span>'
 const amount=n=>'<strong class="'+(n<0?'minus':'plus')+'">'+(n>0?'+':'')+n+'</strong>'
 const empty=(key,title,note)=>'<div class="paper emptyPage">'+art(key)+'<h3>'+title+'</h3><p>'+note+'</p></div>'
 const tag=i=>'<span class="badgeTeam" style="--ink:'+team(i).color+'">'+emblem(team(i))+esc(team(i).name)+'</span>'
 const photo=i=>'<img alt="" class="simCut" src="'+esc(catalog.cast[i].src)+'">'
 const clock=n=>Math.floor(n/60)+':'+pad(n%60)
 const seconds=n=>(n/10).toFixed(1).replace('.',',')+' mp'
 const traitTags=m=>m.traits.map(k=>'<span>'+art('trait-'+k)+esc(traits[k]||k)+'</span>').join('')
 const tally=round=>{
   const counts=new Map()
   for(const [,target] of round)counts.set(target,(counts.get(target)||0)+1)
   return [...counts].sort((a,b)=>b[1]-a[1])
 }
 const trialIcons=['','dive','night','dodge','mic','chapters','spider','dive','trials','kitchen','links','drill','extreme','banquet','endurance','keyQuest','sneak','bike','horror','wild','duet']
 let recap,peer,grid,rankFocus,resultPage
 function reset(){recap=null;peer=null;grid=false;rankFocus=null;resultPage=null}
 function action(key,id){
   if(key==='result')resultPage=id
   if(key==='recap')recap=id
   if(key==='peer')peer=id<0?null:id
   if(key==='grid')grid=!grid
   if(key==='rank')rankFocus=id
   if(key==='focus'){peer=null;grid=false}
 }
 function report({j,game:g}){
   const lines=(label,content)=>'<details class="matchReport"><summary>'+label+'</summary><div class="scoreLines">'+content+'</div></details>'
   switch(j){
     case 1:return lines('Ugrások és időjóváírások',g.jumps.map(r=>'<div>'+face(r.id)+person(r.id)+'<span>'+(!r.jump?'Visszalépett':r.bull?'A bóják között':'Ugrás')+'</span><b>+'+r.earned+' mp</b></div>').join(''))
     case 2:return lines('Elalvások időrendben · helyi idő',g.rows.map(r=>'<div>'+face(r.id)+person(r.id)+'<span>'+tag(r.id)+'</span><b>'+clock((1140+r.to)%1440)+'</b></div>').join(''))
     case 3:return dodgeSet.report(g)
     case 4:return theatre.report(g)
     case 5:return woodland.report(g)
     case 6:return fearStage.report(g)
     case 7:return canoeFilm.report(g)
     case 8:return paintFilm.report(g)
     case 9:return kitchenFilm.report(g)
     case 10:return trustFilm.report(g)
     case 11:return drillFilm.report(g)
     case 12:return extremeFilm.report(g)
     case 13:return banquetFilm.report(season.shows[j].banquet)
     case 25:return finaleFilm.report(season.shows[j].finale)
     case 24:return dareFilm.report(season.shows[j].dare)
     case 23:return wayFilm.report(season.shows[j].way)
     case 20:return duetFilm.report(season.shows[j].duet)
     case 19:return wildFilm.report(season.shows[j].wild)
     case 18:return horrorFilm.report(season.shows[j].horror)
     case 17:return bikeFilm.report(season.shows[j].bike)
     case 16:return hideFilm.report(season.shows[j].hide)
     case 15:return keyFilm.report(season.shows[j].keys)
     case 14:return enduranceFilm.report(season.shows[j].endurance)
     default:return ''
   }
 }
 function contest(t,full=false){
   const {j,game:g,team:w,name,end}=t
   const sh=season.shows[j],n=j+1,final=sh.shots[end]
   let content='',note='',scores
   if(w!=null){
     const score=k=>{
       switch(n){
         case 2:return [seconds(g.builders[k].total),g.accepted[k]+' ugrás · '+g.targets[k]+' telitalálat · −'+g.bonus[k]+' mp']
         case 3:return [g.counts[k]+' fő','Ébren maradt']
         case 4:return [g.wins[k]+' kör','Megnyert körök']
         case 5:return [g.totals[k]+' pont','Zsűri']
         case 6:return [clock(g.finish[k].seconds),'Utolsó befutó · '+person(g.finish[k].id)]
         case 13:return [g.totals[k]+' pont',g.rounds.map(r=>r.after[k]-r.before[k]).join(' + ')+' pont']
         case 12:{
           const best=g.order.find(r=>r.team===k)
           return [best.rank+'. hely',person(best.id)+' · '+best.title]
         }
         case 11:return [g.totals[k]+' mp',g.faults[k]+' kihagyott kapu · +'+(g.faults[k]*5)+' mp']
         case 10:return [g.totals[k]+' / 30','Konyhafőnök · '+person(g.leads[k])]
         case 9:return [g.totals[k]+' pont',g.runs.filter(r=>r.k===k&&r.points===1).length+' találat · '+g.runs.filter(r=>r.k===k&&r.points<0).length+' levonás']
         case 8:return [clock(g.legs[k].total),g.crews[k].length+' kenu · Jelzőtűz '+clock(g.legs[k].fire)]
         case 7:return [Math.round(g.totals[k]*100/g.groups[k].length)+'%',g.totals[k]+' / '+g.groups[k].length+' teljesítve']
         default:return [k===w?'Védett':'Vesztes','']
       }
     }
     if(n===2)note=g.tie?'Az utolsó léc döntött. '+g.extra.map(v=>(v/100).toFixed(2).replace('.',',')).join(' – ')+' mp':'Építési idő az ugrásokért járó jóváírás után.'
     if(n===3)note='Az őrség hossza '+clock(g.finish)+' · A legtovább ébren maradt '+person(g.champion)+'.'
     if(n===4)note='Az utolsó pontot '+person(g.hero)+' szerezte.'
     if(n===5&&g.tie)note='A közönség döntött · '+g.poll.join(' – ')
     if(n===7&&g.duel)note='A csengőpárbajt '+person(g.duel.reps[w])+' nyerte.'
     if(n===9)note=g.duel?'Céllövészet döntött · '+g.duel.rings.join(' – '):'Saját találatért egy pont levonás jár.'
     if(n===8)note=g.photo?'A célfotó döntött.':'A két csapat utolsó kenuja között '+g.gap+' másodperc volt.'
     if(n===10)note=g.duel?'A Séf vaktesztje döntött.':'Fogásonként hat pont az ízre, négy a tálalásra.'
     if(n===11)note=g.decider||'A párosok összideje kapunként öt másodperc büntetéssel.'
     if(n===12)note=person(g.champion)+' nyerte az utolsó őrséget.'
     if(n===13)note=g.duel?'A szétugrás döntött · '+g.duel.map(r=>r.metric+' cm').join(' – '):'A vízisíugrásért kétszeres pont jár.'
     if(n>=14)note='A győztes csapat legjobbjai · '+final.people.map(person).join(', ')
     scores=live.teams.map((_,k)=>score(k))
     content='<div class="scoresheet">'+live.teams.map((tm,k)=>{
       const [value,label]=scores[k]
       return '<div style="--ink:'+tm.color+'" class="'+(k===w?'won':'')+'">'+emblem(tm)+'<div><b>'+esc(tm.name)+'</b><strong>'+value+'</strong><em>'+label+'</em></div>'+(k===w?art('ranks'):'')+'</div>'
     }).join('')+'</div>'
   }else{
     let names=sh.safe,label='Védettség'
     if(n===14){
       const b=sh.banquet
       names=b.winners;label=b.tables[b.winner]+' · Öt belépő'
       note='Paprika '+b.totals[0]+' – '+b.totals[1]+' Menta · '+(b.tie?'A turmix döntött.':'Kilenc fogás.')+' Ma nincs kiesés.'
     }
     if(n===19)note='Az éjszaka győztese · '+person(sh.horror.winner.id)+' · '+sh.horror.winner.score+' / 10 pont'+(sh.horror.tie?' · Az utolsó helyről az idő döntött.':'')
     if(n===18)note=(sh.bike.retry?'Pótverseny':'Döntő')+' · Győztes · '+person(sh.bike.champion)+' · Az utolsó két befutó között '+bikeTime(sh.bike.gap)+' volt a különbség.'
     if(n===17)note='Utolsó rejtőző · '+person(sh.hide.survivor.id)+' · '+sh.hide.survivor.spot+' / Legjobb kereső · '+person(sh.hide.best.id)+' · '+sh.hide.best.hits+' találat'+(sh.hide.tie?' · Holtversenyben előbb érte el.':'')
     if(n===16)note='Az aranypajzs helye · '+sh.keys.order.find(r=>!r.kind).number+'. láda'
     if(n===15)note='Az első egyéni védettség · '+enduranceFilm.clock(sh.endurance.clock)+' a lengőpadon'
     if(n===20){names=[sh.wild.winner];label='A vacsora nyertese';note=sh.wild.ranking[0].animal+' · '+wildTime(sh.wild.ranking[0].cs)+' · Védettség nélkül'}
     if(n===25)note='A döntőbe jutott · '+sh.dare.finalists.map(person).join(' és ')+' · '+sh.dare.rows.length+' kazetta'+(sh.dare.sudden?' és ráadás':'')
     if(n===24)note='A győztes páros · '+sh.way.win.pair.map(person).join(' és ')+' · '+duetTime(sh.way.win.total)+' · Előny '+duetTime(sh.way.gap)
     if(n===21)note=sh.duet.points.map((v,k)=>duetNames[k]+' · '+v+' pont').join(' / ')
     if([18,19,24,25].includes(n)){names=[sh.out];label='A próbán kiesett'}
     if(n===26){names=sh.after;label='Az évad győztese';note=(sh.finale.tie?'Ráadás · ':'')+'Előny · '+duetTime(sh.finale.gap)}
     content='<div class="individual">'+(names.length?label+' '+names.map(i=>'<b>'+face(i)+person(i)+'</b>').join(''):'Hármas döntetlen · Nincs védettség')+'</div>'
   }
   if(full)return resultsBook.trial(t,scores,note,art(trialIcons[j]||'trials'),report(t))
   return '<section class="paper contest" data-result="'+j+'"><div class="resultName">'+art(trialIcons[j]||'trials')+'<div><small>'+pad(n)+'. epizód</small><h3>'+esc(name)+'</h3></div></div>'+content+(note?'<p>'+note+'</p>':'')+'</section>'
 }
 // Keep recaps short even when a challenge generates dozens of reactions.
 function digest(sh,played,events,trial,exit,vote,done){
   const lines=[]
   const returned=played.filter(s=>s.label==='Visszatérés').map(s=>person(s.people[0]))
   if(returned.length)lines.push('Újra a táborban van '+returned.join(' és ')+'.')
   if(sh.bay){
     if(played.some(s=>s.bayCut==='meet'))lines.push('A két páros a sziklakapunál talált újra egymásra.')
     else if(played.some(s=>s.bayCut==='rip'))lines.push('A sodrás két külön partra vitte a négyest.')
     else lines.push('Négyen maradtak a táborban.')
     const helped=played.filter(s=>s.bayCut==='truce'&&s.ok&&events.some(e=>e.i===sh.shots.indexOf(s)))
     if(helped.length)lines.push('Segítséget kapott a visszaútra '+helped.map(s=>person(s.people[1])).join(', ')+'.')
   }
   if(sh.hotel){
     lines.push('A túlparti szálláson a 17 kieső dönt az utolsó öt versenyző sorsáról.')
     if(played.some(s=>s.hotelCut==='tie'))lines.push('Az első kör döntetlenje után a kiesők újra szavaznak.')
   }
   if(sh.ep.n===1)lines.push('A stégre érkező 22 Sim két csapatban kezdi a versenyt.')
   const biggest=events.reduce((best,e)=>!best||Math.abs(e.value)>Math.abs(best.value)?e:best,null)
   if(biggest)lines.push(esc(personLine(biggest)))
   if(trial){
     const {team:w,game:g,j}=trial
     if(w!=null){
       const name=esc(live.teams[w].name)
       const score=[
         '',
         ()=>g.tie?'Az utolsó léc rögzítése döntött.':'A két csapat között '+seconds(Math.abs(g.builders[0].total-g.builders[1].total))+' volt a különbség.',
         ()=>g.counts[w]+' Sim még ébren volt, amikor a másik csapat utolsó tagja is elaludt.',
         ()=>person(g.hero)+' szerezte a döntő pontot a kidobósban.',
         ()=>g.tie?'A közönség szavazata döntött.':'A zsűri '+Math.abs(g.totals[0]-g.totals[1])+' pont különbséggel döntött.',
         ()=>'Az utolsó befutók között '+g.gap+' másodperc volt a különbség.',
         ()=>g.duel?'A csengőpárbaj döntött.':g.totals[w]+' Sim nézett sikerrel szembe a félelmével a győztes csapatból.',
         ()=>g.photo?'A kenuversenyt a célfotó döntötte el.':'A két csapat utolsó kenuja '+g.gap+' másodperc különbséggel ért célba.',
         ()=>person(g.friend)+' a saját csapattársát találta el. A szarvasvadászat eredménye '+g.totals.join(' : ')+(g.duel?' lett, a céllövészet döntött.':'.'),
         ()=>'A három fogás összpontszáma '+g.totals.join(' : ')+(g.duel?' lett. A Séf vaktesztje döntött.':'.'),
         ()=>g.decider||'A bizalompróbán '+Math.abs(g.totals[0]-g.totals[1])+' másodperc választotta el a csapatokat.',
         ()=>person(g.champion)+' maradt talpon a Séf kiképzésén.',
         ()=>g.duel?'A szétugrásban '+person(g.duel[w].id)+' ért közelebb a célhoz.':'Az extrém sportok eredménye '+g.totals.join(' : ')+'.'
       ]
       if(score[j])lines.push(score[j]())
       lines.push('A próba győztese a'+(/^[aáeéiíoóöőuúüű]/i.test(name)?'z':'')+' <b>'+name+'</b> csapat.')
     }else if(sh.banquet){
       const b=sh.banquet
       lines.push('A '+b.tables[b.winner]+' asztal nyerte a fürdőhétvégét.'+(b.tie?' A Séf turmixa döntött.':''))
       if(played.some(s=>s.course==='bags'))lines.push('Éjfélkor két névtelen bőrönd került a stégre.')
     }else if(sh.dare){
       lines.push(sh.dare.finalists.map(person).join(' és ')+' jutott a döntőbe. '+person(sh.out)+' lett a harmadik. '+esc(sh.dare.reason))
     }else if(sh.way){
       lines.push(sh.way.win.pair.map(person).join(' és ')+' ért be elsőként. A másik párból '+person(sh.way.third.id)+' jutott tovább '+duetTime(sh.way.third.total)+' egyéni összidővel.')
     }else if(sh.horror){
       lines.push(person(sh.horror.winner.id)+' nyerte a rémfilmes éjszakát '+sh.horror.winner.score+' ponttal.'+(sh.horror.tie?' Az utolsó helyen az idő döntött.':''))
     }else if(sh.bike){
       lines.push(person(sh.bike.champion)+' nyerte a bicikliversenyt. '+(sh.bike.retry?'A pótversenyben':'A döntőben')+' az utolsó két bringa '+bikeTime(sh.bike.gap)+' különbséggel ért célba.')
     }else if(sh.ep.n===26)lines.push('<b>'+person(sh.after[0])+'</b> nyerte az évadot, '+person(sh.out)+' lett a második.')
     else if(sh.duet)lines.push(sh.safe.length?sh.safe.map(person).join(' és ')+' nyerte a páros próbát, így mindketten védettek lettek.':'Mindhárom páros egy pontot kapott. Senki sem lett védett.')
     else if(sh.safe.length)lines.push('Védettséget szerzett '+sh.safe.map(person).join(' és ')+'.')
     else if(sh.ep.n===20)lines.push(person(sh.wild.winner)+' nyerte a vacsorát. A legjobb idő '+wildTime(sh.wild.ranking[0].cs)+' volt.')
   }
   if(sh.duet?.partners.length&&played.some(s=>s.story==='Kötél nélkül'&&s.reverse)){
     lines.push(sh.duet.partners.map(person).join(' és ')+' megegyezett, hogy az első körben egymásra nem szavaznak.')
   }
   if(sh.hide&&played.some(s=>s.story==='Egy szabad szavazat'&&s.reverse)){
     const h=sh.hide
     lines.push(person(h.bloc[0])+' és '+person(h.bloc[1])+' közös célpontja '+person(h.nominee)+' lett. '+person(h.best.id)+(h.defects?' visszautasította az alkut.':' csatlakozott hozzájuk.'))
   }
   if(sh.keys&&played.some(s=>s.story==='A harmadik szavazat'&&s.reverse)){
     const k=sh.keys
     lines.push((k.switched?'A pajzs miatt a szövetség új célpontot választott. ':'A reggeli terv érvényben maradt. ')+person(k.nominee)+' ellen '+(k.defects?'ketten':'hárman')+' készültek szavazni.')
   }
   if(exit&&sh.ep.n!==26&&!sh.dare){
     const result=vote?.sh.result
     const total=result?.rounds.at(-1).filter(([,target])=>target===exit.id).length
     const reason=sh.way?' a lassabb páros gyengébb egyéni idejével':sh.horror?' a próbán elért eredménye miatt, szavazás nélkül':sh.bike?' utolsó befutóként, szavazás nélkül':sh.canoe?' saját döntéséből, szavazás nélkül':result?.duel.length?(sh.ep.n<=22?' sorshúzás':' párbaj')+' után':total?' '+total+' szavazattal':''
     lines.push('<b>'+person(exit.id)+'</b>'+reason+' búcsúzott a tábortól.')
   }else if(done&&!exit&&sh.ep.n!==26)lines.push('Ezúttal mindenki versenyben maradt.')
   if(done&&sh.canoe)lines.push('A faragott hal őrzője <b>'+person(sh.canoe.keeper)+'</b>.')
   if(!lines.length)lines.push('Az epizód elkezdődött. Az első tábori események után itt követheted a fejleményeket.')
   return '<div class="paper digest">'+art('episodes')+'<div><small>'+(done?'Epizód-összefoglaló':'Eddig történt')+'</small>'+lines.join(' ')+'</div></div>'
 }
 function summaries(stats){
   const j=recap??episode,sh=season.program[j]
   const {shots,after,ep}=sh,limit=j===episode?cut:shots.length-1
   const done=limit===shots.length-1,played=shots.slice(0,limit+1)
   const exit=stats.exits.find(e=>e.j===j),vote=stats.votes.find(e=>e.j===j)
   const trial=stats.trials.find(t=>t.j===j)
   const count=sh===season.special?22:done?after.length:stats.ids.length
   const pager='<div class="pageSwitch">'+button('recap',j-1,icon('back'),'aria-label="Előző összefoglaló" '+(!j?'disabled':''))+
     '<select id="recapPicker" aria-label="Megtekintett epizódok">'+season.program.slice(0,episode+1).map((s,k)=>'<option value="'+k+'" '+(j===k?'selected':'')+'>'+pad(k+1)+'. epizód</option>').join('')+'</select>'+
     button('recap',j+1,icon('next'),'aria-label="Következő összefoglaló" '+(j===episode?'disabled':''))+'</div>'
   const hero='<div class="recapHero paper"><canvas aria-hidden="true"></canvas><img class="chefArt" alt="" src="chef.png"><img class="hostArt" alt="" src="chris.png"><div>'+pager+
    '<h2>'+esc(ep.title)+'</h2><div class="epMeta">'+icon('profiles')+count+' versenyző · '+(done?'Lezárult':(limit+1)+' / '+shots.length+' jelenet')+'</div>'+jump(j,0,'Visszajátszás')+'</div></div>'
   if(sh===season.special)return hero+specialFilm.digest(sh,limit,jump)
   const moments=[],confessions=[]
   const item=(artwork,title,body,link='')=>'<div class="moment">'+artwork+'<div><b>'+title+'</b><p>'+body+'</p></div>'+link+'</div>'
   if(j===0)moments.push(item(art('teams'),'Csapatbeosztás',live.teams.map(t=>esc(t.name)+' · 11 fő').join(' &nbsp; / &nbsp; ')))
   for(const s of played){
     if(['ferry','sides','gun','bridge','finish','frame','photo','night'].includes(s.finalCut))moments.push(item(art('episodes'),esc(s.chapter),esc(s.text),jump(j,shots.indexOf(s),'Megnézem')))
     if(['stage','limit','duo','bye','title'].includes(s.dareCut))moments.push(item(art('episodes'),esc(s.chapter),esc(s.text),jump(j,shots.indexOf(s),'Megnézem')))
     if(s.dareCut==='attempt'&&(j<episode||s!==shots[limit]||elapsed>=12))moments.push(item(face(s.entry.id),esc(s.chapter),dareFilm.status(s.entry),jump(j,shots.indexOf(s)-1,'Üzenet és próba')))
     if(['draw','mill','finish','part','night'].includes(s.wayCut))moments.push(item(art('duet'),esc(s.chapter),esc(s.text),jump(j,shots.indexOf(s),'Megnézem')))
     if(['blink','rip','map','meet','roof','nut','dawn'].includes(s.bayCut))moments.push(item(art('episodes'),esc(s.chapter),esc(s.text),jump(j,shots.indexOf(s),'Megnézem')))
     if(s.bayCut==='memory')confessions.push(item(face(s.people[0]),esc(s.chapter),esc(s.text),jump(j,shots.indexOf(s),'Felidézem')))
     if(['landing','group','tape','count','link','photo','welcome'].includes(s.hotelCut))moments.push(item(art('votes'),esc(s.chapter),esc(s.text),jump(j,shots.indexOf(s),'Megnézem')))
     if(s.label==='Visszatérés')moments.push(item(face(s.people[0]),esc(s.headline)+' visszatért','Újra versenyben van.'))
     if(s.kind==='settle'||s.kind==='walkIn')moments.push(item(s.team!=null?emblem(live.teams[s.team]):art('cabin'),esc(s.headline),esc(s.text)))
     if(s.kind==='confession'&&s.people.length)confessions.push(item(face(s.people[0]),esc(s.headline)+' a vallomásfülkében','„'+esc(s.text)+'”',jump(j,shots.indexOf(s),'Megnézem')))
     if(s.duetCut==='board'&&(j<episode||s!==shots[limit]||elapsed>=4)){
       const r=s.round.best
       moments.push(item(art('duet'),duetStages[r.leg],r.pair.map(person).join(' és ')+' · '+duetTime(r.cs),jump(j,shots.indexOf(s)-3+r.j,'Győztes futam')))
     }
     if(s.wildCut==='pen'&&(j<episode||s!==shots[limit]||elapsed>=12)){
       const r=s.row
       moments.push(item(face(r.id),person(r.id)+' · '+r.animal,r.spot+' · '+wildTime(r.cs),jump(j,shots.indexOf(s)-1,'Nyomkövetés')))
     }
     if(s.horrorCut==='escape'&&(j<episode||s!==shots[limit]||elapsed>=12)){
       const r=s.run
       moments.push(item(face(r.id),person(r.id)+' · '+r.route,r.score+' / 10 pont · '+nightTime(r.ms)+' · Rádiótárs · '+person(r.partner),jump(j,shots.indexOf(s)-1,'Felvétel')))
     }
     if(s.bikeCut==='heat'&&(j<episode||s!==shots[limit]||elapsed>=12)){
       const [a,b]=s.order
       moments.push(item(art('bike'),esc(s.headline),person(a.id)+' és '+person(b.id)+' gépe jutott tovább.',jump(j,shots.indexOf(s),'Futam')))
     }
     if(s.bikeCut==='retry')moments.push(item(art('bike'),'Pótverseny','Két érvényes befutó híján mind a hat döntős újra rajtolt.'))
     if(s.bikeCut==='photo'&&trial)moments.push(item(art('bike'),'Célfotó',s.people.map(person).join(' és ')+' · '+bikeTime(sh.bike.gap),jump(j,shots.indexOf(s),'Lassítás')))
     if(s.course==='seating')sh.banquet.groups.forEach((g,k)=>moments.push(item(art('banquet'),sh.banquet.tables[k],g.map(person).join(', '))))
     if(s.course==='split'&&stats.history.some(e=>e.j===j&&e.i===shots.indexOf(s)))moments.push(item(art('links'),'A hatodik szavazat',person(sh.banquet.ally)+(sh.banquet.pact?' elfogadta az ajánlatot.':' elutasította az ajánlatot.')))

     if(s.kind==='camp'&&s.label==='Út a döntőig')moments.push(item(face(s.people[0]),esc(s.headline),esc(s.text)))
   }
   const events=stats.history.filter(e=>e.j===j||j===0&&e.j==null)
   const highlights=(items,n,label)=>items.slice(0,n).join('')+(items.length>n?'<details><summary>'+label+' ('+(items.length-n)+')</summary>'+items.slice(n).join('')+'</details>':'')
   const bonds=highlights(events.map(e=>item(pair(e.a,e.b),esc(e.title),esc(personLine(e)),amount(e.value))),3,'További változások')
   const scenes=moments.join('')+highlights(confessions,2,'További vallomások')
   const tallyLine=vote?'<div class="paper">'+heading('votes','Szavazás')+vote.sh.result.rounds.map(round=>'<div class="tally">'+tally(round).map(([id,v])=>'<b>'+face(id)+person(id)+amountVote(v)+'</b>').join('')+'</div>').join('')+'</div>':''
   const finish=j===0&&done?'<div class="paper">'+heading('cabin','Lámpaoltás')+item(pair(...sh.lastCast),esc(sh.summary),esc(sh.lastLine))+'</div>':exit||done?'<div class="paper">'+heading(ep.n===26?'ranks':'marshmallow',ep.n===26?'Finálé':'Adászárás')+item(face(sh.lastCast[0]),esc(sh.summary),esc(sh.lastLine))+'</div>':''
   return hero+digest(sh,played,events,trial,exit,vote,done)+'<div class="recapColumns"><div><section class="paper">'+heading('chapters','Az epizód pillanatai')+(scenes||'<p>'+esc(played.at(-1).label)+' · '+esc(played.at(-1).headline)+'</p>')+'</section></div><div>'+
     (trial?contest(trial):'')+finish+tallyLine+(bonds?'<section class="paper">'+heading('bonds','Kapcsolatok',events.length)+bonds+'</section>':'')+'</div></div>'
 }
 const amountVote=n=>'<strong>'+n+'×</strong>'

 const all=()=>catalog.cast.map((_,i)=>i)
 const profile=(i,body,cls='')=>'<button class="'+cls+'" data-profile="'+i+'" style="--ink:'+team(i).color+'">'+body+'</button>'
 const member=(i,active=true)=>profile(i,face(i)+'<b>'+person(i)+'</b>',active?'':'departed')
 const results=(ids,matrix)=>ids.map(i=>({i,n:ids.reduce((sum,j)=>sum+(i===j?0:matrix[j][i]),0)})).sort((a,b)=>b.n-a.n)
 function selector(id){
   const arrows=(offset,label)=>button('focus',(id+offset+22)%22,icon(offset<0?'back':'next'),'aria-label="'+label+'"')
   return '<div class="paper simPicker">'+arrows(-1,'Előző Sim')+'<div class="simStrip '+(grid?'expanded':'')+'">'+all().map(i=>button('focus',i,face(i)+'<b>'+person(i)+'</b>','aria-pressed="'+(i===id)+'" style="--ink:'+team(i).color+'"')).join('')+'</div>'+arrows(1,'Következő Sim')+button('grid',0,icon('profiles')+(grid?'Bezárás':'Mind'),'aria-expanded="'+grid+'"')+'</div>'
 }
 const historyLine=e=>'<div class="moment">'+pair(e.a,e.b)+'<div><small>'+(e.j==null?'Érkezés':pad(e.j+1)+'. epizód')+'</small><b>'+esc(e.title)+'</b><p>'+esc(personLine(e))+'</p></div>'+amount(e.value)+(e.j==null?'':jump(e.j,e.i,'Jelenet'))+'</div>'
 function bio(stats,id){
   const {ids,history,trials,votes}=stats,m=catalog.cast[id]
   const events=history.filter(e=>e.a===id||e.b===id)
   const wins=trials.filter(t=>t.team===Number(id>=11)&&season.shows[t.j].before.includes(id)).length
   const ballots=votes.reduce((n,v)=>n+v.sh.result.rounds.flat().filter(([,k])=>k===id).length,0)
   return '<div class="twoPages"><div class="paper bioCard" style="--ink:'+team(id).color+'">'+photo(id)+'<div>'+tag(id)+'<h2>'+person(id)+'</h2><small>'+(ids.includes(id)?ids.length===1?'Győztes':'Versenyben':'Kiesett')+'</small><div class="tally">'+traitTags(m)+'</div>'+panelButton('bonds','Kapcsolatok')+'</div></div><div class="paper">'+heading('popular','Motiváció')+goalCard(m,objective(id,stats))+'<div class="tally"><span>'+art('ranks')+wins+' csapatgyőzelem</span><span>'+art('votes')+ballots+' kapott szavazat</span></div></div></div>'+
     '<section class="paper">'+heading('memories','Legutóbbi emlékek',events.length)+(events.length?events.slice(0,4).map(historyLine).join('')+panelButton('memories','Összes emlék'):'<p>Még nincs közös emléke a többiekkel.</p>')+'</section>'
 }
 function memories({history,matrix},id){
   const others=all().filter(i=>i!==id)
   const events=history.filter(e=>(e.a===id||e.b===id)&&(peer==null||peer===e.a||peer===e.b))
   let lines='',heads=''
   others.forEach((i,k)=>{
     const angle=k*2*Math.PI/others.length,x=50+43*Math.sin(angle),y=50-43*Math.cos(angle)
     const score=matrix[id][i],color=score>0?'#62e3bc':score<0?'#ff8e69':'#b8cec7'
     lines+='<line x1="50" y1="50" x2="'+x+'" y2="'+y+'" stroke="'+color+'" class="'+(peer===i?'chosen':'')+'"/>'
     heads+=button('peer',i,face(i),'aria-label="'+person(i)+'" title="'+person(i)+'" aria-pressed="'+(peer===i)+'" style="left:'+x+'%;top:'+y+'%;--ink:'+color+'"')
   })
   return '<div class="twoPages"><section class="paper">'+heading('bonds',person(id))+'<div class="circleMap"><svg viewBox="0 0 100 100">'+lines+'</svg>'+heads+profile(id,face(id),'centerSim')+'</div><p>Válassz egy portrét a közös emlékekhez.</p></section><section class="paper">'+heading('memories',peer==null?'Tábori emlékek':person(id)+' és '+person(peer),events.length)+(peer==null?'':button('peer',-1,icon('back')+' Minden emlék'))+(events.map(historyLine).join('')||'<p>Még nincs közös emlék.</p>')+'</section></div>'
 }
 const meter=(v,limit)=>'<span class="meter"><i style="width:'+Math.abs(v)*100/limit+'%;'+(v<0?'--bar:#ff8776':'')+'"></i></span>'
 function bonds({matrix},id){
   const ids=all().filter(i=>i!==id).sort((a,b)=>matrix[id][b]-matrix[id][a])
   const max=Math.max(1,...matrix.flat().map(Math.abs))
   const line=(i,j)=>'<div class="trust">'+person(i)+meter(matrix[i][j],max)+amount(matrix[i][j])+'</div>'
   return '<section class="paper"><div class="bondHead">'+heading('bonds','Kölcsönös bizalom')+'<select id="focusSim" aria-label="Sim kiválasztása">'+all().map(i=>'<option value="'+i+'" '+(i===id?'selected':'')+'>'+person(i)+'</option>').join('')+'</select></div><div class="bondGrid">'+ids.map(i=>{
     const v=matrix[id][i]+matrix[i][id]
     return profile(i,face(i)+'<div><b>'+person(i)+'</b>'+line(id,i)+line(i,id)+'</div>'+art(v>0?'support':v<0?'rival':'neutral'))
   }).join('')+'</div></section>'
 }
 const wins=(trials,k)=>trials.filter(t=>t.team===k).length
 function teams({ids,trials}){
   return '<div class="twoPages">'+live.teams.map((tm,k)=>{
     const members=all().filter(i=>team(i)===tm)
     return '<section class="paper teamPage" style="--ink:'+tm.color+'"><div class="teamBanner">'+emblem(tm)+'<div><h2>'+esc(tm.name)+'</h2><small>'+members.filter(i=>ids.includes(i)).length+' / '+members.length+' versenyben</small></div></div><div class="teamRoster">'+members.map(i=>member(i,ids.includes(i))).join('')+'</div><footer>'+art('ranks')+wins(trials,k)+' csapatgyőzelem</footer></section>'
   }).join('')+'</div>'
 }
 const medal=n=>n<=3?art(['gold','silver','bronze'][n-1]):n+'.'
 function ranks({exits,ids}){
   const done=ids.length===1
   const places=exits.filter((e,k)=>!ids.includes(e.id)&&exits.findIndex(other=>other.id===e.id)===k)
   if(done)places.unshift({id:ids[0],j:25})
   const top=done?'<div class="podium">'+[1,0,2].map(n=>profile(places[n].id,photo(places[n].id)+'<b>'+medal(n+1)+person(places[n].id)+'</b>')).join('')+'</div>':'<section class="paper">'+heading('profiles','Versenyben',ids.length)+'<div class="teamRoster">'+ids.map(i=>member(i)).join('')+'</div></section>'
   return top+(places.length?'<section class="paper">'+heading('ranks',done?'Végeredmény':'Jelenlegi helyezések')+'<div class="places">'+places.map(({id,j},k)=>'<div class="statRow"><strong>'+ (done?medal(k+1):(ids.length+k+1)+'.')+'</strong>'+member(id)+tag(id)+'<b>'+(done&&k===0?'Győztes':pad(j+1)+'. epizód')+'</b></div>').join('')+'</div></section>':'')
 }
 function popularity({ids,matrix}){
   const rows=results(ids,matrix),max=Math.max(1,...rows.map(r=>Math.abs(r.n)))
   const chosen=rankFocus??rows[0].i
   const supporters=ids.filter(i=>i!==chosen).sort((a,b)=>matrix[b][chosen]-matrix[a][chosen])
   return '<div class="twoPages popularity"><section class="paper">'+heading('popular','Tábori népszerűség')+'<p>A még versenyben lévő társaktól kapott bizalmi pontok összege.</p>'+rows.map(({i,n})=>button('rank',i,'<strong>'+medal(rows.findIndex(r=>r.n===n)+1)+'</strong>'+face(i)+'<b>'+person(i)+'</b>'+meter(n,max)+amount(n),'class="statRow" aria-pressed="'+(chosen===i)+'"')).join('')+'</section><section class="paper" id="fanDetail">'+heading('profiles',person(chosen))+'<div class="fanHead">'+member(chosen)+tag(chosen)+'</div>'+heading('bonds','Kitől hány pontot kapott?')+(supporters.map(i=>profile(i,face(i)+person(i)+amount(matrix[i][chosen]),'fan')).join('')||'<p>Már csak a győztes maradt a táborban.</p>')+'</section></div>'
 }
 function browse(items,label,show){
   const index=Math.min(resultPage??items.length-1,items.length-1)
   const {j}=items[index]
   el('panelEpisode').textContent=pad(j+1)+'. epizód · '+season.shows[j].ep.title
   const arrow=(step,title)=>button('result',index+step,icon(step<0?'prev':'next'),'aria-label="'+title+'"'+(!items[index+step]?' disabled':''))
   return '<nav class="resultNav" aria-label="'+label+' kiválasztása"><strong>'+label+' · '+(index+1)+' / '+items.length+'</strong>'+
     arrow(-1,'Előző')+'<select id="resultPicker" aria-label="'+label+' epizódja">'+items.map(({j,name},i)=>
       '<option value="'+i+'"'+(index===i?' selected':'')+'>'+pad(j+1)+'. epizód · '+esc(name||season.shows[j].ep.title)+'</option>').join('')+'</select>'+arrow(1,'Következő')+'</nav>'+show(items[index])
 }
 function votes({votes:list}){
   if(!list.length)return empty('votes','Még nincs lezárt szavazás','A tábortűz után itt láthatod, ki kire szavazott.')
   return browse(list.slice().reverse(),'Szavazás',v=>resultsBook.vote(v,tally,icon))
 }
 function trials({trials:list}){
   if(!list.length)return empty('trials','Még nincs próbaeredmény','Az eredményhirdetés után itt találod a pontszámokat és a részletes eredményeket.')
   return browse(list,'Próba',t=>contest(t,true))
 }
 function render(key,stats,id){
   const pages={profiles:bio,memories,teams,bonds,ranks,popular:popularity,trials,votes,episodes:summaries}
   root.innerHTML=(['profiles','memories','bonds'].includes(key)?selector(id):'')+pages[key](stats,id)
   const strip=root.querySelector('.simStrip'),active=strip?.querySelector('[aria-pressed=true]')
   if(active&&!grid)strip.scrollLeft=active.offsetLeft-(strip.clientWidth-active.offsetWidth)/2
   const c=root.querySelector('canvas')
   if(c?.classList.contains('resultLake'))resultsBook.mount(root,key)
   else if(c){
     const n=recap??episode
     el('panelEpisode').textContent=pad(n+1)+'. epizód · '+season.program[n].ep.title
     c.width=1400;c.height=340
     lake.shore(c,0,0,245,0)
   }
 }
 return {render,reset,action,set recap(v){recap=v}}
}

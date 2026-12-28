// All offsets refer to the unmodified local files. One bar at 175 BPM is 48/35 s.
function storyboard(d) {
 const roles=[byId.get(d.host),byId.get(d.guide)]
 const cast=d.ids.map(id=>byId.get(id))
 const order=d.arrivals.map(i=>cast[i])
 const shots=[]
 const add=(start,kind,fields={})=>shots.push({start,kind,...fields})
 const music=(key,start,chapter)=>({key,start,chapter})
 const score=[music('pre',0,'Felvezetés'),music('theme',12,'Főcím'),music('arrival',73,'A stégen'),music('roll',281,'Csapathirdetés'),music('closing',375,'A két csapat')]
 add(0,'sky',{eyebrow:'Kanada  /  05:42',text:'Wawanakwa-tó'})
 add(5,'lake',{eyebrow:'Nyolc hét  •  Huszonkét versenyző',text:'Egy lakatlan sziget.'})
 add(9,'boat',{eyebrow:'A csendnek vége.',text:'Megjöttek.'})
 const beat=i=>12.25+i*60/175
 add(12,'title')
 const credit=(t,m,index,label)=>add(t,'credit',{m,index,label})
 credit(beat(16),roles[0],0,'Műsorvezető')
 credit(beat(24),roles[1],1,'Táborvezető')
 order.forEach((m,i)=>credit(beat(32+6*i),m,i+2,'Versenyző  /  '+pad(i+1)))
 add(beat(164),'title',{last:true})
 const dock=(start,kind,who,chapter,line,extra={})=>add(start,kind,{onPier:true,roles,who,chapter,line,...extra})
 dock(73,'welcome',0,'Köszöntő','Én Chris McLean vagyok, ez itt Wawanakwa! Huszonkét táborozó, százezer dollár a győztesnek és egyetlen működő zuhanyzó. Imádni fogom!')
 dock(81,'welcome',1,'Séf a stégen','A zuhanyzó tegnap óta nem működik. A csomagokat a padra! Aki a konyhámban keres törölközőt, az mosogat.')
 const reactions=[
  'Ha segítesz kihúzni a bőröndöm, lefoglalom neked a mellettem lévő ágyat.',
  'Az ott az én ágyam. Nézd csak meg, már rá is írtam a nevem!',
  'Nálad a lámpa, nálam a térkép. Este megnézzük azt az ösvényt?',
  'Szia. A sor vége amúgy ott van, mögöttem.'
 ]
 let start=89
 order.forEach((m,i)=>{
   const launch=[0,6,11,17].indexOf(i)
   const arrival={m,index:i,from:start,waiting:order.slice(0,i),line:arrivalLine(d,m,i)}
   if(launch!==-1)add(start,'ferry',{...arrival,text:['Az első hajó','Délelőtti érkezés','Délutáni járat','Alkonyat'][launch]})
   add(start+(launch===-1?0:2),'landing',arrival)
   start+=8
   const j=d.encounters.findIndex(pair=>pair.b===d.arrivals[i])
   if(j!==-1){
     const {a,value}=d.encounters[j]
     add(start,'pair',{...arrival,from:start,speakerIndex:arrival.waiting.indexOf(cast[a]),value,label:value>0?'Első szövetség':'Rossz kezdés',line:reactions[j]})
     start+=4
   }
 })
 // Alternate the two squads, preserving the editor's exact lineups.
 const calls=cast.slice(0,11).flatMap((_,i)=>[i,11+i])
 const assembly={cast,calls,teams:d.teams,positions:cast.map(m=>order.indexOf(m))}
 dock(281,'assembly',0,'Csapathirdetés','Megvan a legjobb barátod? Szuper! Most kiderül, kitől kell elbúcsúznod.',assembly)
 const quips=[
   'Bírod a reflektorfényt?', 'Szedd a lábad!', 'Jól áll a csapatszín!', 'A sorba, ne a tóba!',
   'Ezt az arcot kérem a döntőben is!', 'Mozgás, kihűl a leves!', 'Máris van egy rajongód. A kamera!', 'Egyenes háttal!',
   'Fogadjunk, erre nem számítottál!', 'A táskád marad!', 'Most jöhet a győztes mosoly!', 'Ne húzd az időt!',
   'A drámát rád bízom!', 'A lábad elé nézz!', 'Ezt a sóhajt még bevágjuk!', 'Nem dísznek van ott a zászló!',
   'Máris sztárnak érzed magad?', 'Még ma, ha kérhetem!', 'Egy utolsó integetés?', 'Futólépés!',
   'Tied az utolsó hely náluk!', 'Teljes a létszám. Sorakozó!'
 ]
 calls.forEach((id,n)=>{
   const who=n%2,team=d.teams[who],m=cast[id]
   dock(287+4*n,'roll',who,pad(n+1)+' · '+m.name+' → '+team.name,
     m.name+'! '+team.name+'! '+quips[n],{...assembly,n,team})
 })
 dock(375,'salute',0,d.teams[0].name,d.teams[0].name+'! Tizenegy széles mosoly. Kíváncsi vagyok, hány marad vacsorára!',{...assembly,team:d.teams[0]})
 dock(383,'salute',1,d.teams[1].name,d.teams[1].name+'! Ezt a sort reggel hatkor is így akarom látni. Akkor már fekvőtámaszban!',{...assembly,team:d.teams[1]})
 dock(391,'outlook',0,'Az első este','Az első próbát reggel árulom el. Addig is, ki alszik az ablak mellett? A szúnyogok már kérdezték.',assembly)
 dock(398,'outlook',1,'Irány a tábor','Faházak jobbra, vacsora hétkor! Aki elkésik, az kap még egy adagot.',assembly)
 add(403,'end',{text:'A stég végén',eyebrow:'01. epizód'})
 shots.forEach((s,i)=>s.end=shots[i+1]?.start??407)
 return {score,shots}
}
const film=(()=>{
 const box=el('movie'),frame=el('frame'),canvas=el('scene')
 const time=t=>Math.floor(t/60)+':'+pad(Math.floor(t%60))
 let config,shots=[],score=[],begin,end,pos,idx=-1,paused=false,preview=false,finish,back
 let raf=0,last=0,previousVolume=.56,offset=0,nowTrack='',wasPlaying=false,immersive=false
 let hideTimer
 function wake(){
   clearTimeout(hideTimer)
   box.classList.remove('quiet')
   if(!paused)hideTimer=setTimeout(()=>{if(!paused&&box.open)box.classList.add('quiet')},3600)
 }
 for(const event of ['pointermove','pointerdown','keydown','focusin'])box.addEventListener(event,wake)
 const marker=(x)=>'<span class="kicker">'+esc(x)+'</span>'
 const actor=(m,klass='')=>{
   if(m.headshot)return '<img class="actor headshot" src="'+m.headshot+'" alt="'+esc(m.name)+'" fetchpriority="high">'
   const crop=m.avatarCrop
   const adjust=Math.min(.18,Math.max(-.27,crop.offsetY/crop.zoom/100-.145))
   return '<img class="actor '+klass+'" style="--dy:'+adjust+';--dx:'+crop.offsetX/crop.zoom+'%" src="'+m.src+'" alt="'+esc(m.name)+'">'
 }
 const title=m=>'<h2 style="--chars:'+m.name.length+'">'+esc(m.name)+'</h2>'
 const tags=m=>m.traits.map(k=>'<span class="filmTrait">'+menuArt('trait-'+k)+esc(traits[k])+'</span>').join(' ')
 function art(s){
   const {kind,m,index:i}=s
   const logo='<div class="filmLogo"><small>Wawanakwa tábor</small><h1>Totál Dráma<br><i>Sziget</i></h1><h3>'+esc(config.title)+'</h3></div>'
   if(kind==='pair')return pierArrival.exchange(s)
   if(kind==='landing'||kind==='ferry')return pierArrival.art(s,config.profiles[m.id].goal,tags(m))
   if(kind==='title')return logo
   if(kind==='credit'){
     return '<div class="slash"></div><div class="serial">'+(i>1?pad(i-1):'★')+'</div>'+actor(m)+
       '<div class="bill">'+marker(s.label)+title(m)+'<strong>'+tags(m)+'</strong></div>'
   }
   if(s.onPier)return muster.art(s)
   return '<div class="location">'+marker(s.eyebrow)+'<h2>'+esc(s.text)+'</h2></div>'
 }
 function paint(force=false){
   const n=Math.max(0,shots.findLastIndex(s=>s.start<=pos)),s=shots[n]
   const {kind,index=0}=s
   const dt=pos-s.start,span=s.end-s.start,u=Math.min(1,dt/span)
   const landing=kind==='ferry'||kind==='landing'||kind==='pair'
   if(n!==idx||(force&&!landing&&!s.onPier)){
     idx=n
     const reverse=s.reverse||kind==='credit'&&index%2
     frame.className=kind+(reverse?' reverse':'')
     frame.style.setProperty('--tone',s.team?.color||['#ffb451','#71e7d2','#ff795f','#b5dd76'][index%4])
     const view=landing?(kind==='pair'?'pair:':'arrival:')+s.m.id:''
     if(s.onPier){
       if(frame.dataset.passenger!==(s.cast?'assembly':'welcome')){
         frame.innerHTML=art(s)
         pierArrival.mount(frame,s)
         frame.dataset.passenger=s.cast?'assembly':'welcome'
       }
       muster.caption(frame,s)
     }else if(!landing||frame.dataset.passenger!==view){
       frame.innerHTML=art(s)
       frame.dataset.passenger=view
       if(landing)pierArrival.mount(frame,s)
       else {delete frame.dataset.flank;delete frame.dataset.phase}
     }
     el('jump').value=String([...el('jump').options].findLast(o=>+o.value<=pos)?.value??begin)
     el('filmStatus').textContent=(preview?'Főcím':score.findLast(x=>x.start<=pos).chapter)+'   /   '+config.title
     for(const next of shots.slice(n+1,n+3))if(next.m){
       const pic=new Image()
       pic.src=next.kind==='credit'&&next.m.headshot||next.m.src
     }
   }
   const smooth=x=>1-Math.pow(1-Math.min(1,Math.max(0,x)),3)
   const t=reduced.matches?1:pos
   const settings={style:0,zoom:1,focus:900}
   switch(kind){
     case 'sky':Object.assign(settings,{style:2,focus:760+200*u,zoom:1.55-.48*u,lift:-140+120*u});break
     case 'lake':Object.assign(settings,{zoom:1.02+.26*u,focus:1080+64*u,ship:.11+.27*u});break
     case 'boat':Object.assign(settings,{zoom:1.82,focus:650+470*u,lift:137,ship:.34+.35*u});break
     case 'title':Object.assign(settings,{zoom:1.16-.16*u,ship:.16+u*.58});break
     case 'credit':Object.assign(settings,{zoom:1.14+.26*u,focus:index%2?1080-104*u:690+108*u,style:[0,1,1,2][Math.floor(index/3)%4],jetty:index%4===0});break
     case 'end':Object.assign(settings,{style:2,zoom:1.28+.18*u,focus:1300,jetty:true});break
   }
   if(reduced.matches)Object.assign(settings,{zoom:1,focus:950,ship:.54})
   lake.fit(canvas)
   if(s.onPier)muster.draw(canvas,frame,s,dt,t,reduced.matches)
   else if(landing)pierArrival.draw(canvas,frame,s,pos-s.from,t,reduced.matches)
   else lake.draw(canvas,t,settings)
   const still=reduced.matches||paused
   const ease=still?1:smooth(dt/(kind==='credit'?.3:.68))
   frame.style.setProperty('--enter',ease)
   frame.style.setProperty('--turn',reduced.matches?0:u)
   frame.style.setProperty('--fade',still?1:Math.min(1,(span-dt)/(kind==='credit'?.12:.35)))
   el('seek').value=pos
   islandSaves.moviePoint(pos)
   el('clock').textContent=time(pos-begin)+' / '+time(end-begin)
   el('before').disabled=pos<=begin+.02
 }
 function playSound(restart=false){
   const entry=score.findLast(s=>s.start<=pos)
   if(entry.key!==nowTrack||restart){
     nowTrack=entry.key;offset=entry.start
     if(!paused)cue(nowTrack,pos-offset)
   }
 }
 function update(stamp){
   if(paused||!box.open)return
   const delta=(stamp-last)/1000
   last=stamp
   const audio=tracks[nowTrack]
   if(!audio.paused && !audio.ended && audio.readyState>=2 && !audio.seeking)pos=offset+audio.currentTime
   else pos+=Math.max(0,Math.min(.2,delta))
   if(pos>=end-.009)return close(true)
   playSound()
   paint()
   raf=requestAnimationFrame(update)
 }
 function seek(to){
   if(to>=end)return close(true)
   pos=Math.max(begin,to)
   last=performance.now()
   playSound(true)
   paint(true)
 }
 function pause(value){
   paused=value
   if(value)islandSaves.moviePoint(pos,false,true)
   wake()
   cancelAnimationFrame(raf)
   if(paused){silence();paint()}
   else{
     last=performance.now()
     playSound(true)
     raf=requestAnimationFrame(update)
   }
   el('pause').textContent=paused?'▶ Indítás':'Ⅱ Szünet'
 }
 function close(done){
   if(!box.open)return
   pause(true)
   if(immersive && document.fullscreenElement)document.exitFullscreen().catch(()=>{})
   box.close()
   frame.replaceChildren()
   delete frame.dataset.passenger
   document.body.classList.remove('inFilm')
   save()
   if(done)finish()
   else back()
 }
 function soundUI(){
   el('level').value=volume*100
   el('mute').textContent=volume?'♫ Hang':'Néma'
 }
 function run(d,short,onFinish,onBack,resume){
   config=d
   const board=storyboard(d)
   shots=board.shots;score=board.score
   preview=short;finish=onFinish;back=onBack
   idx=-1;begin=short?12:0;end=short?73:shots.at(-1).end;pos=resume??begin
   wasPlaying=false;immersive=false;paused=false
   el('seek').min=begin;el('seek').max=end
   const dockJumps=shots.filter(s=>s.from!=null||s.onPier).map(s=>{
     if(s.onPier)return [s.start,s.chapter]
     if(s.kind==='pair')return [s.start,s.label+' · '+s.waiting[s.speakerIndex].name+' és '+s.m.name]
     return [s.start,s.kind==='ferry'?s.text:pad(s.index+1)+' · '+s.m.name]
   })
   const jumps=short?[[12,'Főcím'],[shots[6].start,'Versenyzők']]:
      [[0,'Felvezetés'],[12,'Főcím'],...dockJumps,[403,'Zárókép']]
   el('jump').innerHTML=jumps.map(([t,label])=>'<option value="'+t+'">'+esc(label)+'</option>').join('')
   el('skip').textContent=short?'Vissza':'Az adáshoz'
   el('leave').textContent=short?'Bezárás ×':'Kilépés ×'
   el('saveMovie').hidden=short
   box.showModal()
   el('pause').focus()
   document.body.classList.add('inFilm')
   soundUI()
   paint(true)
   pause(resume!==undefined)
 }
 el('pause').onclick=()=>pause(!paused)
 el('skip').onclick=()=>close(true)
 el('leave').onclick=()=>close(false)
 el('jump').onchange=e=>seek(+e.target.value)
 el('seek').oninput=e=>seek(+e.target.value)
 el('before').onclick=()=>seek(shots[Math.max(0,idx-1)].start)
 el('after').onclick=()=>seek(shots[idx].end)
 el('mute').onclick=()=>{
   if(volume){previousVolume=volume;setVolume(0)}
   else setVolume(previousVolume)
   soundUI()
 }
 el('level').oninput=e=>{setVolume(+e.target.value/100);soundUI()}
 el('expand').hidden=!document.fullscreenEnabled
 el('expand').onclick=async()=>{
   try{
     if(document.fullscreenElement)await document.exitFullscreen()
     else {await document.documentElement.requestFullscreen();immersive=true}
   }catch{el('expand').hidden=true}
 }
 box.oncancel=e=>{e.preventDefault();close(false)}
 box.addEventListener('keydown',e=>{
   if(e.target.matches('input,select'))return
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'||e.code==='Space'){
     e.preventDefault()
     if(e.code==='Space')pause(!paused)
     else el(e.key==='ArrowRight'?'after':'before').click()
   }
 })
 document.addEventListener('visibilitychange',()=>{
   if(!box.open)return
   if(document.hidden){wasPlaying=!paused;pause(true)}
   else if(wasPlaying)pause(false)
 })
 window.addEventListener('resize',()=>{if(box.open)paint()})
 return {run}
})()

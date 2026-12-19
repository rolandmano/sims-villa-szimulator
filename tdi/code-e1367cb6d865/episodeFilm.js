// The replay clock belongs to the new episode. Its five inserts only read
// completed events and never apply their points, votes or relationship changes.
const episodeFilm=(()=>{
 const {actor,place,stride,ease}=pierArrival
 const name=id=>catalog.cast[id].name
 const team=k=>live.teams[k].name
 function timeline(sh){
   const {shots,ep,out}=sh,n=ep.n
   const first=fn=>shots.find(fn),last=fn=>shots.findLast(fn)
   const clips=[]
   const add=(source,key,label,from=0,to=source.seconds??5)=>clips.push({source:{...source,broll:true},key,label,from,to})
   const group=(people,key,label,night=false)=>add({kind:'lineupShot',people,night},key,label)
   add({kind:'lineupShot',people:[],host:byId.get(live.host)},n<=7?'start'+n:'start',ep.title)
   if(n===1){
     const bed=first(s=>s.kind==='settle'),promise=first(s=>s.location==='pier'&&s.kind==='dialogue')
     const fire=first(s=>s.location==='embers'&&s.kind==='dialogue')
     add(first(s=>s.kind==='walkIn'),'cabins',live.teams.map(t=>t.name).join(' és '),2,13)
     add(bed,'bed',bed.people.slice(0,2).map(name).join(' és '),1,9)
     add(promise,'deal',promise.people.map(name).join(' és '),.3,5.6)
     add(fire,'logs',fire.people.map(name).join(' és '))
   }else if(n===2){
     const jump=first(s=>s.row?.bull)||first(s=>s.row?.jump)||first(s=>s.row)
     add(first(s=>s.kind==='ascent'),'cliff','A sziklaösvény',2,13)
     add(jump,jump.row.bull?'bull':jump.row.jump?'dive':'noDive',name(jump.row.id),.4,5.4)
     add(last(s=>s.kind==='build'),'pool','Győztes · '+team(season.opening.match.winner),.5,7.9)
   }else if(n===3){
     const g=sh.watch,fall=last(s=>s.watch?.id!=null)
     add(first(s=>s.kind==='breakfast'),'breakfast','Az üres szék')
     add(fall,'sleep',name(fall.watch.id))
     add(first(s=>s.watch?.won!=null),'dawn','Győztes · '+team(g.winner))
   }else if(n===4){
     add(first(s=>s.court==='lineup'),'court','Kidobós')
     add(first(s=>s.court==='play'),'catch','Az első kör',0,4.8)
     add(first(s=>s.court==='replay'),'replay',name(sh.dodge.hero)+' · '+team(sh.dodge.winner))
   }else if(n===5){
     const acts=shots.filter(s=>s.show==='act')
     const best=acts.reduce((a,b)=>a.act.points>=b.act.points?a:b)
     const other=acts.find(s=>s.team!==best.team)
     add(other,'spotlight',name(other.act.id)+' · '+other.act.title,7,14)
     add(best,'best',name(best.act.id)+' · '+best.act.points+' pont',10,17)
     add(first(s=>s.show==='win'),'bow','Győztes · '+team(sh.talent.winner))
   }else if(n===6){
     add(first(s=>s.trail==='map'&&s.leg===1),'map','Az elágazás')
     add(first(s=>s.trail==='bridge'),'bridge','A pataknál',1,7)
     add(first(s=>s.trail==='replay'),'finish','Győztes · '+team(sh.forest.winner),1,7.9)
   }else if(n===7){
     const a=first(s=>s.attempt),b=first(s=>s.attempt&&s.team!==a.team)
     add(a,'fear',name(a.attempt.id)+' · '+a.attempt.label,2,8)
     add(b,b.attempt.passed?'pass':'fail',name(b.attempt.id)+' · '+b.attempt.label,7,13)
     add(first(s=>s.fearCut==='result'),'brave','Győztes · '+team(sh.courage.winner))
   }else if(n===8){
     add(first(s=>s.location==='mess'),'breakfast','A papírkenu',0,5)
     add(first(s=>s.river==='finish'),'replay','Az utolsó két kenu',8,13)
     group(first(s=>s.river==='result').people,'bow','Győztes · '+team(sh.canoe.winner))
   }else if(n===9){
     add(first(s=>s.hunt==='run'&&s.run.points<0),'replay','Festék a saját mellényen',1.8,6.1)
     add(first(s=>s.kind==='confession'&&s.people[0]===sh.paint.keeper),'argument',name(sh.paint.keeper)+' és '+name(sh.paint.friend))
     group(sh.paint.groups[sh.paint.winner],'bow','Győztes · '+team(sh.paint.winner))
   }else if(n===10){
     add(first(s=>s.kitchen==='cook'&&s.dish.slip)||first(s=>s.kitchen==='cook'),'replay','Főzőpróba · a tűzhelynél',3.3,8.3)
     add(first(s=>s.kind==='confession'&&s.take===1),'argument','Vita a konyhában')
     group(sh.kitchen.groups[sh.kitchen.winner],'bow','Győztes · '+team(sh.kitchen.winner))
   }else if(n===11){
     add(first(s=>s.trustCut==='bridge'),'replay','Bizalompróba · a hídon',4.5,9.5)
     add(first(s=>s.trustCut==='zip'),'trust','Szerepcsere a tó felett',6,11)
     group(sh.trust.groups[sh.trust.winner],'bow','Győztes · '+team(sh.trust.winner))
   }else if(n===12){
     add(first(s=>s.drillCut==='hurdle'&&s.drop!=null),'replay','A Séf kiképzése',2.4,7.4)
     add(first(s=>s.drillCut==='post'&&s.drop!=null),'brave','Az utolsó őrség · '+name(sh.drill.champion),2.6,7.6)
     group(sh.drill.groups[sh.drill.winner],'bow','Győztes · '+team(sh.drill.winner))
   }else if(n===13){
     add(first(s=>s.stunt==='chute'),'replay','A géptől a céltábláig',3,10)
     const jump=last(s=>s.stunt==='ski'||s.run?.duel)
     add(jump,'brave',(jump.run.duel?'Szétugrás':'Az utolsó vízisíugrás')+' · '+name(jump.run.id),6.5,12.5)
     group(sh.extreme.groups[sh.extreme.winner],'bow','Győztes · '+team(sh.extreme.winner))
   }else if(n===14){
     const dish=last(s=>s.plate?.point===sh.banquet.winner)
     const finish=8+dish.plate.pair[sh.banquet.winner].time/10
     add(dish,'replay',dish.headline,finish-2.7,finish+.8)
     add(first(s=>s.course==='split'),'reward','A jutalom nyertesei',0,4)
     group(sh.after,'stay','Mind a tízen versenyben maradtak',true)
     add(last(s=>s.course==='bags'),'bags','Két csomag a stégen',6,12)
   }else if(n===15){
     add(last(s=>s.solo==='meet'),'back',sh.returned.map(name).join(' és '),.4,5.4)
     add(last(s=>s.solo==='balance'),'replay','Az utolsó két lengőpad',6,9.5)
     add(first(s=>s.solo==='gold'),'immunity','Védett · '+name(sh.endurance.champion),4,9)
   }else if(n===16){
     const key=sh.keys.champion
     add(first(s=>s.keyCut==='seek'&&s.keyRow.id===key),'replay',name(key)+' nyomában',4,9)
     add(first(s=>s.keyCut==='open'&&s.keyRow.id===key),'immunity','A pajzs · '+name(key),1.6,7)
     add(last(s=>s.kind==='confession'),'argument','A harmadik szavazat',1,6)
   }else if(n===17){
     add(last(s=>s.hideCut==='catch'),'replay','Az utolsó találat',6.3,10.6)
     add(first(s=>s.hideCut==='honors'),'immunity',sh.safe.map(name).join(' és '),6.2,11)
     add(last(s=>s.kind==='confession'),'argument','Egy szabad szavazat',.5,6)
   }else if(n===18){
     add(first(s=>s.bikeCut==='grid'),'through','A hat döntős',1,7)
     add(first(s=>s.bikeCut==='photo'),'replay','Az utolsó előzés · '+bikeTime(sh.bike.gap),5.2,11.3)
     add(first(s=>s.bikeCut==='result'),'sudden',name(out)+' ért be utoljára',4,10)
   }else if(n===19){

     add(first(s=>s.horrorCut==='escape'&&s.run.id===sh.horror.winner.id),'replay',name(sh.horror.winner.id)+' · '+sh.horror.winner.score+' pont',5,12)
     group(sh.after,'through','Ők maradtak a táborban',true)
     add(first(s=>s.horrorCut==='result'),'sudden',name(out)+' · Az éjszaka vége',4,10)
   }else if(n===20){
     add(first(s=>s.wildCut==='pen'&&s.row.id===sh.wild.winner),'replay','A leggyorsabb befogás',8,14)
     add(first(s=>s.wildCut==='dinner'),'dinner',name(sh.wild.winner)+' nyerte a vacsorát',1,7)
     add(first(s=>s.ritual==='circle'),'votes','Mind a hét név játékban',0,5)
   }else if(n===25){
     const deciding=first(s=>s.dareCut==='spin')||last(s=>s.dareCut==='attempt')
     add(deciding,'replay',sh.dare.sudden?'Ráadás':deciding.entry.card.title,8,13)
     add(first(s=>s.dareCut==='result'),'sudden',name(out)+' · 3. hely',4,10)
     add(first(s=>s.dareCut==='duo'),'finalists',sh.after.map(name).join(' és '),4,11)
   }else if(n===24){
     add(first(s=>s.wayCut==='finish'),'replay','Az utolsó méterek',10,14)
     add(first(s=>s.wayCut==='winners'),'duo',sh.way.win.pair.map(name).join(' és '),4,10)
     add(first(s=>s.wayCut==='result'),'sudden',name(out)+' · 4. hely',8,14)
   }else if(n===23){
     add(first(s=>s.bayCut==='rip'),'storm','Kettészakadt a stég',4,10)
     add(first(s=>s.bayCut==='meet'),'through','A sziklakapunál',6,11)
     add(first(s=>s.bayCut==='nut'),'coconut','Az ötödik utas',1,6)
     add(first(s=>s.bayCut==='dawn'),'stay','Négyen indulnak vissza',1,7)
   }else if(n===22){
     add(first(s=>s.hotelCut==='group'),'jury','A kiesők szállásán',2,7)
     add(first(s=>s.hotelCut==='count'),'five','Tizenhét boríték',9,14)
     group(sh.after,'through','Az utolsó négy',true)
   }else if(n===21){
     add(first(s=>s.duetCut==='race'&&s.row===sh.duet.rounds[2].best),'finish','Az utolsó kapu',8,13)
     add(first(s=>s.duetCut==='result'),sh.safe.length?'immunity':'tie',sh.safe.length?sh.safe.map(name).join(' és '):'Hármas döntetlen',4,10)
     add(first(s=>s.ritual==='circle'),'votes','Hat szavazó, öt mályvacukor',0,5)
   }else{
     // The short scripts use the actual booth, returnees and results.
     const booth=first(s=>s.kind==='confession')
     if(sh.returned.length)group(sh.returned,'back',sh.returned.map(name).join(' és '))
     if(booth)add(booth,booth.shift.value>0?'trust':'argument',name(booth.shift.a)+' és '+name(booth.shift.b))
     else group(sh.voters.slice(0,5),'jury','A túlpart szavaz',true)
     if(sh.safe.length)group(sh.safe,'immunity',sh.safe.map(name).join(' és '))




     else group(sh.before.slice(0,6),'sudden',ep.title)
     if(clips.length<4){

       if(sh.result)group(sh.options.slice(0,5),'votes','A szavazás estéje',true)
       else group(sh.after.slice(0,4),n===25?'finalists':'through','Továbbjutók',true)
     }
     if(out==null)group(sh.after.slice(0,5),'stay','Ma senki sem esett ki',true)
   }
   if(out!=null){
     const sail=first(s=>s.ritual==='sail')||{kind:'dock',ritual:'sail',headline:name(out),text:'',people:[out],team:Number(out>=11),seconds:11}
     add(sail,n===2?'firstOut':n===25?'lastOut':sh.result?'bye':'boat',name(out)+' búcsúzott · '+sh.after.length+' fő maradt',.8,8.5)
   }
   return clips
 }

 let reel=[],index=-1,voice=null
 function pause(){voice?.pause()}
 function sync(){
   if(!voice)return
   if(!timer||!broadcastSound||!volume||activeShot().kind!=='recap')return pause()
   const at=elapsed-index*5
   if(at<0||at>=voice.duration)return pause()
   voice.playbackRate=island.speed
   voice.volume=volume
   if(!voice.seeking&&Math.abs(voice.currentTime-at)>.24)voice.currentTime=at
   if(voice.paused&&!voice.ended)voice.play().catch(()=>{})
 }
 function mount(s,stage){
   if(s.kind==='lightsOut'){
     stage.className='cinematic goodnight'
     el('mark').textContent=s.label
     stage.innerHTML='<canvas id="set"></canvas><div class="nightLens"><div class="nightWhisper">'+
       s.people.map((id,i)=>'<div>'+avatar(catalog.cast[id])+'<div><b>'+person(id)+'</b>'+esc(s.whispers[i])+'</div></div>').join('')+
       '</div><div class="nightSign"><small>Wawanakwa tábor</small><h1>Az első este vége</h1></div></div>'
   }else{
     reel=timeline(season.shows[episode-1])
     for(const clip of reel){
       clip.audio=new Audio('audio/Recap-'+clip.key+'.mp3')
       clip.audio.preload='auto'
     }
     index=-1
     stage.innerHTML='<canvas id="set"></canvas>'
   }
   return true
 }
 function night(s,time){
   const c=el('set'),still=reduced.matches,t=still?4:time
   lake.fit(c)
   const far=ease(7,11.8,t),zoom=1.28+.47*ease(0,5,t)-.71*far
   lake.draw(c,t,{style:2,focus:1310-260*far,zoom,lift:-56-66*far,lightsOut:time})
   const lens=c.nextElementSibling
   const alpha=(start,end)=>still?Number(time>=start&&time<end):ease(start,start+.28,time)*(1-ease(end-.28,end,time))
   const bubbles=lens.firstElementChild.children
   bubbles[0].style.opacity=alpha(.4,4.4)
   bubbles[1].style.opacity=alpha(4.4,8)
   lens.lastElementChild.style.opacity=alpha(8.1,12.4)
   lens.style.setProperty('--fade',still?0:ease(10.9,12,time))
 }
 function openClip(clip,stage){
   const {source:s,key,label}=clip
   pause()
   voice=clip.audio
   stage.players=null
   if(s.kind==='lineupShot'){
     stage.className='cinematic onDock'
     const cast=s.host?[s.host]:s.people.map(i=>catalog.cast[i])
     stage.innerHTML='<div class="jettyCast">'+cast.map(m=>actor(m)).join('')+'</div><canvas id="set"></canvas>'
     pierArrival.mount(stage,s)
   }else{
     campPlayer.mount(s,stage)
     const passenger=el('passenger')
     if(passenger)passenger.onload=()=>{if(passenger.isConnected)progress(activeShot())}
   }
   el('mark').hidden=true
   stage.classList.add('inReel')
   stage.insertAdjacentHTML('beforeend','<section class="reelOverlay" data-key="'+key+'">'+
     '<div class="reelSlug">'+menuArt('episodes')+'Az előző részben</div>'+
     '<div class="reelVoice">'+(s.host?'':'<div class="reelChris"></div>')+
     '<div class="reelWords"><div><b>Chris McLean</b><span>'+esc(label)+'</span></div><h1>'+esc(commentary[key])+'</h1></div></div>'+
     '<div class="reelTicks">'+reel.map((_,j)=>'<i class="'+(j===index?'playing':j<index?'past':'')+'"></i>').join('')+'</div></section>')
 }
 function dock(s,c,t){
   const still=reduced.matches,q=still?3:t,frame=el('stage'),members=frame.firstElementChild.children
   lake.fit(c)
   const w=c.clientWidth,h=c.clientHeight,zoom=ease(0,5,q),small=w<h*1.12
   if(s.host)lake.draw(c,q,{style:0,focus:900+zoom*25,zoom:1.04+zoom*.13,lift:20,jetty:true})
   else pierArrival.draw(c,null,{cast:s.night,index:12},0,q,still,{zoom:.96+.04*zoom,eye:.32,center:.5,pan:18*zoom})
   for(const [j,node] of [...members].entries()){
     const x=(j-(members.length-1)/2)*Math.min(.21,.76/members.length)
     const height=s.host?1.12+.26*zoom:(small?.46:.59)+.08*zoom-.16*Math.abs(x)
     const y=s.host?.13+height:.82-Math.abs(x)*.17
     place(node,w*(.5+x*(1+.08*zoom)),h*y,h*height,Math.sin(2.6*q+j)*.9,-x*30)
     stride(node,0,0,0,Math.sin(3*q+j)*.78)
   }
 }
 function draw(s,time){
   if(s.kind==='lightsOut')return night(s,time)
   const next=Math.min(reel.length-1,Math.floor(time/5))
   const clip=reel[next],stage=el('stage')
   if(next!==index){
     index=next
     openClip(clip,stage)
   }
   const at=time-5*index,local=clip.from+(clip.to-clip.from)*at/5
   const src=clip.source,c=el('set')
   if(src.kind==='lineupShot')dock(src,c,local)
   else if(cliffFilm.isShot(src))cliffFilm.draw(src,c,local)
   else campPlayer.draw(src,local)
   const hud=stage.lastElementChild
   hud.style.setProperty('--fraction',at/5)
   hud.style.setProperty('--wipe',reduced.matches?1:ease(0,.27,at))
   sync()
 }
 return {mount,draw,pause,sync}
})()

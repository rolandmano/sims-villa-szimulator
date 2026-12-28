const campPlayer=(()=>{
 const sec=v=>(v/10).toFixed(1).replace('.',',')+' mp'
 const diverName=r=>person(r.id)
 const portrait=(id,role='')=>{
   const m=typeof id==='string'?byId.get(id):catalog.cast[id]
   if(!m)return ''
   if(m.headshot)return '<img class="performer headshot '+role+'" alt="'+esc(m.name)+'" src="'+m.headshot+'">'
   const crop=m.avatarCrop
   const dy=Math.max(-.24,Math.min(.18,crop.offsetY/crop.zoom/100-.145))
   return '<img class="performer '+role+'" alt="'+esc(m.name)+'" src="'+m.src+'" style="--dx:'+(crop.offsetX/crop.zoom)+'%;--dy:'+dy*100+'%">'
 }
 const slug=(text)=>'<small class="slug">'+esc(text)+'</small>'
 const tag=(i)=>'<small class="sideName" style="--shirt:'+live.teams[i].color+'">'+emblem(live.teams[i])+esc(live.teams[i].name)+'</small>'
 const teamOf=i=>+(i>=11)
 const result=r=>!r.jump?'Visszalépett':r.bull?'A bóják között':'A célzónán kívül'
 const title=(s)=>'<h1>'+esc(s.headline)+'</h1>'
 const seconds=(s)=>s.seconds||(teamFinal.isShot(s)?7.5:5.5)
 function layout(s){
   const {people:p,kind:k}=s
   if(k==='confession'){
     const signed=s.role?byId.get(s.role).name:s.headline
     const banner=episode>=13?slug('Egyéni játék'):tag(teamOf(p[0]))
     const subject=s.subject===undefined?'':'<span class="subject">Róla beszél · '+person(s.subject)+'</span>'
     const camera='<div class="finder"><b>● REC</b><time id="tc"></time><small>CAM 03</small>'+subject+'</div>'
     return camera+portrait(s.role??p[0],'speaker')+
       '<div class="dialogCard">'+banner+'<h1>'+esc(signed)+'</h1><p class="speech">'+esc(s.text)+'</p></div>'
   }
   if(k==='times'){
     return '<div class="timesCard">'+slug(s.label)+title(s)+'<div class="tables">'+s.match.builders.map((b,i)=>'<div>'+tag(i)+
       '<p>Építés <b>'+sec(b.raw)+'</b></p><p>Ugrások <b>−'+b.bonus+' mp</b></p><strong>'+sec(b.total)+'</strong></div>').join('')+'</div><p>'+esc(s.text)+'</p></div>'
   }
   return ''
 }
 function draw(s,elapsed){
   if(s.kind==='build')return poolFilm.draw(s,elapsed)
   if(teamFinal.isShot(s))return teamFinal.draw(s,elapsed)
   if(s.kind==='recap'||s.kind==='lightsOut')return episodeFilm.draw(s,elapsed)
   const canvas=el('set')
   if(!canvas)return
   if(s.kind==='presenter'){
     const scene=el('pierHosts')
     lake.fit(canvas)
     return muster.draw(canvas,scene,scene.cue,elapsed,reduced.matches?1:elapsed,reduced.matches)
   }

   if(s.bayCut||s.wayCut||s.dareCut||s.finalCut||s.caseCut)return bayFilm.draw(s,elapsed)
   if(s.hotelCut)return hotelFilm.draw(s,elapsed)
   if(s.duetCut)return duetFilm.draw(s,elapsed)
   if(s.wildCut)return wildFilm.draw(s,elapsed)
   if(s.horrorCut)return horrorFilm.draw(s,elapsed)
   if(s.bikeCut)return bikeFilm.draw(s,elapsed)
   if(s.hideCut)return hideFilm.draw(s,elapsed)
   if(s.keyCut)return keyFilm.draw(s,elapsed)
   if(s.solo)return enduranceFilm.draw(s,elapsed)
   if(s.course)return banquetFilm.draw(s,elapsed)
   if(s.stunt)return extremeFilm.draw(s,elapsed)
   if(s.drillCut)return drillFilm.draw(s,elapsed)
   if(s.trustCut)return trustFilm.draw(s,elapsed)
   if(s.kitchen)return kitchenFilm.draw(s,elapsed)
   if(s.hunt)return paintFilm.draw(s,elapsed)
   if(s.river)return canoeFilm.draw(s,elapsed)
   if(s.fearCut)return fearStage.draw(s,elapsed)
   if(s.trail)return woodland.draw(s,elapsed)
   if(s.show)return theatre.draw(s,elapsed)
   if(s.court)return dodgeSet.draw(s,elapsed)
   if(s.ritual)return firePlayer.draw(s,elapsed)
   if(s.watch||['breakfast','daybreak'].includes(s.kind))return watchSet.draw(s,elapsed)
   const life=campLife.isCamp(s)
   if(s.kind==='confession'){
     el('stage').style.setProperty('--tilt',reduced.matches?'0deg':Math.sin(elapsed*1.6)*.85+'deg')
     el('stage').style.setProperty('--breath',reduced.matches?1:1+.018*Math.sin(elapsed*2.35))
   }
   const t=reduced.matches?0:elapsed
   if(cliffFilm.isShot(s))cliffFilm.draw(s,canvas,elapsed)
   else if(life)campLife.draw(s,canvas,elapsed)
   else campArt.draw(canvas,s,t)
   if(s.kind==='confession'){
     const tc=el('tc')
     tc.textContent='00:'+pad(s.take)+':'+pad(Math.floor(elapsed))+':'+pad(Math.floor(elapsed%1*24))
   }
   if(s.kind==='dive'){
     const r=s.row,landed=elapsed>=cliffFilm.impact
     if(el('verdict').dataset.landed!==String(landed)){
       el('verdict').dataset.landed=String(landed)
       el('verdict').textContent=landed?result(r)+'  ·  +'+r.earned+' mp':s.text
       el('verdict').className=landed?'landed':''
       for(let i=0;i<2;i++)el('score'+i).textContent=(landed?r.after:r.before)[i]+' mp'
       if(landed||el('journal').dataset.live==='true')chapters(season.shows[episode].shots,cut,landed)
     }
   }
   if(s.event){
     const reveal=elapsed>=3.3
     el('change').hidden=!reveal
     if(el('journal').dataset.live!==String(reveal))chapters(season.shows[episode].shots,cut,reveal)
   }
 }
 function mount(s,stage){
   if(s.kind==='build')return poolFilm.mount(s,stage)
   if(teamFinal.isShot(s))return teamFinal.mount(s,stage)
   if(s.kind==='recap'||s.kind==='lightsOut')return episodeFilm.mount(s,stage)
   if(s.kind==='presenter'){
     const cue={kind:'welcome',location:s.location,roles:[byId.get(live.host),byId.get(live.guide)],who:Number(s.role===live.guide),line:s.text,start:0,end:s.seconds}
     stage.className='cinematic presenter'
     stage.innerHTML='<canvas id="set"></canvas><div class="shade"></div><div id="pierHosts" class="welcome">'+muster.art(cue)+'</div>'
     const scene=el('pierHosts')
     scene.cue=cue
     pierArrival.mount(scene,cue)
     muster.caption(scene,cue)
     return true
   }

   if(s.bayCut||s.wayCut||s.dareCut||s.finalCut||s.caseCut)return bayFilm.mount(s,stage)
   if(s.hotelCut)return hotelFilm.mount(s,stage)
   if(s.duetCut)return duetFilm.mount(s,stage)
   if(s.wildCut)return wildFilm.mount(s,stage)
   if(s.horrorCut)return horrorFilm.mount(s,stage)
   if(s.bikeCut)return bikeFilm.mount(s,stage)
   if(s.hideCut)return hideFilm.mount(s,stage)
   if(s.keyCut)return keyFilm.mount(s,stage)
   if(s.solo)return enduranceFilm.mount(s,stage)
   if(s.course)return banquetFilm.mount(s,stage)
   if(s.stunt)return extremeFilm.mount(s,stage)
   if(s.drillCut)return drillFilm.mount(s,stage)
   if(s.trustCut)return trustFilm.mount(s,stage)
   if(s.kitchen)return kitchenFilm.mount(s,stage)
   if(s.hunt)return paintFilm.mount(s,stage)
   if(s.river)return canoeFilm.mount(s,stage)
   if(s.fearCut)return fearStage.mount(s,stage)
   if(s.trail)return woodland.mount(s,stage)
   if(s.show)return theatre.mount(s,stage)
   if(s.court)return dodgeSet.mount(s,stage)
   if(s.ritual)return firePlayer.mount(s,stage,portrait)
   if(s.watch||['breakfast','daybreak'].includes(s.kind))return watchSet.mount(s,stage)
   if(cliffFilm.isShot(s))return cliffFilm.mount(s,stage,tag)
   if(campLife.isCamp(s))return campLife.mount(s,stage)
   const html=layout(s)
   const enhanced=html||['fire','dock','camp'].includes(s.kind)
   if(!enhanced)return false
   const theme=live.teams[s.team??s.row?.team??teamOf(s.people[0])].color
   stage.style.setProperty('--tone',theme)
   if(html){
     stage.className='cinematic '+s.kind+(s.reverse?' opposite':'')
     stage.innerHTML='<canvas id="set"></canvas><div class="shade"></div>'+html
   }else{
     stage.classList.add('cinematic','legacyCamp')
     stage.querySelector('.view').outerHTML='<canvas id="set"></canvas><div class="shade"></div>'
   }
   const mark=el('mark')
   if(s.kind==='confession')mark.textContent='Vallomásfülke'
   return true
 }
 function chapters(shots,index,includeCurrent=false){
   const controls=el('chapters'),journal=el('journal')
   journal.dataset.live=String(includeCurrent)

   const current=shots[index]
   const step=episode===26?[
     ['A táska ❯','offer'],['A hajsza ❯','start'],['Óratorony ❯','meet'],['A kötél ❯','rope'],
     ['Meghívók ❯','invites'],['Akció · előzetes ❯','gate']
   ].map(([label,key])=>[label,shots.findIndex(s=>s.caseCut===key)]).find(([,i])=>i>index)||['Különkiadás elölről',0]:episode===25?[
     ['Viszontlátás ❯','ferry'],['A döntősök ❯','arrival'],['Rajt ❯','gun'],['A híd ❯','bridge'],
     ['Hajrá ❯','sprint'],['Célfotó ❯','frame'],['Díjátadás ❯','cup'],['Csoportkép ❯','photo'],['Végeredmény ❯','end']
   ].map(([label,key])=>[label,shots.findIndex(s=>s.finalCut===key)]).find(([,i])=>i>index)||['A reggel',1]:episode===24?[
     ['Elődöntő ❯','stage'],['Fénypróba ❯','warm'],['Kazetták ❯','video'],['Ráadás ❯','limit'],
     ['Eredmény ❯','result'],['Búcsú ❯','fire'],['Főcím ❯','title']
   ].map(([label,key])=>[label,shots.findIndex(s=>s.dareCut===key)]).find(([,i])=>i>index)||['A reggel',1]:episode===23?[
     ['Sorsolás ❯','draw'],['Rajt ❯','start'],['Függőhíd ❯','bridge'],['Zsilip ❯','mill'],
     ['Bányavasút ❯','rail'],['Befutó ❯','finish'],['Részidők ❯','clock'],['Búcsú ❯','part']
   ].map(([label,key])=>[label,shots.findIndex(s=>s.wayCut===key)]).find(([,i])=>i>index)||['A reggel',1]:episode===22?[
     ['A vihar ❯','front'],['A két part ❯','reed'],['Találkozás ❯','meet'],['Az esti tűz ❯','ember'],
     ['Visszatekintések ❯','memory'],['Békülés ❯','truce'],['A mentőcsónak ❯','visit']
   ].map(([label,key])=>[label,shots.findIndex(s=>s.bayCut===key)]).find(([,i])=>i>index)||['A stég',1]:episode===21?[
     ['A terasz ❯',shots.findIndex(s=>s.hotelCut==='group')],
     ['Szavazás ❯',shots.findIndex(s=>s.hotelCut==='tape')],
     ['Számlálás ❯',shots.findIndex(s=>s.hotelCut==='count')],
     ['Újraszavazás ❯',shots.findIndex(s=>s.hotelCut==='tie')],
     ['Második számlálás ❯',shots.findIndex(s=>s.hotelCut==='count'&&s.round===1)],
     ['Kapcsolás ❯',shots.findIndex(s=>s.hotelCut==='link')],
     ['Búcsú ❯',shots.findIndex(s=>s.hotelCut==='photo')]
   ].find(([,i])=>i>index)||['A szállás',1]:episode===20?[
     ['Párosítás ❯',shots.findIndex(s=>s.duetCut==='draw')],
     ...shots.flatMap((s,i)=>s.duetCut==='rules'?[[duetStages[s.leg]+' ❯',i]]:[]),
     ['Vallomások ❯',shots.findIndex(s=>s.duetCut==='after')],
     ['Védettség ❯',shots.findIndex(s=>s.duetCut==='result')],
     ['Tábortűz ❯',shots.findIndex(s=>s.ritual==='circle')]
   ].find(([,i])=>i>index)||['Tábori élet',1]:episode===19?[
     ['Állatbefogás ❯',shots.findIndex(s=>s.wildCut==='brief')],
     ...shots.flatMap((s,i)=>s.wildCut==='trail'?[[s.row.animal+' ❯',i]]:[]),
     ['Elengedés ❯',shots.findIndex(s=>s.wildCut==='release')],
     ['Eredmény ❯',shots.findIndex(s=>s.wildCut==='prize')],
     ['Vacsora ❯',shots.findIndex(s=>s.wildCut==='dinner')],
     ['Tábortűz ❯',shots.findIndex(s=>s.ritual==='circle')]
   ].find(([,i])=>i>index)||['Tábori élet',1]:episode===18?[
     ['Kertmozi ❯',shots.findIndex(s=>s.horrorCut==='screen')],
     ['Pontozás ❯',shots.findIndex(s=>s.horrorCut==='rules')],
     ...[0,1,2,3].map(zone=>shots.findIndex(s=>s.run?.zone===zone)).map(i=>[shots[i].run.route+' ❯',i]),
     ['A kilencedik kamera ❯',shots.findIndex(s=>s.horrorCut==='ghost')],
     ['Eredmény ❯',shots.findIndex(s=>s.horrorCut==='roll')],
     ['Búcsú ❯',shots.findIndex(s=>s.story==='Vétel vége')]
   ].find(([,i])=>i>index)||['Tábori élet',1]:episode===17?[
     ['Szabályok ❯',shots.findIndex(s=>s.kind==='presenter')],
     ['Szerelés ❯',shots.findIndex(s=>s.bikeCut==='work')],
     ['Selejtező ❯',shots.findIndex(s=>s.bikeCut==='heat')],
     ['Döntő ❯',shots.findIndex(s=>s.bikeCut==='grid')],
     ['Célfotó ❯',shots.findIndex(s=>s.bikeCut==='photo')],
     ['Búcsú ❯',shots.findIndex(s=>s.story==='A kormányon maradt')]
   ].find(([,i])=>i>index)||['Tábori élet',1]:episode===16?[
     ['Bújócska ❯',shots.findIndex(s=>s.kind==='presenter')],
     ['Rejtekhelyek ❯',shots.findIndex(s=>s.hideCut==='shelter')],
     ['Keresés ❯',shots.findIndex(s=>s.hideCut==='catch')],
     ['Négy égő pont ❯',shots.findLastIndex(s=>s.hideCut==='radar')],
     ['Az utolsó rejtőző ❯',shots.findIndex(s=>s.hideCut==='signal')],
     ['A két jelvény ❯',shots.findIndex(s=>s.hideCut==='honors')],
     ['Tábortűz ❯',shots.findIndex(s=>s.ritual)],
     ['Búcsú ❯',shots.findIndex(s=>s.ritual==='friend')]
   ].find(([,i])=>i>index)||['Reggel',1]:episode===15?[
     ['Kulcskeresés ❯',shots.findIndex(s=>s.kind==='presenter')],
     ['Mohás erdő ❯',shots.findIndex(s=>s.keyRow?.zone===0)],
     ['Nádas öböl ❯',shots.findIndex(s=>s.keyRow?.zone===1)],
     ['Régi bánya ❯',shots.findIndex(s=>s.keyRow?.zone===2)],
     ['Ládanyitás ❯',shots.findIndex(s=>s.keyCut==='open')],
     ['Pajzsátadás ❯',shots.findIndex(s=>s.keyCut==='shield')],
     ['Tábortűz ❯',shots.findIndex(s=>s.ritual)],
     ['Búcsú ❯',shots.findIndex(s=>s.ritual==='friend')]
   ].find(([,i])=>i>index)||['Reggel',1]:episode===14?[
     ['Első hajó ❯',shots.findIndex(s=>s.solo==='boat')],
     ['Második hajó ❯',shots.findLastIndex(s=>s.solo==='boat')],
     ['Az egyesülés ❯',shots.findIndex(s=>s.solo==='merge')],
     ['Kitartáspróba ❯',shots.findIndex(s=>s.kind==='presenter')],
     ['Keresztszél ❯',shots.findIndex(s=>s.run?.phase===1)],
     ['Vihar ❯',shots.findIndex(s=>s.run?.phase===2)],
     ['Védettség ❯',shots.findIndex(s=>s.solo==='gold')],
     ['Tábortűz ❯',shots.findIndex(s=>s.ritual)],
     ['Búcsú ❯',shots.findIndex(s=>s.ritual==='friend')]
   ].find(([,i])=>i>index)||['Reggel',1]:episode===13?[
     ['A Séf menüje ❯',shots.findIndex(s=>s.kind==='presenter')],
     ['Előételek ❯',shots.findIndex(s=>s.plate?.index===0)],
     ['Főfogások ❯',shots.findIndex(s=>s.plate?.index===3)],
     ['Desszertek ❯',shots.findIndex(s=>s.plate?.index===6)],
     ['Az öt jegy ❯',shots.findIndex(s=>s.course==='prize')],
     ['A hétvége ❯',shots.findIndex(s=>s.course==='split')],
     ['A stég ❯',shots.length-1]
   ].find(([,i])=>i>index)||['Reggel',1]:episode===12?[
     ['Extrém sportok ❯',shots.findIndex(s=>s.kind==='presenter')],
     ...shots.flatMap((s,i)=>s.brief!=null?[[s.headline+' ❯',i]]:[]),
     ['Szétugrás ❯',shots.findIndex(s=>s.run?.duel)],
     ['Eredmény ❯',shots.findIndex(s=>s.stunt==='result')],
     ['Tábortűz ❯',shots.findIndex(s=>s.ritual)],
     ['Zászlólevonás ❯',shots.findIndex(s=>s.stunt==='flags')]
   ].find(([,i])=>i>index)||['Tábori élet',1]:episode===11?[
     ['Sorakozó ❯',shots.findIndex(s=>s.kind==='presenter')],
     ...shots.flatMap((s,i)=>s.drillCut&&s.drop==null?[[s.drillCut==='result'?'Eredmény ❯':s.headline+' ❯',i]]:[]),
     ['Tábortűz ❯',shots.findIndex(s=>s.ritual)]
   ].find(([,i])=>i>index)||['Tábori élet',1]:episode===10?[
     ['Bizalompróba ❯',shots.findIndex(s=>s.kind==='presenter')],
     ['Függőhíd ❯',shots.findIndex(s=>s.trustCut==='bridge')],
     ['Ereszkedés ❯',shots.findIndex(s=>s.trustCut==='wall')],
     ['Gurulás ❯',shots.findIndex(s=>s.trustCut==='cart')],
     ['Szerepcsere ❯',shots.findIndex(s=>s.trustCut==='zip')],
     ['Eredmény ❯',shots.findIndex(s=>s.trustCut==='result')],
     ['Tábortűz ❯',shots.findIndex(s=>s.ritual)]
   ].find(([,i])=>i>index)||['Tábori élet',1]:episode===9?[
     ['Főzőpróba ❯',shots.findIndex(s=>s.kind==='presenter')],
     ['Főzés ❯',shots.findIndex(s=>s.kitchen==='cook')],
     ['Tálalás ❯',shots.findIndex(s=>s.kitchen==='plate')],
     ['Kóstolás ❯',shots.findIndex(s=>s.kitchen==='taste')],
     ['Eredmény ❯',shots.findIndex(s=>s.kitchen==='result')],
     ['Tábortűz ❯',shots.findIndex(s=>s.ritual)]
   ].find(([,i])=>i>index)||['Tábori élet',1]:episode===8?[
     ['Szarvasvadászat ❯',shots.findIndex(s=>s.kind==='presenter')],
     ['Lassítás ❯',shots.findIndex(s=>s.hunt==='replay')],
     ['Szerepcsere ❯',shots.findIndex(s=>s.hunt==='lineup'&&s.heat)],
     ['Eredmény ❯',shots.findIndex(s=>s.hunt==='result')],
     ['Tábortűz ❯',shots.findIndex(s=>s.ritual)]
   ].find(([,i])=>i>index)||['Tábori élet',1]:episode===7?[
     ['Kenus próba ❯',shots.findIndex(s=>s.kind==='presenter')],
     ['Jelzőtűz ❯',shots.findIndex(s=>s.river==='flame')],
     ['Befutó ❯',shots.findIndex(s=>s.river==='finish')],
     ['Tábortűz ❯',shots.findIndex(s=>s.ritual)]
   ].find(([,i])=>i>index)||['Tábori élet',1]:null
   const rules=episode===6?shots.findIndex(s=>s.kind==='presenter'):-1
   const trials=episode===6?shots.findIndex(s=>s.attempt):-1
   const fearStep=index<rules?['Félelempróba ❯',rules]:index<trials?['Első próba ❯',trials]:['Tábori élet',1]
   const trailStart=episode===5?shots.findIndex(s=>s.kind==='presenter'):-1
   const trailEnd=episode===5?shots.findIndex(s=>s.trail==='finish'):-1
   const trailStep=index<trailStart?['Erdei próba ❯',trailStart]:index<trailEnd?['Befutó ❯',trailEnd]:['Tábori élet',1]
   const onStage=episode===4&&shots.slice(0,index+1).some(s=>s.show==='cast')
   const talentLink=()=>{
     const rules=shots.findIndex(s=>s.kind==='presenter'),curtain=shots.findIndex(s=>s.show==='open')
     if(index<rules)return {title:'Tehetségkutató ❯',cut:rules}
     if(index<curtain)return {title:'Gálaműsor ❯',cut:curtain}
     return {title:'Tábori élet',cut:shots.findIndex(s=>s.show==='dawn')}
   }
   const talentStep=episode===4&&talentLink()
   const inGame=episode===3&&(current.ritual||shots.slice(0,index+1).some(s=>s.court==='lineup'))
   const available=shots.map((s,i)=>[s,i]).filter(([s])=>s.chapter||s.ritual||s.kind==='confession'||s.kind==='dive'||s.kind==='build'||s.kind==='times'||s.kind==='victory'||s.kind==='presenter'||s.kind==='dialogue'&&!s.reverse||s.kind==='fire'&&s.headline.includes('szavazó'))
   const closest=available.findLast(([,i])=>i<=index)
   const label=s=>s.chapter?s.chapter:s.kind==='dialogue'?s.story:s.kind==='confession'?'Vallomás · '+s.headline:s.kind==='dive'?pad(s.row.turn+1)+' · '+s.headline:s.kind==='fire'?'Tábortűz':s.headline
   controls.innerHTML='<button id="restartCut" title="Jelenet újra">↺ Újra</button><select id="jumpCut" aria-label="Jelenet kiválasztása"><option value="0">Epizód eleje</option>'+
     available.map(([s,i])=>'<option value="'+i+'" '+(closest?.[1]===i?'selected':'')+'>'+esc(label(s))+'</option>').join('')+
     '</select><button id="quick">'+(episode===0?'Sziklaugrás ❯':episode===1?'Éjjeli őrség ❯':step?step[0]:episode===6?fearStep[0]:episode===5?trailStep[0]:episode===4?talentStep.title:episode===3?(inGame?'Tábori élet':'Kidobós ❯'):current.watch||current.ritual?'Reggeli':'Ébrenmaradás ❯')+'</button>'
   el('restartCut').onclick=()=>goToCut(episode,cut,true)
   el('jumpCut').onchange=e=>goToCut(episode,+e.target.value,true)
   el('quick').onclick=()=>{
     if(step)return goToCut(episode,step[1],true)
     if(episode===6)return goToCut(6,fearStep[1],true)
     if(episode===5)return goToCut(5,trailStep[1],true)
     if(episode===4)return goToCut(4,talentStep.cut,true)
     if(episode===3)return goToCut(3,shots.findIndex(s=>inGame?s.court==='title':current.kind==='presenter'?s.court==='lineup':s.kind==='presenter'),true)
     goToCut(Math.min(2,episode+1),episode===0?1:episode===1?0:
       shots.findIndex(s=>current.watch||current.ritual?s.kind==='breakfast':s.watch),true)
   }
   const prev=shots.slice(0,index+Number(includeCurrent))
   if(episode===7&&index>=shots.findIndex(s=>s.kind==='presenter'))canoeFilm.journal(shots,index,elapsed)
   else if(episode===26)specialFilm.journal(shots,index)
   else if(episode===25)finaleFilm.journal(shots,index)
   else if(episode===24)dareFilm.journal(shots,index,elapsed)
   else if(episode===23)wayFilm.journal(shots,index,elapsed)
   else if(episode===22)bayFilm.journal(shots,index,elapsed)
   else if(episode===21)hotelFilm.journal(shots,index)
   else if(current.duetCut)duetFilm.journal(shots,index,elapsed)
   else if(episode===19)wildFilm.journal(shots,index,elapsed)
   else if(episode===18)horrorFilm.journal(shots,index,elapsed)
   else if(episode===17)bikeFilm.journal(shots,index,elapsed)
   else if(current.hideCut)hideFilm.journal(shots,index,elapsed)
   else if(current.keyCut)keyFilm.journal(shots,index,elapsed)
   else if(episode===14&&current.solo)enduranceFilm.journal(shots,index,elapsed)
   else if(episode===13&&current.course)banquetFilm.journal(shots,index,elapsed)
   else if(episode===12&&current.stunt)extremeFilm.journal(shots,index,elapsed)
   else if(episode===11&&current.drillCut)drillFilm.journal(shots,index,elapsed)
   else if(episode===10&&current.trustCut)trustFilm.journal(shots,index,elapsed)
   else if(episode===9&&current.kitchen)kitchenFilm.journal(shots,index,elapsed)
   else if(episode===8&&current.hunt)paintFilm.journal(shots,index,elapsed)
   else if(current.ritual)journal.innerHTML=firePlayer.journal(current,shots,prev)
   else if(episode===2&&(current.watch||prev.some(s=>s.watch)))journal.innerHTML=watchSet.journal(current,shots,prev,tag)
   else if(episode===6&&index>=trials)fearStage.journal(shots,index,elapsed)
   else if(episode===5&&index>=trailStart)woodland.journal(shots,index,elapsed)
   else if(onStage)theatre.journal(shots,index,elapsed)
   else if(inGame)dodgeSet.journal(shots,index,elapsed)
   else if(episode!==1){
     const latest=prev.filter(s=>s.event).reverse()
     journal.innerHTML='<h3>Tábori napló</h3>'+(latest.length?latest.map(s=>{
       const {a,b,value,title}=s.event
       return '<button data-cut="'+shots.indexOf(s)+'">'+avatar(catalog.cast[a])+avatar(catalog.cast[b])+'<span><b>'+person(a)+' és '+person(b)+'</b><br>'+esc(title)+'</span><strong class="'+(value<0?'negative':'')+'">'+(value>0?'+':'')+value+'</strong></button>'
     }).join(''):'<p>Az első beszélgetések után itt követheted, hogyan változik a bizalom a táborban.</p>')
   }else{
     const finished=prev.filter(s=>s.row)
     const last=finished.at(-1)?.row
     const done=prev.some(s=>s.kind==='times')||current.kind==='times'
     const data=season.opening.match
     journal.innerHTML='<h3>Sziklaugrás · '+finished.length+' / 22</h3><div class="scoreJournal">'+
       live.teams.map((team,i)=>{
         const teamRows=finished.filter(s=>s.row.team===i)
         const b=data.builders[i]
         return '<div>'+tag(i)+'<p>'+teamRows.filter(s=>s.row.jump).length+' ugrás · '+teamRows.filter(s=>s.row.bull).length+' találat</p><b>'+
           (done?sec(b.raw)+' − '+b.bonus+' mp = '+sec(b.total):(last?.after[i]??0)+' mp előny')+'</b></div>'
       }).join('')+'</div><div class="jumpHistory">'+finished.reverse().map(s=>'<button data-cut="'+shots.indexOf(s)+'">'+avatar(catalog.cast[s.row.id])+'<span><b>'+diverName(s.row)+'</b><br>'+result(s.row)+'</span><strong>+'+s.row.earned+'</strong></button>').join('')+'</div>'
   }
   journal.onclick=e=>{
     const b=e.target.closest('button[data-cut]')
     if(b)goToCut(episode,+b.dataset.cut,true,b.dataset.at!==undefined?Number(b.dataset.at):Number(b.dataset.throw||0)*dodgeBeat.length)
   }
 }
 return {mount,draw,chapters,seconds}
})()

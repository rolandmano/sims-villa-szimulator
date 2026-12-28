const island=(()=>{
 const icons={
  save:'M5 3h14v18l-7-5-7 5z M9 9l2 2 4-4',
  live:'M3 5h12v14H3z M15 10l6-4v12l-6-4z',
  episodes:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
  profiles:'M16 21v-2a6 6 0 0 0-6-6H8a6 6 0 0 0-6 6v2 M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 4q6 3 0 6M18 14q4 1 4 7',
  memories:'M3 4v6h6M3 10a9 9 0 1 1 1 7M12 7v5l3 2',
  teams:'M12 22q9-4 9-11V5l-9-3-9 3v6q0 7 9 11zM8 11l3 3 5-6',
  bonds:'M12 21 3 12C-2 5 7 0 12 6c5-6 14-1 9 6z',
  ranks:'M3 19h18M5 16 2 6l6 5 4-8 4 8 6-5-3 10z',
  trials:'M14 2 4 14h7l-1 8 10-12h-7z',
  votes:'M4 13H2v8h20v-8h-2M6 3h12v13H6zM9 9l2 2 4-4M4 16h16',
  popular:'M12 2l3 7 7 .5-5.3 5 1.5 7L12 18l-6.2 3.5 1.5-7-5.3-5L9 9z',
  chapters:'M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3zM12 6v15',
  play:'M6 4v16l13-8z',pause:'M8 5h2v14H8zM15 5h2v14h-2z',
  prev:'M5 5v14M19 5 8 12l11 7z',next:'M4 12h16M13 5l7 7-7 7',
  wide:'M3 9V3h6M15 3h6v6M3 15v6h6M15 21h6v-6',
  close:'M5 5l14 14M19 5 5 19',
  sound:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q6 7 0 14',
  muted:'M3 9h4l5-4v14l-5-4H3zM16 9l6 6M22 9l-6 6',
  back:'M19 12H4M11 5l-7 7 7 7',
  film:'M3 4h18v16H3zM3 9h18M7 4v5M12 4v5M17 4v5',
  fire:'M12 2Q14 8 9 11L7 7C-4 26 29 27 18 7l-1 5Q17 5 12 2z'
 }
 const icon=k=>'<svg class="glyph" viewBox="0 0 24 24" fill="'+(['prev','play','pause'].includes(k)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
 const menus={live:'Élő adás',episodes:'Epizódok',profiles:'Profilok',memories:'Memória',teams:'Csapatok',bonds:'Kapcsolatok',ranks:'Helyezések',trials:'Próbák',votes:'Szavazások',popular:'Népszerűség'}
 const arena=el('arena'),guide=el('guide'),broadcast=el('broadcast')
 const speedOptions=[1,1.5,2,.75]
 let speed=1,selected=0,skipArena=-1,rosterKey='',tagKey=''
 const signed=n=>n>0?'+'+n:String(n)
 const face=i=>avatar(catalog.cast[i])
 const team=i=>live.teams[Number(i>=11)]
 const nameTeam=i=>esc(team(i).name)
 const chip=i=>'<button data-profile="'+i+'" style="--ink:'+team(i).color+'">'+face(i)+person(i)+'</button>'
 const panelButton=(k,label)=>'<button data-panel="'+k+'">'+icon(k)+label+'</button>'
 const rail=el('rail')
 rail.innerHTML=Object.entries(menus).map(([k,name])=>'<button data-panel="'+k+'">'+menuArt(k)+'<span>'+name+'</span></button>').join('')
 el('back').innerHTML=icon('back')+'<span>Szerkesztő</span>'
 el('replay').innerHTML=icon('film')+'<span>Nyitófilm</span>'
 el('prev').innerHTML=icon('prev')
 el('dismiss').innerHTML=icon('back')+'<span>Élő adás</span>'
 el('logBtn').innerHTML=icon('chapters')
 el('story').querySelector('button').innerHTML=icon('chapters')+'<span>Jelenetek</span>'
 el('exitArena').innerHTML=icon('back')+'<span>Adás</span>'
 for(const [id,title] of [['back','Szerkesztő'],['replay','Nyitófilm'],['exitArena','Vissza az adáshoz'],['speed','Lejátszási sebesség']])el(id).setAttribute('aria-label',title)
 function setIcon(id,k,text,label=false){
   const b=el(id)
   b.setAttribute('aria-label',text)
   b.title=text
   b.innerHTML=icon(k)+(label?'<span>'+text+'</span>':'')
 }
 setIcon('saveRun','save','Mentés',true)
 setIcon('wideSave','save','Mentés')
 setIcon('reportButton','ranks','Statisztika',true)
 const playIcon=on=>setIcon('play',on?'pause':'play',on?'Szünet':'Lejátszás')
 function soundIcon(){
   const on=broadcastSound&&volume
   for(const id of ['sound','arenaSound'])setIcon(id,on?'sound':'muted',on?'Hang':'Néma',id==='sound')
 }
 el('arenaSound').onclick=()=>el('sound').click()
 const wideIcon=()=>{
   const large=broadcast.classList.contains('wide')||document.fullscreenElement===el('show')
   setIcon('wide',large?'close':'wide',large?'Kilépés':arena.hidden?'Mozinézet':'Teljes képernyő')
 }
 function expand(){
   if(arena.hidden)return wide(!broadcast.classList.contains('wide'))
   if(document.fullscreenElement)return document.exitFullscreen().catch(()=>{})
   if(el('show').requestFullscreen)el('show').requestFullscreen().catch(()=>{})
 }
 document.addEventListener('fullscreenchange',wideIcon)
 el('wide').hidden=false
 el('speed').onclick=()=>{
   speed=speedOptions[(speedOptions.indexOf(speed)+1)%speedOptions.length]
   el('speed').textContent=String(speed).replace('.',',')+'×'
   if(playing)tracks[playing].playbackRate=speed
 }
 const trialNames=['','Sziklaugrás és medenceépítés','Ébrenmaradás','Kidobós','Tehetségkutató','Erdei expedíció','Személyes félelmek','Kenuverseny · Koponya-sziget','Paintball · Szarvasvadászat','Főzőpróba · A konyha átka','Bizalompróba · Rád bíznám magam?','Katonai kiképzés · Sorakozó!','Extrém sportok · Utolsó csapatzászló','Undorító ételek · A Séf menüje','Kitartáspróba · Az aranyharang','Kulcskeresés · Kulcs a játékhoz','Bújócska · Bújj, ha tudsz','Bicikliépítés és verseny · Az utolsó befutó','Horrorfilmes éjszaka · Éjfél a faházaknál','Állatbefogás · Nyomok a parton','Páros próba · Három pár, hat ellenfél']
 function range(show){
   const {shots,ep}=show
   if(ep.n===1)return null
   const first=shots.findIndex(s=>s.finalCut==='rules'||s.dareCut==='stage'||s.wayCut==='draw'||s.duetCut==='draw'||s.wildCut==='brief'||s.horrorCut==='screen'||s.kind===(ep.n<=18?'presenter':'trial'))
   const last=shots.findLastIndex(s=>s.finalCut==='photo'||s.dareCut==='duo'||s.wayCut==='result'||['victory','trial'].includes(s.kind)||s.show==='win'||s.trail==='result'||s.fearCut==='result'||s.river==='result'||s.hunt==='result'||s.duetCut==='result'||s.wildCut==='prize'||s.horrorCut==='result'||s.bikeCut==='result'||s.hideCut==='honors'||s.keyCut==='shield'||s.solo==='gold'||s.course==='prize'||s.stunt==='result'||s.drillCut==='result'||s.trustCut==='result'||s.kitchen==='result')
   return first<0||last<first?null:{first,last,name:trialNames[ep.n-1]||ep.title}
 }
 // The trial and the vote have independent timelines, even back to back.
 function section(show){
   if(show===season.special)return specialFilm.section(show,cut)
   const {shots}=show
   const r=range(show)
   if(r&&cut>=r.first&&cut<=r.last)return {...r,icon:'trials'}
   if(show.bay){
     const first=shots.findIndex(s=>s.bayCut==='front')
     return cut<first?null:{first,last:shots.length-1,icon:'film',name:'Négyen a vízen · Túlélőkaland'}
   }
   if(show.hotel){
     const first=shots.findIndex(s=>s.hotelCut==='tape')
     return cut<first?null:{first,last:shots.length-1,icon:'votes',name:'A túlpart dönt · A kiesők szavazása'}
   }
   const first=shots.findIndex(s=>s.ritual||s.kind==='fire')
   if(first<0||cut<first)return null
   const last=shots.findLastIndex(s=>s.ritual||s.kind==='fire'||s.kind==='dock')
   if(cut>last)return null
   const name=show.horror||show.bike?'Búcsú a szigettől':show.canoe?'A félbeszakadt ceremónia':shots[first].ritual?'Mályvacukor-ceremónia':shots[first].label
   return {first,last,icon:'fire',name}
 }
 function mode(enter){
   if(enter===!arena.hidden)return
   if(broadcast.classList.contains('wide'))wide(false)
   arena.hidden=!enter
   broadcast.hidden=enter
   if(enter){
     arena.append(el('screen'),el('transport'))
   }else{
     broadcast.prepend(el('screen'))
     broadcast.append(el('transport'))
     if(document.fullscreenElement===el('show'))document.exitFullscreen().catch(()=>{})
   }
   document.body.classList.toggle('inFilm',enter)
   el('wide').hidden=enter&&!document.fullscreenEnabled
   wideIcon()
   window.scrollTo(0,0)
 }
 function exit(){
   stop()
   const show=activeShow()
   skipArena=show.shots[section(show)?.first]
   render(true)
 }
 el('exitArena').onclick=exit
 function layout(show){
   const r=section(show)
   if(!r||skipArena!==show.shots[r.first])skipArena=-1
   mode(!!r&&skipArena===-1)
   if(!arena.hidden)el('arenaName').innerHTML=icon(r.icon)+'<b>'+esc(r.name)+'</b><span>'+pad(cut-r.first+1)+' / '+pad(r.last-r.first+1)+'</span>'
   wideIcon()
   tagKey=''
 }
 function reset(){
   pages.reset()
   dismiss(false)
   skipArena=-1;rosterKey='';selected=0
   speed=1;el('speed').textContent='1×'
   playIcon(false);soundIcon()
 }
 const revealed=(s,t)=>t>=(s.finalCut||s.dareCut||s.wayCut||s.bayCut?s.seconds-4:s.duetCut==='race'?12:s.wildCut==='trail'||s.wildCut==='release'||s.wildCut==='dinner'||s.horrorCut==='alarm'||s.bikeCut==='work'?4:s.hideCut==='catch'?8:s.keyCut==='seek'?8:s.solo==='balance'?8.7:s.solo==='meet'?8:s.plate?16:s.course==='split'?20:s.attempt?10:s.stunt?12:s.drillCut?8:s.trustCut?12:s.kitchen?8:s.river||s.hunt?4:s.kind==='dialogue'||s.trail?3.3:0)
 const change=s=>s.event||s.attempt?.event||s.shift
 const outSeen=(sh,j)=>j<episode||j===episode&&(cut===sh.shots.length-1||sh.shots.slice(0,cut+1).some((s,i)=>(s.finalCut==='name'||s.dareCut==='result'||s.wayCut==='result'||s.hotelCut==='announce'||s.horrorCut==='result'||s.bikeCut==='result')&&(i<cut||elapsed>=4)||s.ritual==='exit'||sh.canoe&&s.ritual==='goodbye'||s.kind==='gold'||s.label==='Aki folytatja'))
 function active(){
   const sh=activeShow()
   if(outSeen(sh,episode))return sh.after
   return sh.before.concat(sh.shots.slice(0,cut+1).filter(s=>s.label==='Visszatérés').flatMap(s=>s.people))
 }
 function drawRoster(){
   const ids=active(),key=ids.join('-')
   if(rosterKey===key)return
   rosterKey=key
   el('castBar').innerHTML=panelButton('profiles',ids.length+' Sim')+'<div>'+ids.map(chip).join('')+'</div>'
 }
 const campLines={
   'Irány a faházak!':'A csapatok elfoglalják a faházakat. Már az első estére eggyel kevesebb a jó párna, mint a lakó.',
   'Kié a felső ágy?':'Valaki már lefoglalta a felső ágyat egy táskával. A szobatársának is épp az a hely tetszett meg.',
   'A nyikorgó létra':'A többiek aludnának, de minden lépésre felébred az egész faház.',
   'Az utolsó adag':'A vacsoránál már csak egy tányér maradt két éhes táborozóra.',
   'Mosogatási rend':'A beosztásban az egyik név háromszor is szerepel. A lista írójáé egyszer sem.',
   'Egy titkos ígéret':'Ketten félrevonulnak a stégre. A túlparton még ott ül két horgász.',
   'Ki hoz még fát?':'A Séf még egy öl fát kér a tűzre. Valaki a társa nevében jelentkezett.',
   'Takarodó!':'Chris mindenkit visszaküld a faházakba. Az első próba reggel kezdődik.',
   'Lámpaoltás':'Az első éjszakát mind a huszonkét táborozó a szigeten tölti.',
   'Az üres ágy':'Az első búcsú után egy ággyal több lett a faházban, de senki sem akar átköltözni.',
   'A piros ébresztőóra':'Kinek az órája csörgött hajnalban? A stégen magyarázatot várnak.',
   'A megmaradt karkötő':'Egy gazdátlan karkötő emlékeztet a tegnapi búcsúra.',
   'A lelátó alatt':'A lelátónál maradt kabát miatt újra szóba kerül a tegnapi szavazás.',
   'A reggeli zenekar':'A reggelinél a bögrék is hangszerré válnak.',
   'Az utolsó autogram':'A tegnapi műsorlapot még a reggelinél is őrzik.',
   'Két fél térkép':'Az erdei útvonalat most két papírdarabból kell összerakni.',
   'Az iránytű helye':'Reggelre egy névre szóló boríték került az iránytű helyére.',
   'A boríték':'A táborozók a saját kézírásukat ismerik fel a borítékokban.',
   'A füzet utolsó lapja':'A faházban a tegnap este útnak indított receptfüzetről beszélgetnek.',
   'Cukor helyett':'Egy gyanúsan sós korty után gazdát cserél két bögre.',
   'A második fütty':'A stégen valaki választ kap a túlpartról.',
   'Egy közös jel':'Két koppantás a megbeszélt jel, ha meg kell állni a pályán.',
   'A rádió utolsó adása':'A győztesek még utoljára beleszólnak a rádióba.',
   'Öt másodperc ára':'A faházban négyszemközt próbálják tisztázni, ki hibázott a kapunál.',
   'A csend a rádióban':'A páros felidézi a pillanatot, amikor megszakadt az adás.',
   'A sípszó előtt':'A tegnapi búcsú után a faházban már hajnalban felriadnak a táborozók.',
   'Két bögre víz':'A tegnapi győztes páros a reggeli helyén a napi menetrendet találja.',
   'Fél szendvics':'A stégen két Sim megosztja a reggelijét és egy apró titkot.',
   'Egy pár száraz zokni':'A sorakozó előtt gazdát cserél az utolsó száraz zokni.',
   'Ketten a lámpásnál':'A parton most először marad idő arra, ami reggel félbeszakadt.',
   'Suttogás a priccsnél':'A vesztesek között valaki egy szövetséget próbál megbontani.',
   'A döntő beszélgetés':'Ezzel az ígérettel lett meg a szavazatok több mint fele.',
   'Az utolsó ébresztő':'A síp ma néma. A faházban előkerül a tegnap esti búcsú.',
   'A cölöp bajnoka':'A kiképzés győztesét külön reggeli várja.',
   'Kié lesz a zászló?':'A meglazított kötélről mindenki másra következtet.',
   'Csomó a sarkán':'A zászló egyik sarkára két táborozó titkos jelet köt.',
   'A dobogó után':'Az utolsó eredményhirdetés után még van idő egy közös pillanatra.',
   'Holnap már ellenfelek?':'A faházban már arról beszélgetnek, kivel kell majd egyedül szembenézni.',
   'A hiányzó rajtszám':'Reggel a faházban még a célfotó jár a játékosok fejében.',
   'Két jegy a hátsó sorba':'A bicikliverseny győztesét két különös mozijegy várja az asztalon.',
   'Próbaadás a vízen':'A stégen talált rádióból egy ismeretlen hang szól.',
   'A kilencedik csatorna':'A tűznél kiderül, hogy a nyolc versenyzőn kívül más is adásban van.',
   'Vétel vége':'A búcsúzó Sim a hajóra is magával viszi a rádióját.',
   'Két villanás':'A tegnapi búcsú után egy csengő maradt az üres ágy mellett.',
   'A jelvény helye':'Reggelinél a két védett játékos visszaadja a jelvényét.',
   'Kilenc rozsdás láda':'A stégnél a ládákból kilógó kormány elárul valamit a mai próbáról.',
   'A kormányon maradt':'A táborozók közösen aláírták a búcsúzó Sim rajtszámát.',
   'Hat szék':'A tegnapi célfotó felkerül az ebédlő falára.',
   'Két öv, egy kötél':'A stégen már ott várja őket a mai felszerelés.',
   'A tegnapi desszert':'Még mindig beszédtéma a tegnapi vacsora.',
   'Kötél nélkül':'Ketten félrevonulnak a szavazás előtt.',
   'A túloldali stég':'A tűztől épp rálátni a tárgyaló párosra.',
   'Hét bögre':'Az asztalnál még mindig nyolc helyre terítettek.',
   'A lekváros nyom':'A faházban egy eltűnt befőttesüveg miatt tör ki a vita.',
   'Két pár szem':'A tegnapi rádiózás után a stégen ma személyesen kötnek alkut.',
   'A másik villa':'Egy fél füllel elcsípett mondat visszatér a tábortűznél.',
   'Mielőtt szavazunk':'A stégen még egyszer szóba kerül a közös desszert.',
   'Két koppantás':'A stégen két társ megbeszél egy jelet arra az esetre, ha egyikük elakadna.'
 }
 function describe(show,s,ending){
   const r=section(show),inTrial=r?.icon==='trials'
   const title=s.kind==='recap'?s.label:s.ritual?s.label:s.kind==='dialogue'?s.story:s.kind==='presenter'?s.headline:s.kind==='confession'?'Vallomásfülke · '+s.headline:cut===0?show.ep.title:s.chapter||s.label
   const symbol=s.kind==='recap'?'film':s.caseCut||s.bayCut?'film':s.hotelCut?'votes':s.ritual?'fire':inTrial?'trials':s.kind==='dialogue'?'bonds':s.kind==='confession'?'live':'teams'
   el('storyTitle').innerHTML=icon(symbol)+esc(title)
   const speaker=s.role?byId.get(s.role).name:s.headline
   const pair=s.people.map(i=>catalog.cast[i].name)
   const line=s.kind==='recap'?s.text:s.kind==='confession'?s.subject!=null?s.headline+' most arról mesél, milyen benyomást tett rá '+catalog.cast[s.subject].name+'.':s.headline+' egyedül marad a kamerával.':
     s.ritual==='ballot'?s.headline+' a szavazófülkében. A boríték az adás végéig zárva marad.':
     s.award?'Aki mályvacukrot kap, folytatja a játékot.':
     s.ritual==='circle'||s.ritual==='empty'?s.text:
     s.ritual?s.headline:inTrial?r.name:
     s.lines?s.text:campLines[title]||(s.kind==='dialogue'?pair.join(' és ')+' · '+s.label:
     s.kind==='presenter'?speaker+' · '+s.label:s.headline)
   el('storyText').dataset.line=el('storyText').textContent=line
   const next=s.finalCut==='end'?'27. különkiadás':ending?'Elölről':cut===show.shots.length-1?'Következő rész':'Átugrás'
   el('next').innerHTML=next+icon('next')
   const group=arena.hidden?show.shots:show.shots.slice(r.first,r.last+1)
   const offset=arena.hidden?0:r.first
   el('segments').innerHTML=group.map((v,i)=>'<button data-seek="'+(i+offset)+'" aria-label="'+(i+offset+1)+'. jelenet" class="'+(i+offset<cut?'done':i+offset===cut?'now':'')+'"></button>').join('')
   if(!arena.hidden)el('counter').textContent=(cut-offset+1)+' / '+group.length
   else drawRoster()
   if(!el('mark').hidden){
     const label=el('mark').textContent
     el('mark').innerHTML='<b>ÉLŐ</b><span>'+esc(label)+'</span>'
   }
   update(s,elapsed/campPlayer.seconds(s))
 }
 function personLine(e){
   const a=catalog.cast[e.a].name,b=catalog.cast[e.b].name
   const reactions={
     'Kié a felső ágy?':a+' és '+b+' már az első este összekaptak a felső ágyon.',
     'A nyikorgó létra':b+' segített megjavítani a létrát. '+a+' ezt a szavazásnál is észben tartja.',
     'Az utolsó adag':a+' megosztotta a vacsoráját. Holnap reggel '+b+' áll be helyette a sorba.',
     'Mosogatási rend':a+' hiába reklamált, a beosztás ma estére már marad.',
     'Egy titkos ígéret':a+' és '+b+' megígérték egymásnak, hogy a tábortűznél nem írják le a másik nevét.',
     'Ki hoz még fát?':b+' a társa nevében vállalta a tűzifagyűjtést. '+a+' ezt nem vette jó néven.'
   }
   return reactions[e.title]||a+' és '+b+(e.value>0?' között erősödött a bizalom.':' között nőtt a feszültség.')
 }
 function update(s,frac){
   el('segments').style.setProperty('--progress',Math.min(100,frac*100)+'%')
   if(!arena.hidden)return
   const e=change(s),visible=e&&revealed(s,elapsed)
   const announced=(s.finalCut==='name'||s.dareCut==='result'||s.wayCut==='result'||s.hotelCut==='announce')&&elapsed>=4
   const k=episode+'-'+cut+'-'+!!visible+'-'+announced
   if(tagKey===k)return
   if(s.finalCut==='name'||s.dareCut==='result'||s.wayCut==='result'||s.hotelCut==='announce')drawRoster()
   if(!visible&&el('storyText').dataset.line)el('storyText').textContent=el('storyText').dataset.line
   tagKey=k
   let html=''
   const r=section(activeShow())
   if(r)html+='<button id="returnArena">'+icon(r.icon)+(episode===22?'Vissza a kalandhoz':episode===21?'Vissza a szavazáshoz':r.icon==='fire'?'Vissza a tábortűzhöz':'Vissza a próbához')+'</button>'
   if(visible){
     el('storyText').textContent=personLine(e)
     html+='<button data-focus="'+e.a+'" data-panel="bonds" class="'+(e.value<0?'minus':'plus')+'">'+icon('bonds')+person(e.a)+' + '+person(e.b)+' '+signed(e.value)+'</button>'
   }else if(s.caseCut||s.finalCut||s.dareCut||s.wayCut||s.bayCut||s.hotelCut||s.duetCut||s.wildCut||s.horrorCut||s.bikeCut||s.hideCut||s.keyCut||s.course||s.solo)html+=s.people.slice(0,4).map(chip).join('')
   else if(s.lines)html+=(s.team==null?live.teams:[live.teams[s.team]]).map(t=>'<button data-panel="teams">'+emblem(t)+esc(t.name)+'</button>').join('')
   else if(!s.ritual&&s.kind!=='trial')html+=s.people.slice(0,4).map(chip).join('')
   if(!html&&episode>=13)html=panelButton('ranks',active().length+' Sim maradt')
   if(!html)html=live.teams.map(t=>'<button data-panel="teams">'+emblem(t)+esc(t.name)+'</button>').join('')
   el('storyTags').innerHTML=html
 }

 // Replay only the changes already seen. A rewind never reads the simulated final relationships.
 function state(){
   const ids=episode===26?season.shows[25].after:active(),matrix=season.firstBonds.map(row=>row.slice()),history=[],exits=[],trials=[],votes=[]
   const friends=new Map()
   const remember=(a,b)=>{
     if(matrix[a][b]>=5&&matrix[b][a]>=5){
       if(!friends.has(a))friends.set(a,b)
       if(!friends.has(b))friends.set(b,a)
     }
   }
   for(const {a,b} of live.encounters)remember(a,b)
   const add=(e,j,i)=>{
     matrix[e.a][e.b]+=e.value
     matrix[e.b][e.a]+=e.reverse??e.value
     remember(e.a,e.b)
     history.push({...e,j,i})
   }
   for(const e of live.encounters)history.push({...e,title:'Találkozás a stégen'})
   season.shows.forEach((sh,j)=>{
     if(j>episode)return
     const seen=j===episode?cut:sh.shots.length-1
     sh.shots.slice(0,seen+1).forEach((s,i)=>{
       if(j===episode&&i===cut&&!revealed(s,elapsed))return
       if(change(s))add(change(s),j,i)
       for(const e of s.otherEvents||[])add(e,j,i)
     })
     const r=range(sh)
     const trial=r&&trialResult(sh,r,seen)
     if(trial)trials.push(trial)
     if(outSeen(sh,j)&&sh.out!==undefined)exits.unshift({j,id:sh.out,place:sh.after.length+1})
     if(sh.result&&seen===sh.shots.length-1)votes.unshift({j,sh})
   })
   return {ids,matrix,history:history.reverse(),exits,trials,votes,friends}
 }
 const jump=(j,i,label)=>'<button class="jumpTo" data-episode="'+j+'" data-shot="'+i+'">'+icon('play')+label+'</button>'
 function objective(i,{ids,trials,votes,friends}){
   const key=simGoal(catalog.cast[i]).goal.id
   const seen=(j,fn)=>j<=episode&&season.shows[j].shots.some((s,k)=>
     (j<episode||k<cut||k===cut&&revealed(s,elapsed))&&fn(s))
   let achieved=false,closed=false,detail=''
   switch(key){
     case 'win':
       closed=ids.length===1
       achieved=closed&&ids[0]===i
       break
     case 'plan':
       closed=episode>=14
       achieved=closed&&(season.shows[14].before.includes(i)||seen(14,s=>s.label==='Visszatérés'&&s.people.includes(i)))
       break
     case 'friend':
       achieved=friends.has(i)
       if(achieved)detail=catalog.cast[friends.get(i)].name
       break
     case 'team':{
       const wins=trials.filter(t=>t.team===Number(i>=11)&&season.shows[t.j].before.includes(i)).length
       achieved=wins>=2
       closed=episode>=13
       detail=Math.min(2,wins)+' / 2 győzelem'
       break
     }
     case 'stage':
       achieved=seen(4,s=>s.show==='act'&&s.act.id===i)
       closed=seen(4,s=>s.show==='win')
       break
     case 'bold':
       achieved=seen(6,s=>s.attempt?.id===i&&s.attempt.passed)
       closed=seen(6,s=>s.attempt?.id===i||s.fearCut==='result')
       break
     case 'awake':
       closed=seen(2,s=>s.watch?.leaders)
       achieved=closed&&!season.shows[2].watch.rows.some(r=>r.id===i)&&season.shows[2].before.includes(i)
       break
     case 'quiet':{
       const ballot=votes.findLast(v=>v.sh.options.includes(i))
       if(ballot){
         closed=true
         const total=ballot.sh.result.rounds.flat().filter(([,target])=>target===i).length
         achieved=!total&&ballot.sh.after.includes(i)
         detail=total+' kapott szavazat'
       }
     }
   }
   const label=achieved?'✓ Teljesítve':closed||ids.length===1?'Nem teljesült':ids.includes(i)?'Folyamatban':'Kiesett'
   return '<output class="'+(achieved?'achieved':'pending')+'">'+label+(detail?' · '+esc(detail):'')+'</output>'
 }
 const pages=seasonPages({icon,team,face,objective,jump,personLine,panelButton})
 function highlight(key){
   const active=key==='chapters'?'episodes':key
   for(const b of rail.children){
     const current=b.dataset.panel===active
     b.setAttribute('aria-current',String(current))
     if(current&&rail.scrollWidth>rail.clientWidth){
       rail.scrollLeft+=b.getBoundingClientRect().left-rail.getBoundingClientRect().left-(rail.clientWidth-b.offsetWidth)/2
     }
   }
 }
 function pageTop(){
   window.scrollTo(0,0)
   el('show').scrollTop=0
 }
 function open(key,refresh=false){
   if(key==='live'){dismiss();pageTop();return}
   if(guide.hidden){
     stop()
     el('feed').hidden=true
     guide.hidden=false
     document.body.classList.remove('inFilm')
   }
   if(!refresh)pages.reset()
   guide.dataset.key=key
   el('panelEpisode').textContent=pad(episode+1)+'. epizód · '+activeShow().ep.title
   el('panelTitle').innerHTML=menuArt(key)+(menus[key]||'Jelenetek és napló')
   el('archive').hidden=key!=='chapters'
   el('panelData').hidden=key==='chapters'
   if(key!=='chapters')pages.render(key,state(),selected)
   else el('panelData').replaceChildren()
   highlight(key)
   pageTop()
   if(!rail.contains(document.activeElement))el('panelTitle').focus({preventScroll:true})
 }
 function dismiss(restore=true){
   if(guide.hidden)return
   guide.hidden=true
   el('feed').hidden=false
   document.body.classList.toggle('inFilm',!arena.hidden||broadcast.classList.contains('wide'))
   highlight('live')
   pageTop()
   if(restore){
     progress(activeShot())
     el('play').focus({preventScroll:true})
   }
 }
 // The editor and opening movie can now also be reached from a menu page.
 function leave(){
   dismiss(false)
   mode(false)
   if(broadcast.classList.contains('wide'))wide(false)
 }
 highlight('live')
 el('dismiss').onclick=()=>dismiss()
 guide.onchange=e=>{
   if(e.target.id==='resultPicker'){
     pages.action('result',+e.target.value)
     open(guide.dataset.key,true)
     el('resultPicker').focus({preventScroll:true})
     return
   }
   if(e.target.id==='recapPicker'){
     pages.recap=+e.target.value
     open('episodes',true)
     return
   }
   if(e.target.id!=='focusSim')return
   selected=+e.target.value
   open('bonds')
   el('focusSim').focus({preventScroll:true})
 }
 el('show').addEventListener('click',e=>{
   const b=e.target.closest('button')
   if(!b)return
   const d=b.dataset
   if(d.focus!==undefined)selected=+d.focus
   if(d.pageAction){
     const key=guide.dataset.key
     if(d.pageAction==='focus')selected=+d.id
     pages.action(d.pageAction,+d.id)
     open(key,true)
     if(d.pageAction==='rank'&&guide.clientWidth<=820){
       el('fanDetail').scrollIntoView({block:'start'})
     }
     return
   }
   if(d.panel)open(d.panel)
   if(d.profile!==undefined){selected=+d.profile;open('profiles')}
   if(d.episode!==undefined||b.id==='returnArena'){
     skipArena=-1
     if(b.id==='returnArena')goToCut(episode,cut,true,elapsed)
     else goToCut(+d.episode,+d.shot,true)
   }
   if(d.seek!==undefined)goToCut(episode,+d.seek,!!timer)
 })
 return {layout,describe,update,playIcon,soundIcon,wideIcon,expand,exit,reset,dismiss,leave,get speed(){return speed}}
})()

// The studio and the two cuts of the arrival scene share their text.
const intros=[
 'Az ágyam mindegy, csak az ablak nyíljon. A zoknim miatt mondom.',
 'A hajóról már kinéztem a legjobb helyet a rajtnál.',
 'Két dolgot hoztam. Naptejet és egy tényleg nagyon rossz ötletet.',
 'Erre a nyárra három esküvői meghívást mondtam le. Érje meg!',
 'Aki segít a bőröndömmel, annak holnap reggel én főzök kávét.',
 'Mindenki azt mondta otthon, hogy legyek önmagam. Ezt még megbánják.',
 'Kissé billeg a stég. Vagy ez még mindig a hajó?',
 'Sátorban aludtam volna a kertben gyakorlásképp. Aztán elkezdett esni.',
 'Megfogadtam, hogy idén egyszer sem mondom azt, hogy én megmondtam.',
 'Én úgy számoltam, a győztesnek is csak egy ágy kell. A felsőt kérem.',
 'A hátsó zsebemben van a szerencsepénzem. Hol a hátsó zsebem?',
 'Ha láttok egy piros táskát a tóban, az ebédem van benne.',
 'Azt mondták, csapatmunka lesz. Nagyszerű. Én osztom a feladatokat.',
 'Nagyon kedvesek voltak a hajón. Vajon meddig tart?',
 'Az első három percben már két titkot hallottam. Még csak a cipőmet kötöm.',
 'Azért jöttem, hogy legyen egy jó sztorim. A fődíj is elfér a polcon.',
 'Úsztam már át tavat. Jó, igazából medence volt. De hosszú!',
 'A függőágyat lefoglalom. Tárgyalni a reggeli után lehet.',
 'Nálam van egy pakli kártya. Estére kiderül, ki tud blöffölni.',
 'Küldtem haza egy képeslapot. A biztonság kedvéért már ráírtam, hogy nyertem.',
 'Az erdőben három dolgot ismerek fel. A fát, a másik fát és a sötétet.',
 'Van még szabad hely? Remek. A befutónál már első akarok lenni.'
]
const fears=['a magasság','a sötét erdő','a mély víz','a pókok','a szűk helyek','a vihar','a nyilvános szereplés','a kígyók','a tábortűzi rémmesék','a csúszós sziklák','a darazsak','az üres faház']

function arrivalLine(config,member,index){
 return config?.lines?.[member.id]||intros[index]
}
// Each set has an action in three beats and its own lines for the participant.
const fearSets=[
 ['high','Felvonó a szurdok fölött','airCue',/magass|teriszony|repul|zuhanas/,'Három oszlopig kell kibírnom ebben a kabinban?','A harmadiknál már a tavat néztem!'],
 ['dark','Három lámpás az erdőben','knockCue',/sotet|erdo|ejszaka/,'Az első lámpást látom. De mi van mögötte?','Nézzétek, az egész ösvény világít!'],
 ['water','Merülés a tó alá','airCue',/mely viz|viz|ocean|fullad|tenger|uszas/,'Három bóját kell megtalálnom az ablakon át.','Az utolsó bója mögött egy hal integetett!'],
 ['spider','A háló három kulcsa','knockCue',/pok|arachno/,'A kulcsokat nézem. A lábakat inkább nem számolom.','Három kulcs, és egyetlen hálót sem téptem el!'],
 ['tight','A három zsilip','airCue',/szuk|klausztro|bezart|lift|alag[uú]t/,'Ha mindhárom zsilip nyitva lesz, átférek. Ugye?','Soha nem örültem még ennyire egy nyitott ajtónak.'],
 ['storm','A viharjelző torony','sparkCue',/vihar|villam|mennydorg|dorges/,'Három jelzést kell elküldenem ebben a zajban?','A harmadik jelre még az ég is válaszolt!'],
 ['stage','Három mondat a reflektorfényben','shadowCue',/nyilvanos|szerepl|kozonseg|szinpad|beszed/,'Minden szem rajtam van. Még a mókus is megállt.','Most, hogy végigmondtam, már maradnék a színpadon!'],
 ['snake','A kígyók három csengője','knockCue',/kigyo|h[uü]llo/,'A csengők a terrárium külsején vannak. Ezt ismételgetem.','Az utolsó csengőtől én jobban megijedtem, mint ők!'],
 ['story','A rémmese három lapja','shadowCue',/remmes|szellem|kisertet|horror|szorny/,'Csak három oldal. Akkor miért ilyen hosszú az árnyékom?','Én olvastam fel a végét. A farkas meg hazament.'],
 ['rocks','Három kő a vízesésnél','sparkCue',/csuszo|szikla|eses|kovek/,'A harmadik kő szinte eltűnik a vízben!','A túlparton vagyok. Most már kifacsarhatom a zoknimat.'],
 ['wasp','A kaptár három retesze','knockCue',/darazs|meh(ek|csip)|rovar|bogar/,'Tudom, hogy üveg van köztünk. A zümmögés akkor is átjön.','Mindhárom retesz a helyén. Jöhet a mézes kenyér!'],
 ['cabin','Fény az üres faházban','shadowCue',/fahaz|egyedul|magany|ures haz|elhagyat/,'Három sötét ablak. Eddig mindig volt bent valaki.','Az utolsó szobában csak a függöny mozgott.'],
 ['snow','A befagyott állomás','airCue',/hideg|jeg|fagy|\btel\b|\bho\b/,'Ha mindhárom fűtőszál felizzik, végre kienged a zár.','Olvad a jég! És megint érzem az orromat.'],
 ['mirror','A ködtükör három pecsétje','shadowCue',/.*/,'Leírtam a félelmemet. Most a nevem alá három pecsét kell.','Ott maradt a szó a tükrön. Én pedig átjutottam.']
]
// The second spectator can only react to the first two signals at this point.
const sideline={
 high:['Ne nézz le! Én lenéztem, és még itt is szédülök.','Mindjárt ott vagy! Már látom a túlpartot!'],
 dark:['Az a két fény szem volt, vagy csak én láttam úgy?','Nézd, a harmadik lámpás ott leng az ágon!'],
 water:['Hová tűnt a bója? A halraj pont elé úszott!','Látom a pirosat! Ott, a halak mögött!'],
 spider:['Az előbb még a másik sarokban volt a pók!','Még egy kulcs. Csak a kulcsot nézd!'],
 tight:['Mintha közelebb lennének a falak. Jól vagy?','Már látom a fényt a harmadik kapu mögött!'],
 storm:['Ezt a dörgést még a mellkasomban is éreztem.','Két jel kiment! A harmadikat is várjuk!'],
 stage:['Nem baj, ha elakadtál. Mi itt maradunk.','Még egy mondat! A végét én is hallani akarom!'],
 snake:['Az a kígyó most tényleg a csengőt figyeli?','Kettőt hallottam! Most az utolsó jön!'],
 story:['Kié az az árnyék? Mögötted senki sem áll!','Lapozz! Most már tudnom kell, mi lesz a farkassal.'],
 rocks:['Hű, az a kő csúszik! Várd meg, amíg elül a hab!','A lapos részre lépj, ott alig van moha!'],
 wasp:['Én már ettől a hangtól is vakarózom.','Két retesz zárva! A jobb szélső maradt!'],
 cabin:['Mintha megmozdult volna valami az ablakban.','Két szoba világos. Már csak a szélső ablak sötét!'],
 snow:['Még innen is látom a leheleted!','A szélső ablakról is csöpög már a víz!'],
 mirror:['Ha kell, felolvasom veled.','Két pecsét megvan! Már csak egy hiányzik!']
}
function fearSet(text){
 const plain=text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 return fearSets.find(s=>s[3].test(plain))
}

function courageEpisode({groups,cast,teams,setup,bonds,previous,rng,scores}){
 const shots=[],events=[],rounds=[],totals=[0,0],participants=groups.flat()
 const team=i=>Number(groups[1].includes(i)),name=i=>cast[i].name
 const has=(i,...tags)=>cast[i].traits.some(tag=>tags.includes(tag))
 const fear=id=>setup?.profiles?.[cast[id].id]?.fear||createRng(seedFromString(cast[id].id)).pick(fears)
 const add=(kind,label,headline,text,people,seconds,music,offset,other={})=>
   shots.push({kind,label,headline,text,people,seconds,music,offset,...other})
 const change=(a,b,title,value)=>{
   const previous=bonds[a][b]
   bonds[a][b]+=value;bonds[b][a]+=value
   const e={title,a,b,previous,value,after:bonds[a][b]}
   events.push(e)
   return e
 }
 function talk(label,story,location,a,b,text,reply,at,v){
   const opt={location,story,team:team(a)}
   add('dialogue',label,name(a),text,[a,b],6,'envelopes',at,opt)
   add('dialogue',label,name(b),reply,[b,a],6,'envelopes',at+6,{...opt,reverse:true,event:change(a,b,story,conversationValue(cast,a,b,v))})
 }
 const booth=(i,subject,text,take)=>add('confession','Vallomásfülke',name(i),text,[i],7,'booth',take%4*8,{take,subject,team:team(i)})
 const {out,forest}=previous
 const buddy=previous.shots.find(s=>s.ritual==='friend').people[0]
 const runner=forest.rows.toReversed().find(r=>r.team===team(buddy)&&r.id!==out&&r.id!==buddy).id
 const voted=previous.result.rounds[0].some(([i,j])=>i===runner&&j===out)
 add('courage','07   /   Kilencedik nap','Amitől a legjobban félsz','Tizenhét lezárt boríték',[],6,'envelopes',0,{fearCut:'title',chapter:'Reggel a faházban'})
 talk('Faház · 07:10','Az iránytű helye','cabin',buddy,runner,
   'Az iránytűm helyén találtam ezt a borítékot. '+name(out)+' már a túlparton van, én meg még mindig neki akartam megmutatni.',
   voted?'Én is rá írtam tegnap. Az erdőben azt hittem, nélküle gyorsabban visszaérünk. Most inkább ülnék még vele a tűznél.':
   'Az enyémen is ott a nevem. Tedd a zsebedbe! Előbb együnk valamit, különben megint elfelejtesz reggelizni.',6,voted?-2:3)
 const hike=forest.teamsData[forest.side]
 const survivor=hike.pair.find(id=>id!==out)
 const companion=forest.ally===out?hike.pair.find(id=>id!==survivor):forest.ally
 booth(survivor,companion,forest.ally===out?'Pont az ment el, aki megvárt minket. Ha ma rajtam múlik, senkit sem hagyok ott.':forest.rescue?'Amikor tegnapelőtt megláttam azt a két villanást, tudtam, hogy jönnek értünk. Ma rajtam a sor, hogy visszavillantsak.':'Az erdőben csak egyvalaki maradt velem a végén. Ha ma segítséget kér, egyetlen szavába kerül.',1)
 const [reader,pal]=rng.shuffle(groups[1-forest.side])
 talk('Ebédlő · 08:15','A boríték','mess',reader,pal,
   'Ez az én kézírásom. A jelentkezésnél kérdezték, mitől félek. Azt hittem, ezt soha senki nem olvassa el.',
   'Az enyémen is ott van apró betűkkel, hogy „'+fear(pal)+'”. Ugye csak beszélgetni fogunk róla?',18,3)
 talk('Stég · 09:00','Két koppantás','pier',survivor,companion,
   'Nézd, ezt találtam az ágy alatt. A tegnapi lámpa már nem világít, de ha így összeütöm a két felét…',
   'Két koppantás. Ezt még a pálya másik végéről is hallani fogom. Akkor is jöhet a jel, ha megakadok.',30,4)
 add('presenter','Műsorvezető','A borítékok titka','Emlékeztek, amikor elárultátok, mitől féltek? Köszi az ötleteket! Három lámpát kell felkapcsolnotok a saját rémálmotokban.',[],8,'lamps',0,{role:setup?.host,location:'pier',chapter:'Félelempróba · A szabályok'})
 add('presenter','Táborvezető','Három lámpa, egy pont','Mind a három lámpa együtt ér egy pontot. Mivel eltér a csapatok létszáma, a sikeres próbák aránya dönt. Holtversenynél jön a ráadás.',[],8,'lamps',8,{role:setup?.guide,location:'pier'})
 const support=[
   'Itt vagyok. Addig számolok veled, ameddig kell.',
   'Hallod a hangom? Még egyet, együtt!',
   'Nem kell sietni. Megvárlak a másik oldalon.',
   'Nézz ide egy pillanatra. Az első már mögötted van!',
   'Ha megremegsz, én is megállok. Te diktálod a tempót.',
   'A többieket majd én elcsendesítem. Csak folytasd!'
 ]
 const heckle=[
   'Ennyi idő alatt én már kétszer végeztem volna.',
   'Szóljatok, ha végre történik valami!',
   'Ezt még a tábori mókus is megcsinálja.',
   'Hozzak egy széket? Úgy látom, itt alszunk.'
 ]
 const stopLines=['Most inkább kiszállok. Eddig jutottam.','Még egy lámpa kellett volna. Most nem ment.','Az elsőt azért meggyújtottam. Ezt ne felejtsük el!','Megállok. Inkább én mondjam ki, hogy elég.']
 const queues=groups.map(g=>rng.shuffle(g)),start=rng.int(2),order=[]
 // Spread the smaller team across the full episode. Preserve the order in each shuffled group.
 for(let i=0;i<participants.length;i++){
   const k=Math.round((i+1)*groups[start].length/17)>Math.round(i*groups[start].length/17)?start:1-start
   order.push(queues[k].shift())
 }
 // Prefer explicitly written arrival lines and keep the three flashbacks apart.
 const recalls=[[0,6,0],[6,12,8],[12,17,16]].map(([from,to,fallback])=>{
   const index=order.findIndex((id,j)=>j>=from&&j<to&&setup?.lines?.[cast[id].id])
   return index<0?fallback:index
 })
 const cues={},uses={}
 for(const [index,id] of order.entries()){
   const side=team(id),label=fear(id),[key,task,music,,opening,relief]=fearSet(label)
   const peers=groups[side].filter(i=>i!==id)
   const speaker=id===companion?survivor:id===survivor?companion:rng.pick(peers)
   const trust=bonds[id][speaker]
   const signal=(id===companion||id===survivor)
   const supportive=signal||rng.chance(Math.min(.96,Math.max(.14,.66+.1*pursues(cast[speaker],'team')+.067*trust+(has(speaker,'gondoskodo','huseges','onzetlen')?.17:0)-(has(speaker,'ordogi','bosszuallo')?.26:0))))
   const effect=supportive?2:-3
   const event=change(id,speaker,supportive?'A biztatás':'A beszólás',effect)
   const baseline=Math.max(.31,Math.min(.83,.56+.09*pursues(cast[id],'bold')+trust*.013+(has(id,'versengo','kalandvagyo')?.11:0)-(has(id,'dramai')?.06:0)))
   const roll=rng.next(),chance=Math.min(.97,baseline+(supportive?.16:-.19))
   const passed=roll<chance,lights=passed?3:roll<chance+.22?2:1
   const before=totals.slice()
   if(passed)totals[side]++
   const count=uses[key]||0
   uses[key]=count+1
   const line=signal?'Kopp, kopp! Emlékszel a stégre? Veled vagyok!':supportive?support[(index+side)%support.length]:rng.pick(heckle)
   const response=passed?(count?supportive?'Hallottam, hogy szurkoltál. Az utolsónál pont erre volt szükségem!':'Három lámpa! Most már nevethetsz.':relief):lights===1?stopLines[2]:stopLines[[0,1,3][rng.int(3)]]
   const friends=peers.filter(i=>i!==speaker)
   const rivals=groups[1-side]
   const witness=friends[index%friends.length]
   const crowd=[speaker,witness,rivals[index%rivals.length],friends[(index+1)%friends.length],rivals[(index+1)%rivals.length]]
   const reaction=sideline[key][Number(lights>=2)]
   const round={id,side,index,key,task,label,speaker,crowd,reaction,supportive,event,signal,line,opening,passed,lights,response,before,after:totals.slice(),turned:(roll<baseline)!==passed}
   rounds.push(round)
   const recall=recalls.indexOf(index)
   if(recall!==-1){
     const n=setup?.arrivals?.indexOf(id)??id
     const quote=arrivalLine(setup,cast[id],n)
     add('courage','Az első nap · A stégen',name(id),quote,[id],8,'echo',8*recall,
       {fearCut:'recall',team:side,chapter:'Emlékkép · '+name(id)})
   }
   const part=cues[music]||0
   cues[music]=part+1
   add('courage','Félelempróba · '+(index+1),name(id),task,[id,speaker],14,music,(part%4)*14,
     {fearCut:'trial',team:side,attempt:round,chapter:(index+1)+'. '+name(id)+' · '+label})
   if(recall!==-1){
     const reaction=supportive?(passed?'Láttad? Az utolsónál már magadtól indultál el. Most már mindketten kifújhatjuk a levegőt.':'Köszönöm, hogy megpróbáltad. Nem kell nekem megmagyaráznod, miért álltál meg.'):
       (passed?'Ezt most visszaszívom. Amikor kigyulladt az utolsó lámpa, még én is felugrottam.':'Lehet, hogy csendben kellett volna maradnom. Tessék, hoztam neked vizet.')
     add('dialogue','Pihenő · A stégen',name(speaker),reaction,[speaker,id],8,'breath',recall*8,
       {location:'pier',team:side,story:'Egy mély levegő',chapter:'Pihenő · '+name(speaker)})
   }
   if(index===4)booth(id,speaker,passed?supportive?'A második lámpánál elakadtam. Meghallottam a hangját, és hirtelen megint tudtam, mi jön.':'Amikor kinevetett, már csak azért is végig akartam csinálni. A harmadik fényt neki mutattam meg először.':supportive?'Jó volt, hogy nem sürgetett. Amikor kiszálltam, pont úgy ölelt meg, mintha én nyertem volna az egészet.':'Akkor volt a legrosszabb, amikor meghallottam, hogy a saját csapattársam rajtam nevet.',2)
   if(index===11)booth(speaker,id,supportive?'Néztem az arcát, és eszembe jutott a saját borítékom. Hirtelen nagyon könnyű volt szurkolni.':'Csak egy viccnek szántam. Aztán megláttam az arcát. Szerintem most egy darabig nem ül mellém.',3)
 }
 const balance=totals[0]*groups[1].length-totals[1]*groups[0].length
 let duel=null
 if(balance===0){
   const reps=groups.map(g=>rng.pick(g))
   const times=[28+rng.int(41),28+rng.int(41)]
   if(times[0]===times[1])times[1]+=rng.chance(.5)?1:-1
   duel={reps,times}
   add('courage','Holtverseny','A csengőpárbaj','Aki előbb megszólaltatja a csengőt, védettséget nyer a csapatának.',reps,8,'lamps',16,{fearCut:'duel',duel,chapter:'Ráadás · Csengőpárbaj'})
 }
 const winner=Number(duel?duel.times[1]<duel.times[0]:balance<0),loser=1-winner
 const strongest=rounds.filter(r=>r.side===winner).sort((a,b)=>b.lights-a.lights||Number(b.turned)-Number(a.turned))
 const trio=strongest.slice(0,3).map(r=>r.id)
 if(duel&&!trio.includes(duel.reps[winner]))trio[0]=duel.reps[winner]
 const percent=i=>Math.round(totals[i]*100/groups[i].length)+'%'
 add('courage','Védettség · Félelempróba',teams[winner],duel?'A csengő döntött.':percent(winner)+' – '+percent(loser)+' · '+totals[winner]+' sikeres próba',trio,8,'lamps',24,
   {fearCut:'result',team:winner,chapter:'Az eredmény'})
 const lost=rounds.filter(r=>r.side===loser)
 const hinge=lost.find(r=>!r.supportive&&!r.passed)||lost.find(r=>!r.supportive)||lost.find(r=>!r.passed)||lost.at(-1)
 talk('Faház · 19:25','A csöndesebbik ágy','cabin',hinge.id,hinge.speaker,
   hinge.supportive?'A végén már csak téged hallottalak. Köszönöm, hogy akkor is ott maradtál, amikor elcsendesedtek a többiek.':'Pont te nevettél ki. Tudtad, hogy ettől félek. Kinek akartál ezzel segíteni?',
   hinge.supportive?'Azért ne hidd, hogy nem remegett a lábam. Az ágy szélén ülve sem tudom abbahagyni.':'Azt hittem, ha felbosszantalak, könnyebb lesz. Most már hallom, milyen rosszul hangzik ez.',42,hinge.supportive?3:-2)
 booth(hinge.id,hinge.speaker,hinge.supportive?'Ha ma csak a pontokat számolnánk, elfelejtenénk, ki állt ott a többiek mögött. Én erre is emlékezni fogok.':'Amikor előveszem a ceruzát, megint hallani fogom azt a nevetést. Azt viszont már én döntöm el, melyik nevet írom le.',4)
 for(const r of rounds){
   const help=rounds.filter(a=>a.speaker===r.id).reduce((n,a)=>n+(a.supportive?4:-7),0)
   scores[r.id]=Math.max(3,Math.min(96,17+19*r.lights+help))
 }
 return {shots,rounds,groups,totals,winner,loser,duel,events,missing:out}
}

// Episode 11. All timings and social consequences are resolved before playback.
function trustEpisode({groups,cast,teams,setup,bonds,previous,rng,scores}){
 const shots=[],events=[]
 const team=id=>Number(groups[1].includes(id)),name=id=>cast[id].name
 const has=(id,...traits)=>cast[id].traits.some(x=>traits.includes(x))
 const clamp=(n,max)=>Math.max(0,Math.min(max,n))
 const add=(kind,label,headline,text,people,seconds,music,offset,extra={})=>
   shots.push({kind,label,headline,text,people,seconds,music,offset,...extra})
 function trust(a,b,title,v){
   const previous=bonds[a][b],value=conversationValue(cast,a,b,v)
   bonds[a][b]+=value;bonds[b][a]+=value
   const e={a,b,title,previous,value,after:bonds[a][b]}
   events.push(e)
   return e
 }
 function chat(location,label,story,a,b,line,reply,at,v,music='knots'){
   const where={location,team:team(a),story}
   add('dialogue',label,name(a),line,[a,b],6,music,at,{...where,chapter:story})
   add('dialogue',label,name(b),reply,[b,a],6,music,at+6,{...where,reverse:true,event:trust(a,b,story,v)})
 }
 function booth(id,subject,text,take){
   add('confession','Vallomásfülke',name(id),text,[id],8,'booth',take*8,{team:team(id),take,subject})
 }
 // Everyone gets a turn before the first partnership swaps roles for the last leg.
 const heats=Math.ceil(Math.max(...groups.map(g=>g.length))/2)
 function drawPairs(group){
   let waiting=rng.shuffle(group)
   const pairs=[]
   while(pairs.length<heats){
     if(!waiting.length)waiting=rng.shuffle(group)
     const single=waiting.length===1
     if(single)waiting.push(...rng.shuffle(group.filter(i=>i!==waiting[0])))
     const choices=waiting.flatMap((a,i)=>waiting.slice(i+1).map(b=>[a,b]))
     const affinity=([a,b])=>bonds[a][b]+bonds[b][a]+(pairs.some(p=>p.includes(a)&&p.includes(b))?50:0)
     choices.sort((a,b)=>affinity(a)-affinity(b))
     const pair=single?choices.find(p=>p.includes(waiting[0])):choices[0]
     pairs.push(pair)
     waiting=waiting.filter(i=>!pair.includes(i))
   }
   pairs.push(pairs[0].slice().reverse())
   return pairs
 }
 const pairs=groups.map(drawPairs)
 const witness=previous.shots.find(s=>s.ritual==='friend').people[0]
 const mate=groups[team(witness)].find(i=>i!==witness)
 const [[a,b],[d,e]]=pairs.map(p=>p[0])
 chat('cabin','Faház · 06:35','A füzet utolsó lapja',witness,mate,
   'Arra gondoltam, vajon '+name(previous.out)+' mikor olvasta el, amit a receptfüzetbe írtunk.',
   'Még láttam a stégről. Ahogy elindult a hajó, rögtön a végére lapozott.',0,3)
 chat('mess','Ebédlő · 07:10','Cukor helyett',b,a,
   'Ezt kóstold meg. Azt mondtad, a kék dobozban van a cukor.',
   'Jaj. A Séf abban tartja a sót. Add ide, cseréljünk bögrét!',12,-2)
 chat('pier','Stég · 07:45','A második fütty',d,e,
   'Hallottad? Valaki fütyült az erdőben, aztán ugyanaz a dallam jött vissza a túlpartról.',
   'Az első én voltam. A második szerintem egy kacsa. Jobb a ritmusérzéke, mint nekem.',24,2)
 booth(b,a,'Tíz perce még a reggelimet se mertem volna rábízni. Erre látom a nevünket egymás mellett egy táblán.',0)
 chat('pier','Kikötő · 08:15','Egy közös jel',a,b,
   'Ha megijedsz, koppants kettőt. Azt akkor is kihallom, ha mindenki egyszerre ordít.',
   'Jó. De két koppantásra tényleg állj meg. Akkor is, ha már csak egy lépés van hátra.',36,3)
 const host=(guide,title,text,at)=>add('presenter','Bizalompróba',title,text,[],8,'signal',at,
   {chapter:title,role:guide?setup?.guide:setup?.host,location:'pier'})
 host(false,'Rád bíznám magam?','Ma én választottam párokat. Aki most a legjobb barátja mellett áll, az rossz helyen áll.',0)
 host(true,'Egy hangra figyelj!','Egyikőtök szemét bekötöm. A másik a rádión irányít. Ha elvétitek a kaput, öt másodperc a büntetés!',8)
 host(false,'Verseny az órával','Csapatonként '+(heats+1)+' futam. A végén az első párok helyet cserélnek. A rövidebb összidő ér védettséget.',16)
 const stations=[
   ['bridge','A billegő híd','planks', 'A sárga deszka után lépj nagyot!', 'Melyik a sárga? Emlékszel, mit kötöttél a szememre?', 'Megbillent a palló!', 'Vissza egyet! Most jöhet a nagy lépés!', 'Hallottam a két koppantást. Várunk egy kicsit.', 'A túloldalon vagyok! Most már elárulod, milyen mély volt?'],
   ['wall','A visszhang fala','belay','Lassan engedlek. Két lépés a falon, aztán megállsz.', 'A saját hangom is visszajön. Mondj valamit, amit csak te tudsz!', 'Kicsúszott alólam a párkány!', 'Tart a kötél! A bal lábadnál van egy kis perem.', 'A bal lábadnál van a perem. Megvan, engedlek!', 'Lent vagyok. Remélem, te is kapsz egy ilyen kilátást!'],
   ['cart','Száguldás a fenyvesben','wheels','A csengőnél fékezz! Előtte hagyd gurulni!', 'Valami zörög alattam. Ugye ennek négy kereke volt?', 'Túl gyors! Hol a fék?', 'Sarokkal le! Most szépen vissza középre!', 'Pont a két zászló között gurulunk.', 'Megállt! Ezt a kört most nyitott szemmel is kérem!'],
   ['bridge','Szél a szorosban','planks','Várd meg, amíg eláll a szél. Hallod a kötelet?', 'Hallom. Én is pont így nyikorognék a helyében.', 'Oldalra rántott a szél!', 'Dőlj vissza, tartalak! Most indulj!', 'Most elült a szél, indulhatsz!', 'Föld! Még sose örültem így egy marék sárnak.'],
   ['wall','A vörös párkány','belay','A piros zászlónál egy kicsit kilengetlek.', 'A kicsit pontosítsuk, amíg még van alattam valami.', 'Túllendültem!', 'Behúzom a kötelet! Most tedd le a lábad!', 'Most pont a jelzésnél vagy, eresztelek.', 'Azt a zászlót azért szívesen hazavinném.'],
   ['cart','A lejtő alja','wheels','Két gyors kanyar. Bal, aztán rögtön jobb!', 'A te balod vagy az én balom?', 'Kicsúszik a hátulja!', 'Ellenkező irányba! Így már jó!', 'Kint vagy a kanyarból, mehet!', 'Csak én érzem úgy, hogy még mindig gurulok?']
 ]
 stations.splice(heats,6-heats,['zip','Szerepcsere · az utolsó csengő','wire',
   'Most én fogom a féket. Szólj, ha hallod a csengőt!', 'Én most csak a saját szívemet hallom.', 'Túl alacsonyan vagyok!', 'Megfeszítem a drótot. Már emelkedsz!', 'Ott a csengő, már csak egy méter!', 'Hallottad? Nekem még most is cseng a fülem!'])
 // The return lane has its own instructions, so back-to-back runs tell different stories.
 const returnLane=[
   ['Kezdd a bal lábaddal. Én számolom a deszkákat.', 'A híd már most mozog. Még el sem indultam rendesen!', 'A sárga után most lépj egy nagyot!', 'Azért a visszaútra keressünk egy csónakot.'],
   ['Tedd a talpad a falra, és dőlj hátra. Én tartalak.', 'Ugye a kötelet ellenőrizted, mielőtt elindultam?', 'Még egy lépés lefelé. A többit a csörlő intézi.', 'Ilyen óvatosan még sosem tettek le sehol.'],
   ['Mielőtt elengedlek, melyik a fék?', 'Ami a sarkamnál van. Remélem.', 'Pont jó a tempó, csak így tovább!', 'A hajamat visszafésülöd majd a helyére?'],
   ['Ha fütyül a szél, várj. A szünetekben lépj!', 'Most melyik hang a szél és melyik vagy te?', 'Most csend van. Három lépés, mehet!', 'Köszönöm. A második széllökésnél már le akartam ülni.'],
   ['Balra van egy kiszögellés. Arra támaszkodj!', 'A falból kiáll valami. Remélem, egy kő.', 'Pont fölötte vagy a jelnek. Csak így tovább!', 'Ha megint idejövünk, hozok létrát.'],
   ['A kanyart én mondom, a fék a tiéd.', 'Ott lent van valami, ami megállít?', 'A zászlónál lassíts, ott a cél!', 'Ezt vissza már a Séf tolja!'],
   ['Most én beszélek, te figyelsz. Mehet a csere?', 'Mehet. Aztán lent kérem vissza a rádiómat!', 'Még egy kicsit engedek a kötélen. Látom a csengőt!', 'A kendő alatt is végig csukva volt a szemem!']
 ]
 const errors={
   bridge:['A hídnál kellett volna megállnom. Elszámoltam a lépéseket.','Majdnem a tóban kötöttem ki. Jövök neked eggyel!'],
   wall:['Azt hittem, a visszhang volt. Most már tudom, hogy nekem szóltál.','Éreztem, ahogy megfog a kötél. Köszönöm!'],
   cart:['A kanyarban aztán hiába tapostam a féket.','Ha nem szólsz, még mindig gurulok!'],
   zip:['Még egy méter, és elértük volna. Sajnálom.','Hallottam a csengőt! El sem hiszem, hogy visszahoztál!']
 }
 const runs=[],totals=[0,0],faults=[0,0]
 const stats=cast.map(()=>({count:0,sum:0,help:0}))
 for(const [i,[track,title,music,start,reply,alarm,save,clean,finish]] of stations.entries()){
   for(const k of [0,1]){
     const [guide,runner]=pairs[k][i],last=i===heats
     const calm=has(guide,'beketuro','okos','gondoskodo')||pursues(cast[guide],'plan')
     const agile=has(runner,'gymrat','kalandvagyo')||pursues(cast[runner],'bold')
     const synergy=clamp(10+(bonds[guide][runner]+bonds[runner][guide])/2,20)-10
     const slip=rng.chance(.51-.1*agile-.08*calm-.018*synergy+.12*has(runner,'ugyetlen')+.06*last)
     const rescue=slip&&rng.chance(.4+.17*calm+.16*pursues(cast[guide],'team')+.023*synergy)
     const fault=slip&&!rescue,penalty=fault?5:0
     const raw=(last?22:[23,31,18,26,33,21][i])+rng.int(8)-2*agile-calm-Math.round(synergy*.24)+2*slip
     const before=totals.slice()
     totals[k]+=raw+penalty
     faults[k]+=Number(fault)
     const event=trust(guide,runner,rescue?'Mentés az utolsó pillanatban':fault?'Elvétett kapu':'Összhang a pályán',rescue?8:fault?-5:4)
     for(const id of [guide,runner]){
       const stat=stats[id]
       stat.sum+=fault?25:rescue?83:73
       stat.count++
       if(id===guide&&rescue)stat.help++
     }
     const run={guide,runner,k,i,title,track,slip,rescue,fault,raw,penalty,before,after:totals.slice(),event}
     runs.push(run)
     const [cue,answer,clear,done]=k?returnLane[last?6:i]:[start,reply,clean,finish]
     const lines=[
       [guide,cue],[runner,answer],
       [slip?runner:guide,slip?alarm:clear],
       [guide,fault?(k?'Kint vagyunk a kapun kívül! Most már irány a cél!':'A kapu kimaradt! Menj tovább, még menthetünk az időn!'):
         rescue?save:k?'Látom a zöld jelzést. Egyenesen tovább!':'Megvan a kapu! Már csak a célig kell kitartanod!'],
       [runner,fault?errors[track][0]:rescue?errors[track][1]:done]
     ]
     add('relay',teams[k]+' · '+(i+1)+'/'+stations.length,title,name(guide)+' irányítja társát a pályán.',[guide,runner],15,music,k*16+(i>=3&&!last?32:0),
       {trustCut:track,run,team:k,lines,event,chapter:title+' · '+teams[k]})
   }
   if(!i){
     const first=runs[0]
     booth(a,b,first.fault?'Azt mondtam, lépj. Aztán megláttam a rést, és rögtön visszavontam. Abból már csak a visszhangot hallotta.':'Amikor megfeszült a kötél, abbahagytam a számolást. Hallani akartam a két koppantást.',1)
     booth(b,a,first.fault?'Két utasítást kaptam egyszerre. Aztán még én kérjek bocsánatot az öt másodpercért?':'Kétszer odakoccantottam a cipőmet. Rögtön elhallgatott. Tudtam, hogy figyel rám.',2)
   }
 }
 const tie=totals[0]===totals[1]
 const finalTimes=runs.slice(-2).map(r=>r.raw+r.penalty)
 const photo=tie&&faults[0]===faults[1]&&finalTimes[0]===finalTimes[1]?rng.shuffle([rng.int(40),50+rng.int(49)]):null
 const decider=!tie?'':faults[0]!==faults[1]?'A kevesebb kihagyott kapu döntött.':
   photo?'A célfotón '+Math.abs(photo[0]-photo[1])+' századmásodperc döntött.':'A zárófutam ideje döntött.'
 const winner=!tie?Number(totals[1]<totals[0]):faults[0]!==faults[1]?Number(faults[1]<faults[0]):
   photo?Number(photo[1]<photo[0]):Number(finalTimes[1]<finalTimes[0])
 const loser=1-winner
 for(const id of groups.flat()){
   const stat=stats[id]
   scores[id]=.2*scores[id]+.8*stat.sum/stat.count
 }
 add('relay','Védettség',teams[winner],totals.join(' – ')+' mp · '+(decider||'A rövidebb idő győzött.'),groups[winner],8,'cord',0,
   {trustCut:'result',chapter:'A bizalompróba győztese',team:winner,verdict:decider||Math.abs(totals[1]-totals[0])+' másodperc előnnyel nyertetek!'})
 const [one,two]=pairs[winner][0]
 chat('pier','Stég · 17:20','A rádió utolsó adása',one,two,
   'Itt a torony. Engedélyt kérek a szemkötő levételére és két adag vacsorára.',
   'Engedély megadva. Azt a részt is hallottam, amikor azt mondtad, hogy ügyes voltam.',8,4,'cord')
 const trouble=runs.filter(r=>r.k===loser).sort((a,b)=>b.penalty-a.penalty||b.raw-a.raw)[0]
 const {guide,runner,fault}=trouble
 const sorry=fault&&rng.chance(.42+.23*has(guide,'gondoskodo','onzetlen','beketuro')+.14*pursues(cast[guide],'friend')-.17*has(guide,'forrofeju'))
 chat('cabin','Faház · 19:05',fault?'Öt másodperc ára':'A csend a rádióban',runner,guide,
   fault?'Amikor visszaértem, azt mondtad a többieknek, hogy miattam maradt ki a kapu. Miért?':'Volt pár másodperc, amikor nem hallottalak. Már azt hittem, otthagytál.',
   !fault?'A rádió recsegett. A végén már a pálya mellől kiabáltam, úgyhogy holnap te beszélsz helyettem.':
   sorry?'Féltem, hogy engem küldenek haza. Sajnálom. A többieknek is elmondom, hogy én szóltam későn.':'Mert én időben szóltam. Ha most mögéd állok, akkor engem ültetnek a hajóra.',20,!fault?4:sorry?7:-6,'cord')
 if(fault)scores[guide]+=sorry?12:-14
 booth(runner,guide,!fault?'Akkor is ott maradt mellettem, amikor már alig volt hangja. Az ő nevét ma nem szívesen írnám le.':
   sorry?'Kint hallottam, ahogy a többiek előtt is vállalta. A kaput elrontottuk, de most először tényleg egy pár voltunk.':'A kapunál öt másodpercet vesztettünk. A faházban ő ennél sokkal többet.',3)
 return {shots,events,groups,runs,stats,totals,faults,winner,loser,decider,photo,sorry,trouble}
}

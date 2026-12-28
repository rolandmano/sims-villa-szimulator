// Episode 8. Times are race seconds, independent of the edit or playback speed.
function canoeEpisode({groups,cast,teams,setup,bonds,previous,rng,scores}){
 const shots=[],events=[],all=groups.flat(),name=i=>cast[i].name
 const team=i=>Number(groups[1].includes(i))
 const has=(id,...traits)=>cast[id].traits.some(x=>traits.includes(x))
 const bond=(a,b)=>bonds[a][b]+bonds[b][a]
 const add=(kind,label,headline,text,people,seconds,music,offset,extra={})=>
   shots.push({kind,label,headline,text,people,seconds,music,offset,...extra})
 function change(a,b,title,value){
   const previous=bonds[a][b]
   value=conversationValue(cast,a,b,value)
   bonds[a][b]+=value;bonds[b][a]+=value
   const e={a,b,title,previous,value,after:bonds[a][b]}
   events.push(e)
   return e
 }
 function chat(location,label,story,a,b,line,reply,at,v,music='oars'){
   const where={location,team:team(a),story}
   add('dialogue',label,name(a),line,[a,b],6,music,at,{...where,chapter:story})
   add('dialogue',label,name(b),reply,[b,a],6,music,at+6,{...where,reverse:true,event:change(a,b,story,v)})
 }
 function booth(id,subject,text,take){
   add('confession','Vallomásfülke',name(id),text,[id],8,'booth',take%4*8,{team:team(id),take,subject})
 }
 function scene(river,label,title,people,seconds,music,offset,lines=[],extra={}){
   add('canoe',label,title,title,people,seconds,music,offset,{river,chapter:title,lines,...extra})
 }
 const missing=previous.out
 const buddy=previous.shots.find(s=>s.ritual==='friend').people[0]
 const mate=previous.voters.find(i=>i!==missing&&i!==buddy)
 const vote=previous.result.rounds[0].some(([i,j])=>i===mate&&j===missing)
 const [cook,pal]=rng.shuffle(groups[1-team(buddy)])
 const memory=previous.courage.rounds.find(a=>a.id===buddy)
 chat('cabin','Faház · 06:45','A hatodik üres ágy',buddy,mate,
   'Tegnap még itt ült mellettem '+name(missing)+'. Most egy pár vizes cipő maradt az ágya alatt.',
   vote?'Én rá szavaztam. A cipőt azért elviszem a kikötőbe. A következő hajóval utánaküldik.':'Mire felkeltem, már elment a hajó. Írjunk neki pár sort, és tegyük a cipőjébe!',0,vote?-2:3)
 booth(buddy,mate,memory.passed?'Tegnap mindhárom lámpát felkapcsoltam. Most mégis az jár a fejemben, kinek a neve volt a papíron.':'Tegnap nem sikerült a próbám. Ha ma párokat választunk, vajon ki akar majd velem jönni?',1)
 chat('mess','Ebédlő · 07:20','A reggeli flotta',cook,pal,
   'Miért úszik egy szalvétából hajtogatott kenu a müzlimben?',
   'Megnéztem, merre fúj a szél. Ha jól számolok, a kakaós csigánál kell majd fordulni.',12,2)
 const [bow,stern]=rng.shuffle(groups[team(buddy)])
 chat('pier','Stég · 08:05','Ki ül hátul?',bow,stern,
   'Én ülök előre. Te hátul kormányzol, én meg mutatom, merre menjünk.',
   'A múltkor is te mutattad az utat. A zuhanyzót kerestük, és a Séf kamrájában kötöttünk ki.',24,-2)
 chat('pier','Csónakház · 08:15','Egy közös ütem',cook,pal,
   'Mit szólnál, ha együtt mennénk? Kettőt koppintok a kenu oldalán, és egyszerre húzunk.',
   'Jó. De a következő kísérlethez a saját reggelidet használd!',36,4)
 booth(stern,bow,'Hátul ülök. Ha összeveszünk, legalább lesz időm grimaszolni, mielőtt megfordul.',2)
 const host=(guide,title,line,at)=>add('presenter','Kenus próba',title,line,[],8,'launch',at,
   {chapter:title,role:guide?setup?.guide:setup?.host,location:'pier'})
 host(false,'Irány a Koponya-sziget!','Ma ti eveztek a Koponya-szigetig. Én motorcsónakkal megyek. Valakinek szárazon kell tartania a hajamat!',0)
 host(true,'Együtt indul a csapat','A bóják között haladtok. A parton csak akkor gyújthattok jelzőtüzet, ha minden kenutok beért!',8)
 host(false,'Az utolsó orr számít','Amint fellobban a láng, indulhattok vissza. Az a csapat nyer, amelyiknek az utolsó kenuja előbb átér a célvonalon.',16)

 // Two seats per hull. An odd crew has one three-seater, never a solo paddler.
 const crews=groups.map((group,k)=>{
   const pair=k===team(bow)?[bow,stern]:[cook,pal]
   const queue=[...pair,...rng.shuffle(group.filter(i=>!pair.includes(i)))]
   const boats=[]
   while(queue.length){
     const seats=queue.splice(0,queue.length===3?3:2)
     const [a,b]=seats
     const power=seats.reduce((v,id)=>v+Number(has(id,'gymrat','hiperaktiv','kalandvagyo','versengo'))*8+
        Number(pursues(cast[id],'team'))*4-Number(has(id,'ugyetlen','letargikus'))*5,0)/seats.length
     const trust=bond(a,b)
     const rhythm=rng.int(11)+Math.max(-4,Math.min(4,trust/3))+power/3
     const bump=rhythm<5
     const recover=bump&&rng.chance(.53+power*.02)
     const there=Math.round(184+rng.int(24)-power-rhythm+(bump?16:0))
     const back=Math.round(177+rng.int(25)-power+(bump&&!recover?14:0)-(recover?15:0))
     seats.forEach(id=>scores[id]=Math.max(1,Math.min(99,Math.round(60+power+rhythm-(bump?18:0)))))
     boats.push({seats,team:k,no:boats.length+1,there,back,bump,recover})
   }
   return boats
 })
 const fleet=crews.flat()
 const legs=crews.map((boats,k)=>{
   const helpers=rng.shuffle(groups[k]).sort((a,b)=>Number(has(b,'okos','gondoskodo'))-Number(has(a,'okos','gondoskodo')))
   const [a,b]=helpers
   const wet=rng.chance(has(a,'okos')?.23:.49)
   const fire=45+rng.int(20)+(wet?21:0)-(bond(a,b)>2?6:0)
   const there=Math.max(...boats.map(p=>p.there)),back=Math.max(...boats.map(p=>p.back))
   return {there,fire,back,wet,helpers:[a,b],total:there+fire+back}
 })
 // Finish photo resolves a dead heat within the displayed second.
 const photo=legs[0].total===legs[1].total
 if(photo){
   const k=rng.int(2),r=legs[k]
   r.delay=1;r.total++
 }
 const winner=Number(legs[1].total<legs[0].total),loser=1-winner
 const gap=legs[loser].total-legs[winner].total
 const anchors=crews.map((boats,k)=>boats.find(b=>b.back===legs[k].back))
 scene('launch','A rajtvonal · 09:00','Lapátokat a vízbe!',all,12,'launch',24,[
   [bow,'Még el se indultunk, de már vizes a hátam.'],
   [stern,'Csak kipróbáltam a lapátot. Most kapaszkodj!'],
   [cook,'Két koppantás… hallod? Most!']
 ])
 const calls=[
   ['Balról vedd a bóját! A sodrás majd befordít.','Látod? Most először egyszerre ér vízbe a két lapát!'],
   ['Egy, kettő! Egy, kettő!','Ha ezt estig hallgatom, álmomban is evezni fogok.'],
   ['Ott egy rés a nádas mellett. Átférünk?','A kenu igen. A frizurámban már fészket rakott egy kacsa.'],
   ['Hé, az ott egy koponya a hegyoldalban?','Inkább azt nézd, merre megyünk!'],
   ['Szélárnyékban vagyunk. Most húzzunk bele!','Akkor ezért kaptam eddig az összes vizet az arcomba!'],
   ['Kövesd a hullámot, pont a partra visz!','Én a száraz zoknimra gondolok. Attól gyorsabb vagyok.'],
   ['Ha beérünk, én húzom ki a hajót.','Én meg elengedem a lapátot. Ha még ki tudom nyitni az ujjaimat.'],
   ['Már látom a homokot!','Még hat húzás. Aztán tíz percig a földet ölelgetem.']
 ]
 const mishaps=[
   ['Jobbra! A másik jobbra!','A bója mozdult meg, esküszöm!'],
   ['Miért fordulunk vissza?','Mindketten ugyanazon az oldalon húzunk!'],
   ['Vigyázz, jön egy hullám!','Megvan a tó. A fele a cipőmben.'],
   ['Ne most állj meg!','A lapátom fennakadt a nádban!']
 ]
 const order=[]
 for(let j=0;j<Math.max(...crews.map(g=>g.length));j++)for(const g of crews)if(g[j])order.push(g[j])
 let misses=0
 order.forEach((boat,j)=>{
   const {seats,team:k,no,bump}=boat,[a,b]=seats
   const [line,reply]=bump?mishaps[misses++%4]:calls[j]
   const lines=[[a,line],[b,reply]]
   if(seats.length===3)lines.push([seats[2],bump?'Középről jobban látom! Balra még van hely.':'Hárman vagyunk. Háromra húzunk!'])
   const title=teams[k]+' · '+no+'. kenu'
   scene('crew','Kifelé · '+(j+1)+' / '+fleet.length,title,seats,4*lines.length,'paddle',
     order.slice(0,j).reduce((sum,p)=>sum+4*p.seats.length,0),lines,
     {boat,team:k,event:change(a,b,bump?'Összeakadt lapátok':'Egy ütemben',bump?-3:3)})
 })
 scene('beach','Koponya-sziget','Partra futnak a kenuk',all,8,'launch',36,[
   [cook,'Mindjárt partot érünk! Ki látja a többieket?'],
   [bow,'Ott jönnek a sziklák mellett! Készítsétek a tűzhelyet!']
 ])
 const first=Number(legs[1].there<legs[0].there)
 for(const [j,k] of [first,1-first].entries()){
   const {helpers:[a,b],wet}=legs[k]
   scene('flame','Jelzőtűz · '+teams[k],wet?'Elázott a gyújtós':'Egyetlen gyufa',groups[k],16,'beacon',j*16,[
     [a,'Mindenki itt van! Jöhetnek a gallyak.'],
     [b,wet?'Elázott a gyufásdoboz. A tartalék hol van?':'A gyufát a sapkámba rejtettem. Még száraz!'],
     [a,wet?'A száraz zsák alján! Szorítsd le a szélét!':'Tartsd oda a kérget! Most kapja el!'],
     [b,'Fellobbant! Mindenki vissza a kenukhoz!']
   ],{team:k,event:change(a,b,'Jelzőtűz a parton',wet?1:4)})
 }
 const turning=anchors.map(b=>b.seats[0])
 const leader=Number(legs[1].there+legs[1].fire<legs[0].there+legs[0].fire)
 scene('return','Visszaút · Oldalszél','Szemben az árral',all,12,'sprint',0,[
   [turning[leader],'Most jön a szél! Tartsuk egyenesen!'],
   [turning[1-leader],'Beljebb kisebbek a hullámok. Menjünk a nádas felé!'],
   [anchors[1-leader].seats[1],'Most! Amíg a többiek fordulnak!']
 ])
 for(const [k,boat] of anchors.entries()){
   const [a,b]=boat.seats
   scene('duo','A célegyenes előtt',teams[k]+' · Az utolsó kenu',boat.seats,8,'sprint',12+8*k,[
     [a,boat.bump?'Az előbb összevesztünk. Most rám bízod az ütemet?':'Most már érzem a vállamat. Húznád egy kicsit helyettem is?'],
     [b,boat.bump&&!boat.recover?'Már megint a rossz oldalt mondod!':'Nézz előre! Én figyelem, mikor kell váltanunk.']
   ],{team:k,boat,event:change(a,b,'A célegyenes előtt',boat.bump&&!boat.recover?-2:3)})
 }
 scene('finish','Célfotó','Az utolsó két kenu',anchors.flatMap(b=>b.seats),14,'sprint',28,[
   [turning[0],'Ne a másik hajót nézd! Ott a zászló!'],
   [turning[1],'Még három húzás! Most mindent bele!']
 ])
 scene('result','Védettség',teams[winner],anchors[winner].seats,8,'sprint',42,[],
   {team:winner,text:photo?'A célfotó döntött.':'Az utolsó kenu előnye '+gap+' másodperc.',chapter:'A kenus próba győztese'})
 const tired=crews[loser].flatMap(b=>b.seats)
 const out=rng.shuffle(tired).map(id=>({id,stress:rng.int(26)-scores[id]/3-(pursues(cast[id],'win')?6:0)})).sort((a,b)=>b.stress-a.stress)[0].id
 const partner=fleet.find(p=>p.seats.includes(out)).seats.find(i=>i!==out)
 const keeper=rng.pick(groups[winner]),friend=groups[winner].find(i=>i!==keeper)
 chat('pier','Stég · 16:40','A kenu alján',keeper,friend,
   'Nézd, mi akadt be az ülés alá! Egy fából faragott hal. Az egyik oldalán van egy nyíl.',
   'Tedd el! A túlparton egy sziklába pont ilyen jelet véstek. Holnap megnézzük együtt.',0,3,'drift')
 booth(keeper,friend,'A halat a hátizsákom belső zsebébe raktam. Ha ez valamihez kulcs, ketten fogjuk kideríteni.',3)
 chat('cabin','Faház · 19:10','A bepakolt táska',partner,out,
   'Miért hajtogattad össze az összes pólódat? Még senki sem szavazott.',
   'Ma a vízen csak arra tudtam gondolni, milyen jó lesz újra otthon. Azt hittem, elmúlik. Nem múlt el.',12,2,'drift')
 booth(out,partner,'Nem akarom, hogy a többiek helyettem döntsenek. Amikor meghallom a motorcsónakot, felállok és elmondom.',4)
 function evening(ritual,title,headline,text,people,seconds,music,offset){
   add('dock',title,headline,text,people,seconds,music,offset,{ritual,team:loser,chapter:title,capacity:tired.length-1})
 }
 evening('circle','A hetedik tábortűz',teams[loser],'A táborozók a tűznél várnak. Még minden mályvacukor a tálon van.',tired,6,'drift',24)
 evening('rules','Motorzaj a tavon',teams[loser],'A mai szavazás előtt… Hé! Ki szólt a hajósnak, hogy máris jöhet?',[],8,'drift',30)
 evening('friend','Valaki feláll',name(partner),'Hé, várj! Mielőtt kimondod… Ugye tudod, hogy én holnap is beülnék veled abba a kenuba?',[partner,out],6,'drift',38)
 evening('goodbye','Saját döntés',name(out),'Tudom. De én ma hazamegyek. Ez az én döntésem. Köszönöm, hogy velem eveztél!',[out],7,'drift',44)
 evening('rules','Elmarad a szavazás',teams[loser],'Akkor mára vége. A szavazófülke zárva marad. Mindenki más mehet vissza a faházba!',[],7,'drift',51)
 evening('sail','A hajó indul',name(out),'Még egy kört azért megyünk egyszer, jó?',[out],11,'farewell',19)
 scene('keepsake','Tizenöten maradtak','A faragott hal',[keeper,friend],12,'drift',58,[
   [friend,'Várj! A hal farkánál még van egy jel.'],
   [keeper,'Ez a stégünk. És a nyíl a faházak mögé mutat…']
 ],{kind:'dock',text:'Szavazás nélkül ér véget az este. A faragott hal a táborban marad.'})
 return {shots,groups,crews,legs,anchors,winner,loser,gap,photo,events,out,keeper,missing}
}

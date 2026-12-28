// Episode 10. Simulate the kitchen once. Playback reads the dish, service and score snapshots.
function kitchenEpisode({groups,cast,teams,setup,bonds,previous,canoe,rng,scores}){
 const shots=[],events=[],all=groups.flat()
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
 function chat(location,label,story,a,b,line,reply,at,v,music='mugs'){
   const where={location,team:team(a),story}
   add('dialogue',label,name(a),line,[a,b],6,music,at,{...where,chapter:story})
   add('dialogue',label,name(b),reply,[b,a],6,music,at+6,{...where,reverse:true,event:trust(a,b,story,v)})
 }
 function booth(id,subject,text,take){
   add('confession','Vallomásfülke',name(id),text,[id],8,'booth',take*8,{team:team(id),take,subject})
 }
 function scene(kitchen,label,title,people,music,offset,lines,extra={}){
   add('cook',label,title,title,people,lines.length*4,music,offset,{kitchen,lines,chapter:title,...extra})
 }
 const keeper=all.includes(canoe.keeper)?canoe.keeper:null
 const leadScore=id=>rng.int(7)+3*has(id,'karizmatikus','okos','gondoskodo')+2*pursues(cast[id],'team')
 const crews=groups.map(group=>group.map(id=>({id,value:leadScore(id)})).sort((a,b)=>b.value-a.value).map(p=>p.id))
 const leads=crews.map(g=>g[0])
 const witness=previous.shots.find(s=>s.ritual==='friend').people[0]
 const side=team(witness),roommate=crews[side].find(i=>i!==witness)
 const [cook,pal]=crews[1-side]
 chat('cabin','Faház · 06:40','Egy szalag a kilincsen',witness,roommate,
   'Tegnap még itt nevettünk az agancsokon. Most meg '+name(previous.out)+' ágya is üres.',
   'A szalag másik felét felkötöttem a kilincsre. Így mindkettőnknél marad belőle egy darab.',0,3)
 chat('mess','Ebédlő · 07:10','Üres tányérok',pal,cook,
   'A Séf ma csak egy tányért tett elém. Üreset. Megnéztem az alját is.',
   'Az enyém alatt van egy cetli. „Ma te főzöl.” Szerinted ez fenyegetés?',12,2)
 const suspect=keeper??leads[side],critic=crews[team(suspect)].filter(i=>i!==suspect).sort((a,b)=>bonds[a][suspect]-bonds[b][suspect])[0]
 chat('pier','Stég · 07:35',keeper==null?'Kié a kötény?':'A faragott hal',critic,suspect,
   keeper==null?'Már megint te osztod ki a feladatokat? Még ki sem nyitott a konyha.':'Mióta elhoztad azt a halat, volt már festék a hajamban, és ma reggel még enni se kaptam.',
   keeper==null?'Valakinek meg kell számolnia a kötényeket. Tessék, a tiéd még tiszta.':'Azt a festéket te mostad bele a hajadba. A hal egész nap a táskámban volt.',24,-3)
 booth(critic,suspect,keeper==null?'Ha ma is mindenbe beleszól, a végén legalább tudjuk, kin kérjük számon.':'A nyíl a hal farkán pontosan a konyha felé mutat. Én csak ennyit mondok.',0)
 chat('mess','Ebédlő · 08:00','Titkos recept',cook,pal,
   'A nagyim szerint a palacsintát csak akkor szabad megfordítani, ha a széle már elválik.',
   'Az enyém egyszer elvált. Azóta is ott van a mennyezeten.',36,3)
 const host=(guide,title,text,at)=>add('presenter','Főzőpróba',title,text,[],8,'toques',at,
   {chapter:title,role:guide?setup?.guide:setup?.host,location:'pier'})
 host(false,'Ma ti főztök!','Két konyha, három fogás, egy éhes műsorvezető. Ha valamelyikőtök tud főzni, most szóljon. Megnyugtatna.',0)
 host(true,'Leves, főétel, desszert','A konyhafőnök osztja be a csapatot. A harang után leteszitek a fakanalat. Akkor is, ha még benne áll a levesben!',8)
 host(false,'Harminc pont a tét','Az ízre hat, a tálalásra négy pont jár fogásonként. Döntetlennél a Séf vakon kóstolja meg a két mártást.',16)
 for(const [k,crew] of crews.entries()){
   const [lead,second,third]=crew
   scene('brief','Konyhafőnök · '+teams[k],name(lead)+' átveszi a kötényt',crew,'toques',24+12*k,[
     [lead,k?'Mindenki nézze meg a receptet, mielőtt bármit beleönt!':'Egy ember mondja az időt, egy kóstol. És senki nem nyúl a sóhoz!'],
     [second,k?'Két oldal összeragadt. Vagy ez egy nagyon furcsa torta.':'Ha én kóstolok, ki fogja észrevenni, ha elfogy?'],
     [third,k?'Ez a szilvalekvár. A recept még tavaly is itt volt.':'Én vállalom az órát. Azt legalább nem lehet odaégetni.']
   ],{team:k,lead})
 }
 const menus=[
   ['Sült paradicsomleves','Citromos pisztráng','Erdei áfonyatorta'],
   ['Sütőtökkrémleves','Paprikás csirke','Málnás csokoládétorta']
 ]
 const steps=[
   ['A fazék már forró! Jöhet a bazsalikom.','A tökmag ropog. Most tegyem rá?'],
   ['A citromot csak a végén add hozzá!','Még egy perc, és megfordítom a csirkét.'],
   ['Tartsd egyenesen, lecsúszik az áfonya!','Maradt még málna a tetejére?']
 ]
 const trouble=[
   ['Kifut a leves! Lejjebb a lángot!','A fedő! Valaki fogja meg a fedőt!'],
   ['Odakapott az alja. Érzed a füstöt?','A serpenyőből már a szomszéd konyha is kapott!'],
   ['A krém megindult a szélén!','Félrecsúszott a felső lap!']
 ]
 const save=['Másik fazékba vele! A teteje még jó.','Gyorsan, a másik oldalát tálaljuk felfelé!','Egy kis gyümölcs és a repedésnek nyoma sincs.']
 const good=[
   ['A színe már jó. Még egy kicsit keverem.','A legvégén! Különben elázik.'],
   ['Nézd, milyen szépen pirul a széle!','Szép aranybarna lett. Most mehet rá a mártás!'],
   ['Csak egyet ettem meg. Na jó, kettőt.','A legszebbeket eldugtam a hűtőben.']
 ]
 const dishes=[],totals=[0,0],stats=[]
 const station=crews.map(crew=>[0,1,2].map(n=>crew.filter((_,i)=>i%3===n)))
 for(const [k,crew] of crews.entries()){
   scene('pantry','Kamra · '+teams[k],k?'A fűszeres polc':'Az utolsó kosár',crew,'service',k*8,[
     [crew[1],k?'Ez most fahéj vagy paprika? Mindkettőre csak annyit írtak, hogy piros.':'A citrom a kosár alján van. A tetejére ki rakott egy egész halat?'],
     [crew[2],k?'Szagold meg! A tegnapi palacsintám már ráfizetett erre.':'Én. Azt mondtad, tartsam együtt, ami egy tányérra kerül.']
   ],{team:k})
 }
 for(let course=0;course<3;course++)for(const k of [0,1]){
   const crew=station[k][course],lead=leads[k],a=crew[0]
   const b=crew[1]??(a===lead?crews[k][1]:lead)
   const people=Array.from(new Set([...crew,b,lead]))
   const skill=crew.reduce((n,id)=>n+Number(has(id,'okos','gondoskodo','strategiaz'))+Number(pursues(cast[id],'team'))-Number(has(id,'ugyetlen','letargikus')),0)/crew.length
   const trustBonus=Math.max(-.14,Math.min(.14,(bonds[a][b]+bonds[b][a])*.012))
   const slip=rng.chance(.36-.09*skill-trustBonus)
   const rescued=slip&&rng.chance(.48+trustBonus+.16*has(lead,'okos','gondoskodo'))
   const taste=clamp(3+rng.int(4)+Math.round(skill)-(slip?rescued?1:3:0),6)
   const look=clamp(2+rng.int(3)+Number(crew.some(id=>has(id,'diva','karizmatikus')))-(slip?rescued?1:2:0),4)
   const points=taste+look,title=menus[k][course]
   const dish={course,k,title,crew,lead,a,b,slip,rescued,taste,look,points}
   dishes.push(dish)
   for(const id of crew){
     stats[id]=dish
     scores[id]=clamp(13+points*8+Number(pursues(cast[id],'team'))*4,99)
   }
   const last=crew[2]??(course!==0?lead:a)
   scene('cook',teams[k]+' · '+['Leves','Főétel','Desszert'][course],title,people,'ladle',12*(course*2+k),[
    [a,steps[course][k]],[b,slip?trouble[course][k]:good[course][k]],
    [last,slip?rescued?save[course]:['A fele a tűzhelyen van. A maradékból kell gazdálkodnunk.','Nyissátok ki az ablakot! Ezt a füstöt Chris is látni fogja.','Már nincs idő újrakezdeni. Hozz egy lapátot!'][course]:
       ['Kész a leves! Tegyetek félre egy kanállal a kóstoláshoz.','A mártásból hagyjatok egy kicsit a ráadásra is!','Kész! Most óvatosan vigyük át a pulthoz.'][course]]
   ],{team:k,dish,event:trust(a,b,title,slip?rescued?2:-4:3)})
 }
 for(const [k,crew] of crews.entries()){
   scene('plate','Tálalás · '+teams[k],'Három tányér a pulton',crew,'service',16+k*8,[
     [crew.at(-1),k?'Még egy málnát a tetejére!':'A tányér szélén van egy folt!'],
     [crew[0],k?'Inkább hozd ide a levest! Mindjárt megszólal a harang.':'Letöröltem. Most már senki ne mozdítsa meg!']
   ],{team:k,menu:dishes.filter(d=>d.k===k)})
 }
 const focus=keeper==null?side:team(keeper)
 for(const [i,dish] of dishes.entries()){
   const {k,course,title,points,a}=dish
   const before=totals.slice()
   totals[k]+=points
   const grade=points>=8?0:points>=5?1:2
   const verdict=[
     ['Selymes, fűszeres. Ebből meginnék egy bögrével.','A bazsalikomot érzem. A paradicsom elbújt előlem.','Van itt egy kanál, ami nem áll meg benne?'],
     ['A tökmag még ropog. Valaki figyelt rám a konyhában!','Egy csipet sóval még jók is lehetnénk.','Ha ezt kiborítom, visszapattan?'],
     ['A citrom pont elég. A filét kérem a lakókocsimba is!','Ezt a halat most a mártás mentette meg.','Ezt a villát most inkább leteszem.'],
     ['A csirke szaftos, a tányér üres. Más kérdés?','Még egy perc kellett volna a paprikának.','A füstös ízt értem. A füstöt kevésbé.'],
     ['Tegyétek el a maradékot. Írjátok rá a nevemet!','Az áfonya remek. Kár, hogy egy sarokban van az összes.','A torta és a tányér közül az egyik túl kemény.'],
     ['Keserű csoki, savanykás málna. Ezt így kell csinálni!','Elég édes. A következő szeletet azért átadom.','Ehhez a tortához kést kértem. Inkább hozzatok fűrészt!']
   ][i][grade]
   const reply=[
     ['Még jó, hogy félretettem egy bögrével!','Tudtam, hogy sok lesz az a marék fűszer.','A második merőkanálnál kellett volna megállni.'],
     ['Megérte külön megpirítani a magokat!','Most látom, hogy a só még a kamrában van.','Legalább a színe szép lett. Ugye?'],
     ['Hallottátok? A receptet felírom a falra!','Akkor a mártásból kérünk még pontot!','Ezt a nézést még a hal is megérezte.'],
     ['Várj, ezt a Séfnek is mondd el!','Az az egy perc a mosogatásra ment el.','Pedig két ablakot is kinyitottunk!'],
     ['Akkor ebből már nem marad reggelire.','Megbillent a tálca, amikor hoztuk.','A villám is beletört a próbánál.'],
     ['Na, ki mondta, hogy nem illik össze?','Jó, a harmadik kanál cukor már sok volt.','Legközelebb megvárom, amíg kihűl.']
   ][i][grade]
   scene('taste','Zsűri · '+teams[k],title,[a],'tasting',i*8,[
     [course===1?'host':'guide',verdict],[a,reply]
   ],{team:k,dish,before,after:totals.slice()})
   if(course===1&&k===focus){
     if(keeper!=null){
       const memory=canoe.shots.at(-1)
       add('cook','A kenutúra estéjén','A faragott hal','A stégen talált emléktárgy.',memory.people,8,'drift',58,
         {chapter:'Visszatekintés · A faragott hal',river:'keepsake',lines:memory.lines})
       booth(keeper,critic,'Egy fadarab nem tudja elrontani az ebédet. De hallom, hogy a hátam mögött már mindenki a halról suttog.',1)
     }else booth(critic,suspect,'A konyhafőnök minden tálat ellenőrzött. Akkor most miért csak a többieket kérdezi, hogy mi történt?',1)
   }
 }
 let duel=null
 if(totals[0]===totals[1]){
   const sauce=leads.map((id,k)=>dishes.find(d=>d.k===k&&d.course===1).taste+rng.int(4)+Number(has(id,'okos','gondoskodo')))
   duel={pick:sauce[0]===sauce[1]?rng.int(2):Number(sauce[1]>sauce[0])}
   scene('sauce','Holtverseny','A Séf vaktesztje',leads,'crumbs',0,[
     ['guide','A két mártásról levettük a címkét. Csak az íz dönt.'],
     ['guide',duel.pick?'A második! Ebben még a fűszereket is érzem.':'Az első! Ebből kérek még egy kanállal.']
   ],{duel})
 }
 const winner=duel?.pick??Number(totals[1]>totals[0]),loser=1-winner
 add('cook','Védettség',teams[winner],totals.join(' : ')+(duel?' · A Séf vaktesztje döntött.':' · Három fogás után.'),crews[winner],8,'crumbs',8,
   {kitchen:'result',chapter:'A főzőpróba győztese',team:winner})
 const blame=keeper!=null&&team(keeper)===loser?keeper:leads[loser]
 const rival=crews[loser].filter(i=>i!==blame).sort((a,b)=>bonds[a][blame]-bonds[b][blame])[0]
 chat('mess','Mosogató · 17:20','Az utolsó tányér',crews[winner][1],leads[winner],
   'Most, hogy nyertünk, elmondhatom? A mosogatógép egész délután üresen ment.',
   'Akkor azt is elmondhatom, hogy a Séf szerint nekünk kell elmosni az összes tányért.',16,2,'crumbs')
 chat('cabin','Faház · 19:10',blame===keeper?'A balszerencse ára':'Ki vezette a konyhát?',rival,blame,
   blame===keeper?'Mi lenne, ha visszavinnéd azt a halat a szigetre? Azóta folyton történik velünk valami.':'Te döntötted el, ki hová áll. Most meg senki nem tudja, ki felelt a tálalásért.',
   blame===keeper?'Ha holnap is itt leszek, visszaviszem. De ma este ne egy fadarab helyett írjátok fel a nevemet!':'Én osztottam be a csapatot, ez igaz. Ha ma emiatt megyek haza, legalább mondd a szemembe.',28,-5,'crumbs')
 booth(rival,blame,blame===keeper?'Tényleg elhiszem, hogy átkozott az a hal? Nem tudom. Azt viszont tudom, hogy a többiek elhiszik.':'A szavazófülkében már nem a menüt kell nézni. Holnap kivel akarok újra egy csapatban dolgozni?',2)
 return {shots,events,groups,leads,dishes,stats,totals,winner,loser,duel,keeper,blame}
}

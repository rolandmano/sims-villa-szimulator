// Episode 9. Resolve every shot once, including the state either side of impact.
function paintEpisode({cast,groups,teams,setup,bonds,rng,previous,scores}){
 const shots=[],events=[],runs=[],totals=[0,0],ids=groups.flat()
 const team=id=>Number(groups[1].includes(id)),name=id=>cast[id].name
 const has=(id,...traits)=>cast[id].traits.some(x=>traits.includes(x))
 const stats=cast.map(()=>({shots:0,hits:0,misses:0,own:0,dodges:0,marks:0}))
 const add=(kind,label,headline,text,people,seconds,music,offset,extra={})=>
   shots.push({kind,label,headline,text,people,seconds,music,offset,...extra})
 function trust(a,b,title,v){
   const previous=bonds[a][b],value=conversationValue(cast,a,b,v)
   bonds[a][b]+=value;bonds[b][a]+=value
   const e={a,b,title,previous,value,after:bonds[a][b]}
   events.push(e)
   return e
 }
 function chat(location,label,story,a,b,line,reply,at,v,music='needles'){
   const where={location,team:team(a),story}
   add('dialogue',label,name(a),line,[a,b],6,music,at,{...where,chapter:story})
   add('dialogue',label,name(b),reply,[b,a],6,music,at+6,{...where,reverse:true,event:trust(a,b,story,v)})
 }
 function booth(a,b,text,take){
   add('confession','Vallomásfülke',name(a),text,[a],8,'booth',take%4*8,{team:team(a),take,subject:b})
 }
 function field(hunt,label,title,people,seconds,music,offset,lines,extra={}){
   add('paint',label,title,title,people,seconds,music,offset,{hunt,lines,chapter:title,...extra})
 }
 const [keeper,friend]=previous.shots.at(-1).people
 const [partner]=previous.shots.find(s=>s.ritual==='friend').people
 const [pal,a,b]=rng.shuffle(groups[team(partner)].filter(i=>i!==partner))
 chat('cabin','Faház · 06:35','Egy hely a reggelinél',partner,pal,
  'Álmomban még mindig ketten eveztünk. Reggel megint két bögrét tettem ki. Pedig '+name(previous.out)+' már otthon van.',
  'Hagyd ott. Ma melléd ülök. A lekvárt is hozom.',0,3)
 chat('pier','Stég · 07:10','A hal árnyéka',keeper,friend,
  'Tartsd a nap felé! A faragott hal farkán át pont azt a fenyőt látni a házunk mögött.',
  'Van valami a törzsén. Megnézzük reggeli után? Csak mi ketten.',12,3)
 chat('mess','Ebédlő · 07:40','Két furcsa ág',a,b,
  'Miért tett a Séf két agancsot a kenyeres kosárba?',
  'Csak egyet tett bele. A másik még mindig a fejemen van?',24,2)
 chat('pier','Felszerelésosztás · 08:15','Két koppantás a fán',friend,keeper,
  'A fenyőn festék van. Ha az erdőben eltévedünk, kettőt koppantok a kérgén.',
  'Mint tegnap a kenunál. Kettőre bújok elő. Megígéred, hogy figyelsz?',36,4)
 booth(friend,keeper,'Megígértem. Két koppantás. Ezt még én is meg tudom jegyezni.',0)
 const roles=groups.map((g,k)=>{
   const list=rng.shuffle(g.filter(id=>id!==friend&&id!==keeper))
   if(k===team(friend))list.splice(2,0,friend,keeper)
   return [list.filter((_,i)=>!(i%2)),list.filter((_,i)=>i%2)]
 })
 const host=(guide,title,text,at)=>add('presenter','Szarvasvadászat',title,text,[],8,'antlers',at,
   {chapter:title,role:guide?setup?.guide:setup?.host,location:'pier'})
 host(false,'Agancsot fel!','Ma mindenki lesz vadász és szarvas is. A szarvasoknak agancs jár. A vadászoknak festék. Nekem egy száraz hely a kamera mögött.',0)
 host(true,'Két menet','Maszkot fel! Egy futam, egy lövés. A festékes mellényt lecseréljük, aztán indulhattok újra. Félidőben szerepet cseréltek.',8)
 host(false,'A festék színe','Ugyanannyi lövést kaptok. Az ellenfél szarvasa egy pontot ér. Ha a sajátotokat festitek össze, levonok egyet!',16)
 const lines=[
  ['A pataknál láttam két ágat mozogni.','Csak a saját árnyékomat próbáltam lerázni!'],
  ['Lassabban! Képtelen vagyok követni!','Az előbb még azt kiabáltad, hogy fussak!'],
  ['Hogy férsz át két fa között ekkora aganccsal?','Oldalazva. És most már tudom, miért nem hordok kalapot.'],
  ['Maradj a tisztáson, ott jó a fény!','Szerinted majd megállok egy fotóra?'],
  ['Pontosan tudom, melyik bokor mögé bújtál!','Akkor azt is tudod, hogy tele van csalánnal?'],
  ['Hallottam egy reccsenést!','Az a reggelim volt. A zsebemben maradt a pirítós.'],
  ['Azt hittem, a szarvasok csendben járnak!','Szerintem az igaziaknak nincs cipőfűzőjük.'],
  ['Látom a szalagodat!','Én meg a kamerást. Ő miért kapott terepruhát?'],
  ['Te mozgattad meg azt a páfrányt?','Ha azt mondom, hogy a szél volt, elhiszed?'],
  ['Azt mondtad, nem szeretsz futni!','Változnak az idők. Főleg ha üldöznek!'],
  ['Hé, az ott a csapatunk zászlója!','Épp ideje. Már kezdtem megszokni az erdőt.'],
  ['Hová tűnt az agancsod?','Lehajoltam. Azt egyszer sem mondták, hogy tilos.']
 ]
 const lateCalls=['Még egy kanyar!','Most merre futsz?','A bal oldalon láttam valakit!','Megvan a ritmus!','A túloldalon találkozunk!','Figyelem a patakot!',
  'Látom a lábnyomaidat!','Lassan már én is megszédülök!','Még van pár tiszta folt a mezeden!','Most már tudom, melyik a jelzésünk!','Az utolsó két lövés!','Ez az utolsó!']
 const hit=['Pont a szám közepén!','Ezt a foltot még a stégről is látják!','Mehet a mellény a mosásba.','Jó, ezt tényleg eltaláltad!','Ezt megéreztem. Kérek egy kis szünetet!']
 const miss=['A fa kap pontot helyettem?','Egy hajszálon múlt!','Ez a tuskó most a legjobb barátom.','Legalább a gomba szép színes lett!','Még tiszta a mellényem!']
 let mistake
 for(let heat=0;heat<2;heat++){
   const hunters=roles.map(r=>r[heat]),deer=roles.map(r=>r[1-heat])
   const turns=Math.max(...roles.flat().map(r=>r.length))
   const pick=(list,i)=>list[i%list.length]
   const opening=totals.slice()
   field('lineup',heat?'Szerepcsere':'A tisztáson',heat?'Most a vadászok futnak':'Vadászok és szarvasok',ids,12,heat?'slowPaint':'antlers',heat?4:24,[
     [hunters[0][0],heat?'Te adod ide az agancsot, vagy én vegyem le?':'Onnan a magaslesről az egész patakot látni!'],
     [deer[0][0],heat?'Vigyázz rá, végre belőttem a méretet!':'És innen lentről pontosan látni, merre nézel.'],
     [hunters[1][0],heat?'A másik oldalról egész más ez a pálya.':'Sípszó! Indul a menet!']
   ],{heat,hunters,deer,board:opening})
   for(let j=0;j<turns;j++)for(const k of [heat,1-heat]){
     const shooter=pick(hunters[k],j),runner=pick(deer[1-k],j),mate=pick(deer[k],j)
     const index=runs.length,zone=index%3
     const own=!heat&&j===1&&shooter===friend
     const accuracy=.51+.11*has(shooter,'versengo','okos')+.08*pursues(cast[shooter],'win')-
       .14*has(shooter,'ugyetlen')-.12*has(runner,'hiperaktiv','gymrat','kalandvagyo')+
       Math.min(.09,Math.max(-.09,bonds[shooter][mate]*.014))
     const points=own?-1:Number(rng.chance(accuracy))
     const target=own?mate:runner
     const before=totals.slice()
     totals[k]+=points
     stats[shooter].shots++
     stats[shooter][own?'own':points?'hits':'misses']++
     if(points)stats[target].marks++
     if(points!==1)stats[runner].dodges++
     const run={heat,index,zone,k,shooter,runner,mate,target,points,before,after:totals.slice()}
     runs.push(run)
     const [call,answer]=lines[index%lines.length]
     const late=index-lines.length
     const reply=own?'Két koppantás! Azt hittem, most kell előjönnöm!':
       index<lines.length?answer:(points?hit:miss)[late%5]
     const exchange=[[shooter,own?'Hallottam valamit. Ott, a fa mellett!':index<lines.length?call:
       lateCalls[late]],[target,reply]]
     field('run',['Patakpart','Farakás','Magasles'][zone],name(shooter)+' · '+name(runner),
        [shooter,runner,mate],8,heat?'chaseB':'chaseA',(j*2+Number(k!==heat))*8,exchange,{run,heat,team:k})
     if(own){
       mistake=run
       field('replay','Lassítás','Két koppantás',[shooter,runner,mate],4,'slowPaint',0,[],
         {run,heat,team:k})
       booth(keeper,friend,'Megnéztem a foltot. Ez a mi festékünk! Amikor előjöttem, pont rám nézett.',1)
     }
   }
 }
 const reps=groups.map(g=>g.slice().sort((a,b)=>stats[b].hits-stats[a].hits)[0])
 let duel=null
 if(totals[0]===totals[1]){
   const rings=reps.map(id=>6+rng.int(4)+Number(has(id,'versengo')))
   if(rings[0]===rings[1])rings[rng.int(2)]--
   duel={reps,rings}
   field('duel','Holtverseny','Céltáblák · a nagyobb körérték nyer',reps,8,'ribbons',0,
     [[reps[0],'Egyetlen lövés a táblára. Csak a közepét nézem.'],[reps[1],'Melyik folt van közelebb a közepéhez?']],{board:totals.slice(),duel})
 }
 const winner=Number(duel?duel.rings[1]>duel.rings[0]:totals[1]>totals[0]),loser=1-winner
 const summary=totals.join(' : ')+(duel?' · Céllövészet '+duel.rings.join(' : '):' · Két menet után')
 field('result','Védettség',teams[winner],groups[winner],8,'ribbons',8,[],{team:winner,text:summary,chapter:'A szarvasvadászat győztese'})
 const tired=groups[loser].slice().sort((a,b)=>stats[b].marks-stats[a].marks)[0]
 const helper=groups[loser].find(i=>i!==tired)
 for(const id of ids){
   const p=stats[id]
   scores[id]=Math.min(98,Math.max(4,45+29*(p.hits-p.own)/p.shots+6*p.dodges-4*p.marks-12*(id===tired)))
 }
 chat('pier','Stég · 16:20','A folt a mellényen',keeper,friend,
    'Nézd meg ezt a foltot! Te koppantottál, aztán te találtál el!',
    'Nem én kopogtam. Fölöttünk ült egy harkály. Esküszöm, csak akkor láttalak meg, amikor már késő volt.',16,-7,'ribbons')
 booth(friend,keeper,'Hallottam azt a két koppanást. Egy pillanatig azt hittem, hogy hátulról szólt. A felvételt visszanézném.',2)
 field('proof','Fenyves · 17:00','A harmadik szemtanú',[friend,keeper],8,'ribbons',40,[
    [friend,'Várj! Nézz fel a törzsre! Ugyanaz a két koppanás.'],
    [keeper,'Hát tényleg ő volt. Azért holnaptól inkább fütyüljünk, jó?']
 ],{text:'A páros visszatér a fenyőhöz, hogy kiderítse, ki adta a jelet.',board:totals.slice(),heat:1,team:team(friend),event:trust(keeper,friend,'A harkály nyomában',2)})
 chat('cabin','Faház · 18:50','Az utolsó tiszta póló',tired,helper,
    'Egész nap futottam. Még ahhoz sincs erőm, hogy lemenjek vacsorázni.',
    'Hoztam szendvicset. A többiek már a szavazásról beszélnek, de én még emlékszem, mennyit futottál.',28,4,'ribbons')
 booth(helper,tired,'Most mindenki a pontokat számolja. Én azt is nézem, kire számíthatok holnap.',3)
 return {shots,events,groups,roles,runs,stats,totals,winner,loser,duel,keeper,friend,tired,mistake}
}

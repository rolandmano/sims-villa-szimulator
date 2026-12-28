// Episode 6. The same routes and arrival times drive the race, the journal and the vote.
function forestEpisode({groups,cast,teams,setup,bonds,previous,rng,scores}){
 const shots=[],events=[],ids=groups.flat(),name=i=>cast[i].name
 const team=i=>Number(groups[1].includes(i))
 const has=(id,...traits)=>cast[id].traits.some(x=>traits.includes(x))
 const bond=(a,b)=>bonds[a][b]+bonds[b][a]
 const add=(kind,label,headline,text,people,seconds,music,offset,data={})=>
   shots.push({kind,label,headline,text,people,seconds,music,offset,...data})
 const scene=(trail,label,title,text,people,seconds,music,offset,data={})=>
   add('forest',label,title,text,people,seconds,music,offset,{trail,chapter:title,...data})
 function change(a,b,title,value){
   value=conversationValue(cast,a,b,value)
   const previous=bonds[a][b]
   bonds[a][b]+=value;bonds[b][a]+=value
   const e={title,a,b,previous,value,after:bonds[a][b]}
   events.push(e)
   return e
 }
 function talk(label,story,location,a,b,text,reply,at,v){
   const opt={location,story,team:team(a)}
   add('dialogue',label,name(a),text,[a,b],6,'packs',at,opt)
   add('dialogue',label,name(b),reply,[b,a],6,'packs',at+6,{...opt,reverse:true,event:change(a,b,story,v)})
 }
 const booth=(i,subject,text,take)=>add('confession','Vallomásfülke',name(i),text,[i],7,'booth',take%4*8,{take,subject,team:team(i)})
 const {out,talent}=previous
 const buddy=previous.shots.find(s=>s.ritual==='friend').people[0]
 const mate=previous.voters.find(i=>i!==buddy&&i!==out&&i!==talent.comic)||previous.after.find(i=>team(i)===team(buddy)&&i!==buddy)
 const vote=previous.result.rounds[0].some(([i,j])=>i===mate&&j===out)
 scene('title','06   /   Hetedik nap','Éjszaka az erdőben','A Bagoly-völgy · 07:15',[],6,'packs',0)
 talk('Faház · 07:30','Az utolsó autogram','cabin',buddy,mate,
   'Tegnap este mindenki aláírta a műsorlapot. '+name(out)+' a saját nevét hagyta utoljára. Most vettem észre, hogy az enyémre is írt.',
   vote?'Én rá szavaztam. Ezt még azelőtt szerettem volna elmondani, hogy megint egymásra lennénk utalva.':'Olvasd el a hátulját! Azt írta, ha eltévedünk, csak kövessük a konyhából jövő szagot.',6,vote?-3:2)
 const subject=talent.source===out?buddy:talent.source
 const witness=talent.comic===out||talent.comic===subject?ids.find(i=>team(i)===team(subject)&&i!==subject):talent.comic
 booth(subject,witness,talent.source===out?'Tegnap mindenki nevetett az első soron. Ma már egy üres szék van ott. Én ezt nem tudom ilyen gyorsan elfelejteni.':
   talent.comic===out?'Még mindig haragszom azért a poénért. De amikor elindult a hajó, akkor is odamentem a stégre.':
   talent.sorry?'Bocsánatot kért a tegnapi poénért. Ma kiderül, hogy az erdőben is számíthatok-e rá.':'Azt hitte, reggelre elfelejtem, hogy kibeszélt a színpadon. Ma másra bízom a térképet.',1)
 const side=rng.int(2),rival=1-side
 const teamsData=groups.map((g,k)=>{
   const pool=rng.shuffle(g)
   const nav=id=>Number(pursues(cast[id],'team'))+Number(has(id,'okos','strategiaz','gondoskodo'))*3+Number(!has(id,'ugyetlen'))+rng.int(5)
   const guide=pool.map(id=>({id,skill:nav(id)})).sort((a,b)=>b.skill-a.skill)[0]
   const crew=pool.filter(i=>i!==guide.id)
   const a=crew[0],b=crew.slice(1).sort((i,j)=>bond(a,j)-bond(a,i))[0]
   const helper=crew.filter(i=>i!==a&&i!==b).sort((i,j)=>bond(a,j)-bond(a,i))[0]
   return {side:k,guide:guide.id,skill:guide.skill,pair:[a,b],helper}
 })
 const lost=teamsData[side],other=teamsData[rival]
 const [a,b]=lost.pair,[c,d]=other.pair,lead=lost.guide,scout=other.guide
 talk('Ebédlő · 09:00','Két fél térkép','mess',a,b,
   'Félbehajtottam a térképet, hogy beférjen a zsebembe. Aztán a lekvár miatt kettészakadt.',
   'Akkor enyém az északi fele, tiéd a déli. Egy lépést sem teszünk egymás nélkül!',18,3)
 talk('Stég · 12:45','A csapat vége','pier',c,scout,
   'A hátizsákom majdnem akkora, mint én. Ha a hídnál leszakadok, ugye megvártok?',
   'Megvárlak. De miért van a zsákodban egy egész serpenyő? A fogantyúja kilóg a cipzár mellett.',30,2)
 const rescue=rng.chance(Math.max(.19,Math.min(.91,.53+.034*bond(lead,a)+(has(lead,'gondoskodo','huseges')?.2:0))))
 const detour=rng.chance(.38+.035*other.skill)
 const together=change(a,lead,'A keresés',rescue?5:-6)
 const second=change(b,lead,'A második lámpa',rescue?3:-4)
 const bridge=change(c,scout,'A kidőlt híd',detour?3:-2)
 const ally=rescue?lead:lost.helper
 const alliance=!rescue&&change(a,ally,'Új szövetség',5)
 const guide=(id,text,title,at)=>add('presenter','Erdei próba',title,text,[],8,'mapTrack',at,{role:id,location:'pier',chapter:title})
 guide(setup?.host,'Három jelzés vár mindkét ösvényen. Éjjel a Bagoly-völgyben alszotok, hajnalban verseny vissza! Én itt őrzöm az ágyamat.','Három jel az erdőben',0)
 guide(setup?.guide,'A cél a reggelizőasztal. Az órát csak az utolsó csapattag állítja meg. Ha egyvalaki is hiányzik, tovább ketyeg!','Mindenki számít',8)
 scene('map','Útvonal · 16:00','A piros fenyő','Két ösvény indul a partról. A völgyben találkoznak.',[lead,scout],8,'mapTrack',16,{leg:0})
 // Four seconds per exchange. The cast and the route come from the simulated race.
 function trek(trail,label,title,text,offset,lines,style='night'){
   scene(trail,label,title,text,ids,4*lines.length,'bivouac',offset,{style,expedition:trail,lines})
 }
 trek('hike','Fenyves · 16:25','Bakancsot fel!','A két csapat a piros jelzésig együtt túrázik.',0,[
   [lead,'A piros fenyőig együtt megyünk! Hátul is hallotok?'],
   [scout,'Csak a serpenyőt hallom. Minden lépésnél a kulacsomnak ütődik.'],
   [c,'Legalább tudjátok, merre vagyok, ha eltűnnék.'],
   [lead,'Ott a jel a fán! A kanyarnál nézzetek hátra, megvan-e a párotok!']
 ],'sun')
 function line(place,story,who,friend,text,music,at,style,data={}){
   scene('talk',place,name(who),text,[who,friend],6,music,at,{team:team(who),style,chapter:story+' · '+name(who),...data})
 }
 line('Fenyves · 17:12','A jelzés',a,b,'Ott a törzsön a piros festék! Várj csak… ez pont olyan színű, mint a lekvár a kezeden.','mapTrack',24,'sun',{expedition:'fork'})
 line('Fenyves · 17:13','A jelzés',b,a,'A többiek már a kanyarban vannak. Vágjunk át a tisztáson, a térképemen ott egy szaggatott vonal!','mapTrack',30,'sun',{expedition:'fork'})
 scene('map','Elágazás · 17:18','Két pont leszakad',name(a)+' és '+name(b)+' letér a jelzett útról.',[a,b],8,'mapTrack',36,{leg:1})
 scene('bridge','A patak · 18:20','A híd közepe eltűnt','A víz elmosta a középső pallókat.',[scout,c,d],8,'mapTrack',44,{team:rival,style:'storm'})
 line('Partoldal · 18:23','A kerülő',scout,c,detour?'Senki nem marad itt. Felmegyünk együtt a régi malomhoz, ott még áll a kőhíd.':'A malom túl messze van. Itt várunk a parton, amíg a táborvezető átvisz minket a csónakkal.','rain',0,'storm')
 line('Partoldal · 18:24','A kerülő',c,scout,detour?'Add a kezed! Fentről már látom a malom tetejét. A serpenyőt pedig felakasztom a zsákodra.':'Azt mondtad, megvársz. De miért csak most szólsz a csónakért? Már fél órája ázik mindenünk!','rain',6,'storm',{event:bridge})
 scene('owl','Sötétedés · 19:42','Két sárga szem','Valami megmozdul az ágak között.',[a,b],6,'rain',12,{style:'storm'})
 line('A szurdok · 19:43','A nesz',a,b,'Kapcsold vissza a lámpát! Azt a két szemet az előbb még sokkal messzebb láttam.','rain',18,'storm')
 line('A szurdok · 19:44','A nesz',b,a,'Ez egy bagoly. És alatta ott a völgy táblája! A hátoldalán állunk. Rossz irányból jöttünk.','rain',24,'storm')
 line('Kilátó · 20:05','Létszámellenőrzés',lost.helper,lead,'Kétszer számoltam meg a hátizsákokat. Kettő hiányzik. Nézd, két lámpa villog a túloldalon!','rain',30,'night')
 line('Kilátó · 20:06','Visszafordulunk?',lead,lost.helper,rescue?'Visszamegyünk a piros jelzésig. Fogd a másik lámpát, villants kettőt, hogy lássák, merre induljanak!':'Látom a harmadik jelet, továbbmegyünk a sátorhoz. A völgyből őket is idevezeti az ösvény.','rain',36,'night',{event:together,otherEvents:[second]})
 scene('map','A keresés · 20:15',rescue?'Fény a túloldalon':'Egyre távolabb',rescue?'A csapat visszafordul a két lemaradóért.':'A két barát a szerpentinen keresi a völgyet.',[lead,a,b],10,'rain',42,{leg:2})
 trek('camp','Bagoly-völgy · 22:30','A tisztáson','Mindkét csapat elérte a sátorhelyet.',16,[
   [a,rescue?'Köszi, hogy visszajöttetek! A végén már a saját lábnyomainkat követtük.':'Megvagyunk! Még egy kanyar, és a hegy másik oldalán alszunk.'],
   [scout,detour?'A malomtól idáig én cipeltem a sátrat. Ki segít kibontani?':'A csónakból a sátor is vizesen került ki. Terítsük szét!']
 ])
 trek('pitch','Sátorhely · 22:34','Feszítsd ki!','A csapatok kibontják a ponyvákat és felállítják a sátrakat.',24,[
   [lost.helper,'Ti fogjátok a két sarkát, én összerakom a rudakat!'],
   [d,'Várjatok! Ha ez itt az ajtó, akkor miért van alul?'],
   [scout,'Fordítsuk meg! Egy, kettő… most emeld!'],
   [a,'Hé, az a madzag a cipőfűzőm! A sátorzsinór a másik.'],
   [lost.helper,'Kész az utolsó cövek is. Na, most jöhet a szél!']
 ])
 trek('kindle','Tűzrakóhely · 22:41','Az első szikra','A száraz kéregből és a gallyakból végre tüzet raknak.',44,[
   [b,'Az összes ág csuromvíz. Ebből legfeljebb gőz lesz.'],
   [c,'A kéreg alatt száraz a fa. Nézd, hoztam egy marékkal!'],
   [b,'Egy szikra… még egy… most takarjátok el a széltől!'],
   [c,'Ég! Aki először rárakja a vizes zokniját, az kinn alszik.']
 ])
 line('A sátornál · 22:48','Az ígéret',a,ally,rescue?'Amikor megláttam a két villanást, végre elhittem, hogy észrevettétek, hogy eltűntünk.':'Láttam, hogy a többiekkel továbbmentetek. Miért hagytál mégis egy égő lámpát a kanyarban?','owls',8,'night',{expedition:'promise'})
 line('A sátornál · 22:49','Az ígéret',ally,a,rescue?'Amikor visszavillantottatok, majdnem elejtettem a lámpát. Innentől kettesével számolunk a rajtnál.':'Mert én visszamentem volna. Holnap a cél előtt megvárlak benneteket. Mostantól együtt szavazunk?','owls',14,'night',{expedition:'promise',event:alliance||undefined})
 booth(a,lead,rescue?'Lehet, hogy a keresés miatt pihentünk kevesebbet. De ha szavazni kell, ezt a két villanást is észben tartom.':'A csapatvezető ránk se nézett a sátornál. Most már tudom, kivel akarok együtt maradni.',2)
 trek('watch','Éjjeli őrség · 02:13','Mi zörög odakint?','Valami felébreszti az őrséget a parázs mellett.',60,[
   [d,'Pszt! Hallottad? Valami kapar a sátor mögött.'],
   [b,'Két sárga szem… Te jó ég, már megint ő az!'],
   [d,'Ez a bagoly végig követett titeket a szurdoktól?'],
   [b,'Ha reggel is itt lesz, ő viszi a serpenyőt.']
 ])
 scene('camp','A nyolcadik nap · 05:35','Ködfüggöny','Tíz perc az indulásig. A tábor a ködben ébred.',ids,6,'owls',20,{style:'morning',expedition:'pack',lines:[[lead,'Ébresztő! A tűz kialudt. Sátrakat össze, tíz perc múlva rajt!'],[scout,'Zsákok a hátra!']]})
 line('A tisztás · 05:40','Rajt előtt',d,c,detour?'A kerülőtől még mindig sajog a lábam. Kérlek, a lejtőn ne hagyj le!':'A csónakban annyira átfáztam, hogy most kifejezetten várom a futást.','owls',26,'morning',{expedition:'ready'})
 scene('map','Visszaút · 05:45','Indul az óra','A völgytől a reggelizőasztalig az utolsó ember ideje számít.',[lead,scout],10,'owls',32,{leg:3})
 // Seconds since the simultaneous 05:45 start. The overnight decisions affect fatigue.
 const used=new Set()
 const rows=teamsData.flatMap(({side:k,skill,pair,guide},i)=>{
   const pace=1350+rng.int(400)-skill*31+(i===side?(rescue?142:0):(detour?162:88))
   return groups[k].map(id=>{
     const handicap=i===side?(rescue?96:491):(detour?142:339)
     const delay=pair.includes(id)?handicap:id===ally&&!rescue?429:id===guide&&rescue&&i===side?82:0
     let seconds=pace+delay+rng.int(308)-(has(id,'gymrat','hiperaktiv','versengo')?78:0)+(has(id,'letargikus','ugyetlen')?62:0)
     while(used.has(seconds))seconds++
     used.add(seconds)
     return {id,team:k,seconds}
   })
 }).sort((a,b)=>a.seconds-b.seconds)
 if(!rescue){
   const helper=rows.find(r=>r.id===ally)
   helper.seconds=Math.max(helper.seconds,...rows.filter(r=>lost.pair.includes(r.id)).map(r=>r.seconds+1))
   while(rows.some(r=>r!==helper&&r.seconds===helper.seconds))helper.seconds++
   rows.sort((a,b)=>a.seconds-b.seconds)
 }
 const finish=groups.map((_,k)=>rows.findLast(r=>r.team===k))
 const loser=rows.at(-1).team,winner=1-loser,last=rows.at(-1).id
 const format=v=>Math.floor(v/60)+':'+String(v%60).padStart(2,'0')
 scene('table','A tábor · 06:00','Tizennyolc teríték','Az első bögre még érintetlen. A célbíró a fák közé figyel.',[],6,'owls',42,{style:'morning'})
 scene('finish','Célvonal','A befutó','A stég melletti ösvény',rows.map(r=>r.id),36,'trailRace',0,{rows,style:'morning'})
 scene('replay','Visszajátszás · A cél előtt','Az utolsó üres hely',name(last)+' még úton van.',rows.map(r=>r.id),8,'mist',0,{style:'morning',team:loser})
 const gap=finish[loser].seconds-finish[winner].seconds
 scene('result','Védettség · Erdei próba',teams[winner],format(finish[winner].seconds)+'  –  '+format(finish[loser].seconds)+'   ·   Előny '+format(gap),[finish[winner].id,teamsData[winner].guide].filter((v,j,g)=>g.indexOf(v)===j),7,'mist',8,{team:winner,style:'morning',chapter:'Védettség · Végeredmény'})
 const critic=rows.find(r=>r.team===loser).id
 booth(last,critic,!rescue&&last===ally?'Megígértem, hogy velük jövök be. Amikor elengedtem őket magam előtt, pontosan tudtam, ki lesz az utolsó.':'Ahogy kiértem az erdőből, már mindenki az asztalnál volt. Senki nem nyúlt a reggelihez. Csak engem néztek.',3)
 talk('Ebédlő · 07:10','Az utolsó szék','mess',critic,last,'Az első beérkező én voltam a csapatból. Végig azt a széket néztem, amit neked hagytunk. Mi történt?',
   !rescue&&last===ally?'Egy ígéretet tartottam be. Ketten maradtak mögöttem, és volt, aki tegnap este már egyszer otthagyta őket.':'A lejtőn már hallottam, hogy kiabáltok. Minél hangosabban szurkoltatok, annál nehezebb lett a zsák.',42,!rescue&&last===ally?2:-2)
 for(const [j,r] of rows.entries()){
   scores[r.id]=80-j*3+(r.id===lead?(rescue?12:-24):0)+(r.id===ally&&!rescue?13:0)
 }
 return {shots,events,groups,teamsData,rows,finish,gap,side,rescue,detour,ally,winner,loser,missing:out}
}

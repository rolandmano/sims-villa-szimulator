// The menu is fictional. Each entry describes one illustrated prop and its cues.
const banquetMenu=[
 ['Mocsárkocsonya','Zöld zselé, benne egy egész uborka.','A tányér már megállt. Ez még mindig integet.','Ha integet, illik visszaintegetni.','A zöld részt hagyd a végére!','Az egész zöld!','#a7df44'],
 ['Hagymás fagylalt','Három gombóc lilahagyma. Tölcsérben.','Kérhetem inkább pohárban? Fedővel?','Én már a második sorban is könnyezek.','Legalább hideg!','A leheletemtől kiolvad a tó.','#d395ec'],
 ['Szardíniás fánk','A lekvárt ma halra cseréltük.','Az a farok a díszítés része, ugye?','Még mindig jobb, mint ha rám nézne.','Csak a porcukorra gondolj!','A porcukor só volt.','#ff9aa1'],
 ['Tintahalas torony','A palacsinták közül nyolc kar lóg ki.','Én kettőt számoltam. A többi hol van?','Ne emeld fel a legfelsőt!','Csak ne nézz alá!','Legközelebb én sütöm a palacsintát.','#ff9953'],
 ['Zoknileves','Füstölt zokni, egy párból két adag.','Várj! Ezt a csíkot én valahonnan ismerem.','Tegnap még a szárítókötélen volt!','A csipeszt azért vedd ki!','Most már értem, miért hiányzik a párja.','#aed754'],
 ['Kék sajttorta','Ez a sajt már a stég avatásán is ott volt.','Azért kék, mert fázik?','Szerintem saját irányítószáma van.','Az orrodon át semmiképp!','Valaki nyisson ablakot! Az összeset!','#92ddd4'],
 ['Chilis habcsók','Cseresznye helyett csípős meglepetés.','A piros vége éppen füstöl.','A Séf miért hozott poroltót?','Ott a víz, melletted!','Még a fülem is lángol!','#ff6041'],
 ['Gilisztapuding','Kakaó, föld és egy kis kertészet.','Nekem a puding szokott remegni. Most én is.','Azt hiszem, versenyt futnak a tálban.','Futás, mielőtt elszökik!','A kertet ezek után te ásod fel.','#d17752'],
 ['Heringes menyegző','Háromemeletes torta füstölt heringgel.','Én ezt a házasságot ellenzem.','A hal már felöltözött az esküvőre.','Az utolsó falat a hétvégéért!','Nálam többé nem lesz torta a szülinapomon.','#ffc4ac'],
 ['A Séf turmixa','Döntetlen! A kilenc maradék egy pohárban.','Felismerem a zokni csíkját.','Ha becsukom a szemem, csak a motort hallom.','Már csak egy korty!','Most egy évig csak vizet kérek.','#98c746']
]
function banquetEpisode({active,cast,setup,bonds,previous,rng}){
 const shots=[],rounds=[],totals=[0,0],tables=['Paprika','Menta']
 const ids=rng.shuffle(active.slice()),groups=[ids.slice(0,5),ids.slice(5)]
 const name=i=>cast[i].name
 const has=(i,...tags)=>cast[i].traits.some(tag=>tags.includes(tag))
 const closest=(i,list)=>list.filter(j=>i!==j).sort((a,b)=>bonds[i][b]-bonds[i][a])[0]
 function bond(a,b,title,v){
   const previous=bonds[a][b],value=conversationValue(cast,a,b,v)
   bonds[a][b]+=value;bonds[b][a]+=value
   return {a,b,title,value,previous,after:bonds[a][b]}
 }
 function shot(kind,label,headline,text,people,seconds,music,offset,props={}){
   shots.push({kind,label,headline,text,people,seconds,music,offset,...props})
 }
 function chat(location,label,story,a,b,line,reply,at,v){
   const scene={location,team:previous.extreme.groups.findIndex(group=>group.includes(a)),story}
   shot('dialogue',label,name(a),line,[a,b],6,'napkins',at,{...scene,chapter:story})
   shot('dialogue',label,name(b),reply,[b,a],6,'napkins',at+6,{...scene,reverse:true,event:bond(a,b,story,v)})
 }
 function booth(id,subject,text,take){
   shot('confession','Vallomásfülke',name(id),text,[id],8,'booth',take*8,{take,subject})
 }
 const pair=previous.extreme.knot.pair.filter(i=>active.includes(i))
 const [a,b=closest(a,ids)]=pair
 const [c,d,e,f]=ids.filter(i=>i!==a&&i!==b)
 chat('pier','Stég · 06:40','A megmaradt csomó',a,b,
   pair.length===1?name(previous.out)+' ezt a csomót kereste volna velem. Tessék, itt van a kötél végén.':'Nézd, a Séf a kötélen hagyta a csomónkat. A két zászló meg sehol.',
   pair.length===1?'Hagyd ott. Ha egyszer visszajön, megmutathatod neki.':'Mi ketten azért még egy csapat vagyunk, ugye?',0,4)
 chat('cabin','Faház · 07:10','Szabad a hely?',c,d,
   'Tegnap még átkiabáltál, hogy halkabban. Most ideülnél mellém?',
   'Ma mindenki azt kérdezi, kire szavazok. Itt legalább a horkolás a baj.',12,2)
 chat('mess','Ebédlő · 07:50','Tíz üres tányér',e,f,
   'Megnéztem az étlapot. A reggeli helyén csak annyi áll, hogy sok szerencsét.',
   'Akkor azért volt a Séfnél kilenc fedő meg egy akkora turmixgép, mint a csónakmotor!',24,2)
 booth(f,e,'Míg a többiek a neveket keresték az asztalon, én az ajtóhoz legközelebbi széket néztem ki.',0)
 chat('pier','Stég · 08:15','A fahéjszínű boríték',e,f,
   'Öt jegyet láttam Chrisnél. Ha én nyerek, átadom neked az enyémet.',
   'Ezt úgy mondod, hogy még azt sem tudod, hová szól. Kérdezz meg újra, ha kiderült!',36,3)
 function announce(chef,headline,text,offset){
   shot('presenter','A Séf menüje',headline,text,[],8,'silverware',offset,
     {role:chef?setup?.guide:setup?.host,location:'pier',chapter:headline})
 }
 announce(false,'Ma senki sem esik ki','A zászlók lekerültek. Ma öt hétvégi belépőért játszotok a tóparti fürdőbe. A többiek itthon maradnak. Velem!',0)
 announce(true,'Kilenc fogás','Kilenc párbaj, két tányér. Aki előbb befejezi az adagot, pontot szerez az asztalának. Ha mindketten feladjátok, nincs pont.',8)
 shot('feast','Sorsolás','Két új asztal','A szalvéták színe dönti el, ki melyik asztalhoz ül.',ids,8,'silverware',16,
   {course:'seating',chapter:'Helyfoglalás',lines:[['host','A piros szalvéta a Paprikáé, a zöld a Mentáé. Csak ma ültök így!'],['guide','Ha döntetlen lesz, előveszem a turmixgépet.']]})
 const fatigue=cast.map(()=>0)
 const order=groups.map(g=>g.concat(rng.shuffle(g)))
 function round(index){
   const duel=index===9
   const [title,intro,line,retort,call,after,color]=banquetMenu[index]
   const pair=groups.map((g,k)=>{
     const id=order[k][index],friend=closest(id,g)
     const support=bonds[id][friend]>=3||has(friend,'gondoskodo','onzetlen')
     const nerve=Number(has(id,'kalandvagyo','versengo','laza'))+pursues(cast[id],'bold')+Number(support)
     const queasy=has(id,'diva','dramai')||fatigue[id]>1
     const pass=duel||!rng.chance(.18+.02*index+.11*queasy-.064*nerve)
     const time=Math.max(31,Math.min(79,45+rng.int(24)+fatigue[id]*5-nerve*4+Number(queasy)*4))
     fatigue[id]+=pass?1:2
     return {id,friend,pass,time,support}
   })
   const [left,right]=pair
   if(left.time===right.time)right.time+=right.time===79?-1:1
   const point=left.pass&&right.pass?Number(right.time<left.time):left.pass?0:right.pass?1:null
   const before=totals.slice()
   if(point!=null)totals[point]++
   const r={index,title,color,pair,point,before,after:totals.slice(),duel}
   rounds.push(r)
   const lead=index%2,other=1-lead,taster=pair[lead],opp=pair[other]
   const lines=[['guide',intro],[taster.id,line],[opp.id,retort],[taster.friend,call],[opp.id,after]]
   const event=bond(taster.id,taster.friend,taster.pass?'Biztatás az asztalnál':'Egy pohár víz',taster.support?3:1)
   shot('feast',duel?'Ráadás':(index+1)+'. fogás',title,name(left.id)+' és '+name(right.id)+' kóstol.',
     [left.id,right.id,left.friend,right.friend],20,duel?'blender':['jelly','sticky','dessert'][Math.floor(index/3)],duel?0:index%3*20,
     {course:'taste',chapter:title,plate:r,lines,event})
   if(index===2)booth(taster.id,taster.friend,taster.pass?'A fánk után rám mosolygott. Nem tudom, nekem szólt-e, vagy annak, hogy már túl vagyunk rajta.':'Kitoltam a tányért. Ő meg egy szó nélkül odatolta a vizet. Ezt nem felejtem el.',1)
   if(index===5)booth(opp.id,taster.id,'A sajt fölött egymásra néztünk. Egy pillanatig mindketten pontosan ugyanott akartunk lenni. Bárhol máshol.',2)
 }
 for(let i=0;i<9;i++)round(i)
 const tie=totals[0]===totals[1]
 if(tie)round(9)
 const winner=Number(totals[1]>totals[0]),winners=groups[winner],camp=groups[1-winner]
 const [x,y]=winners
 const planner=camp.find(i=>pursues(cast[i],'plan'))??camp[0]
 // Recruit someone with a genuine connection to the other table.
 const access=id=>Math.max(...winners.map(peer=>bonds[id][peer]))
 const ally=camp.filter(i=>i!==planner).sort((a,b)=>access(b)-access(a))[0]
 const pact=bonds[ally][planner]+(has(ally,'huseges','strategiaz')?4:0)>=3
 shot('feast','Jutalom','Öt jegy a fürdőbe','A két asztal utoljára együtt várja Chris döntését.',ids,12,'spaPass',0,
   {course:'prize',chapter:'Kié az öt jegy?',winner,totals,lines:[['host','A hétvégét a tóparti fürdőben tölti…'],
     ['host','A '+tables[winner]+'! '+totals[winner]+' ponttal tiétek mind az öt belépő!'],
     [winners[0],'Ugye a svédasztalhoz már másik szakács jár?']]})
 shot('feast','Szombat · 17:20','Ugyanabban az órában','A fürdő teraszán és a tábortűz mellett két egészen más beszélgetés indul.',
   [...winners,...camp],24,'twoTables',0,{course:'split',chapter:'Két part, két terv',lines:[
     [x,'Öt törölköző. Öt napágy. Egyetlen turmixgép sincs!'],
     [planner,'Öten vagyunk itthon. Egy ember kell még a túlpartról, és mi döntünk.'],
     [y,'Azt nézd, már megint összeültek a tűznél.'],
     [ally,'És ha azt mondja, hogy igen, honnan tudjuk, hogy nem ígérte meg másnak is?'],
     [x,'Holnap mindenképp beszéljünk velük. Ma viszont kérek egy rendes fagyit.'],
     [ally,pact?'Rendben, én beszélek velük. De együtt megyünk oda.':'Ezt nélkülem intézd. Ma már elég volt abból, hogy más választ helyettem.']
   ],event:bond(planner,ally,'A hatodik szavazat',pact?5:-4)})
 booth(planner,ally,pact?'Ketten már megegyeztünk. A másik háromnak még nem szóltunk. Ennyit arról, hogy öten egyetértünk.':'Azt hittem, a neheze az lesz, hogy találjunk egy hatodik embert. Úgy látszik, már a másodiknál elakadtam.',3)
 shot('feast','Stég · 23:58','Két gazdátlan bőrönd','Ma senki sem ment haza. Akkor kinek a csomagjait tette ki a hajó?',[],14,'cases',0,
   {course:'bags',chapter:'Éjféli szállítmány',lines:[['host','Tíz táborozó. Tíz ágy. És most befutott még egy hajó.'],['host','A címkéket? Azokat majd reggel mutatom meg.']]})
 return {shots,groups,tables,rounds,totals,winner,winners,camp,tie,planner,ally,pact}
}

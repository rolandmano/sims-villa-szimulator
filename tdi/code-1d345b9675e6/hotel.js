// The last departure matters for a returnee. A previous elimination vote weighs
// against the candidate, without changing the relationship ledger on replay.
function sentHome(shows,voter,candidate){
 const exit=shows.findLast(sh=>sh.out===voter)
 return exit?.result?.rounds.some(round=>round.some(([a,b])=>a===candidate&&b===voter))||false
}
function hotelEpisode({shows,before,voters,result,cast,bonds,rng}){
 const shots=[],name=id=>cast[id].name,latest=shows.at(-1).out
 const exitOf=id=>shows.findLast(sh=>sh.out===id)
 const cue=(hotelCut,title,text,people,music,offset,lines,extra={})=>{
   shots.push({kind:'hotel',hotelCut,label:title,chapter:title,headline:title,text,people,music,offset,
     lines,seconds:4*lines.length,...extra})
 }
 const guests=rng.shuffle(voters.filter(i=>i!==latest))
 const [a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p]=guests
 const groups=[guests.slice(0,6),guests.slice(6,11),guests.slice(11).concat(latest)]
 cue('landing','A másik kikötő','A tegnapi kiesőt ismerős arcok várják a tavon túl.',[latest,a,b],'hotelPier',0,[
   [a,'Hé! Itt vagyunk! A piros napernyőnél!'],
   [latest,'Ez itt a kiesők szállása? Azt hittem, a hajó egy buszmegállóig visz.'],
   [b,'Az első tíz percben én is a buszt kerestem. Aztán megláttam a medencét.'],
   [latest,'Akkor ezt a szalagot most már tényleg elteszem. Hol a szobám?']])
 cue('pool','Medencepart · 10:15','A reggeli békét egy furcsa küldemény zavarja meg.',groups[0],'hotelPool',0,[
   [c,'Valaki szóljon, ha ebéd van. A mai tervem ennyi.'],
   [d,'Akkor rossz hírem van. A vízben úszik egy mikrofon.'],
   [e,'A medencetisztítóé. Nyugi.'],
   [f,'És a medencetisztító mióta visel fejhallgatót?'],
   [a,'A recepciónál tizenhét boríték volt. Mindegyiken ott a sziget pecsétje.'],
   [b,'Csodás. Már a napozáshoz is ki kell töltenünk valamit.']])
 cue('bar','Reggeliző · 10:40','A svédasztal mellett újra előkerülnek a régi sérelmek.',groups[1],'hotelBar',0,[
   [g,'A szigeten egy szelet pirítóson vesztünk össze. Itt meg külön asztala van a lekvárnak.'],
   [h,'Én azt nem értem, miért van öt fénykép a pult mögött.'],
   [i,'Mutasd csak! Ők öten még versenyben vannak.'],
   [j,'Ha most odaülhetnél közéjük, kivel reggeliznél?'],
   [k,'Azzal, aki a szemembe mondaná, hogy rám szavazott.'],
   [g,'Akkor vigyél könyvet is. Hosszú lesz a reggeli.']])
 cue('game','Játékterem · 11:10','Megérkezik a tizenhetedik szobakulcs. A televízió magától bekapcsol.',groups[2],'hotelGame',0,[
   [l,'Hé, az a gól érvényes! Még pörgött a labda!'],
   [m,'Amióta kiestél, minden szabályt te találsz ki.'],
   [latest,'A recepciós azt mondta, ötkor mindenki legyen a teraszon.'],
   [n,'Mindenki? Aki egyszer visszatért, annak még mindig jár itt egy szoba?'],
   [o,'Egy kulcs, egy szoba. Aki visszajött a játékból, annak megtartottuk a régit.'],
   [p,'Pszt! Nézzétek a tévét! Az ott a mi teraszunk. Miért van ott Chris?']])
 cue('group','Tizenhét vendég','Chris és a Séf összegyűjti a kiesőket a teraszon.',voters,'hotelHosts',0,[
   ['host','Jól telt a szabadság? Akkor pont ideje, hogy megint dolgozzatok egy kicsit!'],
   ['guide','Tizenhét szobakulcsot adtam ki. Ugyanennyi szavazatot kérek vissza.'],
   ['host','Öten maradtak a táborban. Ma ti döntitek el, melyikük költözik ide. A legtöbb szavazat kiesést jelent.'],
   ['guide','Neveket csak a fülkében! Aki itt beszél, az legfeljebb a mikrofont próbálja ki.']])
 const debates=[
   'A szigeten még azt mondtam volna, hogy egy jó futam elég. Most már a többit is láttam.',
   'A kamera azt mutatja, ki ér be elsőnek. Azt ritkábban, hogy ki vár be másokat.',
   'Könnyű azt mondani a képernyő előtt, hogy én is megcsináltam volna.',
   'Azt is számoljuk bele, ki mellé ülnénk le a tűzhöz egy rossz nap után.',
   'Azért egyet ne felejtsünk el. Akit ma ideküldünk, az holnap velünk reggelizik.'
 ]
 before.forEach((id,q)=>{
   const shields=shows.filter(sh=>sh.safe.includes(id)).length
   const received=shows.reduce((sum,sh)=>sum+(sh.result?.rounds.flat().filter(([,target])=>target===id).length||0),0)
   const record=shields+' védettség · '+received+' kapott szavazat'
   const fact=shows.some(sh=>sh.returned.includes(id))?'Már egyszer visszaküzdötte magát a játékba.':[
     'Eddig '+received+' szavazatot kapott. Ma tiszta lappal indul.',
     shields?'Már volt pajzsa. A mai estére egyet sem hozhatott.':'Eddig egyszer sem kapott egyéni vagy páros védettséget.',
     'Most nem számít, kivel volt tegnap összekötve.',
     received?'Egyik korábbi voks sem számít bele a ma estébe.':'Egyetlen korábbi szavazólapon sem szerepelt a neve.',
     'Az utolsó arckép. Most már láttátok mind az öt versenyzőt.'
   ][q]
   cue('screen','A kivetítőn · '+name(id),record,[guests[q*2],guests[q*2+1],id],'hotelTV',8*q,
     [[guests[q*2],name(id)+'. '+fact],[guests[q*2+1],debates[q]]],{record})
 })
 const first=voters[0]
 // Pick the memory independently of today's sealed ballot.
 const weight=id=>Number(sentHome(shows,first,id))*1000+Math.abs(bonds[first][id])
 const target=before.slice().sort((a,b)=>weight(b)-weight(a))[0]
 const archive=exitOf(first),oldVote=sentHome(shows,first,target)
 const history=archive.ep.n+'. rész · '+archive.ep.title
 cue('tape','Az első szavazó',name(first)+' felidézi a saját búcsúját.',[first,target],'hotelTape',0,[
   ['host',name(first)+', előtted a szavazófülke. De előbb visszatekerünk egy kicsit.'],
   [first,'Ez az az este, amikor kiestem. Azt hittem, már elfelejtettem, milyen volt.'],
   [first,oldVote?name(target)+' akkor rám szavazott. A felvételen láttam először.':bonds[first][target]>=5?name(target)+' hiányzott a legjobban. Sose mondtam el neki.':name(target)+' még versenyben maradt, amikor én már a hajón ültem.']],{history,oldVote})
 const thoughts=[
   'Amikor elmentem, nem hittem volna, hogy még egyszer rajtam lesz a sor.',
   'A tévé előtt olyan könnyű volt választani. Idebent meg kétszer is elolvastam a neveket.',
   'Azt néztem, ki tud veszíteni úgy, hogy utána is jó mellé leülni.',
   'Próbálom elképzelni, kinek a hiányát éreznék meg a leginkább.',
   'Furcsa. Eddig mindig én vártam, hogy kinyissák a borítékot.',
   'A múltkor hallgattam a többiekre. Ezt a nevet én választottam.',
   'Már a medencénél eldöntöttem. Aztán a teraszon meggondoltam magam.',
   'Csak egy nevet írhatok? Jó, akkor a másik ügyet megbeszélem reggel.',
   'Nem a legjobb futamot kerestem. A legrosszabb estémre gondoltam.',
   'Ezt a szavazatot a régi csapatom biztosan nem értené.',
   'Van, akit szívesen látnék itt. De inkább hagyom, hogy tovább játsszon.',
   'Én is szerettem volna ott lenni az utolsó ötben. Ennyire azért nem.',
   'Azt ígértem magamnak, hogy nem viszem haza a haragomat. Itt hagyom ebben a dobozban.',
   'Mindig azt mondták, egy szavazat nem számít. Majd meglátjuk.',
   'A papír túl kicsi ahhoz, hogy ráírjam az indokaimat is.',
   'Az a vicces, hogy ezt a nevet a táborban sosem mertem volna leírni.',
   'Az utolsó boríték. Tessék, Séf. Most már visszakaphatom a kulcsomat?'
 ]
 const memories={
   2:'A szikla tetején se vert így a szívem. Pedig onnan valahogy le is kellett jönni.',
   3:'Az ébrenmaradásnál még csukva volt a szemem. Azóta sok mindent láttam.',
   4:'A labdát vissza lehetett dobni. Ezt a borítékot már nem.',
   5:'A színpadon a zsűri kezében volt a pontozólap. Most nálam van a ceruza.',
   6:'Egész éjszaka zörgött valami a sátrunk mellett. Most is ugyanígy zörög ez a papír.',
   7:'Azt hittem, a félelmeimet már letudtam. Most csak egy papír van előttem.',
   8:'A kenut letettem. Azt viszont, ami azon az úton történt, nem felejtem el.',
   9:'A festék kijött a ruhámból. Azt a napot mégsem tudom kitörölni.',
   10:'A Séf akkor egy egész menüt kért. Most egyetlen nevet.',
   11:'A bizalompróba óta tudom, kire hallgatnék. Most csak magamra.',
   12:'Ezt a csendet szeretem. A kiképzésen végig a sípot hallottam.',
   13:'A vízisí után azt mondtam, soha többé nem fogok így remegni. Tévedtem.',
   15:'Még mindig hallom azt a harangot. Itt is ugyanolyan van a recepción.',
   16:'Egy kulcsért bejártam a fél szigetet. Itt meg a kezembe nyomták a recepción.',
   17:'A bújócskánál jó volt elrejtőzni. Itt még a tollamnak is mikrofonja van.',
   18:'Az én sorsom a pályán dőlt el. Furcsa, hogy most én szavazhatok.',
   19:'Az éjjeli forgatás óta először örülök, hogy rám zárják az ajtót.',
   20:'A célfotómon még mosolyogtam. Öt perccel a tábortűz előtt is.',
   21:'Tegnap még össze voltunk kötve. Ide már egyedül kellett bejönnöm.'
 }
 const second=[
   'Már csak ezeket a neveket nézhetem.','A többi lapot vigye el a Séf.','Ez most sokkal nehezebb.',
   'A második borítékot is lezártam.','Most már értem, miért volt olyan csend.','Hátha most dönteni tudunk.',
   'Ígérem, nem kérek harmadik lapot.','Szeretném, ha ezúttal számítana.','A tollat én teszem vissza.',
   'A felvétel óta ezen gondolkodom.','Csak még egy pillanatot kérek.','Kész. Ezt már nem húzom át.',
   'Hallom, hogy odakint számolnak.','Négy lap van még az enyémmel együtt.','Most az egyszer nem nézek a kamerába.',
   'Már csak egy ember áll mögöttem.','Tizenhét. Most már nyithatjátok.'
 ]
 const counts=[]
 result.rounds.forEach((round,r)=>{
   const eligible=r?counts[0].leaders:before
   if(r)cue('tie','Holtverseny','Csak az élen álló nevekre lehet újra szavazni.',eligible,'hotelTie',0,[
     ['host','Álljunk meg! Többen is ugyanannyi voksot kaptak az élen.'],
     ['guide','Új lapokat hoztam. A képernyőn láthatók közül válasszatok. Mind a tizenheten.'],
     ['host','Ha megint holtverseny lesz az élen, a Séf kisorsolja, ki kapja az utolsó szobakulcsot.']])
   round.forEach(([id,to],j)=>{
     const home=exitOf(id)
     const thought=r?second[j]:thoughts[j]
     const music=r?'hotelRevote':['hotelKey','hotelInk','hotelWax'][Math.floor(j/6)]
     const title=(r?'Újraszavazás':'Titkos szavazás')+' · '+(j+1)+' / '+round.length
     const observation=sentHome(shows,id,to)?'A saját kiesésekor kapott tőle szavazatot.':bonds[id][to]<0?'Korábban feszültség volt közöttük.':'A korábbi közös játékuk alapján döntött.'
     cue('ballot',title,name(id)+' belép a szavazófülkébe.',[id],music,r?j*4:(j%6)*8,r?[[id,thought]]:[[id,memories[home.ep.n]],[id,thought]],
       {round:r,number:j+1,history:home.ep.n+'. részben esett ki',observation,seconds:r?4:8})
   })
   const order=rng.shuffle(round.map(([,to])=>to))
   const totals=eligible.map(id=>order.filter(x=>x===id).length)
   const leaders=eligible.filter((id,j)=>totals[j]===Math.max(...totals))
   counts.push({eligible,order,totals,leaders})
   cue('count',r?'Második számlálás':'A borítékok felbontása','A Séf összekeverte a lezárt borítékokat.',eligible,'hotelCount',0,[],
      {round:r,order,seconds:order.length*2})
 })
 if(result.duel.length)cue('lot','A rézkulcs','Újabb döntetlen után a Séf húz egy nevet.',result.duel,'hotelLot',0,[
   ['guide','Megint ugyanannyi voks az élen. A kulcsokat a zsákba tettem.'],
   ['host','Amelyik név előkerül, azé a tizennyolcas szoba. Séf, halljuk!'],
   ['guide',name(result.out)+' kapja a kulcsot. Indíthatjátok a hajót.']],{out:result.out})
 cue('link','Kapcsoljuk a tábort','Az öt versenyző a stégen várja az esti adást.',before,'hotelSignal',0,[
   [before[0],'Miért a stégen vagyunk? A tűznél még senki sincs.'],
   [before[1],'Ott a tévén… azok a többiek! Nekik van medencéjük?!'],
   ['host','Jó estét a szigetnek! A mai szavazásról mind az öten lemaradtatok.'],
   ['host','Tizenhét régi ismerősötök már döntött. Egyikőtökért most indul a hajó.']])
 const out=result.out,friend=before.filter(id=>id!==out).sort((a,b)=>bonds[b][out]-bonds[a][out])[0]
 const final=counts.at(-1)
 cue('announce','Az ötödik lámpás','A szállásról érkezik az eredmény.',before,'hotelName',0,[
   ['host',result.duel.length?'A sorsolás után egyetlen név maradt a kulcson.':'A legtöbb szavazatot kapta, és ezzel ötödikként végez…'],
   ['host',name(out)+'! A többiek már várnak a túlparton.'],
   [out,'Azt hittem, ha nem kell szavaznunk, ma este mind az öten itt maradunk.'],
   [friend,'Várj! Mielőtt felszállsz, csináljunk még egy képet. Mind az öten.']],{out,total:Math.max(...final.totals),lot:!!result.duel.length})
 cue('photo','Az utolsó közös kép','A stégen még egyszer összeáll az ötös.',[out,friend,...before.filter(id=>id!==out&&id!==friend)],'hotelSend',0,[
   [friend,'Gyertek közelebb! Az önkioldó már villog.'],
   [out,'Vigyázz, kilógsz a képből! Így jó.'],
   [friend,'Az egyik példány a tiéd. A másikat reggel kiteszem a faházban.'],
   [out,'Ha holnap fényt láttok a túloldalon, én villogok. Sziasztok!']],{spots:[out,friend,...before.filter(id=>id!==out&&id!==friend)].map(id=>before.indexOf(id))})
 shots.push({kind:'dock',ritual:'sail',label:'Átkelés',chapter:'Átkelés',headline:name(out),text:'Sziasztok! Még látlak benneteket!',people:[out],seconds:11,music:'farewell',offset:19,lantern:true})
 cue('welcome','A tizennyolcas szoba','A másik parton is kigyúl egy lámpás.',[out,latest,a],'hotelEnd',0,[
   [latest,'Hé! Itt vagyunk! A piros napernyőnél!'],
   [out,'Hoztam egy képet. Van itt valami, amivel felrakhatom a falra?'],
   [a,'A recepción kérj egy rajzszöget. És ha a buszt keresed… ne tedd.']])
 return {shots,counts,groups}
}

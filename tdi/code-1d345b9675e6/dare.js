// The hosts draw nine tapes from this season's nineteen eliminated Sims.
// Each row carries the ticket counts on both sides of the choice for seeking.
const dareCards=[
  {key:'Foam',title:'Zöld zuhany',goal:'bold',
   ask:'A Séf turmixgépe tegnap elromlott. A maradékot felöntöttem egy kis algával.',
   rule:'Állj a csillagon, amíg az utolsó csepp is le nem esik! Bevállalod?',
   yes:'Lehet, hogy ez most jót tesz a hajamnak.',tip:'Ne lépj ki! Még tele a vödör alja!',
   live:'Most már értem, miért nem kértek ebből reggelire.',good:'A csillagon maradtál. A fű is zöldebb lett.',bad:'A cipőd átlépte a csillag szélét.',cause:'A cipője lecsúszott a csillagról.'},
  {key:'Boot',title:'Lufitaposó',goal:'awake',
   ask:'A szálláson nem engedtek lufit fújni. Most már tudom, miért.',
   rule:'Taposs szét három festékes lufit, mielőtt megszólal a duda!',
   yes:'Ezeket a cipőket úgysem akartam hazavinni.',tip:'A türkiz elgurul! Előbb a szélét találd el!',
   live:'Ez a harmadik direkt menekül előlem!',good:'Három pukkanás. A takarítás a Séfé.',bad:'A harmadik lufi a duda után is ép maradt.',cause:'A harmadik lufi a duda után is ép maradt.'},
  {key:'Roll',title:'Hordótánc',goal:'win',
   ask:'Emlékszel a stégre? Most kivettük alólad az összes deszkát.',
   rule:'Gurítsd át a hordót a két zászló között! A lábad nem érhet földet.',
   yes:'Csak azt ne mondjátok, hogy ebben van a vacsora.',tip:'Apró lépések! Ha megállsz, továbbgurul nélküled!',
   live:'A zászlót nézem. Már kettőt látok belőle!',good:'A hordó és te is átértetek.',bad:'A cél előtt leléptél a hordóról.',cause:'A cél előtt lelépett a hordóról.'},
  {key:'Wind',title:'Hóvihar júliusban',goal:'quiet',
   ask:'A szobám légkondija három napja beragadt. Küldök egy kis ízelítőt.',
   rule:'Maradj a jégtáblán a harmadik széllökés végéig!',
   yes:'Legalább a szúnyogok nem jönnek utánam.',tip:'Fordulj egy kicsit oldalra! Jön a következő!',
   live:'A szemöldökömön jégcsap van!',good:'Mindhárom széllökést kibírtad.',bad:'Az utolsó széllökés lesodort a jégről.',cause:'Az utolsó széllökés lesodorta a jégről.'},
  {key:'Sweep',title:'Az óriásseprű',goal:'win',
   ask:'Engem a takarításnál mindig kihagytak. Most bepótoljuk.',
   rule:'Ugorj át a forgó seprűn háromszor! Minden körben gyorsul.',
   yes:'Ugrálni tudok. Az időzítés majd kiderül.',tip:'A motor hangját figyeld! Már fordul is!',
   live:'Ezt a fokozatot eddig titkoltátok!',good:'Három tiszta ugrás. Jöhet a következő kazetta!',bad:'A harmadik körben hozzáértél a seprűhöz.',cause:'A harmadik körben hozzáért a seprűhöz.'},
  {key:'Pie',title:'Hab a tortán',goal:'stage',
   ask:'A főzőpróbán hiányoltam a desszertet. Sütöttem neked egyet.',
   rule:'Kapd el arccal a repülő tortát! A kezedet ne használd!',
   yes:'A gyertyákat azért leszedted, ugye?',tip:'A cső most balra fordul. Ne a tányért nézd!',
   live:'Én még mindig csak a meggyet látom!',good:'Telitalálat. Vanília, ha valaki kérdezi.',bad:'Elhajoltál. A torta mögötted landolt.',cause:'Elhajolt a torta elől.'},
  {key:'Web',title:'Nyolclábú vendégek',goal:'bold',
   ask:'A faházban sosem mertem felnézni a plafonra. Neked most muszáj lesz.',
   rule:'Három játékpók ereszkedik le. Maradj a körben, amíg vissza nem húzom őket!',
   yes:'Játékpók. Ezt hangosan is kimondom még párszor.',tip:'Látom a damilt! A középsőnek még árcédulája is van!',
   live:'Az egyiknek több szeme van, mint itt mindenkinek együtt!',good:'A pókok felmentek, te a körben maradtál.',bad:'Kiléptél, mielőtt eltűnt az utolsó pók.',cause:'Az utolsó pók még lent volt, amikor kilépett a körből.'},
  {key:'Step',title:'Fénylépés',goal:'stage',
   ask:'A tehetségkutatón én nem kaptam ilyen fényeket. Mutasd, mit tudsz!',
   rule:'Kövesd a három felvillanó tánclapot! Csak a világító mező ér pontot.',
   yes:'Ha elrontom, mondjuk azt, hogy rögtönöztem.',tip:'Vissza középre! A következő a jobb szélső!',
   live:'Most melyik oldalról nézzük a jobbot?',good:'Mindhárom lépés ütemre ment.',bad:'A harmadik lépés sötét mezőre esett.',cause:'Az utolsó lépése sötét mezőre esett.'},
  {key:'Drop',title:'A nyikorgó padló',goal:'plan',
   ask:'Három ajtó van a lábad alatt. Kettőt mindjárt kinyitok.',
   rule:'A záron egy csillag villan fel. Jegyezd meg, és állj a biztos ajtóra!',
   yes:'Pont most hiányzik a régi nyikorgó ágyam.',tip:'A reteszt nézd, ne a lámpát fölötte!',
   live:'Hallom, ahogy kattannak a zárak!',good:'A csillagos ajtót választottad.',bad:'Kinyílt alattad a csapóajtó.',cause:'Kinyílt alatta a csapóajtó.'}
]
function dareEpisode({before,cast,bonds,previous,eliminated,rng}){
 const {shots,trust,name,add}=campScenes({before,cast,bonds})
 const order=rng.shuffle(before),[a,b,c]=order
 const [u,v]=previous.way.win.pair,w=previous.way.third.id
 const senders=[previous.out,...rng.shuffle(eliminated.filter(i=>i!==previous.out))]
 const cue=(dareCut,title,text,people,music,lines,meta={})=>
   add('dare',title,title,text,people,lines.length*4,'dare'+music,0,{chapter:title,dareCut,lines,...meta})
 cue('wake','Három ébresztő','Az utolsó hármas a faházban ébred. A negyedik ágy érintetlen.',[u,v,w],'Sun',[
   [w,'Megint arra ébredtem, hogy mindjárt rám szólnak, amiért horkolok.'],
   [u,'A másik ágyon ott maradt valami.'],
   [w,'A szalag másik fele. '+name(previous.out)+' tegnap nekem adta a csomót.'],
   [v,'Akkor azt ma vidd magaddal. A kapunál nekünk is szerencsét hozott.']],{ribbon:previous.way.lose.j,event:trust(v,w,'A megmaradt csomó',3)})
 cue('shore','Reggeli séta','A stégen az előző esti fényjeleket keresik.',order,'Sun',[
   [a,'Tegnap még mi villantottunk vissza hármat. Ma este már csak ketten fognak.'],
   [c,'Ha én leszek odaát, nektek legalább nem kell korán kelnetek. Délig alszom.'],
   [b,'Te aludnál? A múltkor a saját ébresztődet is megelőzted.'],
   [c,'Az félelemből volt. A Séf egy serpenyővel állt az ajtóban.']],{offset:16})
 cue('toast','Az utolsó pirítós','A reggelinél szóba kerül a tegnapi befutó.',[u,v,w],'Table',[
   [u,'Tegnap még azt számoltam, hány lépésre vagy mögöttem.'],
   [v,'Ma inkább azt számolod, hány lépésre vagyok előtted?'],
   [w,'Közben én elvittem a pirítóst.'],
   [u,'Megfelezzük? Jó, elharmadoljuk. Ma még lehet.']],{event:trust(u,v,'Tegnap még együtt',2)})
 const allies=bonds[a][b]+bonds[b][a]>=0
 cue('quiet','Két hely','Két Sim félrevonul, mielőtt elkezdődik az elődöntő.',[a,b],'Wire',[
   [a,'Ha ma rajtad múlna, kit vinnél a döntőbe?'],
   [b,allies?'Téged. Mert ha te előzöl meg, legalább tudom, hogy megérdemelted.':'Azt, akit le tudok győzni. Te is így választanál.'],
   [a,allies?'Holnap majd emlékeztetlek erre az utolsó kanyarban.':'Értem. Akkor ma már nem kell egymásra várnunk.'],
   [b,'Várj. Te is hallod? Valaki a hangszóróban nevet.']],{event:trust(a,b,'Kit vinnél a döntőbe?',allies?4:-3)})
 cue('parcel','Küldemény a túlpartról','A stég végében egy régi tévé és egy láda kazetta várja őket.',order,'Wire',[
   [c,'A címzés szerint mindhármunknak szól. A feladóhoz meg csak annyit írtak, hogy „a többi tizenkilenc”.'],
   [a,'Van itt egy kazetta, amire ráírták a nevemet!'],
   ['guide','Le a fedéllel! Aki kukucskál, az cipeli a tévét is.'],
   [b,'Valaki már bekapcsolta. Ez a tegnapi hajó hangja.']],{offset:16})
 cue('stage','Bevállalod?','Az elődöntő színpadán kigyullad a három versenyző lámpája.',order,'Stage',[
   ['host','A túlparton tizenkilenc régi ismerősötök kapott egy kamerát.'],
   ['guide','És egy listát arról, mi mindent nem engedek meg nekik.'],
   ['host','A maradékból kilenc kazettát sorsoltunk ki. Két hely van a döntőben.'],
   [a,'Azért én azt a másik listát is megnézném.']])
 cue('rules','A mentőjegy','A Séf megmutatja, mikor lehet passzolni.',order,'Rules',[
   ['guide','Először három fényre kell lépni. Ez csak bemelegítés. Aki mindet eltalálja, mentőjegyet kap.'],
   ['host','Utána felváltva jöttök. Ha van jegyed, a feladat előtt passzolhatsz. A jegyedet megtartom.'],
   [b,'És ha már belevágtam, de nem sikerül?'],
   ['guide','Akkor vége. Aki hibázik vagy jegy nélkül nemet mond, az a harmadik.'],
   ['host','Ha nincs jegyed, egy sikeres vállalással szerezhetsz egyet. Egyszerre egy lehet nálad.'],
   ['guide','Ha mind a kilenc kazetta elfogy, közös ráadás jön. Ott már nem ér a jegy.']])
 const bank=Object.fromEntries(order.map(id=>[id,0]))
 const warm=order.map((id,j)=>{
   const hits=rng.chance(.46+.14*Number(pursues(cast[id],'awake')||pursues(cast[id],'stage')))?3:2
   bank[id]=Number(hits===3)
   const peer=order[(j+1)%3]
   cue('warm',name(id)+' · Fénypróba','Három fényjel egy mentőjegyért.',[id,peer,order[(j+2)%3]],'Pulse',[
     [id,['Csak három lámpa. A szobámban több van.','A hangot is figyelem. Hátha úgy könnyebb.','Ha most elrontom, legalább tudom, hogy még maradhatok.'][j]],
     [peer,['Bal, jobb, közép!','Jól indultál! Még kettő!','A középsőt hagyd utoljára!'][j]],
     ['guide',hits===3?'Háromból három! Ez a te jegyed.':'Két jó lépés. Jegy nélkül kezdesz.']],{hits,offset:12*j})
   return {id,hits}
 })
 const rows=[],deck=rng.shuffle(dareCards)
 let out,reason
 for(const [i,card] of deck.entries()){
   const j=i%3,lap=Math.floor(i/3),id=order[j],sender=senders[i],peer=order[(j+1)%3]
   const trio=[id,peer,order[(j+2)%3]]
   const held=bank[id],m=cast[id]
   const bold=Number(pursues(m,'bold')||pursues(m,'win'))
   const backing=bonds[peer][id]>0
   const pass=held&&rng.chance(.26+.15*lap+.17*Number(pursues(m,'plan'))-.11*bold)
   const refuse=!held&&rng.chance((.014+.039*lap)*(bold?.5:1))
   const skill=Number(pursues(m,card.goal))
   const success=rng.chance(Math.min(.989,.91-.115*lap+.05*bold+.065*skill+(backing?.027:0)))
   const state=pass?'pass':refuse?'refuse':success?'clear':'miss'
   const lost=state==='miss'||state==='refuse'
   if(pass)bank[id]=0
   if(state==='clear')bank[id]=1
   const row={i,id,sender,card,held,after:bank[id],state,lap}
   rows.push(row)
   cue('video','Üzenet · '+name(sender),name(sender)+' feladata következik.',[sender,id],'Tape',[
     ['host',name(id)+', a te kazettád következik. Nézzük, ki üzent neked!'],
     [sender,card.ask],[sender,card.rule]],{entry:row,offset:j*12})
   const lines=pass?[
     [id,'Most jött el az ideje. Beváltom a jegyemet.'],
     ['guide','Jegyet ide. Egy lyuk a közepébe, és a következő Sim jön.'],
     [peer,backing?'Jól tetted. Ezt én is inkább kihagytam volna.':'Remélem, a következő körben nem fog hiányozni.'],
     [id,'Üres a zsebem, de még itt vagyok.']
   ]:refuse?[
     [id,'Várjatok egy kicsit. Ezt most komolyan gondoljátok?'],
     ['host','Jegyed nincs. Ha nemet mondasz, nem lesz még egy köröd.'],
     [id,'Tudom. Erre akkor is nemet mondok.'],
     [peer,'Akkor ennyi? Most tényleg vége?']
   ]:[
     [id,card.yes],[peer,card.tip],[id,card.live],
     ['guide',success?card.good+(held?' A jegyed marad.':' Kapsz egy jegyet.'):card.bad]
   ]
   cue('attempt',name(id)+' · '+card.title,card.rule,trio,lost?'Last':pass?'Pass':card.key,lines,
     {entry:row,event:trust(id,peer,'Bevállalod? · '+card.title,pass&&!backing?-1:2)})
   if(lost){out=id;reason=refuse?'Jegy nélkül visszautasította a feladatot.':card.cause;break}
   if(j===2&&lap<2){
     const count=Object.values(bank).reduce((a,b)=>a+b,0)
     cue('break','A '+(lap?'harmadik':'második')+' kör előtt','A három elődöntős megnézi, kinél maradt jegy.',order,'Round',[
       ['host',count?'Összesen '+count+' mentőjegy van nálatok.':'Most egyikőtöknél sincs mentőjegy.'],
       [c,lap?'Aki most spórol, az a hajón nézegetheti a jegyét.':'Mire rám kerül a sor, mindig azt hiszem, elfogytak az ötleteik.'],
       [b,lap?'Én már a kazetta kattanásától is megijedek.':'A túlparton még csak most melegedtek be.']],{counts:{...bank},offset:12*lap})
   }
 }
 const sudden=out===undefined
 if(sudden){
   cue('limit','Elfogytak a kazetták','A mentőjegyek érvényüket vesztik. Mindhárman a forgószínpadra állnak.',order,'Limit',[
     ['host','Kilenc üzenet. Még mindig hárman vagytok.'],
     ['guide','Jegyeket le! Aki először lelép a saját korongjáról, az kiesik.'],
     [b,'Az enyém már mozog!'],
     [a,'Az egész színpad mozog!']])
   const stamina=order.map(id=>({id,value:rng.next()+Number(pursues(cast[id],'win'))*.08+rows.filter(r=>r.id===id&&r.state==='clear').length*.045}))
   out=stamina.sort((x,y)=>x.value-y.value)[0].id
   reason='A ráadásban elsőként lépett le a korongról.'
   cue('spin','Ráadás · Egyetlen lépés','A három korong egyre gyorsabban billeg.',order,'Last',[
     [a,'Nézz egy pontra. Csak egyetlen pontra…'],
     [b,'Azt néztem. Az is forog.'],
     [c,'Most meg a másik irányba!'],
     [out,'Lent van a lábam. Éreztem, hogy leért.']],{out})
 }
 const finalists=order.filter(i=>i!==out)
 const [p,q]=finalists.slice().sort((i,j)=>bonds[out][j]-bonds[out][i])
 cue('result','A dobogó harmadik foka','Chris kihirdeti az elődöntő eredményét.',[p,out,q],'Result',[
   ['guide','Állítsátok le a gépeket.'],
   ['host',name(out)+', a harmadik hely a tiéd.'],
   [out,'Azt hittem, ha idáig eljutok, már csak a győzelem fog érdekelni.'],
   [p,'Várj meg a tűznél. Még tartozom neked valamivel.']],{out})
 cue('duo','A döntős páros','A színpadon két reflektor marad égve.',finalists,'Tie',[
   ['host',finalists.map(name).join(' és ')+', ti ketten futtok holnap a győzelemért!'],
   [q,'Te is hallod, ahogy a túlparton kiabálnak?'],
   [p,'Hallom. Én csak most mertem kinyitni a szemem.'],
   ['guide','Ma még pihenhettek. Hajnalban találkozunk.']])
 cue('fire','Az utolsó közös este','A tűznél mindhárman a legelső estét idézik fel.',[p,out,q],'Hug',[
   [p,'A legelső este eltettem egy mályvacukrot. Azt mondtam, akkor bontom ki, ha döntős leszek.'],
   [out,'És ideadod?'],
   [p,'Ha megfelezed. Vagy inkább…'],
   [q,'Harmadoljuk. Ahogy reggel a pirítóst.']],{event:trust(out,p,'Az utolsó mályvacukor',4)})
 cue('bye','Az utolsó méter a stégen','A két döntős kikíséri a harmadik helyezettet.',[p,out,q],'Hug',[
   [out,'Holnap a túlpartról nézlek titeket.'],
   [q,'Melyikünknek szurkolsz?'],
   [out,'Amelyikőtök először ér be. Végre biztosra mehetek!'],
   [p,'Integetünk a rajtnál. Onnan már csak előre nézek.']],{offset:16})
 add('dock','Bronzérem',name(out),'Huszonketten költöztünk be. Most már csak két ágyat kell megvetni.',[out],12,'dareBoat',0,{ritual:'sail',chapter:'Hajó a túlpartra'})
 cue('title','Ketten maradtak','A két döntős először szerepel együtt a főcímben.',finalists,'Final',[
   [p,'Amikor először ideértem, még a stég végéig sem láttam a többiektől.'],
   [q,'Most meg nézd meg, mekkora helyünk van!'],
   ['host','Huszonkét versenyzőből ketten maradtak.'],
   ['host',finalists.map(name).join(' vagy ')+'?'],
   ['host','Holnap eldől, ki viszi haza a százezer dollárt!']])
 return {shots,order,warm,rows,sudden,reason,finalists,out}
}

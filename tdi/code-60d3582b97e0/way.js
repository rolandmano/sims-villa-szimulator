// 24. Verseny hazáig. Hundredths, including the values shown in the film.
// The simulation owns the race clock. Replays never make a second roll.
const wayTeams=['Borostyán','Türkiz']
function wayEpisode({before,cast,bonds,previous,rng,scores}){
 const {shots,name,trust,add}=campScenes({before,cast,bonds})
 const all=rng.shuffle(before),[a,b,c,d]=all
 const names=ids=>ids.map(name).join(' és ')
 function cue(wayCut,title,text,people,music,lines,extra={}){
   add('way',title,title,text,people,lines.length*4,'way'+music,0,{chapter:title,wayCut,lines,...extra})
 }
 const helped=all.filter(i=>previous.bay.help[i])
 const recall=helped.length?previous.shots.find(s=>s.bayCut==='truce'&&s.people[1]===helped[0]):null
 cue('camp','Az utolsó reggel az öbölben','A ponyva alól előkerül a tegnap este elázott útjelző.',all,'Morning',[
   [a,'Arra ébredtem, hogy valaki a fülembe fütyül.'],
   [b,'Az a szél volt. A tető egyik fele már a vízben van.'],
   [c,'Legalább tudjuk, melyik felét építette a másik kettő.'],
   [d,'Találtam valamit a ponyva alatt. Ez a tábla tegnap még a kanyarnál állt.']])
 cue('breakfast','Egy bögre maradt','A reggelit és az utolsó száraz holmikat is elosztják.',all,'Morning',[
   [d,'Négy adag zabkása. Egy bögre. Melyik okos csomagolt?'],
   [b,'Én. A többi bögréből tegnap a sátor lába lett.'],
   [a,'Akkor egyél először. Mire én jövök, talán kihűl.'],
   [c,'Aki a végére marad, azé a lekvár az alján. Most is siettek?']],{offset:16,event:trust(a,b,'Reggeli az öbölben',2)})
 const [x,y]=recall?.people||[a,d]
 cue('pact','A tegnapi ígéret','Két Sim a kialudt tűznél beszéli meg a visszautat.',[x,y],'Pack',[
   [y,recall?'Emlékszel, mit ígértél tegnap?':'Tegnap este mind a négyen külön utat akartunk.'],
   [x,recall?recall.lines[1][1].replace('Holnap','Ma').replace('holnap','ma'):'Én most is. Amíg el nem kell olvasni a térképet.'],
   [y,recall?'Azt hittem, reggelre elfelejted.':'Tartsd a nap felé. A hátuljára is rajzoltak.'],
   [x,recall?'Amit a tűznél mondtam, az a rajt után is áll.':'Akkor is ellenfelek leszünk. Most már legalább látjuk, hol.']],{event:trust(x,y,'Indulás előtt',recall?3:1)})
 cue('pack','A Séf hátizsákja','A sziklakapunál két szalag és négy időmérő várja őket.',all,'Pack',[
   [c,'Azt mondta, reggeli után elvisz minket a táborba. Hol a csónak?'],
   [d,'Ott megy. A táskáinkkal.'],
   ['guide','A csomagok ma ingyen utaznak. Nektek két útvonalat készítettem.'],
   [a,'Ha még egyszer meglátom azt a tavat, inkább körbesétálom.']],{offset:16})
 const teams=[all.slice(0,2),all.slice(2)]
 const used=new Set()
 const rows=teams.map((pair,j)=>{
   const [u,v]=pair
   const bond=Math.max(-10,Math.min(10,(bonds[u][v]+bonds[v][u])/2))
   const sync=rng.chance(.58+.025*bond+.10*Number(pair.some(i=>pursues(cast[i],'team'))))
   const direct=rng.chance(.51+.14*Number(pair.some(i=>pursues(cast[i],'plan')))+.012*bond)
   const runs=pair.map(id=>{
     const help=previous.bay.help[id]
     // The five extra skill points are already included in scores.
     const form=Math.floor(scores[id])-help
     const slip=rng.chance(.33-.002*form)
     const brake=rng.chance(.3-.0015*form)
     const bridge=1870+rng.int(512)-3*form-10*help+(slip?225:0)
     let rail
     do{rail=1640+rng.int(476)-2*form+(brake?187:0)}while(used.has(bridge+rail))
     used.add(bridge+rail)
     return {id,help,slip,brake,bridge,rail,total:bridge+rail}
   })
   const fork=3100+rng.int(450)+(direct?0:520)
   const mill=1810+rng.int(430)+(sync?0:379)
   const base=fork+mill+runs[0].total+runs[1].total
   return {j,pair,runs,direct,sync,fork,mill,base}
 })
 // Draw distinct finish times at the precision of the official clock.
 for(const row of rows){
   do{
     row.sprint=2490+rng.int(565)-(row.sync?88:0)
     row.total=row.base+row.sprint
   }while(row.j&&row.total===rows[0].total)
 }
 const [win,lose]=rows.slice().sort((x,y)=>x.total-y.total)
 const [third,last]=lose.runs.slice().sort((x,y)=>x.total-y.total)
 const out=last.id,other=third.id
 const gap=lose.total-win.total
 const clock=duetTime
 cue('draw','Két szalag','A Séf kisorsolja a párokat.',all,'Draw',[
   ['guide','Azonos szín, közös út. A csuklótokon külön óra ketyeg.'],
   ['guide',names(teams[0])+', tiétek a borostyánszínű szalag!'],
   ['guide',names(teams[1])+', ti a türkiz jelzést kövessétek!'],
   [b,name(a)+', egyet kérek. Ha lassítanom kell, szólj, mielőtt nekimész egy fának.']])
 cue('rules','A kapu szabálya','Az első páros mindkét tagja elődöntős lesz.',all,'Rule',[
   ['guide','A kapunál a második befutó állítja meg a páros óráját. Az első páros mindkét tagja továbbjut.'],
   ['guide','A hídon és a csillén egymást váltjátok. Mindkét pályát külön mérem mind a négyőtöknek.'],
   ['guide','A vesztes párból annak ér véget a verseny, aki a két mért szakaszon összesen lassabb volt.'],
   [d,'Tehát segítsek neki gyorsabbnak lenni, de azért nálam lassabb maradjon?'],
   ['guide','Pontosan. A tegnap elfogadott segítség fél másodpercet ér a hídon. A kijelzőn már a javított időt látjátok.'],
   [c,'Két órám van, és még mindig nem tudom, mikor lesz ebéd.']])
 cue('start','Rajtvonal a szirt alatt','Mindkét út a tábor kapujához vezet.',all,'Gun',[
   ['guide','A sípszóig senki nem indul.'],
   ['guide','Rajt!'],
   [a,'A sárga jel balra mutat, a türkiz egyenesen!']],{rows})
 for(const r of rows){
   const [u,v]=r.pair
   cue('fork',wayTeams[r.j]+' · Az elágazás','A vihar az egyik útjelzőt megfordította.',r.pair,'Fork',r.j?[
     [v,'A fa kérgén még ott a régi festék.'],
     [u,'Akkor a nyíl miért a mocsárba mutat?'],
     [v,r.direct?'A szeget nézd! Az egész tábla elfordult.':'Követem a nyilat. Ha elsüllyedek, húzz ki!'],
     [u,r.direct?'Megvan a jel a következő fán!':'Ez a saját lábnyomom. Körbejöttünk!']]:[
     [u,'Tudtam, hogy ismerős ez a kidőlt fa.'],
     [v,'Balra van egy ösvény. A térképen nincs rajta.'],
     [u,r.direct?'Rövidítés. A fenyő mögött látom a hidat!':'Menjünk a szélesebb úton, ott biztos nem tévedünk el.'],
     [v,r.direct?'Sikerült levágnunk a kanyart!':'A széles út visszahozott ugyanahhoz a fához.']],{r,offset:16*r.j,event:trust(u,v,'Az elágazás',r.direct?3:-2)})
 }
 cue('trace','Két ösvény','A jeladók a függőhíd két bejárata felé haladnak.',all,'Trace',[
   ['host','A Séf azt állította, hogy mindkét út ugyanolyan hosszú.'],
   ['guide','Ha a térképet nézed. És ha légvonalban mész.'],
   [a,'Látom a másik párost a völgy túloldalán!'],
   [c,'Nézd a híd közepét. Ott hiányzik egy deszka!']],{rows})
 const relay=stage=>{
   for(let p=0;p<2;p++)for(const r of rows){
     const n=p*2+r.j,run=r.runs[p],u=run.id,v=r.pair[1-p],bridge=stage==='bridge'
     const start=bridge?r.fork:r.afterMill
     const from=start+(p?r.runs[0][stage]:0)
     const lines=bridge?[
       [v,['A szélén kevésbé billeg!','Ne nézz a vízre, csak a következő lécre!','Most te jössz! Az első három deszka stabil.','Megvárlak a korlátnál. Innen látom az egész hidat!'][n]],
       [u,run.help?'Jól jött a tegnapi segítség. Fél másodperc is számít.':['Hogy lehet egy hídnak ekkora lendülete?','Nem én remegek. Ez az egész völgy mozog.','Az első három után miért nem szóltál a negyedikről?','Elég, ha az egyikünk néz le. Én ma kihagyom.'][n]],
       [u,run.slip?'Hoppá! Ezen a deszkán majdnem átcsúsztam.':['Pont elérem a következőt!','Most! Kettőt egyszerre!','Kint vagyok a lyukas részből!','Még két lépés a jeladóig!'][n]],
       [v,(p?'Jöhet a malom! ':'Megvan a váltás! ')+clock(run.bridge)]
     ]:[
       [u,['Ki felejtett itt egy egész bányát?','Ez a fékkar mindig ennyire lötyög?','Jó, beszálltam. Hogy kell… már megy!','Hallom a kereket. Ezt így kell hallani?'][n]],
       [v,['A piros tábláig engedd gurulni!','Most jön a sötét alagút!','A második kanyarban dőlj be!','A narancssárga táblánál már látszik a kijárat.'][n]],
       [u,run.brake?'Túl korán fékeztem! Gyerünk, még egy kicsit!':['Kint vagyok! Micsoda lejtő!','Azt hittem, sosem lesz világos!','Ez gyorsabb, mint a biciklim volt!','Már látom a kaput a fák között!'][n]],
       [v,(p?'Irány a tábor! ':'Én következem! ')+clock(run.rail)]]
     cue(stage,(bridge?'Függőhíd':'Bányavasút')+' · '+name(u),wayTeams[r.j]+' · Egyéni időmérés',[u,v],bridge?'Plank':'Wheel',lines,{r,run,p,from,offset:n*16})
   }
 }
 relay('bridge')
 for(const r of rows){
   const [u,v]=r.pair
   r.afterBridge=r.fork+r.runs[0].bridge+r.runs[1].bridge
   r.afterMill=r.afterBridge+r.mill
   cue('mill',wayTeams[r.j]+' · A zsilip','Két taposólemez emeli fel a malom kapuját.',r.pair,'River',r.j?[
     [v,'A kerék hajtja a kaput. Az én oldalamon van egy pedál.'],
     [u,'Nálam is! A következő loccsanásra ugorjunk!'],
     [v,r.sync?'Mindkét lámpa zöld!':'Az enyém kialudt! Várj meg, újra!'],
     [u,'Fent van! Most fuss, mielőtt visszaesik!']]:[
     [u,'Ráálltam a lemezre. Miért csak félig nyílt ki?'],
     [v,'Mert én még itt vagyok! Háromra lépjünk rá.'],
     [u,r.sync?'Három! Hallod? Megmozdult!':'A három után, vagy háromra? Na, még egyszer!'],
     [v,'Átférünk alatta. Ezt legalább együtt csináltuk.']],{r,offset:r.j*16,event:trust(u,v,'Két pedál a malomnál',r.sync?4:-2)})
 }
 cue('map','A régi bánya','A két út a bányavasútnál keresztezi egymást.',all,'Map',[
   ['host','A malmot elhagyták. Innen már gurulni is lehet hazáig.'],
   ['guide','A csille a második mért szakasz. Fék balra, kapaszkodó jobbra!'],
   [b,'Az enyémben jobbra is fék van. Ez jó jel?']],{rows})
 relay('rail')
 for(const r of rows){
   const [u,v]=r.pair
   cue('hill',wayTeams[r.j]+' · A célegyenes','A csille megáll. A kapuig együtt kell futni.',r.pair,'Hill',r.j?[
     [v,'A piros tető! Az a konyha!'],
     [u,'Azt hittem, sosem fogok örülni a Séf főztjének.'],
     [v,'Ne a konyhát nézd. A kaput!'],
     [u,'Most már együtt érünk be.']]:[
     [u,'Még bírod? A lejtőn megindulok.'],
     [v,'Ha előbb beérsz, akkor is rám vársz.'],
     [u,'Jó, együtt. Bal, jobb, bal!'],
     [v,'Bal, jobb… én már azt sem tudom, melyik a bal.']],{r,offset:r.j*16})
 }
 cue('finish','Az utolsó méterek','A tábor kapujában a második beérkező zárja le a páros idejét.',all,'Tape',[
   ['host','Ott a két szalag a kanyarban!'],
   [b,'Még tíz lépés!'],
   [c,'Ne állj meg a vonal előtt!'],
   ['host','Az első pár átfutott a kapun!'],
   ['guide','Mind a négyen bent vannak. Leállítottam az órát.']],{rows,win,lose,gap})
 cue('winners','A kapu két oldalán','Chris kihirdeti az elődöntő első két versenyzőjét.',all,'Bell',[
   ['host','A két befutó között '+clock(gap)+' volt a különbség.'],
   ['host',names(win.pair)+'! Mindketten ott vagytok az elődöntőben!'],
   [win.pair[1],'Tudtam, hogy megvársz a lejtőn. Most már elhiszem!'],
   [lose.pair[0],'Pár perce még azért drukkoltam, hogy gyorsabb legyél. Most meg…']],{win,lose,rows})
 cue('clock','Két óra, egy hely','A Séf megmutatja a két versenyző részidejét.',lose.pair,'Clock',[
   ['guide','A közös szakaszok most nem számítanak. Csak a híd és a csille.'],
   [lose.pair[0],'A hídnál végig azt néztem, hogy érsz át.'],
   [lose.pair[1],'Én meg a féket figyeltem helyetted.'],
   ['guide','A két időt összeadtam. Aki gyorsabb volt, az jut az elődöntőbe.']],{r:lose})
 cue('result','Az utolsó elődöntős','A két egyéni idő összege dönti el a negyedik helyet.',lose.pair,'Four',[
   ['guide','Az órákat kétszer ellenőriztem.'],
   ['guide',name(other)+', '+clock(third.total)+'. Te maradsz versenyben.'],
   ['host',name(out)+', '+clock(last.total)+'. A negyedik hely a tiéd.'],
   [out,'Egy pillanatra azt hittem, a kapunál már vége. Most tényleg vége.']],{r:lose,out,third,last})
 cue('part','A rajtszalag','A vesztes páros visszasétál a tábortűzhöz.',[out,other],'Part',[
   [other,'Elrakjam a szalagodat?'],
   [out,'Kettévágjuk. A csomó maradjon nálad.'],
   [other,'A hídnál nem mertem volna egyedül elindulni.'],
   [out,'Holnap már egyedül mész. Ne nézz le!']],{r:lose,event:trust(out,other,'A kettévágott szalag',4)})
 cue('farewell','Még egy perc','A négy Sim utoljára áll együtt a stégen.',[...win.pair,out,other],'Part',[
   [win.pair[0],'Én hoztam a táskádat. Mi van ebben, kövek?'],
   [out,'Egy. Az öbölből. Ezzel kopogtunk egymásnak.'],
   [win.pair[1],'Ha átértél, küldj két fényjelet!'],
   [out,'Kettőt. Ti meg hármat küldjetek vissza.']],{offset:16})
 add('dock','A negyedik helyezett',name(out),'A következő kanyar után már a túlpart jön.',[out],12,'wayWake',0,{ritual:'sail',chapter:'Búcsú a stégtől'})
 cue('night','Három villanás','A túlpart válaszára már csak hárman várnak.',[...win.pair,other],'Three',[
   [other,'Ott van! Egy… kettő.'],
   [win.pair[0],'Add ide a lámpát! Egyet én.'],
   [win.pair[1],'Egyet én is.'],
   [other,'Ez a harmadik. Jó éjt, '+name(out)+'!']],{out})
 return {shots,rows,win,lose,third,last,gap,out}
}

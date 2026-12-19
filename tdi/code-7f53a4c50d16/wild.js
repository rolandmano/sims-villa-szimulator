// The race clock includes searching, coaxing and any time lost on a second approach.
const wildlife=[
 ['Üregi nyúl','Lóherés rét','répa','hareRun',
  'Két nagy lábnyom elöl, két pici hátul. Hátrafelé ment?', 'Ugrásnál a hátsó lába ér előre. Nézz be a virágok közé!',
  'Látom a fülét. Vagy ez a világ legszőrösebb levele.', 'A répa már bent van. Most ő jön.','A két füle még egyszer visszafordult utánad!'],
 ['Vörös róka','Borókás','alma','foxRun',
  'Egyenes sorban vezetnek fel a dombra. Mint egy kötéltáncos.', 'Ott a fehér farokvég a fatörzsnél!',
  'Tudja, hol vagyok. Szerintem most ő figyel engem.', 'Lent hagyom az almát és arrébb megyek.', 'Ennyire elegánsan én még sosem sétáltam be sehova.'],
 ['Tőkés réce','Nádas','borsó','duckRun',
  'Egy egész sor apró legyező a sárban!', 'Figyeld a nádat! A hullámok a part felé jönnek.',
  'A saját tükörképével veszekszik. Kicsit átérzem.', 'Kigurult egy szem borsó. Már jön is utána!', 'A lába már bent van, a csőre még mindig reklamál.'],
 ['Mosómedve','Mohás híd','szőlő','maskRun',
  'Öt kis ujj. Pont ilyen nyom volt a lekvárosüvegen!', 'Nézz a híd alá! Ott billeg valami csíkos.',
  'Megvan a reggeli tolvaj. Most mit csinál a kupakkal?', 'A szőlőért talán hajlandó cserélni.', 'Nézd csak, a kupakot is magával vitte!'],
 ['Kanadai hód','Hódgát','fűzág','damRun',
  'Mintha kihegyezték volna ezt az egész fát.', 'A víz felé nézz! Az ott egy lapos farok.',
  'Épít magának egy kerülőutat. Ilyet is lehet?', 'Ezt az ágat pont a bejárathoz teszem.', 'Egy perc és átépíti az egész kifutót.'],
 ['Vörös mókus','Fenyőliget','dió','nutRun',
  'A tobozokból csak a közepe maradt. Valaki itt reggelizett.', 'Fölötted! Most ugrott le az alsó ágról.',
  'Az egyik diómat már elásta. Hol talál még helyet?', 'Az utolsó dió a küszöb mögé gurult.', 'Azt hittem, téged is elás télire.'],
 ['Csíkos bűzösborz','Páfrányos','áfonya','stripeRun',
  'Ezek a hosszú karmok nem túl biztatóak.', 'Fehér csíkot látok! Hátrébb megyek. Nagyon hátra.',
  'Ha most felemeli a farkát, engem a tóban keressetek.', 'Látja a bogyókat. Én addig levegőt sem veszek.', 'Most már te is lélegezhetsz!']
]
const wildTime=cs=>(cs/100).toFixed(2).replace('.',',')+' mp'
function wildEpisode({before,cast,bonds,previous,setup,rng,scores}){
 const {shots,name,add,trust,talk,booth}=campScenes({before,cast,bonds,setup},'sevenCups')
 const pal=previous.horror.pal
 const [a,b,c,d,e,f]=rng.shuffle(before.filter(i=>i!==pal))
 talk(pal,a,'mess','Ebédlő · 07:10','Hét bögre',
   'Megint nyolcat tettem ki. Pedig a rádióban még külön szólt, hogy csak hetet.',
   'Hagyd itt a nyolcadikat. Tegyünk bele virágot. '+name(previous.out)+' ezen most nevetne.',0,3)
 talk(b,c,'cabin','Faház · 07:45','A lekváros nyom',
   'A párnám alatt volt egy üveg lekvár. Most csak a kör alakú folt van ott.',
   'Miért engem nézel? Mutass egyetlen embert itt, akinek ekkora a tenyere!',12,-2)
 talk(d,e,'pier','Stég · 08:15','Két pár szem',
   'Ha megint külön küldenek minket, most az egyszer ne hagyj magamra.',
   'Tegnap a rádióban sem hallottál a recsegéstől. Ma inkább ott leszek melletted.',24,3)
 booth(f,'Én láttam, ki vitte el a lekvárt. De szeretném, ha a többiek még egy kicsit egymásra gyanakodnának.',0)
 const cue=(wildCut,title,people,music,offset,lines,extra={})=>add('wild',title,title,wildCut==='dinner'?'A nyertes megosztja a desszertjét. A stégen valaki kihallgatja a beszélgetést.':'Nyomok a parton',people,lines.length*4,music,offset,
   {wildCut,chapter:title,lines,...extra})
 const order=rng.shuffle(before),species=rng.shuffle([0,1,2,3,4,5,6])
 cue('brief','Hét nyom a parton',order,'pawPrint',0,[
   ['host','A mai sztárok már reggeliztek. Egyikük állítólag lekvárt. Húzzatok egy-egy állatkártyát!'],
   ['guide','Kövessétek a nyomot! A társatok súghat, de az állatot egyedül kell becsalnotok a kifutóba.'],
   ['host','A kapu magától záródik. A célfotónál megáll az órátok. A leggyorsabbra vacsora vár!']])
 cue('draw','Sorsolás a tisztáson',order,'pawPrint',12,[
   [order[0],'Én húztam először. Azt hiszem, már néz is engem.'],
   ['guide','Senki nem kerget senkit! Ha megriad, megvárjátok, amíg visszajön. Az óra közben jár.'],
   ['host','A vacsora mellé ma nem jár védettség. Este mind a heten szavaztok.']],{species})
 const pairs=rng.shuffle(before.filter(id=>id!==e))
 pairs.splice(pairs.indexOf(d)+1,0,e)
 const used=new Set(),rows=[]
 for(const [i,id] of order.entries()){
   const helper=pairs[(pairs.indexOf(id)+1)%7],kind=species[i]
   const [animal,spot,bait,music,question,hint,meet,invite,cheer]=wildlife[kind]
   const has=(...traits)=>cast[id].traits.some(x=>traits.includes(x))
   const helps=rng.chance(Math.min(.96,Math.max(.18,.69+.05*bonds[helper][id]+.12*pursues(cast[helper],'friend'))))
   const calm=has('beketuro','introvertalt','laza')
   const retry=rng.chance(.38+.17*has('ugyetlen','hiperaktiv')-.15*calm-.08*helps)
   const track=1650+rng.int(3050)-420*helps-240*has('okos','strategiaz')-180*pursues(cast[id],'win')
   const delay=retry?620+rng.int(981):0
   let lure=1280+rng.int(2130)-240*calm-150*pursues(cast[id],'bold')
   while(used.has(track+lure+delay))lure++
   const cs=track+lure+delay
   used.add(cs)
   scores[id]=Math.max(1,Math.min(99,Math.round((10600-cs)/85)))
   const row={id,helper,i,kind,animal,spot,bait,track,lure,delay,cs,retry,helps}
   rows.push(row)
   const event=trust(id,helper,helps?'Egy jó nyom':'Téves irány',helps?2:-2)
   cue('trail',spot+' · '+name(id),[id,helper],music,0,[
     [id,question],[helper,helps?hint:['Jobbra! Bocs, az én jobbomra. Vagy… mindegy.','Az előbb még itt volt. Lehet, hogy az a saját lábnyomom.','Ha elmondom, hol van, mit kapok a vacsorádból?'][i%3]],[id,meet]],{row,event})
   cue('pen',animal+' · A kapu',[id,helper],music,12,[
     [id,invite],[helper,retry?['Visszafordult! Várj, még ne mozdulj!','Ezt a reccsenést ő is hallotta. Most mi lesz?','Megtorpant. Adj neki még egy kis időt!'][kind%3]:
       ['Csak lassan! Már látja a bejáratot.','Most ne szóljunk. Igen, ezt magamnak mondtam.','Jön! Már majdnem a küszöbnél van.'][kind%3]],
     [id,retry?['Megvárom. Jó, most újra felém néz.','Másodszorra már hátrébb állok.','Visszajött! Most senki se tüsszentsen!'][i%3]:
       ['Még egy lépés. Csak egyetlenegy.','Ügyes vagy! Már majdnem bent vagy.','Egy tapodtat sem mozdulok, amíg át nem ér.'][i%3]],
     [helper,cheer]],{row})
 }
 const ranking=rows.slice().sort((x,y)=>x.cs-y.cs),winner=ranking[0].id
 const guest=before.filter(id=>id!==winner).sort((x,y)=>bonds[winner][y]-bonds[winner][x])[0]
 const third=rng.pick(before.filter(id=>id!==winner&&id!==guest))
 cue('release','Mind a hét kapu kinyílik',order,'openGate',0,[
   ['guide','Hét célfotó megvan. Mehettek vissza az erdőbe!'],
   [b,'Az ott a lekvárom kupakja! Akkor egész reggel ártatlanul gyanúsítottalak.'],
   [c,'Elfogadom a bocsánatkérést. A párnádat azért mosd ki.']],{species,event:trust(b,c,'A kupak előkerült',3)})
 cue('prize','Kié a vacsora?',order,'tableSeven',0,[
   ['host','Hét idő, egy teríték. A két legjobb között '+wildTime(ranking[1].cs-ranking[0].cs)+' döntött.'],
   ['host',name(winner)+' nyert! '+wildTime(ranking[0].cs)+' alatt sikerült a befogás.'],
   [winner,'A desszert felét félreteszem. Kíváncsi vagyok, hányan ülnek most mellém.']],{winner})
 cue('dinner','Egy desszert, két villa',[winner,guest,third],'twoForks',0,[
   [winner,name(guest)+', tied a másik fele. Csak maradjon köztünk, jó?'],
   [guest,'Köszi! Akkor az esti névvel is megvagyunk, ugye?'],
   [third,'Most már értem, miért kellett ilyen messzire ülnötök.']],{event:trust(winner,guest,'Fele desszert',3),otherEvents:[trust(third,winner,'Meghallott alku',-3)]})
 talk(third,guest,'embers','Tábortűz · 20:10','A másik villa',
   'Hallottam, mit kérdeztél. Az én nevem volt az alku?', 'Nem mondtunk nevet. Nézz rám! Tényleg nem.',0,-2,'crumbs')
 talk(winner,guest,'pier','Stég · 20:35','Mielőtt szavazunk',
   'Most mindenki azt hiszi, vettem egy szavazatot egy szelet tortával.', 'Akkor holnap én hozom a tortát. Ha még mindketten itt leszünk.',12,1,'crumbs')
 booth(third,'Ha valaki odahúzott volna egy harmadik széket, lehet, hogy most más nevet írnék.',1)
 return {shots,rows,ranking,winner,guest,third}
}

// Episode 23. Everything, including old footage and the help offered for tomorrow,
// is selected once. Seeking in the movie only changes the camera clock.
function bayEpisode({before,cast,bonds,shows,rng}){
 const {shots,trust,name}=campScenes({before,cast,bonds})
 const [a,b,c,d]=rng.shuffle(before),all=[a,b,c,d],west=[a,b],east=[c,d]
 const previous=shows[21],photo=previous.shots.find(s=>s.hotelCut==='photo').people
 const cue=(bayCut,title,text,people,music,lines,extra={})=>{
   shots.push({kind:'bay',bayCut,label:title,chapter:title,headline:title,text,people,music,lines,
     seconds:4*lines.length,offset:0,...extra})
 }
 cue('blink','Két villanás · 21:50','A stégről négyen figyelik a túlpart fényeit.',all,'bayBlink',[
   [a,'Várjatok! Ott, a sárga ablak mellett.'],
   [b,'Egy… kettő. '+name(previous.out)+' megígérte, hogy jelezni fog.'],
   [c,'Villants vissza! Hadd tudja, hogy még itt vagyunk.']])
 cue('photo','Reggel a faházban','Tegnap este még öten álltak a fényképezőgép előtt.',all,'bayHouse',[
   [d,'Találtam egy rajzszöget. Ide jó lesz a kép az ajtó mellé?'],
   [a,'Egy kicsit balra. Úgy az ágyamból is látom.'],
   [b,'Nézd a háttérben a vizet. A legalsó lépcső még kilátszott.'],
   [c,'És most? Mert én a másodikat sem látom.']],{photo})
 cue('meal','Az ötödik teríték','Reggelinél egy kókuszdió marad az üres helyen.',all,'bayHouse',[
   [b,'Már megint öt bögrét tettem ki.'],
   [d,'Ne vidd el! Tessék, bemutatom az új lakót. Kókusz úr.'],
   [c,'Rajzoltál neki szemöldököt?'],
   [a,'Most legalább van, aki nálam is rosszabbul viseli a reggeleket.']],{offset:16})
 cue('trail','A víz nyomában','A négyes az öbölhöz vezető ösvényen indul el.',all,'bayTrail',[
   [a,'A jelzőzászló tegnap még a másik irányba lobogott.'],
   [c,'Se madár, se motorcsónak. Még a Séf rádiója is elhallgatott.'],
   [d,'Kókusz úr szerint forduljunk vissza. Én is rá szavazok.']])
 cue('front','Viharjelzés','A felhők eltakarják a hegygerincet. Megszólal a rádió.',all,'bayFront',[
   ['guide','Itt a Séf. Mindenki vissza a faházhoz! Hallotok?'],
   [b,'A víz elöntötte az ösvényt! A kis kikötőnél vagyunk!'],
   ['guide','Maradjatok együtt! Indulok értetek. Vétel!']])
 cue('surge','Az első hullám','A víz megemeli az úszóstéget, a rögzítőkötelek megfeszülnek.',all,'baySurge',[
   [d,'Miért jön egyre közelebb a tó?'],
   [a,'A stég mozog alattunk!'],
   [c,'A középső deszka! Látjátok a rést?'],
   [b,'Hallottátok ezt a reccsenést?']])
 cue('rip','Kétfelé','A stég kettészakad. A sodrás a szirt két oldalára viszi a párokat.',all,'bayRip',[
   [a,name(c)+'! Nálatok van a rádió?'],
   [c,'Csak a zsinórja! A piros zászlót figyeljétek!'],
   [b,'Még látom! A sziklánál balra!'],
   [d,'Találkozunk a túloldalán! Halljátok?!']])
 cue('hush','A zápor után','Csak a hullámok hangja hallatszik. A két stégdarab két külön öbölben ér partot.',all,'bayHush',[],{seconds:8})
 const skill=(x,y)=>Math.min(.94,Math.max(.22,.57+.024*(bonds[x][y]+bonds[y][x])+
   .12*Number([x,y].some(id=>pursues(cast[id],'team')||pursues(cast[id],'plan')))))
 const bottle=rng.chance(skill(a,b)),flag=rng.chance(skill(c,d))
 cue('reed','Nádas-öböl','A nyugati parton két sodródó tárgy közül kell választani.',west,'bayReed',[
   [a,'Egy piros kupak! Ott a nád között.'],
   [b,'A másik oldalon meg ott úszik Kókusz úr!'],
   [a,'A palackban papír van. Azt próbáljuk meg előbb!'],
   [b,bottle?'Megvan! A kupak alá szorult egy térképdarab.':'Kicsúszott! Most már csak a diót látom.']],{bottle,event:trust(a,b,'A palack a nádasban',bottle?3:-2)})
 cue('point','Fenyőfok','A keleti oldalon egy fenyő ágába akad a zászló.',east,'bayPoint',[
   [d,'A zászlónk! Fennakadt azon az ágon.'],
   [c,'Ha a szél még egyszer belekap, iderepül.'],
   [d,'Egy… kettő… most!'],
   [c,flag?'Elkaptuk! Még a zsineg is rajta van.':'Elszakadt. Ennyi maradt belőle.']],{flag,event:trust(c,d,'A piros zászló',flag?3:-2)})
 cue('message','Üzenet a köveken','A nádasban maradt páros irányjelző nyilat rak ki.',west,'baySalvage',[
   [b,bottle?'A térkép szerint a két part a boltívnél találkozik.':'A palack elúszott, de a víz alatt látom az ösvény köveit.'],
   [a,'Akkor a sziklakapuhoz megyünk. Hagyjunk itt egy jelet.'],
   [b,'Kavicsokból kirakom a nyilat. Te tartsd szemmel a vizet.'],
   [a,'Kókusz úr befutott. Már hárman vagyunk.']],{bottle})
 cue('echo','Visszhang','Két koppanás érkezik a vízen túlról.',east,'bayEcho',[
   [c,'Ha innen kiabálok, mindig a saját hangomat hallom.'],
   [d,'Próbáljuk meg két kővel. Mint tegnap a lámpával.'],
   [c,'Most csönd…'],
   [d,'Válaszoltak! Két koppanás a nád felől!']])
 cue('kite','A piros jel','Két uszadékágból és a zászlóból sárkány készül.',east,'bayKite',[
   [d,flag?'A zászló pont elég nagy. A két ágat keresztbe teszem.':'A szakadt zászló mellé odakötöm a kendőmet.'],
   [c,'Lassan engedd a zsinórt! Még egy kicsit…'],
   [d,'Fent van! Most már a szirt fölött is látják.'],
   [c,'Kikötöm ide. Innen a vízről is észreveszik.']],{flag})
 cue('map','Két út, egy boltív','A piros sárkány és a kőnyíl ugyanahhoz az átjáróhoz vezet.',all,'bayMap',[
   [b,'A szirt fölött! Az a mi zászlónk!'],
   [c,'Látok egy nyilat a földön. A kapu felé mutat.'],
   [a,'Ha most elindulunk, naplementére odaérünk.']],{bottle,flag})
 cue('pass','A szoros','A szikla két oldalán már áthallatszanak a léptek.',all,'bayWalk',[
   [b,'Eltűnt a sárkány a szikla mögött.'],
   [d,'Halló! Van ott valaki?'],
   [a,'Hányan vagytok?'],
   [c,'Ketten! Miért, ti nem?']])
 cue('meet','Újra együtt','A boltív alatt találkozik a két páros.',all,'bayMeet',[
   [b,'Mi hárman. De az egyikünk elég szótlan.'],
   [c,'Ezt nem hiszem el. A kókuszt is elhoztátok?!'],
   [d,'Hadd nézzek végre körül. Egy, kettő, három…'],
   [a,'Négy. Megvagyunk.']],{event:trust(a,d,'A sziklakapu alatt',4)})
 cue('roof','Menedék alkonyatra','A két stég darabjaiból és a sodródó ponyvából tetőt építenek.',all,'bayRoof',[
   [d,'Két hosszú deszka ide, a rövidebb a tetejére.'],
   [a,'A jobb oldala lóg. Még egy deszkát!'],
   [c,'Megvan a ponyva széle. Most húzzátok!'],
   [b,'Kicsit ferde. Tökéletes mása a faházunknak.']],{event:trust(b,c,'A közös menedék',3)})
 cue('ember','A parázs mellett','A szél elül. A négyes a partra sodródott holmikat válogatja.',all,'bayEmber',[
   [a,'Tessék, itt a takaróm fele.'],
   [b,'Azt hittem, ha egyszer négyen maradunk, mást se csinálunk majd, csak számolgatjuk a szavazatokat.'],
   [d,'Én is számoltam ma. Hogy megvagyunk-e mind a négyen.'],
   [c,'Emlékeztek, mikor először kellett valakire rábízni magunkat?']])
 // Reuse the actual runs from this seed, with their original partners and outcomes.
 const memories=[
   shows[15].shots.find(s=>s.keyCut==='seek'&&s.keyRow.id===a),
   shows[18].shots.find(s=>s.horrorCut==='escape'&&s.run.id===b),
   shows[19].shots.find(s=>s.wildCut==='pen'&&s.row.id===c),
   shows[20].shots.find(s=>s.duetCut==='race'&&s.row.leg===2&&s.people.includes(d))
 ]
 const [{keyRow:key},{run:night},{row:animal},{row:boat}]=memories
 const voices=[
   ['A kulcskeresésnél végig a térképet szorongattam.',name(key.peer)+(key.help?' mutatta meg, merre keressem a kulcsot.':' nem segített. Akkor azt hittem, egyedül is minden megy.'),'Ma egy fél térképért is bármit megadtam volna.'],
   ['A forgatáson pont ilyen sötét volt.',name(night.partner)+(night.helpful?' hangját hallottam a rádióban.':' volt a rádió másik végén. Nem sokra mentem vele.'),'Ma az első kiáltástól tudtam, hogy már közel vagytok.'],
   ['Ott álltam a kapunál, és vártam, hogy végre belépjen az állat.',animal.retry?'Egyszer már visszafordult. Meg kellett tanulnom kivárni.':'Azt hittem, a csali lesz a lényeg. Aztán csak álltam csendben.','Ma is akkor hallottuk meg a választ, amikor végre elhallgattam.'],
   ['A tutajon '+name(boat.pair.find(id=>id!==d))+' állt mellettem.',boat.slip?'Hozzáértünk a bójához. Még most is hallom a koppanást.':'Mindhárom kapun átértünk. Még csak hozzá sem értünk a bójákhoz.','Ma már kötél nélkül is egymásra kellett figyelnünk.']
 ]
 memories.forEach((source,j)=>{
   const id=all[j],episode=[16,19,20,21][j]
   cue('memory',name(id)+' · '+episode+'. rész',shows[episode-1].ep.title,[id],'bayPast',voices[j].map(text=>[id,text]),
     {offset:j*12,archive:{...source,broll:true}})
 })
 const offers=[
   ['A térkép szélét látod?','A visszaúton megmutatom, hol lehet átvágni.','Mutasd. Ha elöl járok, bevárlak a kanyarnál.','Most nem akarok szívességgel tartozni.'],
   ['Amikor nem láttalak, nem a döntő járt a fejemben.','Ha holnap eltévedsz, két koppanás. Válaszolok.','Kettő. Akkor is, ha külön párosban megyünk.','Holnap már mindenki a saját útját keresi.'],
   ['A sziklánál nem hallottam, mit kiabáltál.','Azt, hogy a köveken végig látszik egy fehér csík.','Megjegyzem. Köszönöm, hogy most elmondtad.','Láttam a csíkot. Inkább magam döntöm el, merre megyek.'],
   ['Amikor a tetőt építettük, majdnem megint összekaptunk.','Holnap a lejtő előtt szólni fogok. Rendben?','Rendben. Ezúttal meg is hallgatlak.','Nem szeretném, hogy megint te diktáld a tempót.']
 ]
 const help={}
 for(const [j,id] of all.entries()){
   const peer=all[(j+1)%4],offer=offers[j]
   const ok=rng.chance(Math.min(.96,skill(id,peer)+.1*Number(pursues(cast[id],'friend'))))
   const event=trust(id,peer,'Beszélgetés a parázsnál',ok?4:-1)
   help[peer]=ok?5:0
   cue('truce',name(id)+' és '+name(peer),'Négyszemközt a parton.',[id,peer],'bayDeal',
     [[id,j===0&&!bottle?'A palackot nem értük el. Az utat azért megjegyeztem.':offer[0]],[id,offer[1]],[peer,offer[ok?2:3]]],
     {offset:j*12,event,ok})
 }
 cue('visit','Fény a vízen','A jelzést a mentőcsónakból is észrevették.',all,'bayVisit',[
   [a,'Fényszóró! Most tényleg jön valaki!'],
   ['guide','A piros sárkányt a tó közepéről is láttam. Megvan mind a négy?'],
   [d,'Öten vagyunk, Séf. Egyikünk nem beszél sokat.']])
 cue('dirge','Az ötödik utas','Chris számba veszi a parton várakozókat.',all,'bayDirge',[
   ['host','A Séf négy nevet adott le. Én viszont öt arcot számoltam.'],
   [c,'Ugye most nem fogunk itt szavazni?'],
   ['guide','A csónakban ma este pontosan egy hely van.'],
   ['host','Aki még egyetlen próbát sem nyert, és ma végig mások vitték a hátukon…']])
 cue('nut','Egy különös búcsú','A kamera végre megmutatja az ötödik utast.',all,'bayNut',[
   ['host','Kókusz úr! Tiéd a hajójegy!'],
   [b,'Felszólalnék a védelmében. Ő legalább nem horkolt.'],
   [a,'És végighallgatta minden panaszomat. Még a faházasat is.'],
   ['guide','Négy versenyző, négy fekhely. Ma senki sem esik ki.']])
 cue('drift','Dióhéj a vízen','Egy apró vitorlás indul el az öbölből.',all,'bayDrift',[
   [d,'Legalább ő kapott saját kabint.'],
   [c,'Jó utat, te szőrös kis bajkeverő!'],
   ['host','Holnap ti is útnak indultok. A Séf mutatja majd a rajtot.']])
 cue('dawn','Hajnal a sziklakapunál','Négyen készülnek a visszaútra.',all,'bayDay',[
   [b,'Ott a tábor! A vízről sokkal közelebbinek tűnt.'],
   [a,'Ma már legalább tudjuk, hol keressük egymást.'],
   ['guide','Két út vezet haza. Reggeli után találkozunk a kapunál!']])
 return {shots,west,east,flag,bottle,help}
}

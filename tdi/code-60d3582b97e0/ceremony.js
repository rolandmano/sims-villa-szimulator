// The edit consumes the game's ballots. It never advances the season RNG.
function campCeremony({result,voters,cast,match,teams,bonds,order,reverse,host,watch,dodge,talent,forest,courage,paint,kitchen,trust,drill,extreme,endurance,keys,hide,wild,duet}){
 const total=voters.length-1
 const shots=[], team=endurance||keys||hide||wild||duet?null:extreme?.shield!=null?extreme.winner:(extreme||drill||trust||kitchen||paint||courage||forest||talent||dodge||watch||match).loser, {out,rounds,duel}=result
 const name=i=>cast[i].name
 const jump=i=>match.jumps.find(r=>r.id===i)
 const scene=(ritual,chapter,headline,text,people,seconds,music,offset,extra={})=>{
   shots.push({kind:music==='farewell'||ritual==='exit'?'dock':'fire',ritual,chapter,label:chapter,team,capacity:total,headline,text,people,seconds,music,offset,...extra})
 }
 scene('circle',duet?'A tizenhetedik tábortűz':wild?'A tizenhatodik tábortűz':hide?'A tizenötödik tábortűz':keys?'A tizennegyedik tábortűz':endurance?'A tizenharmadik tábortűz':extreme?'A tizenkettedik tábortűz':drill?'A tizenegyedik tábortűz':trust?'A tizedik tábortűz':kitchen?'A kilencedik tábortűz':paint?'A nyolcadik tábortűz':courage?'A hatodik tábortűz':forest?'Az ötödik tábortűz':talent?'A negyedik tábortűz':dodge?'A harmadik tábortűz':watch?'A második tábortűz':'Az első tábortűz',duet?'Hat Sim, öt mályvacukor':wild?'Hét név, hat mályvacukor':hide?'Két jelvény, nyolc név':keys?'A ládák bezárultak':endurance?'Az első közös szavazás':teams[team],duet?'Most először sétálhattok egyedül a fülkéig. Visszafelé már azt is tudni fogjátok, kinek a nevét hagytátok ott.':wild?'Az állatok már hazamentek. Egyikőtök mindjárt követi őket.':hide?'Egyvalakit még a Séf sem talált meg. Lássuk, ki az, akit holnap már hiába kerestek!':keys?'Tizenegy kulcsot hoztatok vissza. A Séf tíz mályvacukrot hozott. A számolást rátok bízom.':endurance?'Tízen ébredtetek és tizenketten ültök itt. Egyetlen név biztos a holnapi névsorban.':extreme?'Ma utoljára ültök itt a csapatotok színeiben. Jól nézzétek meg, ki ül mellettetek.':drill?'A Séf visszaadta a sípot. Azt kérte, ne fújjam meg. Azt hiszem, mára ti is eleget hallottátok.':trust?'Levehetitek a szemkötőt. Most nézzetek körül, kire bíznátok rá a holnapot?':kitchen?'A tányérokat már leszedték. Ma még egy utolsó fogást szolgálnak fel.':paint?'A festék már megszáradt. A csapat most dönt arról, ki maradhat.':courage?'A lámpák kialudtak. Egyetlen boríték van még a tűz mellett.':forest?'A térkép már összehajtva. Egy hátizsákot ma este újra meg kell tölteni.':talent?'A reflektorokat lekapcsolták. A tűznél még mindenki a műsorról beszél.':dodge?'A pálya már üres. Egy sporttáska még ott vár a stégen.':watch?'A hosszú éjszaka után még egy döntés vár rájuk.':'Tizenegyen ülnek a tűz körül. Reggelre egy ágy üres lesz.',voters,6,'council',0)
 scene('rules','A szabályok',['Egy','Két','Három','Négy','Öt','Hat','Hét','Nyolc','Kilenc','Tíz','Tizenegy'][total-1]+' mályvacukor',duet?(duet.safe.length?name(duet.safe[0])+' és '+name(duet.safe[1])+' védett. Mind a hatan szavaztok, de rájuk és magatokra nem írhattok.':'Három pár, három külön győzelem. Védettség nincs. Bárkit választhattok magatokon kívül.'):wild?name(wild.winner)+' vacsorát nyert. Védettsége senkinek sincs. Bárkire szavazhattok, kivéve magatokra.':hide?name(hide.safe[0])+' és '+name(hide.safe[1])+' védett. Mind a tízen szavaztok, de a két jelvényesre és magatokra nem szavazhattok.':keys?name(keys.champion)+' nyakában ott az aranypajzs. Rá és magatokra nem szavazhattok.':endurance?name(endurance.champion)+' védett. Mind a tizenketten szavaztok. Magatokra és a harang gazdájára nem írhattok.':extreme?'Egy név, egy lap. Valaki ma este még látni fogja a két zászlót a távolodó hajóról.':drill?'Most először ti adtok parancsot. Egy nevet kérek mindenkitől. A legtöbb szavazat ma leszerelést ér.':trust?'Ma egész nap valaki más hangját követtétek. A fülkében végre a sajátotokra hallgathattok.':kitchen?'A desszert után jön a keserű rész. Írjátok le, kinek a terítékét szedjük le végleg!':paint?'Az erdőben színt választottatok. Most egy nevet kérek. Kire vár a hajó?':courage?'Most már mind tudjátok, mitől fél a másik. Azt is láttátok, ki segített. Döntsetek, ki menjen ma haza!':forest?'Az erdőben az utolsó ember állította meg az órát. Most ti döntitek el, ki száll fel a hajóra.':talent?'A zsűri már döntött. Most ti jöttök. Írjátok fel, ki búcsúzzon ma a tábortól!':dodge?'A pályán az utolsó labda döntött. Itt ti döntötök. Írjátok fel, ki induljon haza!':watch?'Ma este az egyikőtök végre a saját ágyában alhat. Írjátok le, kit küldenétek haza.':'Írjátok fel, kit küldenétek haza. Magatokra nem szavazhattok. A legtöbb voksot kapó játékosra már vár a hajó.',[],8,'council',6,{role:host})
 const attempt=id=>courage.rounds.find(a=>a.id===id)
 const lines=duet?voters.map((id,i)=>duet.partners.includes(id)?'Amit a stégen ígértem, azt most betartom.':[
   'Az első rönknél még másik nevet mondtam volna.','Nem felejtem el, ki várt meg a falon.','A bóják között volt időm gondolkodni.',
   'Ma egyetlen nevet kell leírnom. Miért ilyen nehéz?','A kötélnek vége. Meglátjuk, mi maradt belőle.','Sajnálom. A célban ezt még nem tudtam.'
 ][i]):wild?[
   'A tortánál még mást gondoltam.','Ma túl sokan segítettek rossz irányba.','Amit hallottam, az elég volt.',
   'Hét névből egy. Bárcsak ilyen könnyű lenne.','Most nincs hová bújni.','Sajnálom. Ezt nem akartam a szemedbe mondani.','A többiek már várnak. Legyen így.'
 ]:hide?[
   'Aki ma ilyen ügyesen eltűnt, holnap is meglephet.','Én is hallottam azt a beszélgetést a stégen.',
   'A sötétben jobban láttam, ki kivel tart.','Akkor döntöttem el, amikor elfújták a végét.',
   'Ezt az egy nevet még magam elől is rejtegettem.','Együtt kerestünk. Holnap már külön utakon megyünk.',
   'Háromszor kezdtem újra ezt a betűt.','Most az egyszer nem nézek hátra.',
   'Aki ennyire jól olvas bennünk, attól tartok.','Szeretném, ha a nevem ma este csak egyszer hangzana el.'
 ]:keys?[
   'A ládánál figyeltem, ki kinek szurkolt.','Most nem a szerencsére bízom.','Egész nap itt volt a fejemben ez a név.',
   'A pajzs kiosztása után döntöttem el.','Egy név. Utána végre alhatok.','Remélem, holnap is lesz itt helyem.',
   'Kár, hogy ezt a borítékot nem lehet kulcsra zárni.','Amit ma láttam, az elég volt.','Aki erre számít, nagyon jól ismer.',
   'Azért még egyszer végiggondolom.','Ha te is rám írtál, akkor kvittek vagyunk.'
 ]:endurance?[
   'Eddig az volt a fontos, ki áll mellettem. Most az, ki bírja tovább nálam.',
   'A két bőrönd jobban összekavart mindent, mint hittem.',
   'Megígértem valamit a tűznél. Ma tartom a szavam.',
   'Többé nem számít, melyik faházból jöttünk.',
   'Aki ezt a nevet olvassa, érteni fogja.',
   'Ha rosszul számoltam, holnap már nem kérhetek bocsánatot.',
   'Sosem volt még ilyen nehéz egyetlen nevet leírni.',
   'Ma magamért döntök.',
   'Nem felejtettem el, ki várt a parton.',
   'Kár, hogy ezt a borítékot nem vihetem magammal.',
   'Másodszor jöttem ide. A saját nevemre vigyáznom kell.',
   'Ezt a lapot már a hajón kitöltöttem fejben.'
 ]:extreme?[
   'Egész nap azon gondolkodtam, kivel indulnék holnap. Most azon, ki ellen.',
   'A pályán végig szurkoltam neki. Ezt akkor is tudnia kell, ha most rá írok.',
   'A zászlót le lehet venni. Azt a mondatot már nem lehet visszavonni.',
   'Ma este még számít, mit ígértünk a faházban.',
   'A mai pályától kevésbé féltem, mint ettől a fülkétől.',
   'Csak azt tudom, kihez mennék oda reggel a stégen.',
   'A pontokat mindenki látta. Azt, hogy ki maradt ott segíteni, már kevesebben.',
   'A leggyorsabb mellett eddig jó volt állni. Holnap már futni kell előle.',
   'Én még mindig csapattagként döntök.',
   'Sose hittem, hogy hiányozni fog a közös szín.'
 ]:drill?[
   'A pályán az utolsóig küzdöttünk. Most már magamért kell.',
   'Ma azt láttam, ki várná meg a többieket a célban.',
   'Nekem a faháznál dőlt el. Ott már senki nem nézte az órát.',
   'Már reggel éreztem, hogy ez lesz a legnehezebb feladat.',
   'A Séf legalább mindig megmondta, hogy mit akar.',
   'Ezt a nevet akkor is felírnám, ha ma száraz maradt volna a cipőm.',
   'Azt mondtam, a csapat számít. Most is így gondolom.',
   'Ha holnap egy emberrel kevesebben futunk, inkább ő hiányozzon.',
   'A lábam már nem remeg. A kezem most kezdte.',
   'Sose hittem volna, hogy hiányozni fog a sorakozó.',
   'Én végignéztem, ki hogyan viselkedett a padon.'
 ]:trust?[
   'A pályán figyelnünk kellett egymásra. A faházban miért ilyen nehéz ez?',
   'Nekem ma az számít, ki várna meg a túloldalon.',
   'A legnehezebb kimondani egy nevet, amikor az illető ott ül melletted.',
   'Az órát holnap lenullázzák. Amit ma hallottam, arra emlékezni fogok.',
   'Remélem, a többiek is észrevették, amit én.',
   'Azt mondtam, alszom rá egyet. Aztán megláttam a fáklyákat.',
   'Nem a stopper miatt írom fel ezt a nevet.',
   'Most először örülök, hogy ezt senki sem hallja a rádióban.',
   'Ha holnap újra választani kell, tudom, kivel mennék.',
   'Még a tűznél is ezen gondolkodtam. Most már biztos vagyok benne.',
   'A rajtnál jobban izgultam. Na jó, ez nem igaz.'
 ]:kitchen?[
   'Azt írom ide, aki mindenkit túlkiabált a pultnál.',
   'Az egyikünknek ma utoljára terítettek.',
   'A kóstolás előtt még mást írtam volna.',
   'Kár, hogy itt nem lehet megosztani a felelősséget.',
   'Ezt a nevet már mosogatás közben eldöntöttem.',
   'Nekem sokat számít, ki segített takarítani.',
   'Vajon mit főznek a hajón?',
   'Egy órája még együtt nevettünk a desszerten.',
   'Aki ezt a fülkét építette, legalább tett bele egy széket.',
   'A receptet könnyebb volt elolvasni, mint ezt a nevet.',
   'Most már csak a saját tányéromra figyelek.'
 ]:paint?[
   'A pólómat ki lehet mosni. Azt a mondatot már nehezebb elfelejteni.',
   'Nem a legnagyobb foltot számolom.',
   'Amikor cseréltünk, egész mást láttam odafentről.',
   'Egy órája még biztos voltam benne, kire szavazok.',
   'A pontokat Chris számolja. Én az ígéreteket.',
   'Holnap is kell valaki, aki szól, ha baj van.',
   'Reggel még együtt nevettünk az agancsokon.',
   'Remélem, ez a toll jobban fog, mint a festék.',
   'Én ma a második menetre gondolok.',
   'Inkább még egyszer átfutnék az erdőn.',
   'Még a papíron is ott a festék.'
 ]:courage?[
   'Most is hallom, ahogy számoltunk. Egy, kettő…',
   'Többet számított, ki állt mellettem, mint hogy hány lámpa égett.',
   'A borítékot könnyebb volt kibontani, mint ezt a lapot kitölteni.',
   'Nem annak a neve kerül ide, akire reggel gondoltam.',
   'Most végre egyedül vagyok. Itt senki sem sürget.',
   'Van, akit egész másként látok a mai nap után.',
   'A próbák között dőlt el, kire szavazok.',
   'A következő próbán is szeretném, hogy mellettem álljanak.',
   'Ha én kerülök a tűz mellé utolsónak, legalább tudni fogom, miért.',
   'Ma mindenki elárult magáról valamit.',
   'Most már nincs több kérdésem.'
 ]:forest?[
   'A térképet bárki félreolvashatja. Azt nézem, ki maradt mellettem.',
   'A sötétben jobban kiderül, kire lehet számítani.',
   'Még most is hallom a lépéseket mögöttem.',
   'Ha újra indulnánk, másnak adnám az iránytűt.',
   'A cipőmben még mindig áll a víz.',
   'Azok a percek reggel nagyon hosszúnak tűntek.',
   'A célban már tudtam, kinek a nevét fogom ideírni.',
   'Ezt a cetlit legalább nem fújja el a szél.',
   'Remélem, jól emlékszem, ki mit ígért.',
   'Akkor döntöttem el, amikor leültünk reggelizni.',
   'Azért egy éjszakát még szívesen aludnék a faházban.'
 ]:talent?[
   'A színpadon mindenki hallott. Itt csak a ceruzám karcol.',
   'A pontozólapot már eltettem. Most a próbára gondolok.',
   'Furcsa, hogy reggel még azért szavaztunk, ki álljon ki elénk.',
   'Most jól jönne az a dobpergés. Legalább elnyomná a szívverésem.',
   'Honnan tudjam, ki mit mond, amikor lekapcsolják a mikrofont?',
   'Rengeteg mindent láttam a függöny mögül.',
   'Egész nap azon törtem a fejem, ki tudna segíteni a csapatnak.',
   'Remélem, ezzel nem veszítettem el egy barátot.',
   'Kettéhajtottam. Még egyszer már nem nyitom ki.',
   'Mi lenne, ha holnap egyszerűen csak énekelnénk?',
   'Azt írom ide, amit az öltözőben nem mertem kimondani.'
 ]:dodge?[
   'Azt írom le, akire nem számíthattam a pályán.',
   'Sosem gondoltam volna, hogy hiányozni fog a sípszó.',
   'A padról minden dobás olyan könnyűnek látszott.',
   'Ha azt az egyet elkapjuk, most máshol ülnék.',
   'A reggeli ígéretemet már nem vonom vissza.',
   'Szeretném tudni, náluk mi hangzott el a szünetben.',
   'Aki hibázik, annak legalább volt bátorsága kiállni.',
   'A labda már rég megállt. A kezem még remeg.',
   'Már a stégen tudtam, kit fogok választani.',
   'Remélem, holnap is lesz még csapatom.',
   'Többet ma nem akarok papírt látni.'
 ]:watch?[
   'A tollat is alig bírom fogni.',
   'Az első horkolást még a stégen is hallották.',
   'Nem felejtettem el, ki szólt rám, amikor majdnem elaludtam.',
   'Én ma a próbát nézem. Csak azt.',
   'Ezt a nevet már hajnalban eldöntöttem.',
   'Megígértem valamit az éjjel. Tartom a szavam.',
   'Lehet, hogy reggel mást írnék ide.',
   'Most is hallom azt a nyavalyás órát.',
   'Ha kimegyek, senki szemébe nem merek majd nézni.',
   'Odakint még a tűz is álmos.',
   'Ez a leghosszabb nap, amire emlékszem.'
 ]:[
   'Még olvasható, ha kicsit kilóg a papírról?',
   'A szikla tetején valahogy könnyebb volt dönteni.',
   'Holnap is egy csapatban kell eveznünk. Ez alapján döntöttem.',
   'Ha ezt anyu látja, most biztos a fejét csóválja.',
   'Odakint megígértem, hogy nem mondom el. Most se fogom.',
   'Azt hittem, lesz még pár napom mindenkit megismerni.',
   'Remélem, a faházból nem hallani, amikor leesik a cetli.',
   'Ezen a papíron egyetlen névnek van hely. Pedig…',
   'Még egyszer áthúzhatom? Jó. Akkor marad.',
   'Kíváncsi lennék, az én nevemet hányan írták le.',
   'Ennyi volt. Most már csak aludni szeretnék.'
 ]
 const count=(ballots,id)=>ballots.filter(([,b])=>b===id).length
 const top=Math.max(...voters.map(id=>count(rounds[0],id)))
 const tied=voters.filter(id=>count(rounds[0],id)===top)
 rounds.forEach((ballots,j)=>{
   if(j)scene('tie','Holtverseny','Újraszavazás','Fejenként '+top+' voks. Csak rájuk szavazhattok. Ők most a tűznél maradnak.',tied,6,'fire',0)
   ballots.forEach(([a,b],i)=>{
     const line=j?[
       'Most már csak a holnapra gondolok.',
       'És ha most is ugyanannyi lesz?',
       'Egyszer már becsuktam ezt az ajtót…',
       'Most legalább tudom, hogy én maradok.'
     ][i%4]:hide?.bloc.includes(a)?(hide.defects&&a===hide.bloc[2]?'A barátomat megvédem. A másik kettőnek ezt már elmondtam.':a===hide.bloc[2]?'Ez a harmadik szavazat, amit kértek.':'A stégen már eldöntöttük.'):keys?.bloc.includes(a)?(keys.defects&&a===keys.bloc[2]?'A másik kettőnek már megmondtam. Ezt a nevet én választom.':keys.switched?'Jó, hogy reggel szóba került a második név.':'A reggeli terv szerint.'):lines[i]
     scene('ballot',(j?'Pótkör':'Fülke')+' · '+(i+1),name(a),line,[a],endurance?3.6:4,'fire',(endurance?3.6:4)*i+6*j,{round:j,number:i+1,total:ballots.length,
       // Only the private debrief uses this observation.
       observation:bonds[a][b]<0?'Feszült viszony':duet?'A páros pontjai · '+duet.points[duet.pairs.findIndex(p=>p.includes(b))]:wild?'Befogás · '+wild.rows.find(r=>r.id===b).animal:hide?'Találatok · '+hide.field.find(r=>r.id===b).hits:keys?'Láda · '+keys.order.find(r=>r.id===b).number:endurance?endurance.order.find(row=>row.id===b).rank+'. hely a harang próbáján':extreme?extreme.stats[b].count+' futam · '+extreme.stats[b].sum+' alappont':drill?drill.order.find(r=>r.id===b).rank+'. hely a kiképzésen':trust?trust.stats[b].count+' futam · '+trust.stats[b].help+' mentés':kitchen?(kitchen.stats[b].title+' · '+kitchen.stats[b].points+' pont'):paint?(paint.stats[b].hits+' találat · '+paint.stats[b].own+' saját találat'):courage?(attempt(b).label+' · '+attempt(b).lights+' / 3 lámpa'):forest?('Befutó · '+(forest.rows.findIndex(r=>r.id===b)+1)+'. hely'):talent?(talent.audience.includes(b)?'A nézőtéren ült':talent.acts.find(x=>x.id===b).points+' pont'):dodge?(dodge.stats[b].played+' kör · '+dodge.stats[b].hits+' találat · '+dodge.stats[b].catches+' elkapás'):watch?'Elalvási sorrend · '+(watch.rows.findIndex(v=>v.id===b)+1):!jump(b).jump?'Visszalépett az ugrástól':jump(b).bull?'Talált a célzónába':'A bójákon kívül landolt'})
   })
 })
 if(duel.length)scene('draw','Sorshúzás','A rövid szál','Mindenki húzzon egy lezárt borítékot! Akié a rövid szál, ma este hazamegy.',duel,6,'fire',endurance?38:rounds[1]?6+4*rounds[1].length:38)
 // Keep the closest challenger until the last reveal. The two sides of the
 // split screen are randomized independently of who goes home.
 const score=id=>count(rounds.at(-1),id)*100+count(rounds[0],id)
 const last=order.slice(duet?duet.safe.length:hide?2:keys||endurance?1:0).reduce((a,b)=>score(a)>=score(b)?a:b)
 const safe=order.filter(i=>i!==last)
 scene('tray','A tálca','Lezártuk a szavazást','Aki megkapja a mályvacukrát, visszamehet a faházba.',[],4,'fire',0)
 const reactions=duet?['Most már levegőt is kapok!','Holnap én hozom a reggelit.','Köszönöm. Csak még ne kelljen felállnom.','Egyetlen darab maradt…']:wild?['Akkor reggel én teszem ki a bögréket!','Most már látom, mennyire remegett a lábam.','Köszönöm!','Azt hittem, elfelejtetted a nevem.','Már csak egy maradt…']:hide?[
   'Végre nem kell csendben maradnom!','Ez a keresés már gyorsabban ment.','Most már merek levegőt venni.',
   'Biztos az én nevemet mondtad?','Köszönöm! Elteszem reggelre.','Nagyon lassan fogy ez a tálca.',
   'Már a táskámon járt az eszem.','Még egy van. Most nem merek odanézni.'
 ]:keys?[
   'Ezt már nem zárom el.','Én? Tényleg?','Megint kapok levegőt.','Azt hittem, a kulcsaim jobban csörögnek, mint a fogaim.',
   'Reggel találkozunk!','Köszönöm. Ezt most félreteszem.','Már a hajó motorját hallottam.','Még egy éjszaka!',
   'Egyetlen darab maradt…'
 ]:endurance?[
   'A harang után ez már a ráadás!',
   'Most már levegőt is kapok.',
   'Nem mertem felnézni.',
   'Köszönöm. Csak még ne kelljen felállnom.',
   'A lábam még mindig remeg.',
   'Megígértem, hogy nem sírok. Eddig tartott.',
   'Most már a többiekért izgulok.',
   'Megvan! Tényleg nálam van.',
   'Azt hittem, sosem hallom meg a nevem.',
   'Már csak egy maradt…'
 ]:extreme?[
   'Még egy reggel a szigeten!','Ezt most elteszem emlékbe.','Nekem is jutott!',
   'Akkor holnap találkozunk.','Nem tudok örülni, amíg ti is itt ültök.','Most merek levegőt venni.',
   'Még mindig hallom a motort.','Kitartás, srácok…'
 ]:drill?[
   'Ezt még állva megeszem!','Végre leülhetek.','Holnap én mosom a bakancsokat!',
   'Ma már nem futok sehova.','Ugye most már alhatunk?','A sípot azért rejtsétek el.',
   'Még érzem a hullámokat.','Egyre kevesebben vagyunk.','Már csak egy maradt…'
 ]:trust?[
   'Most már levegőt is kapok!','Hallottam a nevem, ugye?','Ezt most elteszem reggelre.',
   'Még mindig remeg a térdem.','Köszönöm, hogy megvártatok!','Ez jobb, mint a célcsengő.',
   'Ennek most nagyon örülök!','Még egy nap!','Már csak egy maradt…'
 ]:kitchen?[
   'Végre valami, amit biztosan nem én főztem!',
   'Holnap én terítek. Megígérem!',
   'Ezt megsütöm a tűz fölött.',
   'Az első falat ma, amit nyugodtan ehetek.',
   'Azt hittem, elfelejtetted a nevemet.',
   'Köszönöm! Még mindig lisztes a hajam?',
   'A Séf most bólintott? Láttátok?',
   'Már a csomagomon gondolkoztam.',
   'Csak egyetlen darab maradt…'
 ]:paint?[
   'Végre valami, ami nem hagy foltot!',
   'Holnap én mosom ki a mellényeket.',
   'Nem hiszem el. Mehetek vissza a faházba!',
   'Még mindig hallom a sípszót.',
   'Kaphatok egy szalvétát is?',
   'Most először örülök, hogy rám mutattál.',
   'Már azt hittem, a hajón vacsorázom.',
   'Ezt most lassan fogom megenni.',
   'Már csak egy maradt…'
 ]:courage?[
   'Most először engedtem el a pad szélét.',
   'Ezért már tényleg megérte felkelni.',
   'Ezt a borítékom mellé teszem.',
   'Köszönöm. Még hallom a fülemben a csengést.',
   'Visszaülök. Remeg a térdem.',
   'Azt hiszem, most tudom megölelni a többieket.',
   'Valaki csípjen meg!',
   'Majdnem elejtettem!',
   'Egyetlen darab. Mindenki azt nézi.'
 ]:forest?[
   'Végre valamit nem kell megkeresni!',
   'A reggeli után most eszem először.',
   'A hálózsákomban alszom. Bent a faházban.',
   'Köszi! Holnap én főzöm a teát.',
   'Azt hittem, megint én leszek az utolsó.',
   'Soha többé nem alszom bakancsban.',
   'Elteszem a térkép mellé.',
   'Most már visszaadhatom a kölcsönlámpát.',
   'Már csak egy maradt. Oda sem merek nézni.'
 ]:talent?[
   'Ezt meg kell mutatnom a többieknek!',
   'Azt hittem, csak képzelem, hogy engem szólítanak.',
   'Végre leengedhetem a vállamat.',
   'Köszönöm. Ma már nem kérek ráadást.',
   'A tapsnak se örültem ennyire.',
   'Még hallom a dobot. Vagy ez a szívem?',
   'Holnap én szedem le a fényfüzéreket.',
   'Ezt megosztom valakivel a faházban.',
   'Egyetlen darab. Ketten maradtak.'
 ]:dodge?[
   'Ez könnyebb, mint a labda!',
   'Holnap én mosom ki a mezeket. Megígértem.',
   'Életemben nem örültem még így egy édességnek.',
   'Most először örülök, hogy a nevemet kiabálják.',
   'Kaphatok mellé egy jégkockát a vállamra?',
   'Azt hittem, az utolsó dobás után nekem végem.',
   'Most már nyugodtan levehetem a térdvédőt.',
   'Ezt elteszem a szerencsehozóim közé.',
   'Egy maradt. Oda sem merek nézni.'
 ]:[
   'Elsőnek? Most már vehetek levegőt.',
   'Ezt elteszem reggelire. Ha kibírom addig.',
   'A térdem még mindig remeg egy kicsit.',
   'Ma este akkor még az enyém a felső ágy.',
   'Köszi. Most én is szorítok a többieknek.',
   'Azt hittem, sosem hallom meg a nevem.',
   'Ez életem legfinomabb vacsorája.',
   'Most jöttem rá, hogy végig szorítottam a padot.',
   'Már csak egy maradt a tálcán…'
 ]
 safe.forEach((id,i)=>scene('award','Mályvacukor · '+(i+1),name(id),i===safe.length-1?reactions.at(-1):reactions[i],[id],27/safe.length,'fire',4+i*27/safe.length,{award:i+1}))
 const pair=reverse?[last,out]:[out,last]
 scene('pair','Az utolsó kettő','Egyetlen mályvacukor',duel.length?'A rövid szál még mindig a borítékban van.':'Egyikőtöknek ma indul a hajó.',pair,5,'fire',31)
 scene('last','Az utolsó mályvacukor',name(last),'Azt hiszem, most egy percig csak ülök itt.',[last],4,'fire',36,{award:total})
 const r=jump(out)
 const witness=safe.concat(last).sort((a,b)=>bonds[out][b]+bonds[b][out]-bonds[out][a]-bonds[a][out])[0]
 scene('exit','A döntés',name(out),duel.length?'Tiéd a rövid szál. Add át a helyed, és indulj a stégre.':endurance||keys||hide||wild||duet?'Te kaptad a legtöbb voksot. Búcsúzz el a többiektől!':'Te kaptad a legtöbb szavazatot. Ideje elbúcsúznod a csapatodtól.',[out],4,'fire',40,{shortStraw:!!duel.length})
 if(drill)shots.push(...drillReplay(drill,result))
 scene('friend','Búcsú a tábortűznél',name(witness),duet?'Ezt a szalagot az övedről vettem le. Tedd el! Akkor is melletted voltunk, amikor egyedül mentél a fülkébe.':wild?'Kértem még egy példányt a célfotódból. Ezt én tartom meg.':hide?'Még nálam van a zseblámpád. Tessék. Ha a hajóról villantasz kettőt, én visszajelzek.':keys?'Ezt a térképet eltettem neked. A hátuljára felírtam a számom. Hívj fel, jó?':endurance?'Amíg a parton vártunk, azt hittem, még egy reggelünk biztosan van. Gyere ide!':extreme?'A zászlóból nem engedtek levágni. Úgyhogy a saját karszalagomat kötöttem a táskádra.':drill?'Az egyik füled mögött még mindig ott a sár. Várj, mielőtt elmész, hadd lássalak még egyszer nevetni!':trust?'A rádiót vissza kell adni. De a kendődet eltettem neked, ott van a táskád oldalán.':kitchen?'Itt a receptfüzet. Az utolsó oldalára mindenki írt valamit. Majd a hajón nyisd ki!':paint?'Ezt a szalagot levágtam a mellényedről. Mindenki ráírta a nevét. Vidd magaddal!':courage?'A többiekkel írtunk neked pár sort a boríték hátára. A hajón olvasd el, jó?':forest?'Ezt a kis iránytűt nálad hagyom. A tó túloldaláról még pont látni fogod a tüzünket.':talent?'A műsorlapot becsúsztattam a táskádba. Mindenki aláírta, még a zsűri is.':dodge?'A csapatkarszalagot tartsd meg. Mindannyian aláírtuk a hátulját.':watch?'Ezt a párnát vidd magaddal. Legalább a hajón tudsz majd aludni.':'Majdnem itt hagytad a törölköződet. Tessék! Írj, ha hazaértél, jó?',[witness,out],6,'farewell',6)
 scene('goodbye','Még egy perc együtt',name(out),duet?'Reggel még le akartam vágni ezt a szalagot. Most meg a táskámra kötöm. Köszönöm.':wild?(wild.winner===out?'Nyertem egy vacsorát, és mégis én indulok haza. A fotó hátára azért írj rá valami szépet!':'Fordítsd meg! Már a stégen ráírtam a számom. Hívj fel, jó?'):hide?(hide.nominee===out?'Szóval engem kerestetek a stégen is. Azért még visszavillogok.':'Kettőt, megjegyeztem. Holnap azért nézzetek be a helyemre, hátha ott maradt valami.'):keys?(out===keys.nominee?'Most már sejtem, miről beszélgettetek reggel. Azért a térképet elviszem.':'Azt hittem, a ládám lesz ma a legnagyobb meglepetés. Hiányozni fogtok.'):endurance?(endurance.returned.includes(out)?'Ki se csomagoltam. Azért örülök, hogy még egyszer itt lehettem veletek.':'Ha holnap meghalljátok a harangot, gondoljatok rám is egy kicsit.'):extreme?(extreme.knot.pair.includes(out)?'Reggel azt ígértük, együtt keressük meg a csomót a zászlón. Megkeresed helyettem is, jó?':{
   chute:'A gépből láttam, milyen pici az egész sziget. Nem értem, hogy fér el itt ennyi emlék.',
   pipe:'Amikor a deszkával felértem a rámpa tetejére, láttam, hogy mind felálltatok. Ezt a képet viszem haza.',
   ski:'Amikor elengedtem a kötelet, még hallottam, hogy kiabáltok a parton. A hajóról is hadd halljalak titeket!'
 }[extreme.runs.find(r=>r.id===out).track]):drill?'Egész nap azért imádkoztam, hogy végre lefújják. Most meg bármit megadnék még egy reggeli sorakozóért.':trust?'A pályán mindenki hangját felismertem. Még egyszer szeretnélek hallani titeket, amikor elindul a hajó!':kitchen?(out===kitchen.keeper?'A faragott halat magammal viszem. Holnap kiderül, tényleg ő volt-e a hibás.':'Azt hittem, a konyhából öröm lesz kiszabadulni. Azt nem tudtam, hogy tőletek ilyen nehéz lesz elbúcsúzni.'):paint?(out===paint.friend?'Bárcsak még egyszer visszamehetnék ahhoz a fához. Akkor megvárnám a második koppantást.':'Az agancsot itt hagyom. A szalagot meg felkötöm a táskámra, hogy lássátok a hajóról is!'):courage?(attempt(out).passed?'Mindhárom lámpám égett. Köszönöm, hogy szurkoltatok. Otthon ezt fogom elmesélni először.':'Azt hittem, attól félek, ami a borítékban van. Pedig a búcsútól sokkal jobban féltem.'):forest?(out===forest.rows.at(-1).id?'A célban mindenki megvárt. Most én indulok el először. Furcsa így visszanézni rájuk.':forest.teamsData[forest.side].pair.includes(out)?'Most is nálam van a térkép fele. A másik felét itt hagytam annak, aki velem volt az erdőben.':'Egész éjjel a faházra gondoltam. Most meg azt kívánom, bárcsak még egy kicsit ott ülhetnék a sátor előtt.'):talent?(out===talent.comic?'Volt egy mondat, amit ki kellett volna húznom. Bárcsak most vehetném elő azt a ceruzát.':out===talent.source?'Holnap már nem én ülök az első sorban. De amit elmondtam, attól még az én történetem marad.':talent.audience.includes(out)?'Én is készültem egy számmal. Lehet, hogy előadom a hajón. A kapitány úgysem tud kiszállni.':'Ahogy kiléptem a fénybe, egy pillanatra elhittem, hogy bármi sikerülhet. Ezt viszem haza.'):dodge?(dodge.stats[out].played===0?'Azt hittem, még lesz időm beállni. Most már tudom, hogy a következő kör néha elmarad.':dodge.stats[out].hits+dodge.stats[out].catches?'Volt egy pillanat, amikor mindenki nekem szurkolt. Inkább erre emlékszem majd, mint a szavazásra.':'Azt a labdát fejben már százszor elkaptam. A következőt kapjátok el helyettem is!'):watch?(watch.rows[0].id===out?'Elsőnek aludtam el. Most legalább nem kell úgy tennem, mintha csak a cipőmet nézném.':'Tegnap este még mindent megadtam volna egy kis alvásért. Most meg bármit megadnék még egy éjszakáért a többiekkel.'):!r.jump?'Ha újrakezdhetném, kettőre ugranék. Vigyázzatok egymásra, jó?':r.bull?'Pont a két bója között értem vizet. Azt a pillanatot legalább hazaviszem.':'Azt hittem, holnap újra megpróbálhatom. Holnap ugorjatok egyet helyettem is, jó?',[out],7,'farewell',12)
 scene('sail','A hajó indul',name(out),'Viszlát, sziget!',[out],11,'farewell',19,{lantern:!!hide})
 if(extreme){
   shots.push({kind:'dock',stunt:'flags',knot:extreme.knot.team,label:'Éjfél · A stégen',chapter:'Az utolsó csapatzászló',headline:'Tízen maradtak',
     text:'A két zászló lassan eltűnik a stégről.',people:[],seconds:14,music:'bareMasts',offset:0})
 }else scene('empty','Az üres ágy',duet?'Öten maradtak':wild?'Hatan maradtak':hide?'Kilencen maradtak':keys?'Tízen maradtak':endurance||drill?'Tizenegyen maradtak':trust?'Tizenketten maradtak':kitchen?'Tizenhárman maradtak':paint?'Tizennégyen maradtak':courage?'Tizenhatan maradtak':forest?'Tizenheten maradtak':talent?'Tizennyolcan maradtak':dodge?'Tizenkilencen maradtak':watch?'Húszan maradtak':'Huszonegyen maradtak','A tó már csendes. A faházban valaki még mindig az ajtót figyeli.',[],6,'farewell',30)
 return shots
}

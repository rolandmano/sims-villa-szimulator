// Episode 19. All branches resolve once, before the cameras start rolling.
const nightTime=ms=>(ms/1000).toFixed(3).replace('.',',')+' mp'
function horrorEpisode({before,cast,bonds,previous,courage,setup,rng}){
 const {shots,name,add,trust,talk,booth}=campScenes({before,cast,bonds,setup},'emptyBunk')
 const has=(id,...traits)=>cast[id].traits.some(t=>traits.includes(t))
 const {finish,champion,retry,pal:friend}=previous.bike
 const close=finish.at(-2).id

 const [a,b,d,e]=rng.shuffle(before.filter(id=>![close,friend,champion].includes(id)))
 talk(close,close===friend?a:friend,'cabin','Faház · 07:25','A hiányzó rajtszám',
   'Álmomban megint ott voltam a célban. Most én értem át utoljára.',
   name(previous.out)+' elvitte a rajtszámát a hajóra. Szerintem örült, hogy te is aláírtad.',0,2)
 talk(champion,b,'mess','Ebédlő · 09:00','Két jegy a hátsó sorba',
   retry?'Megnyerem a pótversenyt, erre mit találok a müzlimben? Két mozijegyet.':'Azt hittem, a győzelemért reggeli jár. A tányéromon két mozijegy van.',
   'Az egyikre az van írva, hogy „hátsó sor”. A másikra meg az, hogy „ne nézz hátra”.',12,2)
 talk(d,e,'pier','Stég · 17:50','Próbaadás a vízen',
   'Felvettem ezt a rádiót a padról. Valaki az előbb belesuttogta a nevemet.',
   'Én voltam az, a másik készülékkel. De a nevetést a végén én is hallottam.',24,-2)
 booth(d,'Egy rémfilmben sosem válunk szét. Ezt este majd mondjátok el nekem még egyszer, ha futnék.',0)
 const cue=(mode,title,people,music,offset,lines,extra={})=>add('horror',title,title,'Éjszakai próba',people,lines.length*4,music,offset,
   {horrorCut:mode,chapter:title,lines,...extra})
 const order=rng.shuffle(before)
 cue('screen','Kertmozi · Az utolsó vetítés',order,'projector',0,[
   [a,'Várjatok! Az ott a mi faházunk. Az ablakban még az én pulóverem lóg.'],
   [b,'Az előbb a filmen is felálltam. Ez élő kép?'],
   [a,'Akkor most ki nyitotta ki mögöttünk az ajtót?'],
   [e,'Elment a kép. Valaki kapcsolja már fel a lámpát!']])
 cue('rules','A film most kezdődik',order,'nightRules',0,[
   ['host','A főszerepet ti kaptátok! Egyesével indultok. A párotok a kamerán lát benneteket, és rádión segíthet.'],
   ['guide','Két riasztó vár az útvonalon. Két pont jár minden egyes csapdáért, amit kikerültök.'],
   ['host','Háromszor szólal meg a rádió. Minden nyugodt válasz egy pont. Hatvan másodpercen belül át a kapun, és kaptok még hármat!'],
   ['host','A legkevesebb ponttal azonnal hazamész. Holtversenynél a lassabb búcsúzik. A stopper a hatvanadik másodperc után is jár.']])
 const zones=['Faházsor','Csónakház','Fenyves','Tábori konyha']
 const props=['Konzervsor','Rugós láda','Bójazsinór','Halászháló','Rőzseköteg','Viharlámpa','Fazékfedők','Teáskanna']
 const scripts=[
   ['Jaj, ne! Ha ez megcsörren, azonnal megtalál!','A két oszlop között van a madzag. Emeld fel a lábad!','Mi van abban a ládában? Valami kaparja a tetejét!','Az ajtó fölötti lámpát nézd! Az az utad kifelé.'],
   ['Valaki időnként belülről megemeli a fedelet.','Balra van egy kapcsoló. A láda előtt kerülj!','Ki kötött össze ennyi üres babkonzervet?','Hallod a lépteket? A Séf is hallja a tieidet!'],
   ['Ne most recsegj! Hogy jutok át a bójákon?!','A stég második oszlopánál feszül a kötél!','A háló magától mászik felfelé. Ez tök normális, ugye?','Már látom a kijáratot a kamerán. Végig a deszkákon!'],
   ['Ez a háló tegnap még a kenu alatt volt.','A háló mögött van egy keskeny sáv. Ott át tudsz menni!','A bóják úgy mozognak, mintha húzná őket valaki.','A piros fény felé! Azt én kapcsoltam be.'],
   ['Minden ágon van egy kisebb ág, ami pont most reccsen meg.','Az avar alatt gallyak vannak. A kövekre lépj!','A lámpa leng. Pedig a fák meg se mozdulnak.','Nézz a fenyők közé! Ott van a kapu.'],
   ['Most merre?! A Séf már idáig világít!','Várd meg, amíg elfordul a fény!','Ezt a kupacot valaki direkt az út közepére tette.','Csak a saját lépteidet hallod. Remélem.'],
   ['A vacsora után megfogadtam, hogy ide többé be nem jövök.','A fedők alatt van egy pedál. Nagy lépés!','Ez a kanna mindjárt fütyülni fog!','A kijárat a konyha végében van. Még egy kicsit!'],
   ['Ha valaki most teát kér, én kiszállok.','A kanna alatt az a piros lap a kapcsoló!','A fedők között két szem néz vissza rám. Ja, csak a tükörképem.','Az utolsó polc után már egyenesen a kapuig látsz!']
 ]
 const calmCalls=[
   ['Vettem. Öt konzerv van előttem egy sorban.','Látom a ládát. Megvárom, amíg lecsukódik.'],
   ['Itt vagyok. Figyelem, mikor mozdul a láda.','Megvan a konzervsor. Most átlépek rajta.'],
   ['Hallak. Megálltam a bójáknál, jöhet az irány.','Látom a hálót. A part felől kerülök.'],
   ['A hálónál vagyok. Még hallasz? Vétel.','Piros bóják előttem. A kötél még laza.'],
   ['A fenyvesből jelentkezem. Tele az út száraz ágakkal.','Vettem. Már látom a fényt a fák között.'],
   ['Hallak. Kivárom, amíg elfordul a lámpa.','Gallyak a földön. Innen lassan megyek.'],
   ['A konyhában vagyok. Három fedő van előttem.','A víz már forr. Még van pár másodpercem.'],
   ['Megvan a kanna. A gőz elárulta.','A fedőknél járok. A kijáratot látod már?']
 ]
 const rows=[],used=new Set()
 const music=['porchRun','boatRun','spruceRun','stoveRun']
 for(const [i,id] of order.entries()){
   const partner=order[i^1],zone=i>>1,route=zones[zone],line=scripts[i]
   const memory=courage.rounds.find(r=>r.id===id)
   const helpful=rng.chance(Math.min(.96,Math.max(.15,.64+.044*bonds[partner][id]+.12*pursues(cast[partner],'friend')-.21*has(partner,'ordogi','bosszuallo'))))
   const careful=.55+.13*has(id,'okos','strategiaz','introvertalt')-.12*has(id,'ugyetlen')+.12*helpful
   const calm=.51+.12*has(id,'beketuro','laza','kiserteties')+.08*!!memory?.passed+.08*pursues(cast[id],'bold')+.09*helpful
   const clear=[rng.chance(careful),rng.chance(careful)]
   const replies=Array.from({length:3},()=>rng.chance(calm))
   const traps=2*clear.filter(Boolean).length,composure=replies.filter(Boolean).length
   let ms=39800+rng.int(20800)+3500*(2-traps/2)+1650*(3-composure)-2500*has(id,'gymrat','hiperaktiv')-1200*pursues(cast[id],'win')
   while(used.has(ms))ms++
   used.add(ms)
   const exit=ms<=60000?3:0
   const r={i,id,partner,helpful,zone,route,clear,replies,traps,composure,exit,ms,score:traps+composure+exit,
     props:[props[i],props[i^1]]}
   rows.push(r)
   const event=trust(id,partner,helpful?'Hang a sötétben':'Rossz frekvencia',helpful?2:-2)
   cue('alarm',route+' · '+name(id),[id,partner],music[zone],28*(i%2),[
     [id,replies[0]?calmCalls[i][0]:line[0]],[partner,helpful?line[1]:['Nem látok semmit. Te nem tudnál egy kicsit világosabban félni?','A másik kamerát néztem. Kérdeztél valamit?','Inkább fuss! Majd utólag kitaláljuk, mitől.','Most épp a saját időmet próbálom megjósolni.'][i%4]],
     [id,clear[0]?['Átértem. Még a pulzusom is hangosabb ennél.','Megvan a kerülő. Eddig egyetlen hang se.','Kikerültem! De valaki még mindig jön utánam.'][i%3]:
       ['Ez most az egész szigeten hallatszott, igaz?','Azt hiszem, most már tudják, hol vagyok.','Jó, ezt a két pontot elengedtem.'][i%3]]],{run:r,event})
   cue('escape',name(id)+' · A kijárat',[id,partner],music[zone],28*(i%2)+12,[
     [id,replies[1]?calmCalls[i][1]:line[2]],[partner,helpful?line[3]:['Nekem is ugyanilyen sötét a kép. Innen már egyedül kell megoldanod.','Mondd, hogy azt a zajt te csináltad!'][i%2]],
     [id,replies[2]?(clear[1]?'Tiszta az út. Indulok a kapu felé, vétel.':'A riasztó megszólalt. Hallak, megyek tovább.') :
       (clear[1]?'Átjutottam, de… mi liheg a nyakamban?!':'Beriasztott! Futás, mielőtt utolér!')],
     [id,exit?['Bent vagyok az időben! Leülhetek egy percre?','Átértem! Most már vegyetek le erről a kameráról.','Nem hittem, hogy így fogok örülni egy nyitott ajtónak.'][i%3]:
       ['Még hallottam a csengőt, de a kapu messzebb volt.','Lekéstem. Remélem, a többi pontom elég lesz.'][i%2]]],{run:r})
   if(i===3){
     talk(id,partner,'embers','Tábortűz · 23:30','A kilencedik csatorna',
       'Mialatt beszéltél, valaki mögötted azt mondta, hogy „kilenc”.',
       'Egyedül voltam a monitoroknál. Várj csak… nyolc kamera van. Miért világít a kilences?',0,2,'channelNine')
     booth(id,memory?.passed?'A félelempróbát is megcsináltam. Ott legalább tudtam, mi vár rám.':'Amíg hallottam a többieket, bírtam. De az a harmadik hang… azt ki hallotta még?',1)
   }
 }
 const ranking=rows.slice().sort((x,y)=>y.score-x.score||x.ms-y.ms)
 const winner=ranking[0],last=ranking.at(-1),other=ranking.at(-2)
 const tie=last.score===other.score,out=last.id
 cue('ghost','Éjfél · A kilencedik kamera',[a,b],'roomNine',0,[
   [a,'Nyolcan indultunk. Nyolcan itt vagyunk. Akkor az kicsoda a tornácon?'],
   [b,'Közelebb jön. Séf, kérem, most az egyszer mondja, hogy maga az!'],
   ['guide','Itt állok mögöttetek. Kapcsold már fel a lámpát!'],
   [a,'Egy felmosó. A maga esőkabátjában. Én egy felmosó elől futottam.']])
 cue('roll','Az éjszaka legjobbja',order,'midnightRank',0,[
   ['host','Mind a nyolc felvételt visszanéztük. Még azt is, amin a Séf megijed a saját kabátjától.'],
   ['host',name(winner.id)+' végzett az élen, '+winner.score+' ponttal!'],
   [winner.id,'A felvételt, amin a saját árnyékomnak köszönök, azt azért töröljétek.']],{champ:winner.id,points:winner.score})
 cue('result','Az utolsó két név',[other.id,out],'midnightRank',12,[
   ['host',tie?'Ugyanannyi pont. A gyorsabbikőtök marad. Nézzük az órát!':'Egyikőtöknek itt ér véget a film. A pontok döntöttek.'],
   ['host',name(out)+', '+last.score+' pont'+(tie?' és '+nightTime(last.ms)+'. Te voltál a lassabb.':'. Ez ma az utolsó hely.')+' A hajó már vár.'],
   [out,'Kérhetek még egy percet? Szeretnék úgy elköszönni, hogy végre látom is őket.']],{bottom:[other,last]})
 const pal=before.filter(id=>id!==out).sort((x,y)=>bonds[out][y]-bonds[out][x])[0]
 talk(pal,out,'embers','Tábortűz · 00:18','Vétel vége',
   'Tartsd meg a rádiót a hajóig. Amíg eléred a kanyart, hallani foglak.',
   'Akkor maradj a vonalban. Csak beszélj valamiről. Akár a holnapi reggeliről.',0,3,'overOut')
 booth(out,'Most jöttem rá, hogy egész nyáron a csöndre vágytam. Erre most mind a hét hang hiányozni fog.',2)
 add('dock','Az utolsó rádióüzenet',name(out),'Holnap nyolc helyett hét bögrét tegyél ki. Vétel vége.',[out],11,'overOut',12,{ritual:'sail',chapter:'Vétel vége'})
 return {shots,rows,ranking,winner,out,tie,pal}
}

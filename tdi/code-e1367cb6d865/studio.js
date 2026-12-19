const el = id=>document.getElementById(id)
const pad = n=>String(n).padStart(2,'0')
const esc = s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch])
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const byId=new Map(catalog.roster.map(m=>[m.id,m]))
for(const sim of islandOriginals.members)byId.set(sim.id,sim)
// Hosts are deliberately outside the pool used for casting and shuffles.
const hosts=Object.freeze({host:'tdi-chris',guide:'tdi-chef'})
byId.set(hosts.host,{id:hosts.host,name:'Chris McLean',src:'chris.png',avatarCrop:{zoom:2.55,offsetX:18,offsetY:84},traits:['karizmatikus','ordogi']})
byId.set(hosts.guide,{id:hosts.guide,name:'Séf',src:'chef.png',avatarCrop:{zoom:2.24,offsetX:3,offsetY:63},traits:['gymrat','forrofeju']})
const traits={
 laza:'Laza',gymrat:'Sportos',flortos:'Flörtölős',gondoskodo:'Gondoskodó',onzetlen:'Önzetlen',cuki:'Cuki',karizmatikus:'Karizmatikus',felteken:'Féltékeny',diva:'Díva',bohoc:'Bohóc',kiserteties:'Kísérteties',manipulativ:'Manipulatív',pletykas:'Pletykás',ordogi:'Ördögi',introvertalt:'Zárkózott',strategiaz:'Stratéga',okos:'Okos',bosszuallo:'Bosszúálló',forrofeju:'Forrófejű',versengo:'Versengő',hiperaktiv:'Hiperaktív',ugyetlen:'Ügyetlen',huseges:'Hűséges',buta:'Együgyű',dramai:'Drámai',naiv:'Naiv',kalandvagyo:'Kalandvágyó',beketuro:'Béketűrő',letargikus:'Enervált',cringe:'Kínos',orult:'Őrült',partyanimal:'Partiarc'
}
function bio(m,d){
 const saved=d.profiles?.[m.id]
 return {fear:saved?.fear||createRng(seedFromString(m.id)).pick(fears),goal:simGoal(m).goal.title}
}
function goalCard(m,status=''){
 const {goal,matches}=simGoal(m)
 return '<div class="motivation"><small>Személyes cél · '+matches.map(t=>esc(traits[t])).join(' és ')+'</small><strong>'+esc(goal.title)+'</strong><p>'+esc(goal.effect)+'</p>'+status+'</div>'
}
const seed=()=>crypto.getRandomValues(new Uint32Array(1))[0]
const shuffle=a=>createRng(seed()).shuffle(a)
const initialIds=catalog.cast.map(m=>m.id)
let allowedCast=window.islandDb?null:new Set(offlineFreeIds),castAccessFailed=false
const availableCast=()=>catalog.roster.filter(m=>allowedCast?.has(m.id))
const defaultIds=()=>{
 const ids=allowedCast?[...new Set([...initialIds,...allowedCast])].filter(id=>allowedCast.has(id)):initialIds
 return Array.from({length:22},(_,i)=>ids[i]??null)
}
const defaults=()=>({
 title:'Az első nyár',...hosts,ids:defaultIds(),order:'random',lines:{},
 teams:[{name:'Borzok',color:'#ff9957',symbol:0},{name:'Vidrák',color:'#61e3cd',symbol:1}]
})
const storageKey='sv.tdi.private.editor.v2'
let draft=defaults(),volume=.56,swap=false,first=-1,live=null
const soundFiles={pre:'audio/Hajnali-kurt.mp3',arrival:'audio/Csomagok-a-stegen.mp3',roll:'audio/Nevsor-a-stegen.mp3',closing:'audio/Egy-nyar-ket-csapat.mp3',
 moveIn:'audio/Kulcs-a-labtorlo-alatt.mp3',cabins:'audio/Fahazi-zsongas.mp3',booth:'audio/Zart-ajto.mp3',nightCamp:'audio/Parazs.mp3',ascent:'audio/A-sziklaosveny.mp3',height:'audio/A-perem.mp3',freefall:'audio/Szabadeses.mp3',carpentry:'audio/Deszkarol-deszkara.mp3',
 envelopes:'audio/Boritek-a-parnan.mp3',lamps:'audio/Harom-lampa.mp3',echo:'audio/A-steg-visszhangja.mp3',
 airCue:'audio/Legszomj.mp3',knockCue:'audio/Kopogas.mp3',sparkCue:'audio/Magasfeszultseg.mp3',shadowCue:'audio/Rivalda-arnyeka.mp3',breath:'audio/Egy-mely-levego.mp3',
 caseSignal:'audio/27-Ejszakai-adas.mp3',
 caseBoat:'audio/27-Meg-egy-kor.mp3',
 caseReturn:'audio/27-A-regi-steg.mp3',
 caseOffer:'audio/27-Het-szamjegy.mp3',
 caseCrane:'audio/27-Drotkotel.mp3',
 caseTeams:'audio/27-Hat-nyom.mp3',
 caseMap:'audio/27-Hatos-elagazas.mp3',
 caseStart:'audio/27-Ketto-kurt.mp3',
 casePine:'audio/27-Lombkorona.mp3',
 caseCave:'audio/27-Visszhangkamra.mp3',
 caseMill:'audio/27-A-malomhaz.mp3',
 caseRapids:'audio/27-Habtaraj.mp3',
 caseRail:'audio/27-Rozsdas-valto.mp3',
 caseLight:'audio/27-Tukorterem.mp3',
 caseMeet:'audio/27-Oratorony.mp3',
 caseLift:'audio/27-A-leeresztes.mp3',
 caseCatch:'audio/27-A-fogantyu.mp3',
 caseCart:'audio/27-Elszabadult-csille.mp3',
 caseFork:'audio/27-Ketten-a-valtonal.mp3',
 casePier:'audio/27-A-kikoto-fele.mp3',
 caseSwing:'audio/27-A-lengo-daru.mp3',
 caseRope:'audio/27-Az-utolso-kotel.mp3',
 caseSink:'audio/27-A-to-feneken.mp3',
 caseCount:'audio/27-Sarga-vonal.mp3',
 caseInvites:'audio/27-Aranybelepok.mp3',
 casePart:'audio/27-Az-utolso-komp.mp3',
 caseGate:'audio/27-A-masik-oldal.mp3',
 caseWest:'audio/27-Poros-foutca.mp3',
 caseOrbit:'audio/27-Harmadik-hold.mp3',
 caseAction:'audio/27-Csapo-egy.mp3',
 finalDawn:'audio/26-Ket-agy.mp3',
 finalShore:'audio/26-A-steg-vege.mp3',
 finalFerry:'audio/26-Huszan-a-fedelzeten.mp3',
 finalDock:'audio/26-Kikotes.mp3',
 finalSides:'audio/26-Ket-lelato.mp3',
 finalFans:'audio/26-Szines-zaszlok.mp3',
 finalPast:'audio/26-Emlekcsik.mp3',
 finalRules:'audio/26-Utolso-eligazitas.mp3',
 finalGun:'audio/26-Harom-ketto-egy.mp3',
 finalRun:'audio/26-Homoknyom.mp3',
 finalLogs:'audio/26-Kidolt-fenyok.mp3',
 finalSplit:'audio/26-Elso-kapu.mp3',
 finalChant:'audio/26-Visszhang.mp3',
 finalBridge:'audio/26-A-szakadek-folott.mp3',
 finalTilt:'audio/26-Billeno-hid.mp3',
 finalBell:'audio/26-Masodik-kapu.mp3',
 finalBreath:'audio/26-Tartalek.mp3',
 finalSprint:'audio/26-Voros-szalag.mp3',
 finalTie:'audio/26-Raadasfutam.mp3',
 finalFinish:'audio/26-Az-utolso-lepes.mp3',
 finalFrame:'audio/26-Egyetlen-kocka.mp3',
 finalName:'audio/26-Az-evad-gyoztese.mp3',
 finalSilver:'audio/26-Ezustpart.mp3',
 finalCup:'audio/26-Szazezer.mp3',
 finalCheers:'audio/26-Dal-a-gyoztesnek.mp3',
 finalPhoto:'audio/26-Huszonketten.mp3',
 finalReel:'audio/26-Ami-velunk-marad.mp3',
 finalNight:'audio/26-Utolso-parazs.mp3',
 dareSun:'audio/25-Ures-fekhely.mp3',
 dareTable:'audio/25-Lekvarfolt.mp3',
 dareWire:'audio/25-Zajos-adas.mp3',
 dareStage:'audio/25-Fenykapu.mp3',
 dareRules:'audio/25-Aranyjegy.mp3',
 darePulse:'audio/25-Harom-dobbanas.mp3',
 dareTape:'audio/25-A-tulpart-uzen.mp3',
 dareFoam:'audio/25-Zold-zuhany.mp3',
 dareBoot:'audio/25-Pukkanas.mp3',
 dareRoll:'audio/25-A-hordo-tetejen.mp3',
 dareWind:'audio/25-Jeges-szel.mp3',
 dareSweep:'audio/25-Sepruora.mp3',
 darePie:'audio/25-Habos-torta.mp3',
 dareWeb:'audio/25-Nyolclabu.mp3',
 dareStep:'audio/25-Spotfeny.mp3',
 dareDrop:'audio/25-A-csapoajto.mp3',
 darePass:'audio/25-Egy-lyuk-a-jegyen.mp3',
 dareRound:'audio/25-Ujabb-kor.mp3',
 dareLimit:'audio/25-Mindharman.mp3',
 dareLast:'audio/25-Az-utolso-dontes.mp3',
 dareResult:'audio/25-A-harmadik.mp3',
 dareTie:'audio/25-Ket-fenysugar.mp3',
 dareHug:'audio/25-Holnap-a-partrol.mp3',
 dareBoat:'audio/25-Bronzfeny.mp3',
 dareFinal:'audio/25-Ketten-maradtak.mp3',
 wayMorning:'audio/24-Kihult-parazs.mp3',
 wayPack:'audio/24-A-zsebben.mp3',
 wayDraw:'audio/24-Ket-szalag.mp3',
 wayRule:'audio/24-A-merokapu.mp3',
 wayGun:'audio/24-A-Sef-sipja.mp3',
 wayFork:'audio/24-Az-elagazas.mp3',
 wayTrace:'audio/24-Erosites.mp3',
 wayPlank:'audio/24-Lengo-pallok.mp3',
 wayRiver:'audio/24-A-vizimalom.mp3',
 wayMap:'audio/24-Tiszta-ut.mp3',
 wayWheel:'audio/24-Csillefutam.mp3',
 wayHill:'audio/24-A-voros-teto.mp3',
 wayTape:'audio/24-Utolso-meterek.mp3',
 wayBell:'audio/24-Ketten-bent.mp3',
 wayClock:'audio/24-Masodpercmero.mp3',
 wayFour:'audio/24-Negyedik-hely.mp3',
 wayPart:'audio/24-Visszaadom.mp3',
 wayWake:'audio/24-Parttol-partig.mp3',
 wayThree:'audio/24-Harom-feny.mp3',
 bayBlink:'audio/Tulparti-feny.mp3',
 bayHouse:'audio/Rajzszog.mp3',
 bayTrail:'audio/Negy-par-cipo.mp3',
 bayFront:'audio/Fekete-felho.mp3',
 baySurge:'audio/Vizbetores.mp3',
 bayRip:'audio/Kettevalt-steg.mp3',
 bayHush:'audio/A-hullamok-kozott.mp3',
 bayReed:'audio/Nadas-obol.mp3',
 bayPoint:'audio/Fenyofok.mp3',
 baySalvage:'audio/Palackposta.mp3',
 bayEcho:'audio/Ket-koppanas-a-kovon.mp3',
 bayKite:'audio/A-piros-sarkany.mp3',
 bayMap:'audio/Szakadt-terkep.mp3',
 bayWalk:'audio/A-szoros.mp3',
 bayMeet:'audio/Ujra-negyen.mp3',
 bayRoof:'audio/Ferde-teto.mp3',
 bayEmber:'audio/Szall-a-pernye.mp3',
 bayPast:'audio/Negy-emlek.mp3',
 bayDeal:'audio/Kimondatlanul.mp3',
 bayVisit:'audio/Partra-szallas.mp3',
 bayDirge:'audio/Az-otodik-utas.mp3',
 bayNut:'audio/Kokusz-ur.mp3',
 bayDrift:'audio/Diohej.mp3',
 bayDay:'audio/Visszaut.mp3',
 hotelPier:'audio/Kikotoi-csengo.mp3',
 hotelPool:'audio/Viztukor-delben.mp3',
 hotelBar:'audio/Ananasz-es-jeg.mp3',
 hotelGame:'audio/Csocsoasztal.mp3',
 hotelHosts:'audio/Vendegek-a-teraszon.mp3',
 hotelTV:'audio/Ot-adas.mp3',
 hotelTape:'audio/Visszatekert-szalag.mp3',
 hotelKey:'audio/Kulcs-a-fulkehez.mp3',
 hotelInk:'audio/Tinta-a-papiron.mp3',
 hotelWax:'audio/Bordo-pecset.mp3',
 hotelCount:'audio/Tizenhet-kattanas.mp3',
 hotelTie:'audio/Masodik-boritek.mp3',
 hotelRevote:'audio/Szukkulo-kor.mp3',
 hotelLot:'audio/A-rezkulcs.mp3',
 hotelSignal:'audio/Egyenes-kapcsolas.mp3',
 hotelName:'audio/Az-otodik-lampas.mp3',
 hotelSend:'audio/Egy-utolso-foto.mp3',
 hotelEnd:'audio/Tizennyolcas-szoba.mp3',
 sixSeats:'audio/Hat-szek.mp3',doubleKnot:'audio/Dupla-csomo.mp3',twoSides:'audio/Ket-oldal.mp3',rollingLogs:'audio/Gordulo-hid.mp3',knockOne:'audio/Elso-koppanas.mp3',upwind:'audio/Fuggoleges.mp3',ledgeBell:'audio/Szirtfok.mp3',currentLine:'audio/Sodorvonal.mp3',bankBell:'audio/Partot-ertunk.mp3',unbound:'audio/Kotel-nelkul.mp3',doubleShield:'audio/Ket-jelveny.mp3',threeOnes:'audio/Harom-egyes.mp3',quietDeal:'audio/Csondes-egyezseg.mp3',
 twoForks:'audio/Ket-villa.mp3',sevenCups:'audio/Het-bogre.mp3',pawPrint:'audio/Mancsnyom.mp3',hareRun:'audio/Ugrifules.mp3',foxRun:'audio/Rozsdafarok.mp3',duckRun:'audio/Tollpihe.mp3',maskRun:'audio/Alarcban.mp3',damRun:'audio/Gator.mp3',nutRun:'audio/Torottdio.mp3',stripeRun:'audio/Feher-csik.mp3',openGate:'audio/Nyitott-kapu.mp3',tableSeven:'audio/Het-teritek.mp3',crumbs:'audio/Morzsak.mp3',
 emptyBunk:'audio/Ures-priccs.mp3',projector:'audio/Szakadt-filmszalag.mp3',nightRules:'audio/Vetites-utan.mp3',porchRun:'audio/Ajtores.mp3',boatRun:'audio/Hideg-viz.mp3',spruceRun:'audio/Kodben.mp3',stoveRun:'audio/Zomanc.mp3',channelNine:'audio/Masik-hang.mp3',roomNine:'audio/Kilences-kamera.mp3',midnightRank:'audio/Ejfeli-nevsor.mp3',overOut:'audio/Vetel-vege.mp3',
 bikeDawn:'audio/Ketto-csengetes.mp3',bikeRules:'audio/Rozsdas-rajtszam.mp3',spokes:'audio/Kullok.mp3',driveChain:'audio/Lancfeszito.mp3',testLap:'audio/Proba-kor.mp3',borrowed:'audio/Idegen-nyereg.mp3',gridBell:'audio/Hatos-rajt.mp3',conesRide:'audio/Fenyotoboz.mp3',mudRide:'audio/Sarfal.mp3',bendRide:'audio/Hajtu.mp3',finishLine:'audio/Celvonal.mp3',finishPhoto:'audio/Szazadmasodperc.mp3',lastWheel:'audio/Utolso-kerek.mp3',
 wingBeat:'audio/Szarnycsapas.mp3',quietCamp:'audio/Ures-szekek.mp3',hideRules:'audio/A-buvohely.mp3',hideMap:'audio/Pontok.mp3',hideWood:'audio/Lepcsonyikorgas.mp3',hideWater:'audio/Vizvonal.mp3',hidePine:'audio/Tulevelek.mp3',firstTrail:'audio/Elso-nyom.mp3',longShadows:'audio/Hosszu-arnyek.mp3',lastBeam:'audio/Fenycsova.mp3',allClear:'audio/Szabad-a-palya.mp3',twoBadges:'audio/Ket-jelveny.mp3',pineVote:'audio/Suttogas.mp3',
 spare:'audio/Harom-csesze.mp3',keyRules:'audio/Rozsdas-kulcs.mp3',keyMap:'audio/Terkepvonal.mp3',keyPine:'audio/Mohaszonyeg.mp3',keyReed:'audio/Nadkozt.mp3',keyOre:'audio/Sotet-jarat.mp3',keyLock:'audio/Reteszek.mp3',keyShield:'audio/A-pajzs.mp3',keyPlan:'audio/Masodik-nev.mp3',
 tagsOff:'audio/Cimke-nelkul.mp3',homebound:'audio/Visszajarat.mp3',fused:'audio/Osszeolvad.mp3',twelveRopes:'audio/Tizenket-kotel.mp3',rocking:'audio/Ringas.mp3',windward:'audio/Keresztszel.mp3',gale:'audio/Viharjelzo.mp3',goldChime:'audio/Aranyharang.mp3',oneName:'audio/Egyetlen-nev.mp3',
 napkins:'audio/Ures-zaszlorud.mp3',silverware:'audio/Asztalfoglalas.mp3',jelly:'audio/Hideg-tal.mp3',sticky:'audio/Ragados-ugy.mp3',dessert:'audio/Desszert-vagy-veszt.mp3',blender:'audio/Utolso-korty.mp3',spaPass:'audio/Ot-jegy.mp3',twoTables:'audio/Ket-asztal.mp3',cases:'audio/Ket-borond.mp3',
 windup:'audio/Csomok.mp3',takeoff:'audio/Harom-palya.mp3',freefall:'audio/Szabadeses.mp3',wheelsUp:'audio/Negy-kerek.mp3',towrope:'audio/Hullamtoro.mp3',slowMotion:'audio/Kockankent.mp3',tiebreak:'audio/Centik.mp3',lastColors:'audio/A-csapat-szine.mp3',bareMasts:'audio/Ures-rudak.mp3',
 reveille:'audio/Ablak-alatt.mp3',bugle:'audio/Napiparancs.mp3',boots:'audio/Sarfuto.mp3',hurdles:'audio/Voros-lec.mp3',freeze:'audio/Vigyazz.mp3',deluge:'audio/Viharjelzes.mp3',vigil:'audio/Orseg.mp3',dogtags:'audio/Kimeno.mp3',
 knots:'audio/Ket-koppantas.mp3',signal:'audio/Vetel.mp3',planks:'audio/Fuggo-hid.mp3',belay:'audio/Visszhangfal.mp3',wheels:'audio/Kereknyom.mp3',wire:'audio/A-celcsengo.mp3',cord:'audio/Ket-part.mp3',
 mugs:'audio/Bogrek-a-padon.mp3',toques:'audio/Feher-sapka.mp3',ladle:'audio/Fakanalkeringo.mp3',service:'audio/Talalas.mp3',tasting:'audio/A-zsuri-villaja.mp3',crumbs:'audio/Morzsak.mp3',
 needles:'audio/A-fenyok-mogott.mp3',antlers:'audio/Agancsriado.mp3',chaseA:'audio/Avartanc.mp3',chaseB:'audio/Kereszttuz.mp3',slowPaint:'audio/Lassitott-folt.mp3',ribbons:'audio/Szines-szalagok.mp3',
 oars:'audio/Papirkenu.mp3',launch:'audio/Koponyasziget.mp3',paddle:'audio/Ket-koppantas.mp3',beacon:'audio/Fustjel.mp3',sprint:'audio/Szembeszel.mp3',drift:'audio/Faragott-hal.mp3',
 packs:'audio/Hatizsak.mp3',bivouac:'audio/Tuzorseg.mp3',mapTrack:'audio/Harom-jel.mp3',rain:'audio/Szakado-eso.mp3',owls:'audio/Bagolyvolgy.mp3',trailRace:'audio/Az-utolso-lepes.mp3',mist:'audio/Kodos-reggel.mp3',
 soundcheck:'audio/Hangbeallas.mp3',wings:'audio/Kulisszajarat.mp3',spotlight:'audio/Reflektor.mp3',judges:'audio/Pontozolap.mp3',
 drums:'audio/Fadob-gala.mp3',glass:'audio/Poharcsillag-gala.mp3',trick:'audio/Kalapbol-gala.mp3',mic:'audio/Nyitott-mikrofon-gala.mp3',
 lights:'audio/Fenyo-szikra-gala.mp3',deck:'audio/Tavi-hullam-gala.mp3',
 laces:'audio/Cipofuzo.mp3',whistle:'audio/Kezdokor.mp3',rally:'audio/Visszavago.mp3',matchPoint:'audio/Utolso-sanc.mp3',bench:'audio/Pad-vegen.mp3',overtime:'audio/Az-utolso-dobas.mp3',
 morning:'audio/Tizenegy-bogre.mp3',twilight:'audio/Lejar-az-ido.mp3',longNight:'audio/Az-utolso-asitas.mp3',sunrise:'audio/Elso-madarszo.mp3',
 council:'audio/Esti-kor.mp3',farewell:'audio/Tulsopart.mp3',waterworks:'audio/Abroncs-es-viz.mp3',
 theme:'sound/Total Drama Island - Theme Song Instrumental introhzo.mp3',recap:'sound/Total Drama Island - Recap Music.mp3',fire:'sound/Total Drama Island - Elimination Music.mp3'}
const tracks={},gain={pre:.84,theme:.37,arrival:.69,roll:.66,closing:.8,recap:.19,fire:.78,waterworks:.76}
Object.assign(gain,{caseSignal:.49,caseBoat:.49,caseReturn:.49,caseOffer:.49,caseCrane:.49,caseTeams:.49,caseMap:.49,caseStart:.49,casePine:.49,caseCave:.49,caseMill:.49,caseRapids:.49,caseRail:.49,caseLight:.49,caseMeet:.49,caseLift:.49,caseCatch:.49,caseCart:.49,caseFork:.49,casePier:.49,caseSwing:.49,caseRope:.49,caseSink:.49,caseCount:.49,caseInvites:.49,casePart:.49,caseGate:.49,caseWest:.49,caseOrbit:.49,caseAction:.49})
Object.assign(gain,{finalDawn:.49,finalShore:.49,finalFerry:.49,finalDock:.49,finalSides:.49,finalFans:.49,finalPast:.49,finalRules:.49,finalGun:.49,finalRun:.49,finalLogs:.49,finalSplit:.49,finalChant:.49,finalBridge:.49,finalTilt:.49,finalBell:.49,finalBreath:.49,finalSprint:.49,finalTie:.49,finalFinish:.49,finalFrame:.49,finalName:.49,finalSilver:.49,finalCup:.49,finalCheers:.49,finalPhoto:.49,finalReel:.49,finalNight:.49})
Object.assign(gain,{dareSun:.49,dareTable:.49,dareWire:.49,dareStage:.49,dareRules:.49,darePulse:.49,dareTape:.49,dareFoam:.49,dareBoot:.49,dareRoll:.49,dareWind:.49,dareSweep:.49,darePie:.49,dareWeb:.49,dareStep:.49,dareDrop:.49,darePass:.49,dareRound:.49,dareLimit:.49,dareLast:.49,dareResult:.49,dareTie:.49,dareHug:.49,dareBoat:.49,dareFinal:.49})
Object.assign(gain,{wayMorning:.49,wayPack:.49,wayDraw:.49,wayRule:.49,wayGun:.49,wayFork:.49,wayTrace:.49,wayPlank:.49,wayRiver:.49,wayMap:.49,wayWheel:.49,wayHill:.49,wayTape:.49,wayBell:.49,wayClock:.49,wayFour:.49,wayPart:.49,wayWake:.49,wayThree:.49})
Object.assign(gain,{bayBlink:.49,bayHouse:.49,bayTrail:.49,bayFront:.49,baySurge:.49,bayRip:.49,bayHush:.32,bayReed:.49,bayPoint:.49,baySalvage:.49,bayEcho:.49,bayKite:.49,bayMap:.49,bayWalk:.49,bayMeet:.49,bayRoof:.49,bayEmber:.49,bayPast:.49,bayDeal:.49,bayVisit:.49,bayDirge:.49,bayNut:.49,bayDrift:.49,bayDay:.49})
Object.assign(gain,{hotelPier:.49,hotelPool:.49,hotelBar:.49,hotelGame:.49,hotelHosts:.49,hotelTV:.49,hotelTape:.49,hotelKey:.49,hotelInk:.49,hotelWax:.49,hotelCount:.49,hotelTie:.49,hotelRevote:.49,hotelLot:.49,hotelSignal:.49,hotelName:.49,hotelSend:.49,hotelEnd:.49})
Object.assign(gain,{sixSeats:.51,doubleKnot:.51,twoSides:.51,rollingLogs:.51,knockOne:.51,upwind:.51,ledgeBell:.51,currentLine:.51,bankBell:.51,unbound:.51,doubleShield:.51,threeOnes:.51,quietDeal:.51})
Object.assign(gain,{twoForks:.5,sevenCups:.49,pawPrint:.55,hareRun:.51,foxRun:.51,duckRun:.51,maskRun:.51,damRun:.51,nutRun:.51,stripeRun:.51,openGate:.51,tableSeven:.5,crumbs:.47})
Object.assign(gain,{emptyBunk:.54,projector:.54,nightRules:.54,porchRun:.54,boatRun:.54,spruceRun:.54,stoveRun:.54,channelNine:.54,roomNine:.54,midnightRank:.54,overOut:.54})
Object.assign(gain,{bikeDawn:.57,bikeRules:.57,spokes:.57,driveChain:.57,testLap:.57,borrowed:.57,gridBell:.57,conesRide:.57,mudRide:.57,bendRide:.57,finishLine:.57,finishPhoto:.57,lastWheel:.57})
Object.assign(gain,{wingBeat:.59,quietCamp:0.5,hideRules:0.57,hideMap:0.6,hideWood:0.58,hideWater:0.57,hidePine:0.59,firstTrail:0.56,longShadows:0.58,lastBeam:0.62,allClear:0.56,twoBadges:0.64,pineVote:0.53})
Object.assign(gain,{spare:.51,keyRules:.56,keyMap:.63,keyPine:.61,keyReed:.56,keyOre:.58,keyLock:.57,keyShield:.66,keyPlan:.53})
Object.assign(gain,{tagsOff:.56,homebound:.63,fused:.68,twelveRopes:.58,rocking:.61,windward:.63,gale:.63,goldChime:.62,oneName:.53})
Object.assign(gain,{napkins:.56,silverware:.6,jelly:.59,sticky:.61,dessert:.62,blender:.64,spaPass:.62,twoTables:.54,cases:.48})
Object.assign(gain,{windup:.56,takeoff:.63,freefall:.66,wheelsUp:.65,towrope:.67,slowMotion:.53,tiebreak:.61,lastColors:.56,bareMasts:.46,reveille:.57,bugle:.65,boots:.64,hurdles:.64,freeze:.62,deluge:.66,vigil:.61,dogtags:.58,knots:.58,signal:.66,planks:.62,belay:.61,wheels:.65,wire:.67,cord:.6,mugs:.59,toques:.68,ladle:.64,service:.68,tasting:.63,crumbs:.6,needles:.59,antlers:.71,chaseA:.69,chaseB:.69,slowPaint:.61,ribbons:.63,oars:.6,launch:.68,paddle:.68,beacon:.65,sprint:.71,drift:.65,envelopes:.59,lamps:.72,echo:.59,airCue:.72,knockCue:.67,sparkCue:.69,shadowCue:.7,breath:.66,packs:.59,bivouac:.64,mapTrack:.68,rain:.69,owls:.6,trailRace:.72,mist:.65,soundcheck:.63,wings:.57,spotlight:.73,judges:.63,drums:.8,glass:.8,trick:.78,mic:.65,lights:.79,deck:.77,laces:.58,whistle:.66,rally:.76,matchPoint:.76,bench:.62,overtime:.77,morning:.64,twilight:.67,longNight:.63,sunrise:.74,council:.68,farewell:.74,moveIn:.65,cabins:.64,booth:.43,nightCamp:.63,ascent:.71,height:.72,freefall:.83,carpentry:.79})
let playing='',editorMusic=false
const publishedIsland=document.documentElement.hasAttribute('data-villa-base')
for(const [key,file] of Object.entries(soundFiles)){
 const audio=new Audio()
 audio.preload=publishedIsland?'none':'metadata'
 if(!publishedIsland)audio.src=file
 tracks[key]=audio
}
function silence(){
 for(const a of Object.values(tracks))a.pause()
 playing=''
}
function cue(key,time=0){
 if(playing!==key)silence()
 const a=tracks[key]
 if(!a.hasAttribute('src'))a.src=soundFiles[key]
 playing=key
 a.volume=volume*gain[key]
 if(Number.isFinite(time))a.currentTime=Math.max(0,time)
 a.play().catch(e=>{if(e.name!=='AbortError'&&playing===key){
   if(editorMusic && e.name==='NotAllowedError'){menuMusic(false);waitingForGesture=true;return}
   el('saveState').textContent='Nem indult el a hang'
   if(el('filmStatus'))el('filmStatus').textContent='A hang nem érhető el'
 }})
}
function setVolume(value){
 volume=Math.min(1,Math.max(0,value))
 el('volume').value=Math.round(volume*100)
 el('vol').textContent=el('volume').value+'%'
 if(playing)tracks[playing].volume=volume*gain[playing]
}
function normalized(t){return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()}
function valid(d,partial=false){
 if(d.original&&d.teams?.[0]?.name==='Sikító Hörcsögök')d.teams[0].name=islandOriginals.teams[0].name
 const ids=[d.host,d.guide,...d.ids.filter(id=>!partial||id!==null)]
 const pack=islandOriginals.members.map(m=>m.id)
 if(d.original&&!islandOriginals.teams.every((t,i)=>d.teams[i]?.symbol===t.symbol&&d.teams[i].color===t.color&&d.teams[i].name===t.name))return false
 if(d.original?!pack.every((id,i)=>d.ids[i]===id):d.ids.some(id=>pack.includes(id)))return false
 return d.host===hosts.host && d.guide===hosts.guide && d.ids.length===22 && new Set(ids).size===ids.length && ids.every(id=>byId.has(id)) &&
 d.teams.length===2 && d.teams.every(t=>/^#[a-f0-9]{6}$/i.test(t.color) && t.name.trim() && Number.isInteger(t.symbol) && t.symbol>=0 && t.symbol<(d.original?8:6)) &&
 normalized(d.teams[0].name)!==normalized(d.teams[1].name) && d.title.trim()
}
function canStartDraft(){
 return valid(draft)&&(draft.original||draft.ids.every(id=>allowedCast?.has(id)))
}
function constrainCast(ids){
 if(!allowedCast)return ids
 if(ids.every((id,i)=>id===initialIds[i]))return defaultIds()
 return ids.map(id=>allowedCast.has(id)?id:null)
}
function updateCastAccess(ids,failed=false){
 const next=ids&&new Set(ids)
 const changed=next?.size!==allowedCast?.size||ids?.some(id=>!allowedCast?.has(id))
 if(!changed&&failed===castAccessFailed)return
 allowedCast=next
 castAccessFailed=failed
 if(allowedCast){
   const custom=draft.original?draft.custom:draft
   if(custom)custom.ids=constrainCast(custom.ids)
 }
 el('castingRoom').close()
 if(el('find'))edit.close()
 swap=false;first=-1
 drawEditor()
}
try{
 const saved=JSON.parse(localStorage.getItem(storageKey))
 if(saved?.draft)Object.assign(saved.draft,hosts)
 if(saved && valid(saved.draft,true)){
   draft=saved.draft;volume=saved.volume
   if(!draft.original)draft.ids=constrainCast(draft.ids)
 }
}catch{}
function save(){
 const ok=valid(draft,true)
 el('start').disabled=!canStartDraft()
 el('editorName').textContent=draft.title.trim()||'Adj címet az évadnak'
 if(!ok){el('saveState').textContent='Hiányzó évadcím';return}
 try{
   localStorage.setItem(storageKey,JSON.stringify({draft,volume}))
   el('saveState').textContent='Helyben mentve'
 }catch{el('saveState').textContent='Mentés csak a lap bezárásáig'}
}
function avatar(m){
 if(m.portrait)return '<span class="portrait"><img alt="" src="'+m.portrait+'"></span>'
 const {zoom,offsetX,offsetY}=m.avatarCrop
 return '<span class="portrait"><img alt="" src="'+m.src+'" style="transform:translate('+offsetX+'%,'+offsetY+'%) scale('+zoom+')"></span>'
}
const symbols=[
 'M5 10 18 5l6 7 6-7 13 5-7 10 3 10-15 13L9 30l3-10zm10 12 6 8v-6zm18 0-6 2v6z',
 'M3 16q9-9 21 3t21-3v7q-9 9-21-3T3 23zm0 13q9-9 21 3t21-3v7q-9 9-21-3T3 36z',
 'M24 2 9 23h7L5 36h16v8h6v-8h16L32 23h7z',
 'M28 2 6 27h15l-3 19 24-29H28z',
 'M24 3 30 16 45 18 34 29 37 44 24 37 11 44 14 29 3 18 18 16z',
 'M27 2C28 19 6 21 9 33Q11 43 23 45Q14 39 25 28Q33 40 27 45Q46 40 37 17L31 24Z'
]
function emblem(t){
 if(t.symbol>=6)return islandOriginals.crest(t)
 return '<svg class="crest" viewBox="0 0 56 60" aria-hidden="true"><path fill="'+t.color+'" d="M28 1 54 9v20Q53 47 28 59 3 47 2 29V9Z"/><path transform="translate(6 6) scale(.91)" fill-rule="evenodd" fill="#122826" d="'+symbols[t.symbol]+'"/></svg>'
}
const edit=el('edit')
function openEdit(title,content){
 edit.innerHTML='<div class="row modalHead"><h2>'+esc(title)+'</h2><button aria-label="Bezárás" id="cancel">✕</button></div>'+content
 el('cancel').onclick=()=>edit.close()
 if(!edit.open)edit.showModal()
 edit.scrollTop=0
}
const villaBase=location.protocol==='file:'?'http://localhost:5173/':document.documentElement.dataset.villaBase||'/'
const villaUsesHash=document.documentElement.hasAttribute('data-villa-hash')
const villaRoute=path=>villaBase+(villaUsesHash?'#'+path:path.slice(1))
el('castLibrary').href=villaRoute('/simtar')
const backLink=el('lobbyBack')
backLink.href=villaRoute('/')
if(document.referrer){
 const from=new URL(document.referrer)
 if(from.origin===location.origin&&['/season-editor','/survivor-editor'].includes(from.pathname)){
   backLink.href=from.pathname
   backLink.title='Vissza az előző szerkesztőbe'
   backLink.setAttribute('aria-label',backLink.title)
 }
}
el('modePicker').onclick=()=>{
 const formats=[
   ['villa','Villa','/season-editor?localMode=villa','home-villa.webp'],
   ['tour','Világturné','/season-editor?localMode=tour','home-world-tour.webp'],
   ['survivor','Survivor','/survivor-editor','home-survivor.webp'],
   ['island','Totál Dráma Sziget',null,'home-teaser-island.webp'],
   ['vote','Beszavazó show','/season-editor?localMode=vote-in'],
   ['stars','All Stars','/season-editor?localMode=all-stars'],
   ['squid','Squid Game','/squid-game']
 ]
 const cards=formats.map(([key,label,path,art])=>{
   const style=art?' style="--art:url(/backdrops/'+art+')"':''
   const content='<b>'+label+'</b><span>'+(!path?'✓ Jelenlegi mód':key==='stars'?'10 korábbi győztestől ›':'Megnyitás ›')+'</span>'
   return path?'<a class="format '+key+'" href="'+villaRoute(path)+'"'+style+'>'+content+'</a>':
     '<button class="format current" id="keepIsland" aria-current="true"'+style+'>'+content+'</button>'
 }).join('')
 openEdit('Játékmódok','<div class="formats">'+cards+'</div><a class="mainMenu" href="'+villaRoute('/')+'">← Vissza a főmenübe</a>')
 el('keepIsland').onclick=()=>edit.close()
}
function drawEditor(){
 const picked=draft.original?22:draft.ids.filter(id=>allowedCast?.has(id)).length
 for(const key of ['mix','switch','random','chooseCast'])el(key).hidden=!!draft.original
 el('castCount').textContent=picked+' / 22'
 el('chooseCast').disabled=!allowedCast?.size
 el('mix').disabled=picked<2
 el('switch').disabled=picked<2
 el('random').disabled=(allowedCast?.size??0)<22
 el('castAccess').hidden=!!draft.original||!!allowedCast&&allowedCast.size>=22
 el('castAccess').querySelector('span').textContent=!allowedCast?(castAccessFailed?'A Simtár betöltése sikertelen. Frissítsd az oldalt az újrapróbáláshoz.':'A Simtár betöltése…'):
   allowedCast.size+' választható Simed van. A saját évadhoz 22 Simre van szükséged.'
 el('castLibrary').hidden=!allowedCast
 el('classicCast').setAttribute('aria-pressed',String(!!draft.original))
 el('seasonTitle').value=draft.title
 el('order').value=draft.order
 el('crew').innerHTML=['host','guide'].map((role,i)=>{
   const m=byId.get(draft[role])
   return '<div class="crewMember">'+avatar(m)+'<span><small>'+(i?'Táborvezető':'Műsorvezető')+'</small>'+esc(m.name)+'</span></div>'
 }).join('')
 el('poster').innerHTML=['guide','host'].map(k=>'<img alt="" src="'+byId.get(draft[k]).src+'">').join('')
 el('teams').innerHTML=draft.teams.map((team,i)=>
   '<div class="squad" style="--ink:'+team.color+'"><button class="teamTitle" '+(draft.original?'disabled':'')+' data-team="'+i+'">'+emblem(team)+'<b>'+esc(team.name)+'</b><span>11 fő</span>'+(draft.original?'':'<span class="gear">✎</span>')+'</button><div class="roster">'+
   draft.ids.slice(i*11,i*11+11).map((id,j)=>{
      const m=draft.original||allowedCast?.has(id)?byId.get(id):null,slot=i*11+j
      if(!m)return '<button class="member" data-slot="'+slot+'" '+(!allowedCast?.size?'disabled':'')+'><span>+ Üres hely</span></button>'
      return '<button class="member" data-slot="'+slot+'" aria-pressed="'+(first===slot)+'" title="'+esc(m.name+' · '+m.traits.map(t=>traits[t]).join(', '))+'">'+avatar(m)+'<span>'+esc(m.name)+'</span></button>'
   }).join('')+'</div></div>').join('')
 el('switch').textContent=swap?'Mégse':'Helycsere'
 el('hint').textContent=draft.original?'A csapatbeosztás rögzített. A portréra kattintva módosíthatod a belépőt és a félelmet.':swap?(first<0?'Válaszd ki az első Simet.':'Most kattints arra, akivel helyet cserél.'):'A saját Simtáradban elérhető Simekből válogathatsz.'
 setVolume(volume)
 save()
}
function finishEdit(){edit.close();swap=false;first=-1;drawEditor()}
function teamEdit(i){
 const team=draft.teams[i],other=draft.teams[1-i]
 let symbol=team.symbol
 openEdit('Csapatarculat','<label>Csapatnév<input id="teamName" maxlength="24" value="'+esc(team.name)+'"></label><label>Csapatszín<input type="color" id="teamColor" value="'+team.color+'"></label><div class="tokens" id="tokens"></div><p id="issue" role="alert"></p><button class="go" id="teamOk">Mentés</button>')
 const tokens=()=>{
   el('tokens').innerHTML=symbols.map((_,j)=>'<button aria-label="'+['Borz','Hullám','Fenyő','Villám','Csillag','Láng'][j]+'" aria-pressed="'+(symbol===j)+'" data-symbol="'+j+'">'+emblem({symbol:j,color:el('teamColor').value})+'</button>').join('')
 }
 tokens()
 el('teamColor').oninput=tokens
 el('tokens').onclick=e=>{const b=e.target.closest('button');if(b){symbol=+b.dataset.symbol;tokens()}}
 el('teamOk').onclick=()=>{
   const name=el('teamName').value.trim(),color=el('teamColor').value
   if(!name||normalized(name)===normalized(other.name)||color===other.color)return el('issue').textContent='Válassz különböző nevet és színt a csapatoknak.'
   draft.teams[i]={name,color,symbol};finishEdit()
 }
}
function profile(slot){
 const id=draft.ids[slot],m=byId.get(id)
 openEdit(m.name,'<div class="profile">'+avatar(m)+'<div><small>'+esc(draft.teams[slot<11?0:1].name)+'</small><p>'+m.traits.map(t=>traits[t]).join(' · ')+'</p></div></div><label>Első mondat a stégen<textarea rows="3" maxlength="136" id="quote">'+esc(draft.lines[id]||'')+'</textarea></label><p class="helper">Ha üresen hagyod, az érkezési sorrend alapján kap szöveget.</p><div class="row"><button id="replace">Másik Sim választása</button><button class="go" id="lineOk">Mentés</button></div>')
 const {fear}=bio(m,draft)
 el('quote').parentElement.insertAdjacentHTML('beforebegin',
   goalCard(m)+
   '<label>Amitől tart<input id="fear" value="'+esc(fear)+'" maxlength="36" list="fears"></label>'+
   '<datalist id="fears">'+fears.map(f=>'<option value="'+f+'"></option>').join('')+'</datalist>')
 el('replace').hidden=!!draft.original
 el('replace').onclick=()=>picker(slot)
 el('lineOk').onclick=()=>{
   draft.lines[id]=el('quote').value.trim()
   draft.profiles??={}
   draft.profiles[id]={fear:el('fear').value.trim()||fear}
   finishEdit()
 }
}
function picker(slot){
 if(draft.original||!allowedCast?.size)return
 const available=availableCast()
 const tags=[...new Set(available.flatMap(m=>m.tags))].sort((a,b)=>a.localeCompare(b,'hu',{numeric:true}))
 const opts=arr=>arr.map(([k,v])=>'<option value="'+esc(k)+'">'+esc(v)+'</option>').join('')
 openEdit('Szereplőválogatás',
 '<div class="filters"><input id="find" placeholder="Név vagy készítő" aria-label="Keresés"><select aria-label="Címkék" id="tag"><option value="">Minden címke</option>'+opts(tags.map(t=>[t,t]))+'</select><select id="trait" aria-label="Jellemvonások"><option value="">Minden jellemvonás</option>'+opts(Object.entries(traits).sort((a,b)=>a[1].localeCompare(b[1],'hu')))+'</select></div><div class="choices" id="choices"></div><div class="row"><button id="less">‹ Előző</button><span id="page"></span><button id="more">Következő ›</button></div>')
 let page=0,used=new Set([draft.host,draft.guide,...draft.ids])
 function list(){
   const q=normalized(el('find').value),tag=el('tag').value,trait=el('trait').value
   const pool=available.filter(m=>normalized(m.name+' '+m.createdBy).includes(q)&&(!tag||m.tags.includes(tag))&&(!trait||m.traits.includes(trait)))
   el('choices').innerHTML=pool.slice(12*page,12*page+12).map(m=>
     '<button data-id="'+esc(m.id)+'" '+(used.has(m.id)?'disabled':'')+'>'+avatar(m)+'<b>'+esc(m.name)+'</b><span>'+(used.has(m.id)?'Már szerepel':m.traits.map(k=>traits[k]).join(' · '))+'</span></button>').join('')||'<p>Nincs találat.</p>'
   el('page').textContent=pool.length+' Sim · '+(page+1)+' / '+Math.max(1,Math.ceil(pool.length/12))
   el('less').disabled=page===0;el('more').disabled=(page+1)*12>=pool.length
 }
 for(const id of ['find','tag','trait'])el(id).oninput=()=>{page=0;list()}
 el('less').onclick=()=>{page--;list()}
 el('more').onclick=()=>{page++;list()}
 el('choices').onclick=e=>{
   const b=e.target.closest('button')
   if(!b||b.disabled||!allowedCast?.has(b.dataset.id)||draft.ids.includes(b.dataset.id))return
   draft.ids[slot]=b.dataset.id
   finishEdit()
 }
 list();el('find').focus()
}
el('teams').onclick=e=>{
 const b=e.target.closest('button')
 if(!b||b.disabled)return
 if(b.dataset.team!==undefined)return teamEdit(+b.dataset.team)
 const i=+b.dataset.slot
 if(!swap)return draft.original||allowedCast?.has(draft.ids[i])?profile(i):picker(i)
 if(first<0){first=i;drawEditor();return}
 const a=draft.ids
 ;[a[i],a[first]]=[a[first],a[i]]
 finishEdit()
}
el('switch').onclick=()=>{swap=!swap;first=-1;drawEditor()}
el('mix').onclick=()=>{draft.ids=shuffle(draft.ids);finishEdit()}
function confirmChange(label,text,fn){
 openEdit(label,'<p>'+text+'</p><button id="confirm" class="go">'+label+'</button>')
 el('confirm').onclick=()=>{fn();finishEdit()}
}
el('random').onclick=()=>confirmChange('Új szereplőgárda','A 22 versenyző helyére új Simeket sorsolunk. A két műsorvezető és a csapatarculat megmarad.',()=>{
 if(draft.original||(allowedCast?.size??0)<22)return
 const ids=shuffle([...allowedCast]),used=new Set(draft.ids)
 draft.ids=ids.filter(id=>!used.has(id)).concat(ids.filter(id=>used.has(id))).slice(0,22)
})
el('reset').onclick=()=>confirmChange('Alaphelyzet','Az évadcím, a szereplők, az egyéni belépők és a csapatok is visszaállnak.',()=>{draft=defaults()})
el('seasonTitle').oninput=e=>{draft.title=e.target.value;save()}
el('order').onchange=e=>{draft.order=e.target.value;save()}
el('volume').oninput=e=>{setVolume(+e.target.value/100);save()}
let waitingForGesture=false,lobbyEnabled=true
function menuMusic(on){
 waitingForGesture=false
 editorMusic=on
 tracks.theme.loop=on
 el('listen').setAttribute('aria-pressed',String(on))
 el('listen').textContent=on?'Ⅱ Zene':'♫ Zene'
 if(on)cue('theme')
 else silence()
}
function lobbyMusic(){
 if(lobbyEnabled&&!document.hidden&&!el('studio').hidden&&!el('movie').open)menuMusic(true)
}
el('listen').onclick=()=>{lobbyEnabled=!editorMusic;menuMusic(lobbyEnabled)}
function unlockLobby(e){
 if(waitingForGesture&&!e.target.closest('#listen'))lobbyMusic()
}
document.addEventListener('click',unlockLobby,true)
document.addEventListener('keydown',unlockLobby,true)
function snapshot(){
 const d=structuredClone(draft)
 delete d.custom
 d.title=d.title.trim()
 d.seed=seed()
 const rng=createRng(d.seed)
 const indices=d.ids.map((_,i)=>i)
 d.arrivals=d.order==='rows'?indices:d.order==='alternate'?indices.slice(0,11).flatMap(i=>[i,i+11]):rng.shuffle(indices)
 d.profiles=Object.fromEntries(d.ids.map(id=>[id,bio(byId.get(id),d)]))
 d.encounters=[5,10,16,21].map((p,j)=>({a:d.arrivals[p-1],b:d.arrivals[p],value:[3,-3,3,-3][j]}))
 return d
}
function vista(time){
 if(!el('studio').hidden && !document.hidden){
   const c=el('vista')
   lake.fit(c)
   lake.draw(c,reduced.matches?0:time/1000,{hero:true,focus:c.clientWidth<600?1050:900,ship:reduced.matches?.43:(time/23000+.25)%1})
 }
}
drawEditor()
lobbyMusic()
vista(0)
setInterval(()=>{if(!reduced.matches)vista(performance.now())},60)
addEventListener('resize',()=>vista(performance.now()))

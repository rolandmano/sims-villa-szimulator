const person = i => esc(catalog.cast[i].name)
let season, broadcastSound=true
let episode = 0, cut = 0, timer
let elapsed=0,stamp=0,impacted=false
const splash=new Audio('audio/Csobbanas.mp3')
const activeShow=()=>episode===season.shows.length?season.special:season.shows[episode]
const activeShot=()=>activeShow().shots[cut]
const episodeJump=el('jumpEpisode')
episodeJump.innerHTML=[...catalog.episodes,specialEpisode].map(({n,title})=>'<option value="'+(n-1)+'">'+pad(n)+'. '+esc(title)+'</option>').join('')
episodeJump.onchange=()=>goToCut(+episodeJump.value,0,true)
function results(show) {
  const {result,ep,shots} = show
  if (cut < shots.length-1) return ''
  if (result) {
    return '<details><summary>Szavazatok megmutatása</summary>'+result.rounds.map((ballots,j) =>{
      const counts=new Map()
      for(const [,id] of ballots)counts.set(id,(counts.get(id)||0)+1)
      const total=[...counts].sort((a,b)=>b[1]-a[1]).map(([id,n])=>person(id)+' ('+n+')').join(' · ')
      const booth=shots.filter(s=>(s.ritual==='ballot'||s.hotelCut==='ballot')&&s.round===j)
      return '<h3>'+(j?'Újraszavazás':'Első kör')+'</h3><p>'+total+'</p><div class="grid">'+
        ballots.map(([a,b],i) => '<div>'+person(a)+' → <strong>'+person(b)+'</strong>'+
          (booth[i]?'<br><span>'+esc(booth[i].observation)+'</span>':'')+'</div>').join('')+'</div>'
    }).join('')+(result.duel.length?'<p>'+(ep.n<=22?'Sorshúzás · ':'Párbaj · ')+result.duel.map(person).join(', ')+
      (show.hotel?' · A kulcs gazdája '+person(result.out):ep.n<=21?' · A rövid szál gazdája '+person(result.out)+'.':'')+'</p>':'')+'</details>'
  }
  return ep.n===26 ? '<h3>Végeredmény</h3><div class="grid">'+season.standings.map((i,j) => '<div>'+(j+1)+'. '+person(i)+'</div>').join('')+'</div>' : ''
}
function render(keep=false) {
  episodeFilm.pause()
  if(!keep){elapsed=0;impacted=false}
  splash.pause()
  stamp=performance.now()
  const show = activeShow()
  const {shots,ep} = show
  const scene = shots[cut]
  const ending = scene.finalCut==='end'||scene.caseCut==='end'
  const stage = el('stage')
  const faces = scene.people.map(i => '<div class="face">'+avatar(catalog.cast[i])+'<span>'+person(i)+'</span></div>').join('')
  island.layout(show)
  stage.players=null
  stage.className = scene.kind
  stage.innerHTML = '<div class="view"></div><div class="caption"><small>'+esc(scene.label)+'</small><h1>'+
    (scene.kind==='intro'?'Totál Dráma<br><i>Sziget</i>':esc(scene.headline))+'</h1><p>'+esc(scene.text)+'</p></div>'+
    (faces?'<div class="faces '+(scene.people.length>3?'many':'')+'">'+faces+'</div>':'')
  el('mark').textContent = pad(ep.n)+(show===season.special?' · Különkiadás · ':' / 26   •   ')+ep.title
  el('mark').hidden=false
  campPlayer.mount(scene,stage)
  campPlayer.chapters(shots,cut)
  el('counter').textContent = (cut+1)+' / '+shots.length
  progress(scene)
  const photo=stage.querySelector('#passenger')
  if(photo&&!photo.complete)photo.onload=()=>{if(photo.isConnected)progress(scene)}
  island.describe(show,scene,ending)
  el('prev').disabled = episode===0 && cut===0
  const postMatch=show.dodge&&(scene.kind==='victory'||cut===shots.length-1)
  const postShow=show.talent&&(scene.show==='win'||cut===shots.length-1)
  el('extra').innerHTML = results(show)+(postMatch?dodgeSet.report(show.dodge):'')+(postShow?theatre.report(show.talent):'')+
    (show.forest&&(scene.trail==='result'||cut===shots.length-1)?woodland.report(show.forest):'')+
    (show.extreme&&(scene.stunt==='result'||cut===shots.length-1)?extremeFilm.report(show.extreme):'')+
    (show.drill&&(scene.drillCut==='result'||cut===shots.length-1)?drillFilm.report(show.drill):'')+
    (show.trust&&(scene.trustCut==='result'||cut===shots.length-1)?trustFilm.report(show.trust):'')+
    (show.kitchen&&(scene.kitchen==='result'||cut===shots.length-1)?kitchenFilm.report(show.kitchen):'')+
    (show.paint&&(scene.hunt==='result'||cut===shots.length-1)?paintFilm.report(show.paint):'')+
    (show.canoe&&scene.river==='result'?canoeFilm.report(show.canoe):'')+
    (show.courage&&(scene.fearCut==='result'||cut===shots.length-1)?fearStage.report(show.courage):'')
  for(const details of el('extra').querySelectorAll('details')){
    details.ontoggle=()=>{if(details.open&&details.isConnected)stop()}
  }
  episodeJump.value=String(episode)
  islandSaves.stage()
  if (ending) stop()
  if(timer)broadcastTrack()
}
function progress(scene){
  // A cutaway's decoded images must redraw the reel at its own clock.
  if(scene.broll)scene=activeShot()
  const frac=elapsed/campPlayer.seconds(scene)
  el('meter').style.width = 100*frac+'%'
  el('position').value=Math.floor(frac*1000)
  if(el('set'))campPlayer.draw(scene,elapsed)
  island.update(scene,frac)
  islandSaves.record()
}
function goToCut(n,i,play,at=0){
  stop()
  island.dismiss(false)
  episode=n;cut=i
  elapsed=at;impacted=false
  render(true)
  if(play)el('play').click()
  if(el('arena').hidden)window.scrollTo(0,0)
}
function tick(now){
  if(!timer)return
  const scene=activeShot()
  elapsed+=Math.max(0,(now-stamp)/1000)*island.speed
  stamp=now
  if(scene.music && playing===scene.music){
    const audio=tracks[playing]
    if(!audio.seeking && !audio.paused && audio.readyState>=2){
      const position=audio.currentTime-scene.offset
      if(Math.abs(position-elapsed)<.5)elapsed=Math.max(0,position)
    }
  }
  if(scene.row?.jump && elapsed>=cliffFilm.impact&&!impacted){
    impacted=true
    if(broadcastSound&&volume&&elapsed<cliffFilm.impact+.4){
      splash.volume=volume*.71;splash.currentTime=0;splash.play().catch(()=>{})
    }
  }
  if(elapsed>=campPlayer.seconds(scene)-.008){
    step(1)
  }else progress(scene)
  if(timer)timer=requestAnimationFrame(tick)
}
function step(d) {
  cut+=d
  if (cut<0) {
    episode=Math.max(0,episode-1)
    cut=activeShow().shots.length-1
  } else if (cut>=activeShow().shots.length) {
    episode=(episode+1)%season.program.length
    cut=0
  }
  render()
}
function stop() {
  if(timer)islandSaves.record(false,true)
  episodeFilm.pause()
  silence()
  splash.pause()
  cancelAnimationFrame(timer)
  timer=undefined
  island.playIcon(false)
}
el('play').onclick = () => {
  if (timer) return stop()
  if(activeShot().caseCut==='end'||activeShot().finalCut==='end')step(1)
  stamp=performance.now()
  timer=requestAnimationFrame(tick)
  broadcastTrack(true)
  island.playIcon(true)
}
el('prev').onclick = () => step(-1)
el('next').onclick = () => {
  if(activeShot().finalCut==='end')return goToCut(26,0,true)
  step(1)
}
el('position').oninput=e=>{
  const s=activeShot()
  elapsed=+e.target.value/1000*campPlayer.seconds(s)
  impacted=elapsed>=cliffFilm.impact
  splash.pause()
  stamp=performance.now()
  progress(s)
  if(timer)broadcastTrack(true)
}
function broadcastTrack(force=false){
  episodeFilm.sync()
  if(!broadcastSound || !timer){splash.pause();return silence()}
  const {kind,music,offset,show}=activeShot()
  if(show==='quiet')return silence()
  if(music){
    tracks[music].playbackRate=island.speed
    if(force||playing!==music||tracks[music].paused||Math.abs(tracks[music].currentTime-offset-elapsed)>.16)cue(music,offset+elapsed)
    return
  }
  const key=kind==='fire'||kind==='dock'?'fire':kind==='gold'?'closing':'arrival'
  tracks[key].playbackRate=island.speed
  if(playing!==key)cue(key,key==='fire'?1.1:key==='closing'?24:0)
}
el('sound').onclick=()=>{
  if(!volume){setVolume(.56);save();broadcastSound=true}
  else broadcastSound=!broadcastSound
  island.soundIcon()
  broadcastTrack()
}
function showBroadcast(){
  el('studio').hidden=true
  el('show').hidden=false
  island.soundIcon()
  el('onAir').textContent=live.title
  render(true)
  window.scrollTo(0,0)
}
function startSeason(config,run){
  islandSaves.attach(config,run)
  live=config
  catalog.cast=live.ids.map(id=>byId.get(id))
  season=simulate(live.seed,live)
  islandSaves.trackReward()
  episode=0;cut=3;elapsed=0;impacted=false
  island.reset()
  el('lastSeason').hidden=false
  showBroadcast()
  el('play').click()
}
el('start').onclick=()=>{
  if(!islandCloud.ready||!canStartDraft())return
  const config=snapshot()
  menuMusic(false)
  islandSaves.intro(config)
}
function wide(toggle){
  el('broadcast').classList.toggle('wide',toggle)
  document.body.classList.toggle('inFilm',toggle)
  island.wideIcon()
  if(el('set'))campPlayer.draw(activeShot(),elapsed)
}
el('wide').onclick=island.expand
window.addEventListener('resize',()=>{if(!el('show').hidden&&el('guide').hidden&&el('set'))campPlayer.draw(activeShot(),elapsed)})
el('back').onclick=()=>{
  islandSaves.record(false,true)
  stop()
  island.leave()
  for(const a of Object.values(tracks))a.playbackRate=1
  el('studio').hidden=false;el('show').hidden=true
  lobbyMusic();drawEditor();vista(performance.now());window.scrollTo(0,0)
}
el('lastSeason').onclick=()=>{menuMusic(false);showBroadcast()}
el('replay').onclick=()=>{stop();island.leave();for(const a of Object.values(tracks))a.playbackRate=1;film.run(live,false,showBroadcast,showBroadcast)}
document.addEventListener('keydown',e => {
  if(el('movie').open||el('show').hidden||el('library').open)return
  if(!el('guide').hidden){
    if(e.key==='Escape')island.dismiss()
    return
  }
  if(e.key==='Escape'){
    if(!el('arena').hidden)island.exit()
    else wide(false)
    return
  }
  if(e.target.matches('input,select')||e.code==='Space'&&e.target.closest('#rail,button[data-panel],button[data-profile]'))return
  if(e.code==='Space'){e.preventDefault();el('play').click()}
  if(e.key==='ArrowRight') el('next').click()
  if(e.key==='ArrowLeft') el('prev').click()
})
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&!el('movie').open){
    if(editorMusic)menuMusic(false)
    else stop()
  }else if(!document.hidden)lobbyMusic()
})

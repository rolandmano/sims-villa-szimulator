{
  const root = document.currentScript.src
  const home = () => location.replace("/")
  const start = () => {
    for (const name of ["decor.js","data.js","goals.js","premiere.js","ceremony.js","night.js","dodge.js","talent.js","forest.js","courage.js","canoe.js","paint.js","kitchen.js","trust.js","drill.js","extreme.js","banquet.js","endurance.js","campScenes.js","keys.js","hide.js","bike.js","horror.js","wild.js","duet.js","hotel.js","bay.js","way.js","dare.js","finale.js","special.js","season.js","lake.js","originals.js","studio.js","campIcons.js","costumeFits.js","arrivals.js","muster.js","movie.js","campArt.js","councilSet.js","firePlayer.js","watchSet.js","court.js","theatre.js","woodland.js","fearSet.js","canoeFilm.js","paintFilm.js","kitchenFilm.js","trustFilm.js","drillFilm.js","extremeFilm.js","banquetFilm.js","enduranceFilm.js","filmBrush.js","keyFilm.js","hideFilm.js","bikeFilm.js","horrorFilm.js","wildFilm.js","duetFilm.js","hotelFilm.js","bayFilm.js","wayFilm.js","dareFilm.js","finaleFilm.js","specialFilm.js","campLife.js","cliffFilm.js","teamFinal.js","poolFilm.js","campPlayer.js","commentary.js","episodeFilm.js","resultsBook.js","seasonPages.js","island.js","player.js","islandCloud-presence-bd38ef1865a3.js","islandReward.js","islandSaves.js","casting.js"]) {
      const script = document.createElement('script')
      script.async = false
      script.src = new URL(name, root)
      document.body.append(script)
    }
  }
  if (!window.islandDb) home()
  else window.islandDb.auth.getSession().then(({data,error}) => {
    if (error || !data.session) return home()
    start()
  }).catch(home)
}
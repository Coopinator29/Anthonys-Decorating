import { useEffect, useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiMaximize2, FiPause, FiPlay, FiX } from 'react-icons/fi'
import './gallery.css'

const photos = [
  [5748,'Bedroom with dark wall panelling and fitted wardrobes'],
  [7057,'Grey kitchen with pendant lights over the island'],
  [1906,'White kitchen with a yellow splashback'],
  [1727,'Breakfast bar against a grey feature wall'],
  [5700,'Bedroom masked for spraying with ceiling repairs visible'],
  [5701,'Protected bedroom walls and patched ceiling'],
  [5643,'Covered bed beside natural wood wardrobes'],
  [5644,'Recessed ceiling lights above the protected bed'],
  [5645,'Bedroom with timber cupboard doors before painting'],
  [5745,'Finished bedroom with pale wardrobes and dark panelling'],
  [5746,'Painted wardrobes opposite the panelled wall'],
  [5747,'White wardrobe doors beneath recessed lights'],
  [5749,'Charcoal wall panels beside the bed'],
  [5750,'Bedroom looking towards the window and white cabinets'],
  [1907,'White cabinets and tiled kitchen floor'],
  [1661,'Open kitchen with a steel fridge and pale walls'],
  [1662,'Light walls around a kitchen extractor hood'],
  [1663,'Kitchen window above a dark worktop'],
  [1711,'Charcoal kitchen walls framing a white window'],
  [1712,'Dark grey paint around the cooker hood and doorway'],
  [1713,'White kitchen cabinets against grey walls'],
  [1714,'Painted kitchen wall with a white radiator'],
  [1725,'Finished kitchen with a breakfast bar and black stools'],
  [1726,'Kitchen and dining area with grey walls'],
  [1728,'Grey dining wall with zebra artwork'],
  [1729,'White vaulted ceiling and timber double doors'],
  [1664,'Narrow hallway with contrasting wall finishes'],
  [1710,'Charcoal hallway with a white radiator'],
  [1665,'Cloakroom with light walls and white fittings'],
  [1708,'Cloakroom with dark walls and a white basin'],
  [1709,'Grey cloakroom viewed through the doorway']
] as const
const count = photos.length
const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export default function Gallery() {
  const rail = useRef<HTMLDivElement>(null)
  const viewer = useRef<HTMLDialogElement>(null)
  const touch = useRef(0)
  const [first, setFirst] = useState(0)
  const [selected, select] = useState<number | null>(null)
  const [paused, pause] = useState(() => !!reduced())
  const [active, activate] = useState(false)
  const [hover, setHover] = useState(false)
  const [idle, reset] = useState(0)

  function move(step: number) {
    const el = rail.current!
    const width = el.children[1].getBoundingClientRect().left - el.children[0].getBoundingClientRect().left
    const end = el.scrollWidth - el.clientWidth
    const wrap = step > 0 ? el.scrollLeft >= end - 1 : el.scrollLeft <= 1
    const left = wrap ? (step > 0 ? 0 : end) : (Math.round(el.scrollLeft / width) + step) * width
    el.scrollTo({ left, behavior: reduced() || wrap ? 'instant' : 'smooth' })
  }

  useEffect(() => {
    if (!window.IntersectionObserver) return
    const observer = new IntersectionObserver(([entry]) => activate(entry.intersectionRatio >= .5), { threshold: .5 })
    observer.observe(rail.current!)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!active || paused || hover || selected !== null) return
    const timer = window.setInterval(() => {
      if (!document.hidden && !rail.current?.querySelector('button:focus-visible')) move(1)
    }, 6000)
    return () => clearInterval(timer)
  }, [active, paused, hover, selected, idle])

  function browse(step: number) {
    select(i => ((i ?? 0) + step + count) % count)
  }

  return <section id="gallery" className="wrap gallery" aria-label="Recent work"
    onPointerDown={() => reset(Date.now())}>
    <h2>Recent work</h2>
    <div className="rail" ref={rail}
      onPointerEnter={e => e.pointerType === 'mouse' && setHover(true)}
      onPointerLeave={() => setHover(false)}
      onScroll={e => {
        const el = e.currentTarget
        const width = el.children[1].getBoundingClientRect().left - el.children[0].getBoundingClientRect().left
        setFirst(Math.round(el.scrollLeft / width))
        reset(Date.now())
      }}>
      {photos.map(([id,alt],i) => <button key={id} aria-label={`Enlarge photo ${i+1}: ${alt}`}
        onClick={() => { select(i); viewer.current?.showModal() }}>
        <img src={`/gallery/${id}-sm.webp`} alt={alt} loading="lazy"/>
        <FiMaximize2/>
      </button>)}
    </div>
    <div className="controls">
      <button aria-label={paused ? 'Play slideshow' : 'Pause slideshow'} onClick={() => pause(!paused)}>
        {paused ? <FiPlay/> : <FiPause/>}
      </button>
      <span className="progress"><span style={{width: `${100*(first+1)/count}%`}}/></span>
      <span>{first+1} / {count}</span>
      <button aria-label="Previous photos" onClick={() => move(-1)}><FiArrowLeft/></button>
      <button aria-label="Next photos" onClick={() => move(1)}><FiArrowRight/></button>
    </div>
    <dialog ref={viewer} aria-label="Full-size photos" onClose={() => select(null)}
      onClick={e => { if (e.target === e.currentTarget) viewer.current?.close() }}
      onKeyDown={e => {
        if (e.key === 'ArrowRight') browse(1)
        if (e.key === 'ArrowLeft') browse(-1)
      }}
      onTouchStart={e => touch.current = e.touches[0].clientX}
      onTouchEnd={e => {
        const dx = e.changedTouches[0].clientX - touch.current
        if (Math.abs(dx) > 50) browse(dx < 0 ? 1 : -1)
      }}>
      <button className="close" aria-label="Close photo" onClick={() => viewer.current?.close()}><FiX/></button>
      {selected !== null && <>
        <img key={selected} src={`/gallery/${photos[selected][0]}.jpg`} alt={photos[selected][1]}/>
        <div className="controls">
          <button aria-label="Previous photo" onClick={() => browse(-1)}><FiArrowLeft/></button>
          <span aria-live="polite">{selected+1} / {count}</span>
          <button aria-label="Next photo" onClick={() => browse(1)}><FiArrowRight/></button>
        </div>
      </>}
    </dialog>
  </section>
}

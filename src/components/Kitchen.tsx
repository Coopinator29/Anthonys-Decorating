import { useRef, useState } from 'react'
import { FiMaximize2 } from 'react-icons/fi'
import PhotoViewer from './PhotoViewer'
import './rooms.css'

const photos: [string, string][] = [
  ['/chesham/kitchen-3.webp', 'Dark kitchen island and pale cabinetry beside the garden doors'],
  ['/chesham/kitchen-1.webp', 'Kitchen looking towards the garden beneath a skylight'],
  ['/chesham/kitchen-2.webp', 'Blue island with a white worktop and built-in ovens beyond'],
  ['/chesham/kitchen-4.webp', 'Kitchen island, cabinets and floor covered during decorating']
]

export default function Kitchen() {
  const viewer = useRef<HTMLDialogElement>(null)
  const [selected, select] = useState<number | null>(null)

  return <section id="chesham-bois" className="wrap gallery rooms" aria-labelledby="kitchen-title">
    <div className="label mb-3">Chesham Bois</div>
    <h2 id="kitchen-title" className="mb-6">Kitchen redecoration</h2>
    <div className="tiles">
      {photos.map(([src, alt], i) =>
        <button key={src} aria-label={`Enlarge ${alt}`} onClick={() => { select(i); viewer.current?.showModal() }}>
          <img loading="lazy" src={src.replace('.webp', '-sm.webp')} alt={alt}/>
          <FiMaximize2/>
        </button>)}
    </div>
    <PhotoViewer viewer={viewer} selected={selected} select={select} photos={photos}/>
  </section>
}

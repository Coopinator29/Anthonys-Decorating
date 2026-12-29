import { useRef, type RefObject, type Dispatch, type SetStateAction } from 'react'
import { FiArrowLeft, FiArrowRight, FiX } from 'react-icons/fi'

type ViewerProps = {
  viewer: RefObject<HTMLDialogElement | null>
  selected: number | null
  select: Dispatch<SetStateAction<number | null>>
  photos: [string, string][]
}

export default function PhotoViewer({ viewer, selected, select, photos }: ViewerProps) {
  const touch = useRef(0)
  const count = photos.length
  function browse(step: number) {
    select(i => ((i ?? 0) + step + count) % count)
  }

  return (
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
        <img key={selected} src={photos[selected][0]} alt={photos[selected][1]}/>
        <div className="controls">
          <button aria-label="Previous photo" onClick={() => browse(-1)}><FiArrowLeft/></button>
          <span aria-live="polite">{selected+1} / {count}</span>
          <button aria-label="Next photo" onClick={() => browse(1)}><FiArrowRight/></button>
        </div>
      </>}
    </dialog>
  )
}

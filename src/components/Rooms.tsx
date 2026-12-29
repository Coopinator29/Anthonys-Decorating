import { useRef, useState } from 'react'
import { FiGrid, FiMaximize2 } from 'react-icons/fi'
import PhotoViewer from './PhotoViewer'
import './rooms.css'

const rooms = ['All rooms', 'Living room', 'Kitchen', 'Bedrooms', 'Bathroom', 'Hallway']
const shots = [
  [6681,1,'Sunlit sitting room with exposed oak beams and grey sofas'],
  [6302,2,'Kitchen island and seating under recessed lights'],
  [7027,3,'Bedroom with sloping ceilings and a garden view'],
  [7030,4,'Freestanding bath against grey walls'],
  [4963,3,'White bedroom walls and black ceiling beams'],
  [4955,5,'Entrance hall with dark beams and a painted staircase'],
  [4944,1,'Furniture and floors covered in the beamed sitting room'],
  [4945,1,'Sitting room prepared for painting around the fireplace'],
  [6274,2,'Kitchen windows and protected worktops'],
  [6277,2,'Covered kitchen furniture and ceiling spotlights'],
  [6278,2,'Kitchen island protected beneath pendant lights'],
  [6303,2,'Finished kitchen with grey cabinetry and a seating area'],
  [6304,2,'Island worktop and painted kitchen cabinets'],
  [6305,2,'Daylight across the kitchen walls and island'],
  [4956,3,'Protected bed beneath the dormer window'],
  [4957,3,'Bedroom doorway and white sloping ceiling'],
  [4958,3,'Bedroom cupboards and painted door frame'],
  [4959,3,'Panelled doors beneath the eaves'],
  [4962,3,'Bed beneath exposed dark beams'],
  [7028,3,'White cupboard door in the light from a roof window'],
  [7029,3,'Finished fitted cupboards beside a skylight'],
  [4960,4,'Grey bathroom walls between white windows'],
  [4961,4,'Roll-top bath under a sloped ceiling'],
  [4951,5,'Hallway steps with pale walls and white trim']
] as const

export default function Rooms() {
  const [room, setRoom] = useState(0)
  const [expanded, expand] = useState(false)
  const [selected, select] = useState<number | null>(null)
  const viewer = useRef<HTMLDialogElement>(null)
  const section = useRef<HTMLElement>(null)
  const list = shots.filter(([,r]) => !room || room === r)
  const compact = !room && !expanded

  return <section className="wrap gallery rooms" id="rooms" ref={section} aria-labelledby="rooms-title">
    <div className="room-heading">
      <h2 id="rooms-title">Room by room</h2>
      <span aria-live="polite">{list.length} photos</span>
    </div>
    <div className="filters" role="group" aria-label="Filter by room">
      {rooms.map((name,i) => <button key={name} aria-pressed={room === i}
        onClick={() => { setRoom(i); expand(false) }}>{name}</button>)}
    </div>
    <div className={compact ? 'tiles feature' : 'tiles'}>
      {list.slice(0,compact ? 5 : undefined).map(([id,,alt],i) =>
        <button key={id} aria-label={`Enlarge ${alt}`} onClick={() => { select(i); viewer.current?.showModal() }}>
          <img loading="lazy" src={`/rooms/${id}${compact && !i ? '' : '-sm'}.webp`} alt={alt}/>
          <FiMaximize2/>
        </button>)}
    </div>
    {!room && <button className="show-all" aria-expanded={expanded} onClick={() => {
      if (expanded) section.current?.scrollIntoView()
      expand(!expanded)
    }}><FiGrid/>{expanded ? 'Show fewer photos' : `Show all ${shots.length} photos`}</button>}
    <PhotoViewer viewer={viewer} selected={selected} select={select}
      photos={list.map(([id,,alt]) => [`/rooms/${id}.webp`,alt])}/>
  </section>
}

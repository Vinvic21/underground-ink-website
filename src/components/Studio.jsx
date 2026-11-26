import useReveal from './useReveal.js'

const shots = [
  { src: '/images/interior.webp', w: 670, h: 760, alt: 'Shop interior with black and red partitions, a checkerboard floor and flash art on display' },
  { src: '/images/street-view.webp', w: 502, h: 760, alt: 'Red single-storey building on the street, seen from across the road' }
]

export default function Studio() {
  const ref = useReveal()
  return (
    <section className="section" id="studio">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">The space</p>
          <h2>Inside the shop</h2>
          <p className="sub">Look for the red building at Suite B on Albert Pike Road.</p>
        </div>
        <div className="studio-grid reveal" ref={ref}>
          {shots.map(s => (
            <figure key={s.src} className="clay">
              <img src={s.src} width={s.w} height={s.h} loading="lazy" alt={s.alt} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

// Single source of truth for business details. Update here only.
// Source: the business's Google Maps listing and supplied photos.
export const business = {
  name: 'UnderGround Ink',
  category: 'Tattoo shop',
  street: '304 Albert Pike Rd Ste B',
  city: 'Hot Springs',
  region: 'AR',
  postalCode: '71913',
  phoneDisplay: '+1 501-547-3771',
  phoneHref: 'tel:+15015473771',
  hours: [
    { day: 'Monday', time: 'Closed' },
    { day: 'Tuesday', time: '2 – 9 pm' },
    { day: 'Wednesday', time: '2 – 9 pm' },
    { day: 'Thursday', time: '2 – 10 pm' },
    { day: 'Friday', time: '1:30 – 11 pm' },
    { day: 'Saturday', time: '1:30 – 11 pm' },
    { day: 'Sunday', time: 'Closed' }
  ]
}

export const fullAddress = `${business.street}, ${business.city}, ${business.region} ${business.postalCode}`
export const directionsHref =
  'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(`${business.name}, ${fullAddress}`)

// Only photos supplied by the business. Add more by dropping files in public/images and listing them here.
export const gallery = [
  { src: '/images/blinders-skull.webp', alt: 'Traditional-style skull in a flat cap with a cigarette and a banner reading Blinders, on a calf', w: 353, h: 461 },
  { src: '/images/koi-back.webp', alt: 'Large black and grey back piece of a spotted fish with flowing wave patterns', w: 467, h: 609 }
]

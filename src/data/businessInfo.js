// Single source of truth for business details. Update here only.
// Source: the business's Google Maps listing and supplied photos.
export const business = {
  name: 'UnderGround Ink',
  category: 'Tattoo shop',
  street: '304 Albert Pike Rd Ste B',
  city: 'Hot Springs',
  region: 'AR',
  postalCode: '71913',
  whatsappDisplay: '+1 (936) 758-1151',
  whatsappNumber: '19367581151', // digits only, country code first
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
export const bookingMessage =
  `Hello ${business.name}! 👋\n` +
  `I'd like to book a tattoo appointment.\n\n` +
  `My name: \n` +
  `Tattoo idea: \n` +
  `Placement on body: \n` +
  `Approximate size: \n` +
  `Preferred day and time: \n\n` +
  `Thank you!`

export const whatsappHref =
  `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(bookingMessage)}`

export const directionsHref =
  'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(`${business.name}, ${fullAddress}`)

// Only photos supplied by the business. Add more by dropping files in public/images and listing them here.
export const gallery = [
  { src: '/images/blinders-skull.webp', alt: 'Traditional-style skull in a flat cap with a cigarette and a banner reading Blinders, on a calf', w: 353, h: 461 },
  { src: '/images/koi-back.webp', alt: 'Large black and grey back piece of a spotted fish with flowing wave patterns', w: 467, h: 609 }
]
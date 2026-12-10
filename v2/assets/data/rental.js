/*
 * Rental fleet and day rates in USD, as supplied by Fernandes (mail N. Moredjo, 8 Dec 2026).
 * week:  day rate when renting on a weekly basis
 * month: day rate when renting on a monthly basis (28 days or more)
 * Same deposit for every category; 65 km per day included. No trucks in the rental fleet.
 */
window.FAH_RENTAL = {
  deposit: 250,
  kmPerDay: 65,
  monthFrom: 28,                       // rentals of 28 days or more get the monthly day rate
  categories: [
    { id: 'suv',     name: 'SUV',      img: 'honda/cr-v/15860.jpg',              pos: 'center',     blurb: 'Room for family, luggage and long trips' },
    { id: 'mini',    name: 'Mini SUV', img: 'honda/hr-v/hr-v-2022-rhd-exterior-493.jpg', pos: 'center', blurb: 'Compact, high seating, easy in the city' },
    { id: 'pickup',  name: 'Pick-ups', img: 'isuzu/d-max/hero.png',              pos: '62% center', blurb: 'For projects, the field and the interior' },
    { id: 'sedan',   name: 'Sedans',   img: 'honda/city/21.jpg',                 pos: '55% 60%',    blurb: 'Economical for the city and the road' }
  ],
  fleet: [
    { cat: 'sedan',  name: 'Honda City',            week: 35,  month: 25 },
    { cat: 'mini',   name: 'Honda HR-V',            week: 65,  month: 45 },
    { cat: 'mini',   name: 'Subaru XV / Crosstrek', week: 65,  month: 45 },
    { cat: 'suv',    name: 'Subaru Forester',       week: 85,  month: 60 },
    { cat: 'suv',    name: 'Honda CR-V',            week: 85,  month: 60 },
    { cat: 'suv',    name: 'Isuzu MU-X',            week: 125, month: 100 },
    { cat: 'pickup', name: 'Isuzu D-MAX 4x4 AT',    week: 100, month: 100 },
    { cat: 'pickup', name: 'VW Amarok 4 cyl.',      week: 100, month: 100 },
    { cat: 'pickup', name: 'VW Amarok V6',          week: 150, month: 125 }
  ]
};

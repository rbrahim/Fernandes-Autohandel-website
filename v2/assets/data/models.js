/*
 * Fernandes Autohandel: vehicle catalogue (version 2).
 * One record per model. Feeds the Vehicles menu, the homepage, brand pages and compare.
 * Later this maps 1:1 onto an Umbraco document type ("Vehicle model").
 *
 * world:  "vehicles" (everything sold under Vehicles, grouped per brand) | "trucks" (own menu item + trucks.html)
 * group:  brand (Vehicles) or series family (Trucks)
 * type:   category inside the brand; FAH_TYPE_ORDER sets the order in menus
 * from:   "from" price in USD as supplied by Fernandes (Dec 2026); null = price on request
 * yt:     official right-hand-drive YouTube video (optional)
 * page:   own model page, if it exists
 * studio: studio shot on a white background (optional), shown whole in menus and brand pages
 * noPhoto: placeholder image until Fernandes supplies a photo
 */
window.FAH_MODELS = [
  // ---------- Honda ----------
  { id: 'city',     world: 'vehicles', brand: 'Honda', group: 'Honda', name: 'City',       type: 'Sedan',       power: 'Petrol', page: 'city.html',   from: 31350, img: 'honda/city/21.jpg',            pos: '55% 60%', yt: 'iWGNo6GLzDU', ytBy: 'Honda Thailand', studio: 'honda/city/studio.jpg' },
  { id: 'hr-v',     world: 'vehicles', brand: 'Honda', group: 'Honda', name: 'HR-V',       type: 'Compact SUV', power: 'Petrol', page: 'hr-v.html', from: 41000, img: 'honda/hr-v/13471.jpg',      pos: 'center',  yt: 'xstt1aEP6-c', ytBy: 'Honda Thailand', studio: 'honda/hr-v/studio.jpg' },
  { id: 'elevate',  world: 'vehicles', brand: 'Honda', group: 'Honda', name: 'Elevate',    type: 'Compact SUV', power: 'Petrol', page: 'elevate.html',   from: 34950, img: 'honda/elevate/hero.jpg',        pos: 'center', studio: 'honda/elevate/studio.jpg' },
  { id: 'cr-v',     world: 'vehicles', brand: 'Honda', group: 'Honda', name: 'CR-V',       type: 'SUV',         power: 'Petrol', page: 'cr-v.html',   from: 59400, img: 'honda/cr-v/15860.jpg',          pos: 'center',  yt: '7D9FGdUdTeE', ytBy: 'Honda Thailand', studio: 'honda/cr-v/studio.jpg' },
  { id: 'foreman',  world: 'vehicles', brand: 'Honda', group: 'Honda', name: 'Foreman',    type: 'ATV & UTV',   power: 'Petrol', page: 'foreman.html',   from: null,  img: 'atv/foreman.jpg',               pos: '60% center', studio: 'atv/foreman-studio.jpg' },
  { id: 'pioneer',  world: 'vehicles', brand: 'Honda', group: 'Honda', name: 'Pioneer 700', type: 'ATV & UTV',  power: 'Petrol', page: 'pioneer.html',   from: null,  img: 'atv/pioneer.jpg',               pos: '60% center', studio: 'atv/pioneer-studio.jpg' },
  // ---------- GAC ----------
  { id: 'aion-ut',  world: 'vehicles', brand: 'GAC',   group: 'GAC',   name: 'Aion UT',    type: 'Hatchback',   power: 'Electric', page: 'aion-ut.html', from: 29500, img: 'gac/aion-ut/kv.jpg',            pos: 'center', studio: 'gac/aion-ut/studio.jpg' },
  { id: 'gs3',      world: 'vehicles', brand: 'GAC',   group: 'GAC',   name: 'GS3 Emzoom', type: 'Compact SUV', power: 'Petrol', page: 'gs3.html',   from: 29550, img: 'gac/gs3/hero.jpg',              pos: 'center', studio: 'gac/gs3/studio.jpg' },
  { id: 'emkoo',    world: 'vehicles', brand: 'GAC',   group: 'GAC',   name: 'Emkoo',      type: 'SUV',         power: 'Petrol', page: 'emkoo.html',   from: 37750, img: 'gac/emkoo/hero.jpg',            pos: 'center', studio: 'gac/emkoo/studio.jpg' },
  { id: 'aion-v',   world: 'vehicles', brand: 'GAC',   group: 'GAC',   name: 'Aion V',     type: 'SUV',         power: 'Electric', page: 'aion-v.html', from: 39450, img: 'gac/aion/r23.jpg',  pos: '40% center', yt: '8hLUmLvYkgw', ytBy: 'GAC Pakistan', studio: 'gac/aion/studio.jpg' },
  { id: 'hyptec',   world: 'vehicles', brand: 'GAC',   group: 'GAC',   name: 'Hyptec',     type: 'SUV',         power: 'Electric', page: 'hyptec.html', from: 54800, img: 'gac/hyptec/hero.jpg',         pos: '40% 60%', studio: 'gac/hyptec/studio.jpg' },
  { id: 'gs8',      world: 'vehicles', brand: 'GAC',   group: 'GAC',   name: 'GS8',        type: '7-seat SUV',  power: 'Hybrid', page: 'gs8.html',   from: 59950, img: 'gac/gs8/pr15.jpg',              pos: 'center', studio: 'gac/gs8/studio.jpg' },
  { id: 's7',       world: 'vehicles', brand: 'GAC',   group: 'GAC',   name: 'S7',         type: 'SUV',         power: 'Plug-in hybrid', page: 's7.html', from: 60500, img: 'gac/s7/w8.jpg',          pos: 'center', studio: 'gac/s7/studio.jpg' },
  // ---------- Isuzu ----------
  { id: 'd-max',    world: 'vehicles', brand: 'Isuzu', group: 'Isuzu', name: 'D-Max',      type: 'Pick-up',     power: 'Diesel', page: 'd-max.html', from: 34950, img: 'isuzu/d-max/hero.png',   pos: '62% center', yt: '9rURg5ZV7gk', ytBy: 'Isuzu UTE Australia', studio: 'isuzu/d-max/studio.jpg' },
  { id: 'mu-x',     world: 'vehicles', brand: 'Isuzu', group: 'Isuzu', name: 'MU-X',       type: '7-seat SUV',  power: 'Diesel', page: 'mu-x.html',   from: 59995, img: 'isuzu/mu-x/hero.png',           pos: 'center',  yt: 'Tr2-o6ECTHg', ytBy: 'Isuzu South Africa', studio: 'isuzu/mu-x/studio.jpg' },
  // ---------- Trucks (Fernandes Truck Center): own menu item, not under Vehicles ----------
  { id: 'n-series', world: 'trucks', brand: 'Isuzu', group: 'Trucks', name: 'N-Series', type: 'Light truck',  power: 'Diesel', from: null, img: 'trucks/n-series.jpg',  pos: 'center',     yt: 'GNjf1YFN82Q', ytBy: 'Isuzu South Africa', studio: 'trucks/n-series-studio.jpg' },
  { id: 'p-series', world: 'trucks', brand: 'Isuzu', group: 'Trucks', name: 'P-Series', type: 'Light truck',  power: 'Diesel', from: null, img: 'trucks/dsc05157_.jpg', pos: 'center',     studio: 'trucks/p-series-studio.jpg' },
  { id: 'q-series', world: 'trucks', brand: 'Isuzu', group: 'Trucks', name: 'Q-Series', type: 'Light truck',  power: 'Diesel', from: null, img: 'trucks/q-series.jpg',  pos: 'center',     studio: 'trucks/q-series-studio.jpg' },
  { id: 'f-series', world: 'trucks', brand: 'Isuzu', group: 'Trucks', name: 'F-Series', type: 'Medium truck', power: 'Diesel', from: null, img: 'trucks/f-series.jpg',  pos: '74% center', studio: 'trucks/f-series-studio.jpg' }
];

/* Order of the categories inside each brand (menu, homepage filters, brand pages). */
window.FAH_TYPE_ORDER = ['Sedan', 'Hatchback', 'Compact SUV', 'SUV', '7-seat SUV', 'Pick-up', 'ATV & UTV'];

window.FAH_WORLDS = {
  vehicles: { label: 'Vehicles', groups: ['Honda', 'GAC', 'Isuzu'], filters: ['Sedan', 'Hatchback', 'Compact SUV', 'SUV', '7-seat SUV', 'Pick-up', 'ATV & UTV', 'Electric', 'Hybrid', 'Diesel'] },
  trucks:   { label: 'Trucks',   groups: ['Trucks'], filters: [] }
};

/* Brand pages: one record per brand. */
window.FAH_BRANDS = {
  Honda: { page: 'honda.html', logo: 'brand/honda-logo.png', since: '1997', sinceLabel: 'Honda ATVs in Suriname' },
  GAC:   { page: 'gac.html',   logo: 'brand/gac-logo.png',   since: '2026', sinceLabel: 'Official, exclusive GAC dealer' },
  Isuzu: { page: 'isuzu.html', logo: 'brand/isuzu-logo.png', since: '1963', sinceLabel: 'Isuzu agent in Suriname' }
};

// The cars we list, in one place. The menu, the footer, the Suspension by Car page and the green button all read this.
// page: the main page for that car. kits: its Nitron price pages.
export const cars = [
  { name: 'Porsche', page: '/porsche-suspension/', kits: [
    { name: 'Porsche 911 GT3 & GT2', page: '/porsche-911-gt3-gt2-nitron-kits/' },
    { name: 'Porsche Cayman & Boxster', page: '/porsche-cayman-boxster-nitron-kits/' } ] },
  { name: 'Lotus', page: '/lotus-suspension/', kits: [
    { name: 'Lotus Elise', page: '/lotus-elise-nitron-kits/' },
    { name: 'Lotus Exige', page: '/lotus-exige-nitron-kits/' },
    { name: 'Lotus Emira & Evora', page: '/lotus-emira-evora-nitron-kits/' } ] },
  { name: 'BMW', page: '/bmw-suspension/', kits: [{ name: 'BMW M3 & M4', page: '/bmw-m3-m4-nitron-kits/' }] },
  { name: 'Mazda MX-5', page: '/mazda-mx5-suspension/', kits: [{ name: 'Mazda MX-5', page: '/mazda-mx5-nitron-kits/' }] },
  { name: 'Alpine A110', page: '/alpine-suspension/', kits: [{ name: 'Alpine A110', page: '/alpine-a110-nitron-kits/' }] },
  { name: 'Toyota GR Yaris', page: '/toyota-gr-yaris-suspension/', kits: [{ name: 'Toyota GR Yaris', page: '/toyota-gr-yaris-nitron-kits/' }] },
  { name: 'GT86, GR86 & BRZ', page: '/toyota-gt86-gr86-subaru-brz-nitron-kits/', kits: [{ name: 'GT86, GR86 & BRZ', page: '/toyota-gt86-gr86-subaru-brz-nitron-kits/' }] },
  { name: 'Honda S2000', page: '/honda-s2000-nitron-kits/', kits: [{ name: 'Honda S2000', page: '/honda-s2000-nitron-kits/' }] },
  { name: 'TVR', page: '/tvr-suspension/', kits: [{ name: 'TVR', page: '/tvr-nitron-kits/' }] },
];
export const allKits = cars.flatMap((c) => c.kits);

// The car a page is about, or null.
export function carForPath(path) {
  for (const c of cars) {
    if (c.page === path || c.kits.some((k) => k.page === path)) return c.name;
  }
  return null;
}

// The main menu. Change it here and every page follows, including the homepage (tools/finish.mjs copies it there).
import { cars } from './cars.mjs';
export const menu = [
  { name: 'Suspension', page: '/suspension/', links: [
    ['Suspension Overview', '/suspension/'],
    ['Nitron Systems', '/nitron-suspension/'],
    ['Penske Racing Shocks', '/penske-racing-shocks/'],
    ['Nitron elec-TRON', '/nitron-electron/'],
    ['Engineering Services & Prices', '/engineering-services/'],
    'By use',
    ['All Applications', '/services/'],
    ['Fast Road', '/fast-road-suspension/'],
    ['Track Day', '/track-day-suspension/'],
    ['Nürburgring', '/nurburgring-suspension/'],
    ['Hillclimb', '/hillclimb-suspension/'],
  ] },
  { name: 'Your Car', page: '/suspension-by-car/', links: [
    ['All Cars & Kit Prices', '/suspension-by-car/'],
    ...cars.map((c) => [c.name, c.page]),
  ] },
  { name: 'Caterham', page: '/caterham/', links: [
    ['Caterham Overview', '/caterham/'],
    ['Suspension Kits & Prices', '/caterham/suspension/'],
    ["Suspension Buyer's Guide", '/caterham/suspension-buyers-guide/'],
    ['Setup Guide', '/caterham/setup-guide/'],
    ['OS Giken LSD', '/caterham/os-giken-lsd/'],
    ['OS Giken Dual Core LSD', '/caterham/os-giken-dual-core-lsd/'],
  ] },
  { name: 'Kawasaki H2', page: '/kawasaki-h2/', links: [
    ['H2 Overview & Engine Guide', '/kawasaki-h2/'],
    'Parts',
    ['Dry Sump System', '/kawasaki-h2/dry-sump-kit/'],
    ['Oil Cooler Blanking Plate', '/kawasaki-h2/oil-cooler-blanking-plate/'],
    ['High Volume Oil Pump', '/kawasaki-h2/high-volume-oil-pump/'],
    ['PAIR Block Off Plates', '/kawasaki-h2/pair-block-off-plates/'],
    ['Motorsport Wiring Loom', '/kawasaki-h2/wiring-loom/'],
    ['MBE 9A9 ECU & Map', '/kawasaki-h2/mbe-9a9-ecu/'],
    ['Clutch Conversion Kit', '/kawasaki-h2/clutch-conversion-kit/'],
    'Data',
    ['Engine Specifications', '/kawasaki-h2/engine-specifications/'],
    ['Gear Ratios', '/kawasaki-h2/gear-ratios/'],
    ['ECU Options', '/kawasaki-h2/ecu-options/'],
  ] },
  { name: 'Guides', links: [
    ['Nitron R1 vs R3 Explained', '/nitron-r1-vs-r3/'],
    ['Damper Adjustment Explained', '/damper-adjustment-explained/'],
    ['Corner Weights App (Free)', '/corner-weights/'],
  ] },
  { name: 'About', page: '/about/', links: [
    ['About Simon', '/about/'],
    ['Partners', '/partners/'],
  ] },
  { name: 'Contact', page: '/contact/' },
];

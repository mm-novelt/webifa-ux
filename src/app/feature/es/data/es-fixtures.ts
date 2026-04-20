import { faker } from '@faker-js/faker';

export interface EsSite {
  siteName: string;
  province: string;
  district: string;
  lastEditedAt: Date;
}

export interface EsSample {
  idcode: string;
  labser: number;
  dstcoll: Date;
  site: EsSite;
  finalresult: string[];
  lastEditedAt: Date;
}

const PROVINCES = ['Katanga', 'Équateur', 'Kasaï', 'Bandundu', 'Maniema', 'Sankuru'];
const DISTRICTS = ['Lubumbashi', 'Kolwezi', 'Mbandaka', 'Kananga', 'Kindu', 'Kikwit', 'Tshikapa', 'Lodja'];

const SITE_NAMES = [
  'Grand Marché',
  'Pont Kasavubu',
  'Station Est',
  'Gare Routière',
  'Marché Central',
  'Rivière Kasaï',
  'Pont Mpozo',
  'Terminus Sud',
  'Parc Industriel',
  'Station Ndolo',
  'Hôpital Général',
  'Aéroport N\u2019djili',
];

const FINALREST_VALUES = ['NSL1', 'NSL2', 'NSL3', 'SL1', 'SL2', 'SL3', 'VDPV1', 'VDPV2', 'VDPV3'];

export function generateIdcode(index: number): string {
  return `ENV/CHE/26/${String(index).padStart(4, '0')}`;
}

export function generateSites(count: number = 8): EsSite[] {
  const pool = faker.helpers.arrayElements(SITE_NAMES, Math.min(count, SITE_NAMES.length));
  return pool.map(name => ({
    siteName: name,
    province: faker.helpers.arrayElement(PROVINCES),
    district: faker.helpers.arrayElement(DISTRICTS),
    lastEditedAt: faker.date.between({ from: '2026-01-01', to: '2026-04-17' }),
  }));
}

export function generateSamples(count: number, sites: EsSite[]): EsSample[] {
  return Array.from({ length: count }, (_, i) => {
    const dstcoll = faker.date.between({ from: '2026-01-01', to: '2026-04-17' });
    return {
      idcode: generateIdcode(i + 1),
      labser: faker.number.int({ min: 1, max: 99 }),
      dstcoll,
      site: faker.helpers.arrayElement(sites),
      finalresult: faker.helpers.arrayElements(FINALREST_VALUES, { min: 1, max: 2 }),
      lastEditedAt: dstcoll,
    };
  });
}

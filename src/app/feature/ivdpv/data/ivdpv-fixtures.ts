import { faker } from '@faker-js/faker';

export type ExcretionStatus = 'Positive' | 'Negative';
export type Classification = 'WPV' | 'VDPV' | 'SABIN' | 'NPEV' | 'OTHER';
export type FollowupType = 'Monthly' | 'Yearly';
export type DiagStatus = 'SUSPECTED PID' | 'CONFIRMED PID';
export type PatStatus = 'Available' | 'Lost to follow up' | 'Deceased';
export type SpecimenIsoResult = 'Suspected Poliovirus' | 'Under Process' | 'Negative';

export interface IvdpvSpecimen {
  epid: string;
  dstcol: Date;
  isoresult: SpecimenIsoResult;
  itdresult: string[] | null;
  sequencingResult: string[] | null;
  stcond: 'good' | 'bad';
  lastEditedAt: Date;
}

export interface IvdpvFollowup {
  epid: string;
  dio: Date;
  province: string;
  district: string;
  tpfollowup: FollowupType;
  digstatus: DiagStatus;
  patstatus: PatStatus;
  specimens: IvdpvSpecimen[];
  isInitial: boolean;
  lastEditedAt: Date;
}

export interface IvdpvCase {
  epid: string;
  name: string;
  dnot: Date;
  province: string;
  district: string;
  excretionStatus: ExcretionStatus;
  classification: Classification;
  followups: IvdpvFollowup[];
  lastEditedAt: Date;
}

const PROVINCES = ['Katanga', 'Équateur', 'Kasaï', 'Bandundu', 'Maniema', 'Sankuru'];
const DISTRICTS = ['Lubumbashi', 'Kolwezi', 'Mbandaka', 'Kananga', 'Kindu', 'Kikwit', 'Tshikapa', 'Lodja'];
const CLASSIFICATIONS: Classification[] = ['WPV', 'VDPV', 'SABIN', 'NPEV', 'OTHER'];
const FOLLOWUP_TYPES: FollowupType[] = ['Monthly', 'Yearly'];
const DIAG_STATUSES: DiagStatus[] = ['SUSPECTED PID', 'CONFIRMED PID'];
const PAT_STATUSES: PatStatus[] = ['Available', 'Lost to follow up', 'Deceased'];
const ISORESULTS: SpecimenIsoResult[] = ['Suspected Poliovirus', 'Under Process', 'Negative'];
const ITD_VALUES = ['NSL1', 'NSL2', 'NSL3', 'SL1', 'SL2', 'SL3', 'VDPV1', 'VDPV2', 'VDPV3'];
const WPV_VALUES = ['WPV1', 'WPV2', 'WPV3'];

function randomChars(n: number): string {
  return Array.from({ length: n }, () => faker.string.alpha({ length: 1, casing: 'upper' })).join('');
}

export function generateEpid(index: number): string {
  return `CHE-${randomChars(3)}-${randomChars(3)}-26-${String(index).padStart(4, '0')}`;
}

function generateSpecimens(parentEpid: string, refDate: Date, count?: number): IvdpvSpecimen[] {
  const specimenCount = count ?? faker.number.int({ min: 0, max: 2 });
  return Array.from({ length: specimenCount }, (_, si) => {
    const dstcol = faker.date.soon({ days: 7, refDate });
    const isoresult = faker.helpers.arrayElement(ISORESULTS);
    const itdresult = isoresult === 'Suspected Poliovirus'
      ? faker.helpers.arrayElements(ITD_VALUES, faker.helpers.arrayElement([2, 4]))
      : null;
    const hasNslOrVdpv = itdresult?.some(v => v.startsWith('NSL') || v.startsWith('VDPV')) ?? false;
    const sequencingResult = hasNslOrVdpv
      ? faker.helpers.arrayElements(WPV_VALUES, faker.helpers.arrayElement([1, 2]))
      : null;
    return {
      epid: `${parentEpid}#${String(si + 1).padStart(2, '0')}`,
      dstcol,
      isoresult,
      itdresult,
      sequencingResult,
      stcond: faker.helpers.arrayElement(['good', 'bad'] as const),
      lastEditedAt: dstcol,
    };
  });
}

function generateFollowups(caseEpid: string, dnot: Date, province: string, district: string): IvdpvFollowup[] {
  const count = faker.number.int({ min: 1, max: 2 });
  return Array.from({ length: count }, (_, fi) => {
    const followupEpid = `${caseEpid}.F${String(fi + 1).padStart(2, '0')}`;
    const dio = faker.date.soon({ days: 30 * (fi + 1), refDate: dnot });
    return {
      epid: followupEpid,
      dio,
      province,
      district,
      tpfollowup: faker.helpers.arrayElement(FOLLOWUP_TYPES),
      digstatus: faker.helpers.arrayElement(DIAG_STATUSES),
      patstatus: faker.helpers.arrayElement(PAT_STATUSES),
      specimens: generateSpecimens(followupEpid, dio),
      isInitial: fi === 0,
      lastEditedAt: dio,
    };
  });
}

export function generateCases(count: number = 10): IvdpvCase[] {
  return Array.from({ length: count }, (_, i) => {
    const epid = generateEpid(i + 1);
    const dnot = faker.date.between({ from: '2026-01-01', to: '2026-04-17' });
    const province = faker.helpers.arrayElement(PROVINCES);
    const district = faker.helpers.arrayElement(DISTRICTS);
    return {
      epid,
      name: faker.person.fullName(),
      dnot,
      province,
      district,
      excretionStatus: faker.helpers.arrayElement(['Positive', 'Negative'] as ExcretionStatus[]),
      classification: faker.helpers.arrayElement(CLASSIFICATIONS),
      followups: generateFollowups(epid, dnot, province, district),
      lastEditedAt: dnot,
    };
  });
}

export function generateCaseWithEpid(epid: string): IvdpvCase {
  const dnot = faker.date.between({ from: '2026-01-01', to: '2026-04-17' });
  const province = faker.helpers.arrayElement(PROVINCES);
  const district = faker.helpers.arrayElement(DISTRICTS);
  return {
    epid,
    name: faker.person.fullName(),
    dnot,
    province,
    district,
    excretionStatus: faker.helpers.arrayElement(['Positive', 'Negative'] as ExcretionStatus[]),
    classification: faker.helpers.arrayElement(CLASSIFICATIONS),
    followups: generateFollowups(epid, dnot, province, district),
    lastEditedAt: dnot,
  };
}

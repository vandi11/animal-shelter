import { AdoptionStatus } from './adoption';
import { Gender } from './pet';

export const SPECIES_LABELS: Record<string, string> = {
  dog: 'Kutya',
  cat: 'Macska',
  rabbit: 'Nyúl',
};

export const SPECIES_EMOJI: Record<string, string> = {
  dog: '🐶',
  cat: '🐱',
  rabbit: '🐰',
};

export const GENDER_LABELS: Record<Gender, string> = {
  male: 'Hím',
  female: 'Nőstény',
  unknown: 'Ismeretlen',
};

export const HEALTH_LABELS: Record<string, string> = {
  healthy: 'Egészséges',
  'under observation': 'Megfigyelés alatt',
  'needs treatment': 'Kezelésre szorul',
};

export const COLOR_LABELS: Record<string, string> = {
  black: 'fekete',
  white: 'fehér',
  gray: 'szürke',
  silver: 'ezüst',
  red: 'piros',
  maroon: 'bordó',
  yellow: 'sárga',
  olive: 'olajzöld',
  lime: 'élénkzöld',
  green: 'zöld',
  aqua: 'türkiz',
  teal: 'kékeszöld',
  blue: 'kék',
  navy: 'sötétkék',
  fuchsia: 'rózsaszín',
  purple: 'lila',
};

export const STATUS_LABELS: Record<AdoptionStatus, string> = {
  pending: 'Függőben',
  approved: 'Jóváhagyva',
  rejected: 'Elutasítva',
};

export const STATUS_BADGES: Record<AdoptionStatus, string> = {
  pending: 'text-bg-warning',
  approved: 'text-bg-success',
  rejected: 'text-bg-danger',
};
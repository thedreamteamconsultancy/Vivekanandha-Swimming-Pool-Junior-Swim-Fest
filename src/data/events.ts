import { Event } from '@/types';

export const EVENTS: Event[] = [
  // U-6 Age Group
  { id: "U6_KB", ageGroup: "U-6", event: "Kickboard Swimming", distance: "20 mts", gender: "Boys/Girls", fee: 100 },
  { id: "U6_HF", ageGroup: "U-6", event: "Hand Floaters Swimming", distance: "20 mts", gender: "Boys/Girls", fee: 100 },
  
  // U-8 Age Group
  { id: "U8_KB", ageGroup: "U-8", event: "Kickboard Swimming", distance: "40 mts", gender: "Boys/Girls", fee: 100 },
  { id: "U8_FS_20", ageGroup: "U-8", event: "Freestyle", distance: "20 mts", gender: "Boys/Girls", fee: 100 },
  { id: "U8_FS_40", ageGroup: "U-8", event: "Freestyle", distance: "40 mts", gender: "Boys/Girls", fee: 100 },
  { id: "U8_FS_60", ageGroup: "U-8", event: "Freestyle", distance: "60 mts", gender: "Boys/Girls", fee: 100 },
  { id: "U8_BK_20", ageGroup: "U-8", event: "Backstroke", distance: "20 mts", gender: "Boys/Girls", fee: 100 },
  
  // U-10 Age Group - Freestyle
  { id: "U10_FS_40", ageGroup: "U-10", event: "Freestyle", distance: "40 mts", gender: "Boys/Girls", fee: 100 },
  { id: "U10_FS_80", ageGroup: "U-10", event: "Freestyle", distance: "80 mts", gender: "Boys/Girls", fee: 100 },
  { id: "U10_FS_120", ageGroup: "U-10", event: "Freestyle", distance: "120 mts", gender: "Boys/Girls", fee: 100 },
  
  // U-10 Age Group - Breaststroke
  { id: "U10_BR_40", ageGroup: "U-10", event: "Breaststroke", distance: "40 mts", gender: "Boys/Girls", fee: 100 },
  { id: "U10_BR_80", ageGroup: "U-10", event: "Breaststroke", distance: "80 mts", gender: "Boys/Girls", fee: 100 },
  
  // U-10 Age Group - Backstroke
  { id: "U10_BK_40", ageGroup: "U-10", event: "Backstroke", distance: "40 mts", gender: "Boys/Girls", fee: 100 },
  { id: "U10_BK_80", ageGroup: "U-10", event: "Backstroke", distance: "80 mts", gender: "Boys/Girls", fee: 100 },
  
  // U-10 Age Group - Butterfly
  { id: "U10_BF_40", ageGroup: "U-10", event: "Butterfly", distance: "40 mts", gender: "Boys/Girls", fee: 100 },
  { id: "U10_BF_80", ageGroup: "U-10", event: "Butterfly", distance: "80 mts", gender: "Boys/Girls", fee: 100 },
  
  // U-12 Age Group - Freestyle
  { id: "U12_FS_40", ageGroup: "U-12", event: "Freestyle", distance: "40 mts", gender: "Boys/Girls", fee: 100 },
  { id: "U12_FS_80", ageGroup: "U-12", event: "Freestyle", distance: "80 mts", gender: "Boys/Girls", fee: 100 },
  { id: "U12_FS_120", ageGroup: "U-12", event: "Freestyle", distance: "120 mts", gender: "Boys/Girls", fee: 100 },
  { id: "U12_FS_160", ageGroup: "U-12", event: "Freestyle", distance: "160 mts", gender: "Boys/Girls", fee: 100 },
  
  // U-12 Age Group - Backstroke
  { id: "U12_BK_40", ageGroup: "U-12", event: "Backstroke", distance: "40 mts", gender: "Boys/Girls", fee: 100 },
  { id: "U12_BK_80", ageGroup: "U-12", event: "Backstroke", distance: "80 mts", gender: "Boys/Girls", fee: 100 },
  { id: "U12_BK_120", ageGroup: "U-12", event: "Backstroke", distance: "120 mts", gender: "Boys/Girls", fee: 100 },
  { id: "U12_BK_160", ageGroup: "U-12", event: "Backstroke", distance: "160 mts", gender: "Boys/Girls", fee: 100 },
  
  // U-12 Age Group - Breaststroke
  { id: "U12_BR_40", ageGroup: "U-12", event: "Breaststroke", distance: "40 mts", gender: "Boys/Girls", fee: 100 },
  { id: "U12_BR_80", ageGroup: "U-12", event: "Breaststroke", distance: "80 mts", gender: "Boys/Girls", fee: 100 },
  
  // U-12 Age Group - Butterfly
  { id: "U12_BF_40", ageGroup: "U-12", event: "Butterfly", distance: "40 mts", gender: "Boys/Girls", fee: 100 },
  { id: "U12_BF_80", ageGroup: "U-12", event: "Butterfly", distance: "80 mts", gender: "Boys/Girls", fee: 100 },
  
  // U-14 Age Group - Freestyle
  { id: "U14_FS_80", ageGroup: "U-14", event: "Freestyle", distance: "80 mts", gender: "Boys/Girls", fee: 100 },
  { id: "U14_FS_120", ageGroup: "U-14", event: "Freestyle", distance: "120 mts", gender: "Boys/Girls", fee: 100 },
  
  // U-14 Age Group - Backstroke
  { id: "U14_BK_80", ageGroup: "U-14", event: "Backstroke", distance: "80 mts", gender: "Boys/Girls", fee: 100 },
  { id: "U14_BK_120", ageGroup: "U-14", event: "Backstroke", distance: "120 mts", gender: "Boys/Girls", fee: 100 },
  
  // U-14 Age Group - Butterfly
  { id: "U14_BF_80", ageGroup: "U-14", event: "Butterfly", distance: "80 mts", gender: "Boys/Girls", fee: 100 },
  { id: "U14_BF_120", ageGroup: "U-14", event: "Butterfly", distance: "120 mts", gender: "Boys/Girls", fee: 100 },
];

export const AGE_GROUPS = ["U-6", "U-8", "U-10", "U-12", "U-14"];

export const REGISTRATION_FEE = 100;
export const PER_EVENT_FEE = 100;
export const MAX_EVENTS_PER_PERSON = 2;

/**
 * Get maximum events allowed for a specific age group
 * @param ageGroup - The age group (U-6, U-8, U-10, U-12, U-14)
 * @returns Maximum number of events allowed
 */
export const getMaxEventsForAgeGroup = (ageGroup: string): number => {
  // U-10, U-12, U-14 can select 3 events
  if (ageGroup === "U-10" || ageGroup === "U-12" || ageGroup === "U-14") {
    return 3;
  }
  // U-6, U-8 can select 2 events (default)
  return 2;
};

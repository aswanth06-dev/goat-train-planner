
// One holiday from the uploaded JSON
export interface RawHoliday {
  name: string;
  date: string; // YYYY-MM-DD
  day: string;
  isWorkingDay?: boolean; // ? means it may be missing
  remarks?: string;
}

// The user's choices on the Setup screen
export interface UserProfile {
  name: string;
  saturdayWorking: boolean;
}

// What Setup hands to App
export interface UserData {
  profile: UserProfile;
  holidays: RawHoliday[];
}

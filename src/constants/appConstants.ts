
// ============================================================
// 1. APP-WIDE (used on more than one screen)
// ============================================================
export const APP_NAME = "GOAT";
export const APP_SUBTITLE = "TRAIN PLANNER";
export const APP_TAGLINE = "Know the day booking opens for every festival.";
export const APP_PRIVACY_NOTE = "Your data stays on this device.";

// ============================================================
// 2. SETUP PAGE
// ============================================================

// ---------- Limits and rules ----------
export const MAX_NAME_LENGTH = 20;
export const MAX_FILE_BYTES = 1_000_000; // about 1 MB
export const HOLIDAY_FILE_EXTENSION = ".json";
export const HOLIDAY_FILE_ACCEPT = ".json,application/json";
// YYYY-MM-DD, with the year, month and day captured separately
export const HOLIDAY_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

// ---------- Benefit points (shown beside the form on laptops) ----------
export const SETUP_FEATURES = [
  "Booking date worked out for every travel date",
  "Alerts before booking opens at 8:00 AM",
  "Calendar reminders you can download",
  "No login, nothing leaves your device",
];

// ---------- Text on the form ----------
export const SETUP_TEXT = {
  formTitle: "Set up your plan",
  nameLabel: "Your name",
  namePlaceholder: "e.g. Aswanth",
  saturdayQuestion: "Is Saturday a working day for you?",
  yes: "Yes",
  no: "No",
  fileLabel: "Holiday plan file",
  uploadTitle: "Upload your holiday JSON",
  uploadHint: ".json file only",
  chooseFile: "Choose file",
  showPaste: "or paste JSON",
  hidePaste: "hide pasted JSON",
  pasteLabel: "Holiday JSON",
  pastePlaceholder:
    '[ { "name": "Pongal", "date": "2027-01-14", "day": "Thursday", "isWorkingDay": false, "remarks": "" } ]',
  submit: "Create my plan",
  fileLoaded: (fileName: string) => `✓ ${fileName} loaded`,
  removeFile: (fileName: string) => `Remove ${fileName}`,
};

// ---------- Error messages ----------
export const SETUP_ERRORS = {
  nameRequired: "Please enter your name.",
  nameTooLong: `Name must be ${MAX_NAME_LENGTH} characters or fewer.`,
  jsonRequired: "Please upload or paste your holiday JSON.",
  jsonInvalid: "That is not valid JSON. Check for a missing comma or bracket.",
  jsonNotList: "The JSON must be a non-empty list of holidays: [ { ... } ].",
  notJsonFile: `Please choose a ${HOLIDAY_FILE_EXTENSION} file.`,
  fileTooLarge: "That file is too large for a holiday list.",
  fileReadFailed: "Could not read that file.",
  tooManyFiles: "Please add only one file at a time.",
  rowNotObject: (row: number) => `Row ${row} is not a holiday object.`,
  rowNeedsName: (row: number) => `Row ${row} needs a "name".`,
  rowBadDate: (row: number, name: string) =>
    `Row ${row} (${name}) needs a real "date" written as YYYY-MM-DD.`,
  rowNeedsDay: (row: number, name: string) =>
    `Row ${row} (${name}) needs a "day", for example Monday.`,
};

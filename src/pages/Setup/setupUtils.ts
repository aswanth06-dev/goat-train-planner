
import type { RawHoliday } from "../../logic/types";
import {
  HOLIDAY_DATE_PATTERN,
  HOLIDAY_FILE_EXTENSION,
  MAX_FILE_BYTES,
  MAX_NAME_LENGTH,
  SETUP_ERRORS,
} from "../../constants/appConstants";

// Either it worked and we have holidays, or it failed and we have a message
export type ParseResult =
  | { ok: true; holidays: RawHoliday[] }
  | { ok: false; error: string };

function fail(error: string): ParseResult {
  return { ok: false, error };
}

// True only for real dates written as YYYY-MM-DD (rejects 2026-02-31)
export function isRealDate(value: string): boolean {
  const match = HOLIDAY_DATE_PATTERN.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const check = new Date(Date.UTC(year, month - 1, day));
  return (
    check.getUTCFullYear() === year &&
    check.getUTCMonth() === month - 1 &&
    check.getUTCDate() === day
  );
}

// Returns an error message, or null when the name is fine
export function validateName(name: string): string | null {
  const trimmed = name.trim();
  if (!trimmed) return SETUP_ERRORS.nameRequired;
  if (trimmed.length > MAX_NAME_LENGTH) return SETUP_ERRORS.nameTooLong;
  return null;
}

// Turns the JSON text into a checked list of holidays
export function parseHolidayJson(text: string): ParseResult {
  if (!text.trim()) return fail(SETUP_ERRORS.jsonRequired);

  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return fail(SETUP_ERRORS.jsonInvalid);
  }

  if (!Array.isArray(data) || data.length === 0) {
    return fail(SETUP_ERRORS.jsonNotList);
  }

  const holidays: RawHoliday[] = [];
  const seenKeys = new Set<string>(); // remembers rows already added

  for (let i = 0; i < data.length; i++) {
    const row: unknown = data[i];
    const rowNumber = i + 1;

    if (typeof row !== "object" || row === null) {
      return fail(SETUP_ERRORS.rowNotObject(rowNumber));
    }
    const { name, date, day, isWorkingDay, remarks } = row as Record<
      string,
      unknown
    >;

    // Required fields
    if (typeof name !== "string" || !name.trim()) {
      return fail(SETUP_ERRORS.rowNeedsName(rowNumber));
    }
    if (typeof date !== "string" || !isRealDate(date)) {
      return fail(SETUP_ERRORS.rowBadDate(rowNumber, name));
    }
    if (typeof day !== "string" || !day.trim()) {
      return fail(SETUP_ERRORS.rowNeedsDay(rowNumber, name));
    }

    // Skip a repeated row (same name, date and day); the first one stays
    const key = [name, date, day]
      .map((part) => part.trim().replace(/\s+/g, " ").toLowerCase())
      .join("|");
    if (seenKeys.has(key)) continue;
    seenKeys.add(key);

    holidays.push({
      name: name.trim(),
      date,
      day: day.trim(),
      isWorkingDay:
        typeof isWorkingDay === "boolean" ? isWorkingDay : undefined,
      remarks: typeof remarks === "string" ? remarks : undefined,
    });
  }

  return { ok: true, holidays };
}

// Reads the chosen file as text
export async function readHolidayFile(file: File): Promise<string> {
  if (!file.name.toLowerCase().endsWith(HOLIDAY_FILE_EXTENSION)) {
    throw new Error(SETUP_ERRORS.notJsonFile);
  }
  if (file.size > MAX_FILE_BYTES) {
    throw new Error(SETUP_ERRORS.fileTooLarge);
  }
  return file.text();
}

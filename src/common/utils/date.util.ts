import { addDays, addYears, endOfDay } from "date-fns";
import { formatInTimeZone, utcToZonedTime, zonedTimeToUtc } from "date-fns-tz";

export class DateUtil {
  static calcZonedDate(
    date: Date,
    tz: string,
    fn: (date: Date, options?: any) => Date,
    options = null
  ): Date {
    const inputZoned = utcToZonedTime(date, tz);
    const fnZoned = options ? fn(inputZoned, options) : fn(inputZoned);
    return zonedTimeToUtc(fnZoned, tz);
  }

  static getZonedDateString(date: Date, timeZone: string): string {
    return formatInTimeZone(date, timeZone, "yyyy-MM-dd");
  }

  static addDays(date: Date, amount: number): Date {
    return addDays(date, amount);
  }

  static addYears(date: Date, amount: number): Date {
    return addYears(date, amount);
  }

  static getZonedEndOfDay(date: Date, timeZone: string): Date {
    return this.calcZonedDate(date, timeZone, endOfDay);
  }
}

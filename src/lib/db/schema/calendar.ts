import { date, pgTable, boolean, text, smallint } from "drizzle-orm/pg-core";

export const thaiCalendar = pgTable('thai_calendar', {
  solarDate: date('solar_date').primaryKey(), // '1996-09-09'
  lunarDay: smallint('lunar_day'),             // 13
  isWaxing: boolean('is_waxing'),            // true (ข้างขึ้น)
  lunarMonth: smallint('lunar_month'),         // 10
  animalYear: text('animal_year'),            // 'ปีชวด'
});
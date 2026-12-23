/* PULSE site 4.7.0: one site-side copy of the bot's retention table.
   These five numbers must equal bot src/retention.js at PULSE 2.43.0 (commit e5048f5):
   RAW_SESSIONS_RETENTION_MONTHS = 24, RAW_RETENTION_DAYS = 365,
   USAGE_RETENTION_DAYS = 30, TOMBSTONE_RETENTION_HOURS = 24, EXPORT_TTL_HOURS = 1.
   The privacy page (EN + DE) and scripts/check.mjs both import this file. */
export const RETENTION = Object.freeze({
  rawSessionMonths: 24,
  rawPlayDays: 365,
  usageDays: 30,
  tombstoneHours: 24,
  exportHours: 1,
});

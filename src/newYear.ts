/* Новорічний режим SOYER EXCHANGE.
   Діє з 1 грудня 2026 до 14 січня 2027 (включно) за київським часом
   і вимикається сам. Усі розрахунки йдуть за часовим поясом Europe/Kyiv,
   незалежно від налаштувань пристрою користувача. */

const TZ = 'Europe/Kyiv'

/** Початок сезону: 1 грудня 2026. */
const SEASON_START = { y: 2026, m: 12, d: 1 }
/** Останній день сезону (включно): 14 січня 2027. */
const SEASON_END = { y: 2027, m: 1, d: 14 }
/** Новий рік, до якого йде відлік: 1 січня 2027, 00:00 за Києвом. */
const NEW_YEAR_Y = 2027

const fmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: TZ, hourCycle: 'h23',
  year: 'numeric', month: 'numeric', day: 'numeric',
  hour: 'numeric', minute: 'numeric', second: 'numeric',
})

export type KyivParts = { y: number; m: number; d: number; h: number; mi: number; s: number }

export function kyivParts(ms: number = Date.now()): KyivParts {
  const p: Record<string, number> = {}
  for (const part of fmt.formatToParts(new Date(ms))) {
    if (part.type !== 'literal') p[part.type] = Number(part.value)
  }
  return { y: p.year, m: p.month, d: p.day, h: p.hour, mi: p.minute, s: p.second }
}

const dayKey = (y: number, m: number, d: number) => y * 10000 + m * 100 + d

/** Чи діє новорічний режим зараз (за київським часом). */
export function isNewYearSeason(ms: number = Date.now()): boolean {
  const { y, m, d } = kyivParts(ms)
  const k = dayKey(y, m, d)
  return k >= dayKey(SEASON_START.y, SEASON_START.m, SEASON_START.d)
    && k <= dayKey(SEASON_END.y, SEASON_END.m, SEASON_END.d)
}

export type NewYearState =
  | { kind: 'off' }
  | { kind: 'countdown'; days: number; hours: number; minutes: number; seconds: number }
  | { kind: 'greeting' }

/** Стан для банера: відлік до 00:00 1 січня 2027, потім привітання. */
export function newYearState(ms: number = Date.now()): NewYearState {
  if (!isNewYearSeason(ms)) return { kind: 'off' }
  const t = kyivParts(ms)
  if (t.y >= NEW_YEAR_Y) return { kind: 'greeting' }
  // Київський «настінний» час як UTC-значення: різниця до півночі коректна,
  // бо в період грудень–січень перехід на літній/зимовий час не відбувається.
  const now = Date.UTC(t.y, t.m - 1, t.d, t.h, t.mi, t.s)
  const target = Date.UTC(NEW_YEAR_Y, 0, 1, 0, 0, 0)
  const left = Math.max(0, Math.floor((target - now) / 1000))
  return {
    kind: 'countdown',
    days: Math.floor(left / 86400),
    hours: Math.floor((left % 86400) / 3600),
    minutes: Math.floor((left % 3600) / 60),
    seconds: left % 60,
  }
}

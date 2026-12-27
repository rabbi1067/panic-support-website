/**
 * Daily Check-in — Time Structuring + Egogram (Phase 1).
 *
 * Research-backed rules (see plan/research briefs 2026-12-24):
 * - Time Structuring splits WAKING hours only (24 − sleep). Sleep is not
 *   Withdrawal; rest is not pathologised.
 * - "Games / mental loops" is an honest app adaptation label.
 * - Egogram: 5 rotating items/day, 0–4 frequency, "didn't come up today"
 *   = missing (not 0), no reverse items. Daily answers are reflection
 *   dots; bars are 7-day rolling means (≥5 of 7 days). No ideal profile,
 *   no personality labels, independent means (never normalised to 100%).
 * - Self-reflection only — not a diagnosis.
 */

export type Lang = 'en' | 'bn';
export type TimeCategoryId =
  | 'withdrawal'
  | 'rituals'
  | 'pastimes'
  | 'activities'
  | 'games'
  | 'intimacy';
export type EgoStateId = 'CP' | 'NP' | 'A' | 'FC' | 'AC';

export interface Bilingual {
  en: string;
  bn: string;
}

export interface TimeCategory {
  id: TimeCategoryId;
  name: Bilingual;
  plain: Bilingual;
  example: Bilingual;
  color: string;
}

export const TIME_CATEGORIES: TimeCategory[] = [
  {
    id: 'withdrawal',
    name: { en: 'Withdrawal', bn: 'নিজের মধ্যে সরে থাকা' },
    plain: {
      en: 'Body here, mind elsewhere. Rest / alone-time doesn’t go here.',
      bn: 'শরীর আছে, মন অন্য কোথাও। বিশ্রাম / একা সময় এখানে নয়।',
    },
    example: {
      en: 'With family, lost in thought.',
      bn: 'পরিবারের সঙ্গে, নিজের ভাবনায় ডুবে।',
    },
    color: '#8aa8a5',
  },
  {
    id: 'rituals',
    name: { en: 'Rituals', bn: 'রুটিন ও শুভেচ্ছা' },
    plain: {
      en: 'Daily routines, polite exchanges.',
      bn: 'প্রতিদিনের রুটিন, ভদ্র আদান-প্রদান।',
    },
    example: {
      en: 'Brushing teeth, salaam, morning phone check.',
      bn: 'দাঁত ব্রাশ, সালাম, সকালে ফোন দেখা।',
    },
    color: '#c9b458',
  },
  {
    id: 'pastimes',
    name: { en: 'Pastimes', bn: 'হালকা আড্ডা ও বিনোদন' },
    plain: {
      en: 'Light talk / leisure, nothing deep.',
      bn: 'হালকা কথা / বিনোদন, গভীর কিছু নয়।',
    },
    example: {
      en: 'Chatting about weather or cricket, scrolling, watching TV.',
      bn: 'আবহাওয়া বা ক্রিকেট নিয়ে কথা, স্ক্রল করা, টিভি দেখা।',
    },
    color: '#7fb069',
  },
  {
    id: 'activities',
    name: { en: 'Activities', bn: 'কাজ ও লক্ষ্য' },
    plain: {
      en: 'Study, work, cooking, exercise, errands.',
      bn: 'পড়া, কাজ, রান্না, ব্যায়াম, দরকারি কাজ।',
    },
    example: {
      en: 'Two hours of study, cooking lunch, walking to the bazaar.',
      bn: 'দুই ঘণ্টা পড়া, দুপুরের রান্না, বাজারে হেঁটে যাওয়া।',
    },
    color: '#4f9da6',
  },
  {
    id: 'games',
    name: { en: 'Games / mental loops', bn: 'মন-খেলা / মানসিক চক্র' },
    plain: {
      en: 'Loops ending badly: overthinking, arguing, blaming.',
      bn: 'খারাপ অনুভূতিতে শেষ হওয়া চক্র: অতিরিক্ত ভাবনা, তর্ক, দোষারোপ।',
    },
    example: {
      en: 'Replaying a comment for hours, "why always me?"',
      bn: 'একটা মন্তব্য ঘণ্টার পর ঘণ্টা মাথায় ঘোরা, "কেন সবসময় আমার সঙ্গেই?"',
    },
    color: '#d08c60',
  },
  {
    id: 'intimacy',
    name: { en: 'Intimacy', bn: 'আন্তরিক সংযোগ' },
    plain: {
      en: 'Honest sharing with someone you trust.',
      bn: 'বিশ্বস্ত কারো সঙ্গে সৎ, খোলামেলা ভাগ করে নেওয়া।',
    },
    example: {
      en: 'Telling a friend honestly "today was hard", and feeling heard.',
      bn: 'বন্ধুকে সত্যি করে বলা "আজকের দিনটা কঠিন ছিল", আর শোনা হয়েছে বলে মনে হওয়া।',
    },
    color: '#b56576',
  },
];

export interface EgoState {
  id: EgoStateId;
  name: Bilingual;
  plain: Bilingual;
  example: Bilingual;
  color: string;
}

export const EGO_STATES: EgoState[] = [
  {
    id: 'CP',
    name: { en: 'Critical Parent (CP)', bn: 'সমালোচনাকারী অভিভাবক (CP)' },
    plain: {
      en: 'Rules and "should". Helps: structure. Heavy: harsh self-criticism.',
      bn: 'নিয়ম আর "উচিত"-এর ভেতরের কণ্ঠ। ভালো: গঠন। ভারী: কঠোর আত্ম-সমালোচনা।',
    },
    example: { en: '"You should have done better."', bn: '"তোমার আরও ভালো করা উচিত ছিল।"' },
    color: '#a26769',
  },
  {
    id: 'NP',
    name: { en: 'Nurturing Parent (NP)', bn: 'যত্নশীল অভিভাবক (NP)' },
    plain: {
      en: 'Caring voice. Helps: kindness. Heavy: rescuing everyone.',
      bn: 'যত্নের কণ্ঠ। ভালো: সদয়তা। ভারী: সবাইকে উদ্ধার করা।',
    },
    example: { en: '"Rest a little, you did enough today."', bn: '"একটু বিশ্রাম নাও, আজ যথেষ্ট করেছ।"' },
    color: '#7fb069',
  },
  {
    id: 'A',
    name: { en: 'Adult (A)', bn: 'প্রাপ্তবয়স্ক (A)' },
    plain: {
      en: 'Facts voice: checking, deciding, solving. Not "better" than others — useful when facts are needed.',
      bn: 'তথ্যের কণ্ঠ: যাচাই, সিদ্ধান্ত, সমাধান। অন্যদের চেয়ে "ভালো" নয় — তথ্য দরকার হলে কাজে লাগে।',
    },
    example: { en: '"What do I actually know? What is one next step?"', bn: '"আমি আসলে কী জানি? পরের একটা ধাপ কী?"' },
    color: '#4f9da6',
  },
  {
    id: 'FC',
    name: { en: 'Free Child (FC)', bn: 'মুক্ত শিশু (FC)' },
    plain: {
      en: 'Play, curiosity. Helps: joy. Heavy: impulse.',
      bn: 'খেলা, কৌতূহল। ভালো: আনন্দ। ভারী: আবেগে কাজ।',
    },
    example: { en: 'Laughing freely, enjoying rain, a song you love.', bn: 'মন খুলে হাসা, বৃষ্টি উপভোগ, প্রিয় গান।' },
    color: '#e0a458',
  },
  {
    id: 'AC',
    name: { en: 'Adapted Child (AC)', bn: 'মানিয়ে চলা শিশু (AC)' },
    plain: {
      en: 'Pleasing / avoiding trouble. Helps: cooperation. Heavy: swallowing needs.',
      bn: 'খুশি করতে মানিয়ে চলা। ভালো: সহযোগিতা। ভারী: নিজের কথা চাপা।',
    },
    example: { en: '"It\'s fine" — when it is not fine.', bn: '"ঠিক আছে" — যখন আসলে ঠিক নেই।' },
    color: '#8e7cc3',
  },
];

export interface EgogramItem {
  id: string;
  state: EgoStateId;
  text: Bilingual;
}

/** 25 items, 5 per state. Behaviour-based, today-framed, no reverse items. */
export const EGOGRAM_ITEMS: EgogramItem[] = [
  { id: 'cp1', state: 'CP', text: { en: 'Today, I scolded myself for a mistake.', bn: 'আজ আমি ভুলের জন্য নিজেকে বকা দিয়েছি।' } },
  { id: 'cp2', state: 'CP', text: { en: 'Today, I judged how others should behave.', bn: 'আজ আমি অন্যের কেমন আচরণ করা উচিত তা বিচার করেছি।' } },
  { id: 'cp3', state: 'CP', text: { en: 'Today, I kept a rule or routine firmly.', bn: 'আজ আমি কোনো নিয়ম বা রুটিন দৃঢ়ভাবে মেনেছি।' } },
  { id: 'cp4', state: 'CP', text: { en: 'Today, "I should…" ran in my head.', bn: 'আজ মাথায় "আমার উচিত…" ঘুরেছে।' } },
  { id: 'cp5', state: 'CP', text: { en: 'Today, I pointed out what was wrong.', bn: 'আজ আমি কী ভুল তা ধরিয়ে দিয়েছি।' } },
  { id: 'np1', state: 'NP', text: { en: 'Today, I comforted or helped someone.', bn: 'আজ আমি কাউকে সান্ত্বনা দিয়েছি বা সাহায্য করেছি।' } },
  { id: 'np2', state: 'NP', text: { en: 'Today, I spoke kindly to myself.', bn: 'আজ আমি নিজের সঙ্গে সদয়ভাবে কথা বলেছি।' } },
  { id: 'np3', state: 'NP', text: { en: 'Today, I let myself rest without guilt.', bn: 'আজ আমি অপরাধবোধ ছাড়া নিজেকে বিশ্রাম দিয়েছি।' } },
  { id: 'np4', state: 'NP', text: { en: 'Today, I noticed someone needed care.', bn: 'আজ আমি লক্ষ্য করেছি কারো যত্ন দরকার।' } },
  { id: 'np5', state: 'NP', text: { en: 'Today, I forgave a small mistake.', bn: 'আজ আমি ছোট একটা ভুল ক্ষমা করেছি।' } },
  { id: 'a1', state: 'A', text: { en: 'Today, I checked facts before deciding.', bn: 'আজ আমি সিদ্ধান্তের আগে তথ্য যাচাই করেছি।' } },
  { id: 'a2', state: 'A', text: { en: 'Today, I made a clear plan for something.', bn: 'আজ আমি কোনো কিছুর পরিষ্কার পরিকল্পনা করেছি।' } },
  { id: 'a3', state: 'A', text: { en: 'Today, I asked "what do I actually know?"', bn: 'আজ আমি নিজেকে জিজ্ঞেস করেছি "আমি আসলে কী জানি?"' } },
  { id: 'a4', state: 'A', text: { en: 'Today, I solved a practical problem step by step.', bn: 'আজ আমি ধাপে ধাপে একটা ব্যবহারিক সমস্যা সমাধান করেছি।' } },
  { id: 'a5', state: 'A', text: { en: 'Today, I listened to understand, not to win.', bn: 'আজ আমি জিততে নয়, বুঝতে শুনেছি।' } },
  { id: 'fc1', state: 'FC', text: { en: 'Today, I laughed or played freely.', bn: 'আজ আমি মন খুলে হেসেছি বা খেলেছি।' } },
  { id: 'fc2', state: 'FC', text: { en: 'Today, I enjoyed something just for pleasure.', bn: 'আজ আমি শুধু আনন্দের জন্য কিছু উপভোগ করেছি।' } },
  { id: 'fc3', state: 'FC', text: { en: 'Today, I felt curious about something new.', bn: 'আজ আমি নতুন কিছু নিয়ে কৌতূহলী হয়েছি।' } },
  { id: 'fc4', state: 'FC', text: { en: 'Today, I showed my real feeling openly.', bn: 'আজ আমি আমার আসল অনুভূতি খোলাখুলি প্রকাশ করেছি।' } },
  { id: 'fc5', state: 'FC', text: { en: 'Today, I acted on a sudden urge.', bn: 'আজ আমি হঠাৎ ইচ্ছার বশে কাজ করেছি।' } },
  { id: 'ac1', state: 'AC', text: { en: 'Today, I said "it\'s fine" when it was not.', bn: 'আজ আমি "ঠিক আছে" বলেছি যখন আসলে ঠিক ছিল না।' } },
  { id: 'ac2', state: 'AC', text: { en: 'Today, I held back my opinion to keep peace.', bn: 'আজ আমি শান্তি রাখতে নিজের মত চেপে রেখেছি।' } },
  { id: 'ac3', state: 'AC', text: { en: 'Today, I worried what others would think.', bn: 'আজ আমি অন্যরা কী ভাববে তা নিয়ে দুশ্চিন্তা করেছি।' } },
  { id: 'ac4', state: 'AC', text: { en: 'Today, I agreed mainly to please someone.', bn: 'আজ আমি মূলত কাউকে খুশি করতে রাজি হয়েছি।' } },
  { id: 'ac5', state: 'AC', text: { en: 'Today, I cooperated smoothly with others.', bn: 'আজ আমি অন্যের সঙ্গে সহজে সহযোগিতা করেছি।' } },
];

export const SCALE_LABELS: Bilingual[] = [
  { en: 'Not at all today', bn: 'আজ একদমই না' },
  { en: 'Once / a little', bn: 'একবার / অল্প' },
  { en: 'Sometimes', bn: 'মাঝে মাঝে' },
  { en: 'Often', bn: 'প্রায়ই' },
  { en: 'A lot of the day', bn: 'দিনের অনেকটা সময়' },
];

export interface PanicFields {
  hadEpisode: boolean;
  /** Peak intensity 1..10 (optional; older check-ins may not have it). */
  intensity?: number | null;
  /** Minutes until feeling normal again (optional). */
  minutesToNormal?: number | null;
  caffeine: 'none' | 'usual' | 'more' | '';
  place: string;
  sensation: string;
  fearedThought: string;
  beliefPeak: number | null; // 0..100
  beliefAfter: number | null;
  avoidance: string;
  whatHelped: string;
}

export interface DailyCheckIn {
  /** Local date YYYY-MM-DD */
  date: string;
  sleepHours: number;
  /** Sleep quality, synced with the canonical sleep log for the date. */
  sleepQuality?: 'poor' | 'okay' | 'good' | 'great';
  /** IANA timezone the day was recorded in. */
  timezone?: string;
  /** Hours per category; should sum to waking hours (24 − sleep). */
  time: Record<TimeCategoryId, number>;
  followUps: Partial<Record<TimeCategoryId, string>>;
  /** itemId → 0..4, or null = didn't come up today (missing) */
  egogram: Record<string, number | null>;
  mood: number | null; // 0..10
  anxietyAvg: number | null;
  anxietyPeak: number | null;
  anxietyNow: number | null;
  panic: PanicFields;
  note: string;
  createdAt: number;
  updatedAt: number;
}

export const emptyTime = (): Record<TimeCategoryId, number> => ({
  withdrawal: 0,
  rituals: 0,
  pastimes: 0,
  activities: 0,
  games: 0,
  intimacy: 0,
});

export const wakingHours = (sleepHours: number) =>
  Math.max(0, Math.min(24, 24 - sleepHours));

export const timeTotal = (time: Record<TimeCategoryId, number>) =>
  TIME_CATEGORIES.reduce((s, c) => s + (time[c.id] || 0), 0);

/**
 * Adjust one category by delta hours (0.5 steps), keeping total ≤ waking.
 * Increasing is capped by remaining unallocated hours; decreasing floors at 0.
 */
export function adjustTime(
  time: Record<TimeCategoryId, number>,
  id: TimeCategoryId,
  delta: number,
  sleepHours: number,
): Record<TimeCategoryId, number> {
  const next = { ...time };
  const remaining = wakingHours(sleepHours) - timeTotal(time);
  const applied = delta > 0 ? Math.min(delta, Math.max(0, remaining)) : Math.max(delta, -(time[id] || 0));
  next[id] = Math.round(((time[id] || 0) + applied) * 2) / 2;
  return next;
}

/** Scale a time split proportionally to a new waking total (sleep changed). */
export function rescaleTime(
  time: Record<TimeCategoryId, number>,
  sleepHours: number,
): Record<TimeCategoryId, number> {
  const total = timeTotal(time);
  const target = wakingHours(sleepHours);
  if (total <= 0 || total <= target) return { ...time };
  // Largest-remainder in 0.5h units, nonzero categories only — never
  // invent time in a category the user left at zero (e.g. Intimacy).
  const units = Math.round(target * 2);
  const parts = TIME_CATEGORIES.filter((c) => (time[c.id] || 0) > 0).map((c) => {
    const exact = ((time[c.id] || 0) / total) * units;
    return { id: c.id, base: Math.floor(exact), frac: exact - Math.floor(exact) };
  });
  let assigned = parts.reduce((sum, x) => sum + x.base, 0);
  [...parts].sort((a, b) => b.frac - a.frac).forEach((x) => {
    if (assigned < units) { x.base += 1; assigned += 1; }
  });
  const next = emptyTime();
  parts.forEach((x) => { next[x.id] = x.base / 2; });
  return next;
}

/* -------- Account-scoped local storage (privacy) -------- */
/** Local check-ins are scoped per account; guest data never merges into an account. */
export const checkinStorageKey = (uid: string | null) =>
  `psw_daily_checkins_${uid ?? 'guest'}`;
export const checkinLearnedKey = (uid: string | null) =>
  `psw_checkin_learned_${uid ?? 'guest'}`;
export const dramaReflectionKey = (uid: string | null) =>
  `psw_drama_triangle_reflections_${uid ?? 'guest'}`;

/**
 * Remove local feature records for one scope (or all scopes when uid
 * is undefined). Delegates to the dataStores registry so check-ins,
 * Drama reflections, journal drafts, scoped prefs and legacy keys
 * are all covered — previously guest Drama data and several stores
 * survived a wipe. Key removal happens synchronously; memory-cache
 * clearing finishes asynchronously.
 */
export function clearLocalFeatureData(uid?: string | null): void {
  if (uid === undefined) {
    try {
      const prefixes = [
        'psw_daily_checkins', 'psw_checkin_learned', 'psw_pending_sync',
        'psw_drama_triangle_reflections', 'psw_drama_triangle_recent',
        'psw_journal_draft', 'psw_trusted_contacts', 'psw_emergency_contacts',
        'psw_support_messages_enc', 'psw_islamic_comfort_opt_in', 'psw_faith_choice',
        'psw_checkin_reminder', 'psw_toolbox', 'psw_chat_provider',
        'psw_keyless_model', 'psw_openrouter_key', 'psw_openrouter_model',
        'psw_sync_key',
      ];
      const keys: string[] = [];
      for (let i = 0; i < localStorage.length; i += 1) {
        const k = localStorage.key(i);
        if (k && prefixes.some((pre) => k === pre || k.startsWith(`${pre}_`) || k.startsWith(`${pre}:`))) {
          keys.push(k);
        }
      }
      keys.forEach((k) => localStorage.removeItem(k));
    } catch { /* storage blocked */ }
    return;
  }
  void import('./dataStores').then(({ clearLocalData }) =>
    clearLocalData(uid, { reason: 'wipe' }),
  ).catch(() => { /* registry unavailable: keys already handled by caller */ });
  // Synchronous key removal for the stores this function has always
  // owned, so callers/tests never observe a half-cleared state while
  // the registry module loads.
  try {
    const keys = [
      checkinStorageKey(uid),
      checkinLearnedKey(uid),
      dramaReflectionKey(uid),
      'psw_daily_checkins',
      'psw_checkin_learned',
      uid
        ? `psw_drama_triangle_reflections_v1:${encodeURIComponent(uid)}`
        : 'psw_drama_triangle_reflections_v1',
      uid
        ? `psw_drama_triangle_recent_v1:${encodeURIComponent(uid)}`
        : 'psw_drama_triangle_recent_v1',
    ];
    keys.forEach((k) => localStorage.removeItem(k));
  } catch { /* storage blocked */ }
}

/** Day index for rotation: days since epoch from YYYY-MM-DD (local-safe). */
export function dayIndex(date: string): number {
  const [y, m, d] = date.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

/**
 * Today's 5 egogram items: one per state, rotating through each state's
 * 5 items over a 5-day cycle. Order rotates too, to reduce position bias.
 */
export function egogramItemsForDate(date: string): EgogramItem[] {
  const idx = ((dayIndex(date) % 5) + 5) % 5;
  const items = EGO_STATES.map((s) => {
    const pool = EGOGRAM_ITEMS.filter((i) => i.state === s.id);
    return pool[idx % pool.length];
  });
  const shift = ((dayIndex(date) % items.length) + items.length) % items.length;
  return [...items.slice(shift), ...items.slice(0, shift)];
}

/** Mean answer per state for one day (missing excluded). */
export function dailyEgoMeans(
  checkin: DailyCheckIn,
): Partial<Record<EgoStateId, number>> {
  const out: Partial<Record<EgoStateId, number>> = {};
  for (const s of EGO_STATES) {
    const vals = EGOGRAM_ITEMS.filter((i) => i.state === s.id)
      .map((i) => checkin.egogram[i.id])
      .filter((v): v is number => typeof v === 'number');
    if (vals.length) out[s.id] = vals.reduce((a, b) => a + b, 0) / vals.length;
  }
  return out;
}

export interface RollingEgo {
  means: Partial<Record<EgoStateId, number>>;
  daysWithData: number;
  ready: boolean; // ≥5 of last 7 days
}

/** 7-day rolling egogram means ending on endDate (inclusive). */
export function rollingEgo(
  checkins: DailyCheckIn[],
  endDate: string,
  windowDays = 7,
): RollingEgo {
  const end = dayIndex(endDate);
  const inWindow = checkins.filter((c) => {
    const d = dayIndex(c.date);
    return d <= end && d > end - windowDays;
  });
  const sums: Partial<Record<EgoStateId, { sum: number; n: number }>> = {};
  let daysWithData = 0;
  for (const c of inWindow) {
    const means = dailyEgoMeans(c);
    if (Object.keys(means).length) daysWithData += 1;
    for (const s of EGO_STATES) {
      const v = means[s.id];
      if (typeof v === 'number') {
        const cur = sums[s.id] ?? { sum: 0, n: 0 };
        cur.sum += v;
        cur.n += 1;
        sums[s.id] = cur;
      }
    }
  }
  const means: Partial<Record<EgoStateId, number>> = {};
  for (const s of EGO_STATES) {
    const cur = sums[s.id];
    if (cur?.n) means[s.id] = cur.sum / cur.n;
  }
  return { means, daysWithData, ready: daysWithData >= 5 };
}

/** Guilt-free consistency: check-ins in the last 7 days including today. */
export function lastSevenCount(checkins: DailyCheckIn[], today: string): number {
  const end = dayIndex(today);
  const dates = new Set(checkins.map((c) => c.date));
  let n = 0;
  for (let i = 0; i < 7; i += 1) {
    const d = new Date((end - i) * 86400000);
    const key = d.toISOString().slice(0, 10);
    if (dates.has(key)) n += 1;
  }
  return n;
}

export function localDateKey(d = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function shiftDateKey(date: string, days: number): string {
  const d = new Date(dayIndex(date) * 86400000 + days * 86400000);
  return d.toISOString().slice(0, 10);
}

/* ---------------- Learn content ---------------- */

export const LEARN_INTRO: { title: Bilingual; body: Bilingual }[] = [
  {
    title: { en: 'Why am I doing this?', bn: 'আমি এটা কেন করছি?' },
    body: {
      en: 'Sleep, overthinking, overload, loneliness build up all day. 2 minutes each evening makes it visible. Self-reflection, not a diagnosis.',
      bn: 'ঘুম, অতিরিক্ত ভাবনা, চাপ, একাকীত্ব সারাদিন জমে। সন্ধ্যায় ২ মিনিটে তা দেখা যায়। আত্ম-পর্যবেক্ষণ, রোগনির্ণয় নয়।',
    },
  },
  {
    title: { en: 'What is Time Structuring?', bn: 'টাইম স্ট্রাকচারিং কী?' },
    body: {
      en: 'Transactional Analysis (Eric Berne): six kinds of waking time (24h minus sleep). No perfect split — watch your pattern.',
      bn: 'ট্রানজ্যাকশনাল অ্যানালাইসিস (এরিক বার্ন): জেগে থাকা সময়ের ছয় রকম (২৪ঘ বিয়োগ ঘুম)। নিখুঁত ভাগ নেই — নিজের প্যাটার্ন দেখুন।',
    },
  },
  {
    title: { en: 'What is an Egogram?', bn: 'ইগোগ্রাম কী?' },
    body: {
      en: 'Five inner voices. 5 questions daily; bars = 7-day average. No voice is good or bad.',
      bn: 'পাঁচটি ভেতরের কণ্ঠ। প্রতিদিন ৫ প্রশ্ন; বার = ৭ দিনের গড়। কোনো কণ্ঠ ভালো বা খারাপ নয়।',
    },
  },
  {
    title: { en: 'What is the Drama Triangle?', bn: 'ড্রামা ট্রায়াঙ্গল কী?' },
    body: {
      en: 'Three roles people slip into in conflict: Victim ("I can\'t, help me"), Persecutor ("It\'s your fault"), Rescuer ("I\'ll fix you"). Noticing the role helps you step out. Practise in Practice → Mind-game.',
      bn: 'সংঘাতে মানুষ তিনটি ভূমিকায় ঢুকে পড়ে: ভিকটিম ("আমি পারি না, সাহায্য করো"), পারসিকিউটর ("তোমারই দোষ"), রেসকিউয়ার ("আমি তোমাকে ঠিক করে দেব")। ভূমিকাটা লক্ষ্য করলেই বেরিয়ে আসা যায়। অনুশীলন: Practice → Mind-game।',
    },
  },
];

export const GLOSSARY: { term: Bilingual; def: Bilingual }[] = [
  { term: { en: 'Waking hours', bn: 'জেগে থাকা সময়' }, def: { en: '24h minus sleep.', bn: '২৪ঘ বিয়োগ ঘুম।' } },
  { term: { en: 'Ego state', bn: 'ইগো স্টেট' }, def: { en: 'One of five inner voices.', bn: 'পাঁচটি ভেতরের কণ্ঠের একটি।' } },
  { term: { en: 'Rolling average', bn: 'চলমান গড়' }, def: { en: 'Last 7 days’ average.', bn: 'শেষ ৭ দিনের গড়।' } },
  { term: { en: 'Avoidance', bn: 'এড়িয়ে চলা' }, def: { en: 'Avoiding from fear. Calms now, keeps panic later.', bn: 'ভয়ে এড়িয়ে যাওয়া। এখন শান্ত, পরে প্যানিক থাকে।' } },
  { term: { en: 'Belief %', bn: 'বিশ্বাসের মাত্রা %' }, def: { en: 'Belief at peak, and after.', bn: 'চূড়ায় বিশ্বাস, আর পরে।' } },
];

/** Example filled day shown in Learn / first check-in. */
export const EXAMPLE_DAY: { label: Bilingual; sleep: number; time: Record<TimeCategoryId, number> } = {
  label: { en: 'Example: a student day', bn: 'উদাহরণ: একজন শিক্ষার্থীর দিন' },
  sleep: 7,
  time: { withdrawal: 1, rituals: 1, pastimes: 3, activities: 7, games: 3, intimacy: 2 },
};

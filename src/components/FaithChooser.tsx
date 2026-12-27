/**
 * Neutral faith / reflection chooser (issue #350).
 *
 * Islam, Hinduism, Christianity, and secular/agnostic reflection are
 * offered side by side with equal weight. Nothing is pre-selected,
 * nothing is pushed, religion is never inferred, and the choice can
 * be changed or cleared at any time. Rendered in both the Faith
 * Corner and Settings so the control is identical in both places.
 */
import { useId } from 'react';
import { useIslamicComfort } from '../context/IslamicComfortContext';
import { useLanguage } from '../i18n/LanguageContext';
import type { FaithChoice } from '../lib/faithChoice';

const OPTIONS: {
  id: FaithChoice;
  labelEn: string;
  labelBn: string;
  hintEn: string;
  hintBn: string;
}[] = [
  {
    id: 'islam',
    labelEn: 'Islam',
    labelBn: 'ইসলাম',
    hintEn: 'Verified Qur’an passages, duas, and dhikr counter.',
    hintBn: 'যাচাই করা কুরআনের আয়াত, দোয়া ও জিকির কাউন্টার।',
  },
  {
    id: 'hinduism',
    labelEn: 'Hinduism',
    labelBn: 'হিন্দুধর্ম',
    hintEn: 'Quiet sitting, familiar prayer, gratitude, and seva.',
    hintBn: 'চুপচাপ বসা, পরিচিত প্রার্থনা, কৃতজ্ঞতা ও সেবা।',
  },
  {
    id: 'christianity',
    labelEn: 'Christianity',
    labelBn: 'খ্রিস্টধর্ম',
    hintEn: 'Prayer, psalm reading, hymns, and community.',
    hintBn: 'প্রার্থনা, গীত পড়া, স্তোত্র ও সম্প্রদায়।',
  },
  {
    id: 'secular',
    labelEn: 'Secular / agnostic',
    labelBn: 'ধর্মনিরপেক্ষ / অজ্ঞেয়বাদী',
    hintEn: 'Reflection, nature, and breathing — no religious content.',
    hintBn: 'ভাবনা, প্রকৃতি ও শ্বাস — ধর্মীয় বিষয়বস্তু ছাড়া।',
  },
];

export default function FaithChooser() {
  const { faithChoice, setFaithChoice } = useIslamicComfort();
  const { tr } = useLanguage();
  const name = useId();

  return (
    <div>
      <p className="mb-3 text-sm leading-relaxed text-mist-300">
        {tr(
          'Only if you want. Nothing pre-selected; we never guess your religion. Change/clear anytime.',
          'চাইলে তবেই। কিছুই আগে থেকে বেছে দেওয়া নয়; আমরা ধর্ম অনুমান করি না। যেকোনো সময় বদলান/মুছুন।',
        )}
      </p>
      <fieldset>
        <legend className="sr-only">
          {tr('Faith or reflection path', 'ধর্ম বা ভাবনার পথ')}
        </legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {OPTIONS.map((option) => {
            const selected = faithChoice === option.id;
            return (
              <label
                key={option.id}
                className={`flex min-h-11 cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3 ${
                  selected
                    ? 'border-glow-400/60 bg-glow-500/15'
                    : 'border-night-700/70 hover:border-glow-400/35'
                }`}
              >
                <input
                  type="radio"
                  name={name}
                  value={option.id}
                  checked={selected}
                  onChange={() => setFaithChoice(option.id)}
                  className="mt-1 h-4 w-4 shrink-0 accent-teal-300"
                />
                <span>
                  <span className="block text-sm font-semibold text-mist-50">
                    {tr(option.labelEn, option.labelBn)}
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-mist-400">
                    {tr(option.hintEn, option.hintBn)}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p role="status" className="text-xs leading-relaxed text-mist-400">
          {faithChoice === null
            ? tr(
                'No path chosen — only the general motivational notes are shown.',
                'কোনো পথ বেছে নেওয়া হয়নি — শুধু সাধারণ অনুপ্রেরণামূলক নোট দেখানো হয়।',
              )
            : tr(
                'Your choice, this device only — not synced or shared.',
                'আপনার পছন্দ, শুধু এই ডিভাইসে — সিঙ্ক বা ভাগ হয় না।',
              )}
        </p>
        {faithChoice !== null && (
          <button
            type="button"
            onClick={() => setFaithChoice(null)}
            className="inline-flex min-h-11 items-center rounded-full border border-night-700 px-4 py-2 text-xs font-medium text-mist-300 hover:text-mist-50"
          >
            {tr('Clear my choice', 'আমার পছন্দ মুছে দিন')}
          </button>
        )}
      </div>
    </div>
  );
}

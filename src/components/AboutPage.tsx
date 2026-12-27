/**
 * Public About page, one scroll, product-launch style.
 * Reachable without login at /about (guest), linked from the login
 * footer and Settings. Story is the maintainer's own, shortened;
 * exact dates and medical numbers are intentionally omitted.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { LogoMark } from './ui';
import AppFooter from './AppFooter';
import {
  FALLBACK_CONTRIBUTORS,
  fetchContributors,
  type Contributor,
} from '../lib/contributors';

/** Lightweight scroll reveal; global CSS honours prefers-reduced-motion. */
function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible');
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="about-reveal" style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

const copy = {
  en: {
    back: 'Back to the app',
    heroKicker: 'Panic Support, My Recovery Space',
    heroTitle: 'Built by someone who knows the 3 a.m. fear.',
    heroBody:
      'Calm, private, free. Open source.',
    storyTitle: 'The evening it began',
    story: [
      'It started one ordinary evening at home, over a plate of beef and khichuri. A sudden pain in the chest. Probably gastric, probably acidity. That is what everyone said, and what I wanted to believe.',
      'Then the pain paused… and my heart began to pound so hard that the people around me could almost hear it. My nerves felt tightened, pulled, shortened. It is a feeling I still cannot fully explain. I sat on the stairs of our home, and when I walked to the vehicle, gravity itself felt switched off. I was walking, but it felt like flying. I was certain I was going to die.',
      'At the hospital, the ECG and checks came back normal, but my blood pressure was dangerously high. After about forty-five minutes, everything slowly calmed, and I was released. That was the beginning.',
      'Since then, it has come back many times: on buses, in crowds and markets, while travelling, while going out alone. The same thought every time. I am going to die, something terrible is about to happen. My family spent a lot on doctors. Treatment is still ongoing. Some seasons are better, some are worse.',
      'So I built the thing I needed in those moments: a place to track each attack, to feel less alone, to keep my brain busy with small games, to write down what I was thinking and feeling, and to see how long recovery actually takes. That place became this app.',
    ],
    whyTitle: 'Why I built this',
    why: 'Because in the middle of a panic attack, you do not need a lecture. You need one calm screen, one breathing rhythm, one reminder that this wave will pass, and proof, from your own history, that it has passed before.',
    featuresTitle: 'What is inside',
    features: [
      ['Panic Mode', 'Grounding & breathing, no account.'],
      ['Breathing & grounding', 'Breathing + 5-4-3-2-1.'],
      ['Thought records', 'Thought · felt · did · happened.'],
      ['Episode tracking', 'Attacks + recovery time.'],
      ['Calm games', 'Small calm games.'],
      ['Bangla & English', 'The whole core experience in both languages.'],
      ['Faith corner', 'Only the path you choose. Nothing pre-selected.'],
      ['Private by design', 'PIN lock · your data stays yours'],
    ],
    missionTitle: 'Our mission',
    mission: 'Nobody should face a panic attack feeling completely alone.',
    visionTitle: 'Our vision',
    vision:
      'Bangla + English, any phone, any hour.',
    futureTitle: 'Where it is going',
    future:
      'Sleep routine, charts, reminders, more audio/languages. Ideas: pinned GitHub discussion.',
    contributorsTitle: 'Built together',
    contributorsBody:
      'Thank you to every contributor:',
    contributorsMore: (n: number) => `+${n} more`,
    contributorsLess: 'Show less',
    aboutTitle: 'About the maker',
    about:
      'I’m Abid Hasan, a CS student from Bangladesh. This is my recovery space — now a little bit yours too.',
    supportTitle: 'Contribute and support us',
    supportBody:
      'Free & open source. Pick an issue, star the repo, join the discussion, or share it.',
    supportCode: 'Contribute code',
    supportStar: 'Star on GitHub',
    supportDiscuss: 'Join the discussion',
    supportShare: 'Share the app',
    cta: 'Open your calm space',
    disclaimer:
      'Panic Support is a self-help companion, not medical advice and not a substitute for professional care. If you feel unsafe or have chest pain, call 999 first (free, 24/7) or seek urgent medical help. Kaan Pete Roi 09612-119911 is open daily 3pm–3am (not 24/7).',
  },
  bn: {
    back: 'অ্যাপে ফিরে যান',
    heroKicker: 'Panic Support, আমার রিকভারি স্পেস',
    heroTitle: 'যে নিজে রাত ৩টার ভয় চেনে, তারই বানানো।',
    heroBody:
      'শান্ত, প্রাইভেট, ফ্রি। ওপেন সোর্স।',
    storyTitle: 'যে সন্ধ্যায় শুরু হয়েছিল',
    story: [
      'শুরুটা ছিল বাড়িতে এক সাধারণ সন্ধ্যায়, গরুর মাংস আর খিচুড়ির প্লেট সামনে নিয়ে। হঠাৎ বুকে ব্যথা। নিশ্চয়ই গ্যাস্ট্রিক, নিশ্চয়ই অ্যাসিডিটি। সবাই তাই বলল, আমিও তাই বিশ্বাস করতে চাইলাম।',
      'তারপর ব্যথাটা থামল… আর আমার হৃদপিণ্ড এত জোরে ধড়ফড় করতে লাগল যে আশেপাশের মানুষ প্রায় শব্দটা শুনতে পাচ্ছিল। স্নায়ুগুলো টানটান, যেন কেউ টেনে ধরেছে। সেই অনুভূতি আজও ঠিক বোঝাতে পারি না। বাড়ির সিঁড়িতে বসে ছিলাম, আর গাড়ির দিকে হাঁটার সময় মনে হচ্ছিল মাধ্যাকর্ষণই বন্ধ হয়ে গেছে। হাঁটছি, অথচ মনে হচ্ছে উড়ছি। নিশ্চিত ছিলাম, আমি মারা যাচ্ছি।',
      'হাসপাতালে ইসিজি আর পরীক্ষা সব স্বাভাবিক এলো, কিন্তু রক্তচাপ ছিল বিপজ্জনক রকম বেশি। প্রায় পঁয়তাল্লিশ মিনিট পর সব ধীরে ধীরে শান্ত হলো, আমাকে ছেড়ে দেওয়া হলো। সেটাই ছিল শুরু।',
      'এরপর এটা বহুবার ফিরে এসেছে: বাসে, ভিড়ে আর বাজারে, ভ্রমণে, একা বাইরে বের হলে। প্রতিবার একই চিন্তা। আমি মারা যাব, ভয়ংকর কিছু ঘটতে যাচ্ছে। পরিবার ডাক্তারের পেছনে অনেক খরচ করেছে। চিকিৎসা এখনও চলছে। কখনো ভালো, কখনো খারাপ।',
      'তাই আমি বানালাম সেই জিনিসটা, যা ওই মুহূর্তগুলোতে আমার দরকার ছিল: প্রতিটা অ্যাটাক ট্র্যাক করার জায়গা, একা না লাগার অনুভূতি, ছোট গেমে মস্তিষ্ক ব্যস্ত রাখা, কী ভাবছিলাম আর কী অনুভব করছিলাম তা লিখে রাখা, আর সুস্থ হতে আসলে কতক্ষণ লাগে তা দেখা। সেই জায়গাটাই এই অ্যাপ।',
    ],
    whyTitle: 'কেন বানালাম',
    why: 'কারণ প্যানিক অ্যাটাকের মাঝখানে লেকচার দরকার হয় না। দরকার একটা শান্ত স্ক্রিন, একটা শ্বাসের ছন্দ, একটা মনে করিয়ে দেওয়া যে এই ঢেউটা কেটে যাবে, আর নিজের ইতিহাস থেকে প্রমাণ, আগেও কেটে গেছে।',
    featuresTitle: 'ভেতরে যা আছে',
    features: [
      ['Panic Mode', 'গ্রাউন্ডিং ও শ্বাস, অ্যাকাউন্ট ছাড়াই।'],
      ['শ্বাস ও গ্রাউন্ডিং', 'শ্বাস + 5-4-3-2-1।'],
      ['চিন্তার রেকর্ড', 'ভাবনা · অনুভব · কাজ · ফল।'],
      ['এপিসোড ট্র্যাকিং', 'অ্যাটাক + সুস্থ হওয়ার সময়।'],
      ['শান্ত গেম', 'ছোট শান্ত খেলা।'],
      ['বাংলা ও ইংরেজি', 'পুরো মূল অভিজ্ঞতা দুই ভাষাতেই।'],
      ['বিশ্বাসের কোণ', 'শুধু আপনার বেছে নেওয়া পথ। কিছুই আগে থেকে নয়।'],
      ['ডিজাইনেই প্রাইভেট', 'PIN লক · আপনার ডেটা আপনারই'],
    ],
    missionTitle: 'আমাদের মিশন',
    mission: 'কেউ যেন সম্পূর্ণ একা অনুভব করে প্যানিক অ্যাটাকের মুখোমুখি না হয়।',
    visionTitle: 'আমাদের ভিশন',
    vision:
      'বাংলা + ইংরেজি, যেকোনো ফোন, যেকোনো সময়।',
    futureTitle: 'যেদিকে যাচ্ছে',
    future:
      'ঘুমের রুটিন, চার্ট, রিমাইন্ডার, আরও অডিও/ভাষা। আইডিয়া: পিন করা GitHub আলোচনা।',
    contributorsTitle: 'একসাথে বানানো',
    contributorsBody:
      'প্রতিটি কন্ট্রিবিউটরকে ধন্যবাদ:',
    contributorsMore: (n: number) => `আরও ${n} জন`,
    contributorsLess: 'কম দেখান',
    aboutTitle: 'নির্মাতা সম্পর্কে',
    about:
      'আমি আবিদ হাসান, বাংলাদেশের CS শিক্ষার্থী। এটা আমার রিকভারি স্পেস — এখন একটুখানি আপনারও।',
    supportTitle: 'কন্ট্রিবিউট করুন, পাশে থাকুন',
    supportBody:
      'ফ্রি ও ওপেন সোর্স। ইস্যু নিন, স্টার দিন, আলোচনায় যোগ দিন, বা শেয়ার করুন।',
    supportCode: 'কোড কন্ট্রিবিউট করুন',
    supportStar: 'GitHub এ স্টার দিন',
    supportDiscuss: 'আলোচনায় যোগ দিন',
    supportShare: 'অ্যাপটি শেয়ার করুন',
    cta: 'আপনার শান্ত জায়গা খুলুন',
    disclaimer:
      'Panic Support একটি সেলফ-হেল্প সঙ্গী, চিকিৎসা পরামর্শ নয় এবং পেশাদার চিকিৎসার বিকল্প নয়। অনিরাপদ বোধ করলে বা বুকে ব্যথা হলে প্রথমে 999-এ কল করুন (ফ্রি, ২৪ ঘণ্টা) বা জরুরি চিকিৎসা নিন। কান পেতে রই 09612-119911 প্রতিদিন বিকেল ৩টা–রাত ৩টা খোলা (২৪ ঘণ্টা নয়)।',
  },
} as const;


/** Compact contributor chip; initial-letter fallback if the avatar fails. */
function ContributorChip({ person }: { person: Contributor }) {
  const { tr } = useLanguage();
  const [avatarFailed, setAvatarFailed] = useState(false);
  return (
    <a
      href={`https://github.com/${person.login}`}
      target="_blank"
      rel="noreferrer"
      aria-label={tr(
        `${person.name} (@${person.login}) on GitHub`,
        `${person.name} (@${person.login}) GitHub-এ`,
      )}
      className="border-night-700/70 bg-night-900/75 hover:border-glow-400/40 flex min-h-11 items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-3 transition"
    >
      {avatarFailed ? (
        <span
          aria-hidden="true"
          className="bg-glow-500/15 text-glow-300 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-semibold"
        >
          {person.name.charAt(0).toUpperCase()}
        </span>
      ) : (
        <img
          src={person.avatarUrl}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={24}
          height={24}
          onError={() => setAvatarFailed(true)}
          className="h-6 w-6 shrink-0 rounded-full object-cover"
        />
      )}
      <span className="text-mist-50 text-sm font-medium">{person.name}</span>
      {typeof person.contributions === 'number' && (
        <span className="text-mist-500 text-xs">{person.contributions}</span>
      )}
    </a>
  );
}

const CONTRIBUTOR_CAP = 12;

export default function AboutPage({ onExit }: { onExit: () => void }) {
  const { language, tr } = useLanguage();
  const c = copy[language === 'bn' ? 'bn' : 'en'];
  // Bundled snapshot first; live GitHub list replaces it when reachable,
  // so new contributors appear automatically with no code edit.
  const [contributors, setContributors] = useState<Contributor[]>(FALLBACK_CONTRIBUTORS);
  const [showAllContributors, setShowAllContributors] = useState(false);
  useEffect(() => {
    let cancelled = false;
    void fetchContributors().then((list) => {
      if (!cancelled) setContributors(list);
    });
    return () => {
      cancelled = true;
    };
  }, []);
  const visibleContributors = showAllContributors
    ? contributors
    : contributors.slice(0, CONTRIBUTOR_CAP);
  const hiddenContributors = contributors.length - visibleContributors.length;
  return (
    <main className="mx-auto max-w-3xl px-4 pb-10 pt-6 sm:px-6 lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl">
      <button
        type="button"
        onClick={onExit}
        className="text-glow-300 mb-10 inline-flex items-center gap-2 text-sm font-medium"
      >
        ← {c.back}
      </button>

      <section className="relative overflow-hidden py-16 text-center sm:py-24">
        <div aria-hidden="true" className="about-orb" />
        <Reveal>
          <div className="mb-6 flex justify-center">
            <LogoMark size="xl" />
          </div>
          <p className="text-glow-300 text-xs font-semibold uppercase tracking-[0.2em]">
            {c.heroKicker}
          </p>
          <h1 className="font-display text-mist-50 mx-auto mt-5 max-w-2xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
            {c.heroTitle}
          </h1>
          <p className="text-mist-300 mx-auto mt-6 max-w-xl text-base leading-relaxed sm:text-lg">
            {c.heroBody}
          </p>
          <p aria-hidden="true" className="text-mist-500 mt-12 animate-bounce text-xl">↓</p>
        </Reveal>
      </section>

      <section className="py-14">
        <Reveal>
          <h2 className="font-display text-mist-50 text-3xl font-semibold">{c.storyTitle}</h2>
        </Reveal>
        <div className="border-night-700/70 relative mt-8 space-y-2 border-l pl-6 sm:pl-10">
          {c.story.map((para, i) => (
            <Reveal key={i} delay={i * 60}>
              <div className="relative py-3">
                <span
                  aria-hidden="true"
                  className="bg-glow-400 absolute -left-[31px] top-5 h-2.5 w-2.5 rounded-full sm:-left-[47px]"
                />
                <p className="text-mist-300 max-w-[68ch] text-base leading-loose sm:text-lg">{para}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-14">
        <Reveal>
          <div className="border-glow-400/30 bg-glow-500/10 rounded-[2rem] border p-7 sm:p-10">
            <h2 className="font-display text-mist-50 text-2xl font-semibold">{c.whyTitle}</h2>
            <p className="font-display text-mist-100 mt-4 text-xl font-medium leading-relaxed sm:text-2xl">{c.why}</p>
          </div>
        </Reveal>
      </section>

      <section className="py-14">
        <Reveal>
          <h2 className="font-display text-mist-50 text-3xl font-semibold">{c.featuresTitle}</h2>
        </Reveal>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {c.features.map(([title, body], i) => (
            <Reveal key={title} delay={(i % 2) * 80}>
              <div className="border-night-700/70 bg-night-900/75 hover:border-glow-400/40 h-full rounded-3xl border p-6 transition duration-300 hover:-translate-y-1">
                <p aria-hidden="true" className="text-glow-400 font-display text-sm font-semibold">0{i + 1}</p>
                <h3 className="text-mist-50 mt-2 text-lg font-semibold">{title}</h3>
                <p className="text-mist-300 mt-1.5 text-sm leading-relaxed">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="grid gap-3 py-10 sm:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-3xl border border-night-700/70 bg-night-900/75 p-6">
            <h2 className="text-glow-300 text-xs font-semibold uppercase tracking-[0.18em]">
              {c.missionTitle}
            </h2>
            <p className="font-display text-mist-50 mt-3 text-xl font-medium leading-snug">
              {c.mission}
            </p>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className="h-full rounded-3xl border border-night-700/70 bg-night-900/75 p-6">
            <h2 className="text-glow-300 text-xs font-semibold uppercase tracking-[0.18em]">
              {c.visionTitle}
            </h2>
            <p className="font-display text-mist-50 mt-3 text-xl font-medium leading-snug">
              {c.vision}
            </p>
          </div>
        </Reveal>
      </section>

      <section className="py-14">
        <Reveal>
          <h2 className="font-display text-mist-50 text-3xl font-semibold">{c.futureTitle}</h2>
          <p className="text-mist-300 mt-4 leading-loose">{c.future}</p>
          <a
            href="https://github.com/hasan2733/panic-support-website/issues/177"
            target="_blank"
            rel="noreferrer"
            className="text-glow-300 mt-3 inline-block font-medium underline underline-offset-4"
          >
            {tr('GitHub discussion #177 →', 'GitHub আলোচনা #177 →')}
          </a>
        </Reveal>
      </section>

      <section className="py-14">
        <Reveal>
          <h2 className="font-display text-mist-50 text-3xl font-semibold">
            {c.contributorsTitle}
          </h2>
          <p className="text-mist-300 mt-3 leading-relaxed">{c.contributorsBody}</p>
        </Reveal>
        <ul className="mt-5 flex flex-wrap gap-2">
          {visibleContributors.map((person) => (
            <li key={person.login}>
              <ContributorChip person={person} />
            </li>
          ))}
          {hiddenContributors > 0 && (
            <li>
              <button
                type="button"
                onClick={() => setShowAllContributors(true)}
                className="border-glow-400/40 text-glow-300 hover:border-glow-400/70 flex min-h-11 items-center rounded-full border px-3 py-1.5 text-sm font-medium transition"
              >
                {c.contributorsMore(hiddenContributors)}
              </button>
            </li>
          )}
          {showAllContributors && contributors.length > CONTRIBUTOR_CAP && (
            <li>
              <button
                type="button"
                onClick={() => setShowAllContributors(false)}
                className="border-night-700/70 text-mist-300 hover:border-glow-400/40 flex min-h-11 items-center rounded-full border px-3 py-1.5 text-sm font-medium transition"
              >
                {c.contributorsLess}
              </button>
            </li>
          )}
        </ul>
      </section>

      <section className="py-14">
        <Reveal>
          <h2 className="font-display text-mist-50 text-3xl font-semibold">{c.aboutTitle}</h2>
          <p className="text-mist-300 mt-4 leading-loose">{c.about}</p>
        </Reveal>
      </section>

      <section className="py-14">
        <Reveal>
          <div className="border-night-700/70 bg-night-900/75 rounded-[2rem] border p-7 text-center sm:p-10">
            <h2 className="font-display text-mist-50 text-3xl font-semibold">{c.supportTitle}</h2>
            <p className="text-mist-300 mx-auto mt-4 max-w-xl leading-loose">{c.supportBody}</p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://github.com/hasan2733/panic-support-website/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22"
                target="_blank"
                rel="noreferrer"
                className="bg-glow-400 hover:bg-glow-300 text-on-accent inline-flex min-h-11 items-center rounded-full px-6 py-3 font-semibold transition"
              >
                {c.supportCode}
              </a>
              <a
                href="https://github.com/hasan2733/panic-support-website"
                target="_blank"
                rel="noreferrer"
                className="border-glow-400/40 text-glow-300 hover:bg-glow-400/10 rounded-full border px-6 py-3 font-semibold transition"
              >
                ⭐ {c.supportStar}
              </a>
              <a
                href="https://github.com/hasan2733/panic-support-website/issues/177"
                target="_blank"
                rel="noreferrer"
                className="border-glow-400/40 text-glow-300 hover:bg-glow-400/10 rounded-full border px-6 py-3 font-semibold transition"
              >
                {c.supportDiscuss}
              </a>
              <a
                href="https://anotherpanicattack.web.app"
                target="_blank"
                rel="noreferrer"
                className="border-glow-400/40 text-glow-300 hover:bg-glow-400/10 rounded-full border px-6 py-3 font-semibold transition"
              >
                {c.supportShare}
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="py-12 text-center">
        <Reveal>
          <button
            type="button"
            onClick={onExit}
            className="bg-glow-400 hover:bg-glow-300 text-on-accent rounded-full px-8 py-3.5 font-semibold transition"
          >
            {c.cta}
          </button>
          <p className="text-mist-500 mx-auto mt-8 max-w-xl text-xs leading-relaxed">
            {c.disclaimer}
          </p>
        </Reveal>
      </section>

      <AppFooter className="!pb-10" />
    </main>
  );
}

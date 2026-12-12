import {motion} from 'motion/react';
import type {SiteCopy} from '../data/translations';
import {EASE_SETTLE, HoverCard, Reveal} from './MotionPrimitives';

interface HistoryPageProps {
  copy: SiteCopy;
}

const THARHA_PHOTO_URL = '/assets/aistudio/IMG-20261212-WA0163_0da210ee.jpg';

export function HistoryPage({copy}: HistoryPageProps) {
  const pillars = [
    {title: copy.pillar1Title, text: copy.pillar1Text},
    {title: copy.pillar2Title, text: copy.pillar2Text},
    {title: copy.pillar3Title, text: copy.pillar3Text},
  ];

  const milestones = [
    {index: copy.mile1Index, title: copy.mile1Title, text: copy.mile1Text},
    {index: copy.mile2Index, title: copy.mile2Title, text: copy.mile2Text},
    {index: copy.mile3Index, title: copy.mile3Title, text: copy.mile3Text},
  ];

  return (
    <div>
      <section className="bg-[#25473A] text-white py-12 sm:py-16 px-4 sm:px-6 text-center">
        <Reveal distance={12} className="max-w-3xl mx-auto">
          <h1
            style={{textWrap: 'balance'}}
            className="font-display text-3xl sm:text-5xl font-semibold"
          >
            {copy.historyTitle}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#E0EFE7] max-w-2xl mx-auto leading-relaxed">
            {copy.historyPageSubtitle}
          </p>
        </Reveal>
      </section>

      {/* Section 1: Detailed Overview + Archival Figure */}
      <section className="py-14 sm:py-20 bg-[#FBF9F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <Reveal className="lg:col-span-7 flex flex-col justify-center">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E3A2F]">
                {copy.historySub1}
              </h2>
              <div className="mt-5 space-y-4 text-base text-[#292524] leading-[1.8] max-w-prose">
                <p>{copy.historyText1}</p>
                <p>{copy.historyText1Extra}</p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5 flex flex-col">
              <figure className="flex flex-col flex-1">
                <div className="flex-1 overflow-hidden rounded-lg border border-[#DCD5C7] bg-[#E7E2D8]">
                  <motion.img
                    src={THARHA_PHOTO_URL}
                    alt={copy.photoCaption}
                    referrerPolicy="no-referrer"
                    whileHover={{scale: 1.03}}
                    transition={{duration: 0.5, ease: EASE_SETTLE}}
                    className="w-full h-64 sm:h-80 lg:h-full object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs text-[#57534E] italic">
                  {copy.photoCaption}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 2: Key Pillars */}
      <section className="py-14 sm:py-20 bg-[#F3EFE6] border-y border-[#E7E2D8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E3A2F] text-center">
              {copy.pillarsHeading}
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar, idx) => (
              <HoverCard
                key={pillar.title}
                delay={idx * 0.08}
                className="bg-white border border-[#E7E2D8] rounded-lg p-7"
              >
                <h3 className="font-display text-2xl font-semibold text-[#1E3A2F]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#44403C] leading-relaxed">
                  {pillar.text}
                </p>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Historical Milestones */}
      <section className="py-14 sm:py-20 bg-[#FBF9F5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E3A2F]">
              {copy.timelineHeading}
            </h2>
          </Reveal>
          <div className="mt-8 divide-y divide-[#E7E2D8] border-y border-[#E7E2D8]">
            {milestones.map((item, idx) => (
              <Reveal
                key={item.index}
                delay={idx * 0.08}
                className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <p className="sm:col-span-3 text-xs font-semibold tracking-wider uppercase text-[#2E7D32] tabular-nums">
                  {item.index}
                </p>
                <div className="sm:col-span-9">
                  <h3 className="font-display text-2xl font-semibold text-[#1E3A2F]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#44403C] leading-relaxed max-w-prose">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Cultural & Community Traditions */}
      <section className="py-14 sm:py-20 bg-[#F3EFE6] border-t border-[#E7E2D8]">
        <Reveal className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E3A2F]">
            {copy.historySub2}
          </h2>
          <p className="mt-4 text-base text-[#292524] leading-[1.8] max-w-prose">
            {copy.historyText2}
          </p>
          <blockquote className="mt-8 bg-white border border-[#DCD5C7] rounded-lg px-6 py-5 text-sm sm:text-base text-[#44403C] leading-relaxed max-w-prose">
            {copy.heritageNote}
          </blockquote>
        </Reveal>
      </section>
    </div>
  );
}

import {ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import type {PageId, SiteCopy} from '../data/translations';
import {EASE_SETTLE, HoverCard, Reveal} from './MotionPrimitives';

interface HomePageProps {
  copy: SiteCopy;
  onNavigate: (page: PageId) => void;
}

const THARHA_PHOTO_URL = '/assets/aistudio/IMG-20261212-WA0163_0da210ee.jpg';

export function HomePage({copy, onNavigate}: HomePageProps) {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative min-h-[540px] lg:min-h-[600px] flex items-center justify-center overflow-hidden bg-[#1E3A2F]">
        <motion.img
          src={THARHA_PHOTO_URL}
          alt={copy.siteFull}
          referrerPolicy="no-referrer"
          initial={{scale: 1.05, opacity: 0.85}}
          animate={{scale: 1, opacity: 1}}
          transition={{duration: 1.1, ease: EASE_SETTLE}}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#11231B]/92 via-[#1E3A2F]/75 to-[#1E3A2F]/55"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center text-white">
          <motion.p
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, delay: 0.05, ease: EASE_SETTLE}}
            className="text-xs sm:text-sm tracking-widest uppercase text-[#A3D9A5] font-medium mb-4"
          >
            {copy.locationRibbon}
          </motion.p>
          <motion.h1
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.12, ease: EASE_SETTLE}}
            style={{textWrap: 'balance'}}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.12] text-white"
          >
            {copy.heroTitle}
          </motion.h1>
          <motion.p
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.22, ease: EASE_SETTLE}}
            className="mt-5 text-base sm:text-lg text-[#E6EFEA] max-w-2xl mx-auto leading-relaxed"
          >
            {copy.heroSubtitle}
          </motion.p>
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, delay: 0.32, ease: EASE_SETTLE}}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <motion.button
              type="button"
              whileHover={{y: -1}}
              whileTap={{scale: 0.97}}
              onClick={() => onNavigate('history')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#2E7D32] text-white text-sm font-semibold hover:bg-[#256428] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3D9A5]"
            >
              <span>{copy.exploreBtn}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{y: -1}}
              whileTap={{scale: 0.97}}
              onClick={() => onNavigate('programs')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded border border-white/40 text-white text-sm font-semibold hover:bg-white/10 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3D9A5]"
            >
              <span>{copy.heroSecondaryBtn}</span>
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* 1. Programs & Updates Summary */}
      <section className="py-16 sm:py-20 bg-[#FBF9F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl mx-auto text-center">
            <h2
              style={{textWrap: 'balance'}}
              className="font-display text-3xl sm:text-4xl font-semibold text-[#1E3A2F]"
            >
              {copy.programsTitle}
            </h2>
            <p className="mt-3 text-[#4B5563] leading-relaxed">{copy.programsSummary}</p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <HoverCard
              delay={0.05}
              className="bg-white border border-[#E7E2D8] rounded-lg p-7"
            >
              <p className="text-xs font-medium tracking-wide text-[#2E7D32]">
                {copy.progCard1Kicker}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#1E3A2F]">
                {copy.progCard1Title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#44403C] leading-relaxed">
                {copy.progCard1Text}
              </p>
            </HoverCard>

            <HoverCard
              delay={0.12}
              className="bg-white border border-[#E7E2D8] rounded-lg p-7"
            >
              <p className="text-xs font-medium tracking-wide text-[#2E7D32]">
                {copy.progCard2Kicker}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#1E3A2F]">
                {copy.progCard2Title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#44403C] leading-relaxed">
                {copy.progCard2Text}
              </p>
            </HoverCard>
          </div>

          <Reveal delay={0.15} className="mt-8 text-center">
            <motion.button
              type="button"
              whileTap={{scale: 0.97}}
              onClick={() => onNavigate('programs')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-[#2E7D32] text-[#1E3A2F] text-sm font-semibold hover:bg-[#2E7D32] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{copy.viewProgramsBtn}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </motion.button>
          </Reveal>
        </div>
      </section>

      {/* 2. History & Heritage Summary (Editorial 2-column stretch) */}
      <section className="py-16 sm:py-20 bg-[#F3EFE6] border-y border-[#E7E2D8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-center">
              <h2
                style={{textWrap: 'balance'}}
                className="font-display text-3xl sm:text-4xl font-semibold text-[#1E3A2F]"
              >
                {copy.historyTitle}
              </h2>
              <p className="mt-4 text-base text-[#44403C] leading-relaxed max-w-prose">
                {copy.historySummary}
              </p>
              <p className="mt-4 text-sm sm:text-base text-[#57534E] leading-relaxed max-w-prose">
                {copy.historyText1}
              </p>
              <div className="mt-7">
                <motion.button
                  type="button"
                  whileTap={{scale: 0.97}}
                  onClick={() => onNavigate('history')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-[#2E7D32] text-[#1E3A2F] text-sm font-semibold hover:bg-[#2E7D32] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{copy.readHistoryBtn}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </motion.button>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 flex flex-col">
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

      {/* 3. Budget Summary */}
      <section className="py-16 sm:py-20 bg-[#FBF9F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl mx-auto text-center">
            <h2
              style={{textWrap: 'balance'}}
              className="font-display text-3xl sm:text-4xl font-semibold text-[#1E3A2F]"
            >
              {copy.budgetTitle}
            </h2>
            <p className="mt-3 text-[#4B5563] leading-relaxed">{copy.budgetSummary}</p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <HoverCard
              delay={0.05}
              className="bg-white border border-[#E7E2D8] rounded-lg p-7"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-semibold text-[#1E3A2F]">
                  {copy.budCard1Title}
                </h3>
                <span className="text-sm font-semibold text-[#2E7D32] tabular-nums whitespace-nowrap shrink-0">
                  400,000 LKR
                </span>
              </div>
              <p className="mt-2.5 text-sm sm:text-base text-[#44403C] leading-relaxed">
                {copy.budCard1Text}
              </p>
            </HoverCard>

            <HoverCard
              delay={0.12}
              className="bg-white border border-[#E7E2D8] rounded-lg p-7"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-semibold text-[#1E3A2F]">
                  {copy.budCard2Title}
                </h3>
                <span className="text-sm font-semibold text-[#2E7D32] tabular-nums whitespace-nowrap shrink-0">
                  500,000 LKR
                </span>
              </div>
              <p className="mt-2.5 text-sm sm:text-base text-[#44403C] leading-relaxed">
                {copy.budCard2Text}
              </p>
            </HoverCard>
          </div>

          <Reveal delay={0.15} className="mt-8 text-center">
            <motion.button
              type="button"
              whileTap={{scale: 0.97}}
              onClick={() => onNavigate('budget')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-[#2E7D32] text-[#1E3A2F] text-sm font-semibold hover:bg-[#2E7D32] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{copy.viewBudgetBtn}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </motion.button>
          </Reveal>
        </div>
      </section>

      {/* 4. Contact Us Summary */}
      <section className="py-16 sm:py-20 bg-[#F3EFE6] border-t border-[#E7E2D8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl mx-auto text-center">
            <h2
              style={{textWrap: 'balance'}}
              className="font-display text-3xl sm:text-4xl font-semibold text-[#1E3A2F]"
            >
              {copy.contactTitle}
            </h2>
            <p className="mt-3 text-[#4B5563] leading-relaxed">{copy.contactSummary}</p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <HoverCard delay={0.04} className="bg-white border border-[#E7E2D8] rounded-lg p-6">
              <h3 className="text-xs font-semibold tracking-wider uppercase text-[#2E7D32]">
                {copy.addressLabel}
              </h3>
              <p className="mt-2.5 text-sm text-[#292524] leading-relaxed">{copy.shortAddress}</p>
            </HoverCard>

            <HoverCard delay={0.08} className="bg-white border border-[#E7E2D8] rounded-lg p-6">
              <h3 className="text-xs font-semibold tracking-wider uppercase text-[#2E7D32]">
                {copy.phoneLabel}
              </h3>
              <p className="mt-2.5 text-sm text-[#292524]">
                <a
                  href="tel:+9477637732"
                  className="font-semibold text-[#1E3A2F] hover:text-[#2E7D32] hover:underline tabular-nums"
                >
                  +94 077637732
                </a>{' '}
                <span className="text-[#57534E]">{copy.secretaryRole}</span>
              </p>
            </HoverCard>

            <HoverCard delay={0.12} className="bg-white border border-[#E7E2D8] rounded-lg p-6">
              <h3 className="text-xs font-semibold tracking-wider uppercase text-[#2E7D32]">
                {copy.emailLabel}
              </h3>
              <p className="mt-2.5 text-sm break-all">
                <a
                  href="mailto:puliyampokkar@gmail.com"
                  className="font-semibold text-[#1E3A2F] hover:text-[#2E7D32] hover:underline"
                >
                  puliyampokkar@gmail.com
                </a>
              </p>
            </HoverCard>

            <HoverCard delay={0.16} className="bg-white border border-[#E7E2D8] rounded-lg p-6">
              <h3 className="text-xs font-semibold tracking-wider uppercase text-[#2E7D32]">
                {copy.youtubeLabel}
              </h3>
              <p className="mt-2.5 text-sm">
                <a
                  href="https://www.youtube.com/channel/UCQEyGHH5bJt91TyvVdNbpJQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1E3A2F] hover:text-[#2E7D32] hover:underline"
                >
                  {copy.youtubeLinkText}
                </a>
              </p>
            </HoverCard>
          </div>

          <Reveal delay={0.18} className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <motion.button
              type="button"
              whileTap={{scale: 0.97}}
              onClick={() => onNavigate('contact')}
              className="px-6 py-2.5 rounded bg-[#2E7D32] text-white text-sm font-semibold hover:bg-[#256428] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copy.goContactBtn}
            </motion.button>
            <motion.button
              type="button"
              whileTap={{scale: 0.97}}
              onClick={() => onNavigate('receiver')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-[#2E7D32] text-[#1E3A2F] text-sm font-semibold hover:bg-[#2E7D32] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{copy.receiverShortcutBtn}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </motion.button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

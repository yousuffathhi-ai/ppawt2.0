import type {SiteCopy} from '../data/translations';
import {HoverCard, Reveal} from './MotionPrimitives';

interface ProgramsPageProps {
  copy: SiteCopy;
}

export function ProgramsPage({copy}: ProgramsPageProps) {
  const programs = [
    {
      kicker: copy.progCard2Kicker,
      title: copy.progCard2Title,
      description: copy.progFullUpdate1,
    },
    {
      kicker: copy.progCard1Kicker,
      title: copy.progCard1Title,
      description: copy.progCard1Text,
    },
    {
      kicker: copy.progCard3Kicker,
      title: copy.progCard3Title,
      description: copy.progCard3Text,
    },
  ];

  return (
    <div>
      <section className="bg-[#25473A] text-white py-12 sm:py-16 px-4 sm:px-6 text-center">
        <Reveal distance={12} className="max-w-3xl mx-auto">
          <h1
            style={{textWrap: 'balance'}}
            className="font-display text-3xl sm:text-5xl font-semibold"
          >
            {copy.programsTitle}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#E0EFE7] max-w-2xl mx-auto leading-relaxed">
            {copy.programsSummary}
          </p>
        </Reveal>
      </section>

      <section className="py-14 sm:py-20 bg-[#FBF9F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E3A2F] text-center">
              {copy.updatesHeading}
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {programs.map((program, idx) => (
              <HoverCard
                key={program.title}
                delay={idx * 0.08}
                className="bg-white border border-[#E7E2D8] rounded-lg p-7 flex flex-col"
              >
                <p className="text-xs font-medium tracking-wide text-[#2E7D32]">
                  {program.kicker}
                </p>
                <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#1E3A2F]">
                  {program.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#44403C] leading-relaxed">
                  {program.description}
                </p>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

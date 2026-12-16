import type {SiteCopy} from '../data/translations';
import {HoverCard, Reveal} from './MotionPrimitives';

interface BudgetPageProps {
  copy: SiteCopy;
}

export function BudgetPage({copy}: BudgetPageProps) {
  return (
    <div>
      <section className="bg-[#25473A] text-white py-12 sm:py-16 px-4 sm:px-6 text-center">
        <Reveal distance={12} className="max-w-3xl mx-auto">
          <h1
            style={{textWrap: 'balance'}}
            className="font-display text-3xl sm:text-5xl font-semibold"
          >
            {copy.budgetTitle}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#E0EFE7] max-w-2xl mx-auto leading-relaxed">
            {copy.budgetPageDesc}
          </p>
        </Reveal>
      </section>

      <section className="py-14 sm:py-20 bg-[#FBF9F5]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <HoverCard className="bg-white border border-[#E7E2D8] rounded-lg p-8 sm:p-10 text-center">
            <p className="text-xs font-medium tracking-wide text-[#2E7D32]">
              {copy.budgetStatusKicker}
            </p>
            <h2 className="mt-2.5 font-display text-2xl sm:text-3xl font-semibold text-[#1E3A2F]">
              {copy.budgetStatusTitle}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#44403C] leading-relaxed max-w-xl mx-auto">
              {copy.budgetStatusMessage}
            </p>
          </HoverCard>
        </div>
      </section>
    </div>
  );
}

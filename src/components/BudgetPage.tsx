import {motion} from 'motion/react';
import type {SiteCopy} from '../data/translations';
import {EASE_SETTLE, Reveal} from './MotionPrimitives';

interface BudgetPageProps {
  copy: SiteCopy;
}

export function BudgetPage({copy}: BudgetPageProps) {
  const rows = [
    {
      category: copy.budRow1Cat,
      description: copy.budRow1Desc,
      amount: copy.budRow1Amount,
    },
    {
      category: copy.budRow2Cat,
      description: copy.budRow2Desc,
      amount: copy.budRow2Amount,
    },
    {
      category: copy.budRow3Cat,
      description: copy.budRow3Desc,
      amount: copy.budRow3Amount,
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
            {copy.budgetTitle}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#E0EFE7] max-w-2xl mx-auto leading-relaxed">
            {copy.budgetPageDesc}
          </p>
        </Reveal>
      </section>

      <section className="py-14 sm:py-20 bg-[#FBF9F5]">
        <Reveal delay={0.08} className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="overflow-x-auto bg-white border border-[#E7E2D8] rounded-lg">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#1E3A2F] text-white">
                  <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-semibold tracking-wide">
                    {copy.thCategory}
                  </th>
                  <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-semibold tracking-wide">
                    {copy.thDesc}
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-4 text-xs sm:text-sm font-semibold tracking-wide text-right whitespace-nowrap"
                  >
                    {copy.thAmount}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E2D8]">
                {rows.map((row, idx) => (
                  <motion.tr
                    key={row.category}
                    initial={{opacity: 0, y: 10}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={{once: true, amount: 0.1}}
                    transition={{duration: 0.3, delay: idx * 0.06, ease: EASE_SETTLE}}
                    className="hover:bg-[#FBF9F5] transition-colors"
                  >
                    <td className="px-5 py-4 text-sm sm:text-base font-semibold text-[#1E3A2F] whitespace-nowrap">
                      {row.category}
                    </td>
                    <td className="px-5 py-4 text-sm sm:text-base text-[#44403C]">
                      {row.description}
                    </td>
                    <td className="px-5 py-4 text-sm sm:text-base font-medium text-[#1C1917] text-right tabular-nums whitespace-nowrap">
                      {row.amount}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-[#E8F5E9] text-[#1E3A2F] border-t border-[#C8E6C9]">
                  <td colSpan={2} className="px-5 py-4 text-sm sm:text-base font-bold">
                    {copy.budTotal}
                  </td>
                  <td className="px-5 py-4 text-sm sm:text-base font-bold text-right tabular-nums whitespace-nowrap">
                    {copy.budTotalAmount}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

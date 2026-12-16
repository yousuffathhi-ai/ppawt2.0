import {AnimatePresence, motion} from 'motion/react';
import {useState, type FormEvent} from 'react';
import type {SiteCopy} from '../data/translations';
import {saveContactMessage} from '../utils/messageStore';
import {EASE_SETTLE, Reveal} from './MotionPrimitives';

interface ContactPageProps {
  copy: SiteCopy;
}

export function ContactPage({copy}: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{type: 'success' | 'error'; text: string} | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus(null);
    setSubmitting(true);

    try {
      const result = await saveContactMessage({name, email, message});
      if (!result.ok) {
        setStatus({
          type: 'error',
          text: result.error || copy.sendErrorFallback,
        });
        return;
      }

      setName('');
      setEmail('');
      setMessage('');
      setStatus({type: 'success', text: copy.sendSuccess});
    } catch {
      setStatus({type: 'error', text: copy.sendErrorFallback});
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <section className="bg-[#25473A] text-white py-12 sm:py-16 px-4 sm:px-6 text-center">
        <Reveal distance={12} className="max-w-3xl mx-auto">
          <h1
            style={{textWrap: 'balance'}}
            className="font-display text-3xl sm:text-5xl font-semibold"
          >
            {copy.contactTitle}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#E0EFE7] max-w-2xl mx-auto leading-relaxed">
            {copy.contactPageSubtitle}
          </p>
        </Reveal>
      </section>

      <section className="py-14 sm:py-20 bg-[#FBF9F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Direct Contact Details */}
            <Reveal delay={0.04} className="bg-white border border-[#E7E2D8] rounded-lg p-7 sm:p-9">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E3A2F]">
                {copy.contactDetailsHeading}
              </h2>

              <div className="mt-6 divide-y divide-[#EEF2EF]">
                <div className="pb-5">
                  <h3 className="text-xs font-semibold tracking-wider uppercase text-[#2E7D32]">
                    {copy.addressLabel}
                  </h3>
                  <address className="mt-2 not-italic text-sm sm:text-base text-[#292524] leading-relaxed">
                    {copy.fullAddressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>

                <div className="py-5">
                  <h3 className="text-xs font-semibold tracking-wider uppercase text-[#2E7D32]">
                    {copy.committeeContactsLabel}
                  </h3>
                  <ul className="mt-3 divide-y divide-[#F0ECE3]">
                    {copy.committeeContacts.map((member) => (
                      <li
                        key={member.tel}
                        className="py-2.5 first:pt-0 last:pb-0 flex flex-wrap items-baseline justify-between gap-2 text-sm sm:text-base"
                      >
                        <div>
                          <span className="font-semibold text-[#1E3A2F]">{member.role}</span>
                          <span className="text-[#57534E]"> — {member.name}</span>
                        </div>
                        <a
                          href={`tel:${member.tel}`}
                          className="font-semibold text-[#1E3A2F] hover:text-[#2E7D32] hover:underline tabular-nums whitespace-nowrap"
                        >
                          {member.phone}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="py-5">
                  <h3 className="text-xs font-semibold tracking-wider uppercase text-[#2E7D32]">
                    {copy.emailLabel}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base">
                    <a
                      href="mailto:puliyampokkar@gmail.com"
                      className="font-semibold text-[#1E3A2F] hover:text-[#2E7D32] hover:underline"
                    >
                      puliyampokkar@gmail.com
                    </a>
                  </p>
                </div>

                <div className="pt-5">
                  <h3 className="text-xs font-semibold tracking-wider uppercase text-[#2E7D32]">
                    {copy.youtubeLabel}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base">
                    <a
                      href="https://www.youtube.com/channel/UCQEyGHH5bJt91TyvVdNbpJQ"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#1E3A2F] hover:text-[#2E7D32] hover:underline"
                    >
                      {copy.youtubeLinkText}
                    </a>
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Message Form */}
            <Reveal delay={0.12} className="bg-white border border-[#E7E2D8] rounded-lg p-7 sm:p-9">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E3A2F]">
                {copy.sendMessageHeading}
              </h2>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="sr-only">
                    {copy.placeholderName}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={copy.placeholderName}
                    required
                    minLength={2}
                    maxLength={120}
                    className="w-full px-4 py-3 rounded border border-[#D6D3CD] bg-[#FBF9F5] text-[#1C1917] text-sm sm:text-base focus:outline-none focus:border-[#2E7D32] focus:ring-2 focus:ring-[#2E7D32]/20 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="sr-only">
                    {copy.placeholderEmail}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={copy.placeholderEmail}
                    required
                    maxLength={180}
                    className="w-full px-4 py-3 rounded border border-[#D6D3CD] bg-[#FBF9F5] text-[#1C1917] text-sm sm:text-base focus:outline-none focus:border-[#2E7D32] focus:ring-2 focus:ring-[#2E7D32]/20 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="sr-only">
                    {copy.placeholderMessage}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={copy.placeholderMessage}
                    required
                    minLength={5}
                    maxLength={4000}
                    className="w-full px-4 py-3 rounded border border-[#D6D3CD] bg-[#FBF9F5] text-[#1C1917] text-sm sm:text-base focus:outline-none focus:border-[#2E7D32] focus:ring-2 focus:ring-[#2E7D32]/20 transition-colors"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileTap={{scale: 0.98}}
                  disabled={submitting}
                  className="w-full py-3 px-6 rounded bg-[#2E7D32] text-white text-sm font-semibold hover:bg-[#256428] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting ? copy.sendingBtn : copy.sendBtn}
                </motion.button>
              </form>

              <AnimatePresence>
                {status && (
                  <motion.p
                    role="status"
                    initial={{opacity: 0, y: 6}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -4}}
                    transition={{duration: 0.2, ease: EASE_SETTLE}}
                    className={`mt-4 text-sm font-semibold ${
                      status.type === 'success' ? 'text-[#2E7D32]' : 'text-[#B91C1C]'
                    }`}
                  >
                    {status.text}
                  </motion.p>
                )}
              </AnimatePresence>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}

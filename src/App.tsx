import {AnimatePresence, MotionConfig, motion} from 'motion/react';
import {useEffect, useState} from 'react';
import {BudgetPage} from './components/BudgetPage';
import {ContactPage} from './components/ContactPage';
import {Footer} from './components/Footer';
import {HistoryPage} from './components/HistoryPage';
import {HomePage} from './components/HomePage';
import {EASE_SETTLE} from './components/MotionPrimitives';
import {Navbar} from './components/Navbar';
import {ProgramsPage} from './components/ProgramsPage';
import {ReceiverPage} from './components/ReceiverPage';
import {TRANSLATIONS, type Language, type PageId} from './data/translations';

const VALID_PAGES: PageId[] = ['home', 'programs', 'history', 'budget', 'contact', 'receiver'];

function getPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#/, '') as PageId;
  return VALID_PAGES.includes(raw) ? raw : 'home';
}

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  const stored = window.localStorage.getItem('ppawt_lang');
  return stored === 'ta' ? 'ta' : 'en';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getPageFromHash);
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [adminPassword, setAdminPassword] = useState<string | null>(null);

  const copy = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem('ppawt_lang', language);
  }, [language]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ta' : 'en'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
        <Navbar
          activePage={activePage}
          onNavigate={navigate}
          language={language}
          onToggleLanguage={toggleLanguage}
          copy={copy}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activePage}-${language}`}
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -6}}
              transition={{duration: 0.2, ease: EASE_SETTLE}}
            >
              {activePage === 'home' && <HomePage copy={copy} onNavigate={navigate} />}
              {activePage === 'programs' && <ProgramsPage copy={copy} />}
              {activePage === 'history' && <HistoryPage copy={copy} />}
              {activePage === 'budget' && <BudgetPage copy={copy} />}
              {activePage === 'contact' && <ContactPage copy={copy} />}
              {activePage === 'receiver' && (
                <ReceiverPage
                  copy={copy}
                  language={language}
                  adminPassword={adminPassword}
                  onSetAdminPassword={setAdminPassword}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer copy={copy} onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}

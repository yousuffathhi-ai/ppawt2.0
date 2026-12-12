import type {PageId, SiteCopy} from '../data/translations';

interface FooterProps {
  copy: SiteCopy;
  onNavigate: (page: PageId) => void;
}

export function Footer({copy, onNavigate}: FooterProps) {
  return (
    <footer className="mt-auto bg-[#1E3A2F] text-white border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 text-center space-y-2">
        <p className="text-sm text-white/95">{copy.footerText}</p>
        <p className="text-xs text-[#D7E8DC] flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span>{copy.builtWithText}</span>
          <a
            href="https://pgvcreationmet.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#A3D9A5] font-semibold hover:text-white hover:underline transition-colors"
          >
            PGV Creation Network
          </a>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => onNavigate('receiver')}
            className="text-[#A3D9A5] font-semibold hover:text-white hover:underline transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A3D9A5] rounded"
          >
            {copy.navReceiverShort}
          </button>
        </p>
      </div>
    </footer>
  );
}

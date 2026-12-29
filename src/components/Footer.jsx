import { TapWayLogo } from './TapWayLogo';
import { useLanguage } from '../hooks/useLanguage';
import { TRANSLATIONS } from '../data/translations';

export function Footer() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].footer;
  const nav = TRANSLATIONS[lang].nav;

  return (
    <footer className="border-t border-[#DCE5EC] bg-[#F5F8FA] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-2.5">
            <TapWayLogo size={32} />
            <p className="max-w-sm text-sm text-[#526677]">{t.tagline}</p>
          </div>

          <nav
            aria-label="Footer links"
            className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[#3A4F61]"
          >
            <a href="#showcase" className="hover:text-[#007E78]">
              {nav.showcase}
            </a>
            <a href="#corridors" className="hover:text-[#007E78]">
              {nav.routes}
            </a>
            <a href="#fares" className="hover:text-[#007E78]">
              {nav.fares}
            </a>
            <a href="#how-it-works" className="hover:text-[#007E78]">
              {nav.howItWorks}
            </a>
            <a href="#accessibility" className="hover:text-[#007E78]">
              {nav.accessibility}
            </a>
            <a href="#architecture" className="hover:text-[#007E78]">
              {nav.architecture}
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#DCE5EC] pt-6 text-xs text-[#647787] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>{t.credit}</p>
            <a
              href="https://github.com/MennaMaherrr/tapway-web"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[#007E78] underline-offset-4 hover:underline"
            >
              GitHub ↗
            </a>
          </div>
          <p>{t.gtfs}</p>
        </div>
      </div>
    </footer>
  );
}

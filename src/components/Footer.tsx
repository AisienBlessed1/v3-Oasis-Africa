import { OasisLogo } from './OasisLogo';

export function Footer() {
  return (
    <footer className="bg-[#06291A] text-[#E8F0EC] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <OasisLogo variant="light" />
            <p className="text-sm font-medium text-[#E2B340]">
              Preserving Limbs. Restoring Lives. Transforming Africa.
            </p>
            <p className="text-xs text-[#E8F0EC]/80 leading-relaxed max-w-md">
              Oasis Africa Advanced Wound Care Initiative is a humanitarian healthcare nonprofit
              headquartered in Benin City, Edo State, Nigeria, advancing specialized wound care,
              limb preservation, and clinical education across Africa.
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#E2B340]">
              Explore
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About &amp; Mission
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-white transition-colors">
                  Our Programs
                </a>
              </li>
              <li>
                <a href="#campaigns" className="hover:text-white transition-colors">
                  Campaigns &amp; Giving
                </a>
              </li>
              <li>
                <a href="#roadmap" className="hover:text-white transition-colors">
                  2027–2030 Roadmap
                </a>
              </li>
              <li>
                <a href="#governance" className="hover:text-white transition-colors">
                  Governance &amp; Partners
                </a>
              </li>
            </ul>
          </div>

          {/* Headquarters & Impact Commitment */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#E2B340]">
              Our Commitment
            </h3>
            <p className="text-xs text-[#E8F0EC]/80 leading-relaxed">
              Dedicated to reducing preventable amputations through compassionate clinical care,
              free community diabetes and foot screenings, local workforce training, and
              transparent donor stewardship across Abuja, Benin City, and wider Africa.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#E8F0EC]/70">
          <p>
            © 2026 Oasis Africa Advanced Wound Care Initiative. Founded by Ambassador Patience
            Karsten, DNP, FNP.
          </p>
          <p>oasisafrica.org · Humanitarian Healthcare · Education · Innovation</p>
        </div>
      </div>
    </footer>
  );
}

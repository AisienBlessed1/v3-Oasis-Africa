import { ArrowRight, BookOpen, Footprints, Handshake, Heart, Users } from 'lucide-react';
import { IMPACT_AREAS } from '../data/oasisData';

interface HeroSectionProps {
  onOpenDonate: () => void;
  onSelectImpactDivision: (divisionId: string) => void;
  onOpenPartnerForm: () => void;
}

const ICON_MAP: Record<string, typeof Footprints> = {
  'limb-preservation': Footprints,
  'healthcare-education': BookOpen,
  'humanitarian-outreach': Users,
};

export function HeroSection({
  onOpenDonate,
  onSelectImpactDivision,
  onOpenPartnerForm,
}: HeroSectionProps) {
  return (
    <section id="top" className="relative bg-[#0A3A21] text-white">
      {/* Main Hero Canvas with Measured Contrast Scrim */}
      <div className="relative overflow-hidden bg-[#0A3A21]">
        <div className="absolute inset-0 bg-[#0A3A21]">
          <img
            src="/images/hero_outreach.png"
            alt="Oasis Africa clinicians conducting an outdoor diabetic foot screening and wound care outreach examination with an older adult patient"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[60%_20%] lg:ml-auto lg:w-[66%] lg:object-cover lg:object-right"
          />
          {/* Deep Forest Scrim ensuring WCAG AA/AAA text legibility on the left while keeping the outreach scene crisp on the right */}
          <div
            className="hidden lg:block absolute inset-0 bg-[linear-gradient(90deg,#0A3A21_0%,#0A3A21_34%,rgba(10,58,33,0.92)_41%,rgba(10,58,33,0.45)_49%,rgba(10,58,33,0.08)_58%,transparent_68%)]"
            aria-hidden="true"
          />
          <div
            className="lg:hidden absolute inset-0 bg-gradient-to-r from-[#06291A]/95 via-[#0B462D]/85 to-[#06291A]/55"
            aria-hidden="true"
          />
          <div
            className="lg:hidden absolute inset-0 bg-gradient-to-t from-[#06291A]/85 via-transparent to-[#06291A]/40"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-16">
          <div className="max-w-xl">
            <h1 className="font-serif text-[2.15rem] sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.06] tracking-tight text-balance text-white mb-5">
              Preserving Limbs.{' '}
              <span className="block">Restoring Lives.</span>
              <span className="block italic text-[#EAC04B]">Transforming Africa.</span>
            </h1>

            <p className="border-l-2 border-[#E2B340] pl-4 text-base sm:text-[1.125rem] text-white/95 leading-[1.45] max-w-[30rem] mb-7">
              Advancing equitable access to specialized wound care, healthcare education and
              humanitarian services <strong className="font-bold text-white">across Africa.</strong>
            </p>

            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={onOpenDonate}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3 text-sm sm:text-base font-bold text-[#072617] bg-gradient-to-b from-[#F5D266] via-[#E8BA42] to-[#D4A024] hover:from-[#f7da7c] hover:to-[#dead34] border border-[#B9891B]/40 rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.28)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Heart className="w-5 h-5 shrink-0 stroke-[2]" aria-hidden="true" />
                <span>Donate</span>
              </button>

              <button
                type="button"
                onClick={onOpenPartnerForm}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3 text-sm sm:text-base font-semibold text-white bg-[#0B462D]/80 hover:bg-[#11583A] border-[1.5px] border-white/85 rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.22)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Handshake className="w-5 h-5 shrink-0 stroke-[1.8]" aria-hidden="true" />
                <span>Become a Partner</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 3-Column Core Areas of Impact Strip */}
      <div className="bg-[#FCFDFC] text-[#141B17] border-b border-[#D8E0DB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <div className="flex items-center justify-center gap-4 sm:gap-6 mb-8 max-w-4xl mx-auto">
            <div className="h-[1.5px] flex-1 bg-[#C29124]" aria-hidden="true" />
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B462D] tracking-tight text-center sm:whitespace-nowrap">
              Our Areas of Impact
            </h2>
            <div className="h-[1.5px] flex-1 bg-[#C29124]" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {IMPACT_AREAS.map((area) => {
              const Icon = ICON_MAP[area.id] ?? Footprints;
              return (
                <a
                  key={area.id}
                  href={area.targetSection}
                  onClick={() => onSelectImpactDivision(area.divisionId)}
                  className="group min-w-0 bg-[#F4F7F5] hover:bg-white border border-[#E1E7E3] hover:border-[#0B462D]/40 shadow-[0_2px_10px_rgba(11,70,45,0.04)] rounded-xl p-6 transition-all duration-150 flex flex-col justify-between"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-full bg-[#0B462D] text-white flex items-center justify-center shrink-0">
                      <Icon className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-[#0B462D] mb-1.5">
                        {area.title}
                      </h3>
                      <p className="text-sm text-[#36423B] leading-relaxed">
                        {area.description}
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 pt-3 border-t border-[#D8E0DB] flex items-center justify-between text-xs font-semibold text-[#0B462D]">
                    <span>Explore program division</span>
                    <ArrowRight
                      className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-150"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

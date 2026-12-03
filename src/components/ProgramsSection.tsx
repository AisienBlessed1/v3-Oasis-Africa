import { useState } from 'react';
import { Building2, Check, MapPin } from 'lucide-react';
import { FIRST_YEAR_TARGETS, PROGRAM_DIVISIONS } from '../data/oasisData';

interface ProgramsSectionProps {
  activeDivisionId: string;
  onSelectDivision: (id: string) => void;
}

export function ProgramsSection({ activeDivisionId, onSelectDivision }: ProgramsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeDivision =
    PROGRAM_DIVISIONS.find((div) => div.id === activeDivisionId) ?? PROGRAM_DIVISIONS[0];

  const handleImageError = (src: string) => {
    setFailedImages((prev) => ({ ...prev, [src]: true }));
  };

  return (
    <section id="programs" className="py-16 lg:py-24 bg-[#F4F7F5] border-b border-[#D8E0DB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b border-[#D8E0DB]">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9C7214] mb-2">
              02. Our Programs &amp; First-Year Impact Goals
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B462D] tracking-tight text-balance">
              Clinical Care, Education, Outreach, Research &amp; Infrastructure
            </h2>
          </div>
          <p className="text-sm text-[#5B6860] max-w-md">
            Five integrated pillars advancing limb preservation, clinical training, community
            screening, and specialized hospital infrastructure.
          </p>
        </div>

        {/* Interactive Division Selector Tabs */}
        <div
          className="flex overflow-x-auto md:flex-wrap gap-2 p-1.5 bg-white border border-[#D8E0DB] rounded-xl mb-8 max-w-full"
          role="tablist"
          aria-label="Program divisions"
        >
          {PROGRAM_DIVISIONS.map((div) => {
            const isSelected = div.id === activeDivision.id;
            return (
              <button
                key={div.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectDivision(div.id)}
                className={`px-3.5 sm:px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#0B462D] text-white'
                    : 'text-[#36423B] hover:bg-[#F4F7F5] hover:text-[#0B462D]'
                }`}
              >
                {div.numeral} · {div.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Active Division Detail Showcase */}
        <div className="bg-white border border-[#D8E0DB] rounded-2xl overflow-hidden mb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Image Showcase */}
            <div className="lg:col-span-6 min-w-0 bg-[#06291A] relative min-h-[260px] lg:min-h-[420px] flex flex-col">
              {!failedImages[activeDivision.image] ? (
                <img
                  src={activeDivision.image}
                  alt={activeDivision.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => handleImageError(activeDivision.image)}
                  className="w-full h-full object-cover flex-1"
                />
              ) : (
                <div className="w-full h-full flex-1 flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0B462D] to-[#06291A] text-white">
                  <Building2 className="w-10 h-10 text-[#E2B340] mb-3" aria-hidden="true" />
                  <p className="font-serif text-xl font-semibold">{activeDivision.title}</p>
                </div>
              )}
              <div className="bg-[#06291A] px-5 py-3 text-xs font-serif italic text-[#E8F0EC]/90 border-t border-white/10">
                {activeDivision.imageCaption}
              </div>
            </div>

            {/* Division Content */}
            <div className="lg:col-span-6 min-w-0 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5B6860] mb-3">
                  <span className="font-semibold text-[#9C7214] uppercase tracking-wider">
                    {activeDivision.numeral}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#0B462D]" aria-hidden="true" />
                    {activeDivision.locationNote}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B462D] mb-4">
                  {activeDivision.title}
                </h3>

                <p className="text-base text-[#36423B] leading-relaxed mb-6">
                  {activeDivision.summary}
                </p>

                <div className="pt-5 border-t border-[#D8E0DB]">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#5B6860] mb-3">
                    Core Focus Areas
                  </p>
                  <ul className="space-y-2.5">
                    {activeDivision.focusAreas.map((area) => (
                      <li key={area} className="flex items-start gap-2.5 text-sm text-[#141B17]">
                        <Check
                          className="w-4 h-4 text-[#0B462D] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {activeDivision.id === 'infrastructure' && (
                <div className="mt-6 pt-5 border-t border-[#D8E0DB] text-xs text-[#36423B] leading-relaxed">
                  <strong className="text-[#0B462D]">Flagship Medical Center Vision:</strong> Queen
                  Idia–Felicia Aisien Multispecialty Hospital and Advanced Wound Care and Limb
                  Preservation Center along Sapele Road, Benin City.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Program Activities Strip */}
        <div className="mb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <h3 className="font-serif text-xl font-bold text-[#0B462D]">
              Core Program Activities
            </h3>
            <p className="text-xs text-[#5B6860]">
              Select any pillar to explore its clinical, training, outreach, or rehabilitation scope.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Diabetic Wound Care',
                divId: 'clinical',
                img: '/images/diabetic_foot_exam.png',
                alt: 'Clinician conducting a diabetic foot clinical evaluation',
              },
              {
                title: 'Community Screening',
                divId: 'outreach',
                img: '/images/community_screening.png',
                alt: 'Oasis Africa community diabetes screening tent',
              },
              {
                title: 'Clinical Workforce Training',
                divId: 'education',
                img: '/images/wound_care_training.png',
                alt: 'Advanced wound care hands-on clinical workshop',
              },
              {
                title: 'Mobility & Rehabilitation',
                divId: 'infrastructure',
                img: '/images/rehabilitation_prosthetic.png',
                alt: 'Post-treatment mobility and prosthetic rehabilitation',
              },
            ].map((card) => (
              <button
                key={card.title}
                type="button"
                onClick={() => onSelectDivision(card.divId)}
                className="group text-left bg-white border border-[#D8E0DB] hover:border-[#0B462D] rounded-xl overflow-hidden transition-colors cursor-pointer"
              >
                <div className="aspect-[4/3] bg-[#E8F0EC] overflow-hidden">
                  {!failedImages[card.img] ? (
                    <img
                      src={card.img}
                      alt={card.alt}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(card.img)}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#0B462D] text-white text-xs p-4">
                      {card.title}
                    </div>
                  )}
                </div>
                <div className="p-4 flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#141B17] group-hover:text-[#0B462D]">
                    {card.title}
                  </span>
                  <span className="text-xs font-medium text-[#9C7214] whitespace-nowrap">
                    Explore
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* First-Year Program Goals */}
        <div className="bg-white border border-[#D8E0DB] rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-6 border-b border-[#D8E0DB]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9C7214] mb-1">
                Year-One Humanitarian Goals
              </p>
              <h3 className="font-serif text-2xl font-bold text-[#0B462D]">
                Our 2027 Impact Targets
              </h3>
            </div>
            <p className="text-xs text-[#5B6860] max-w-sm">
              Measurable community screening, patient treatment, and clinician training milestones
              across Abuja and Benin City.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-x-8 sm:gap-y-6">
            {FIRST_YEAR_TARGETS.map((metric) => (
              <div
                key={metric.indicator}
                className="py-3 sm:py-0 sm:pt-4 sm:border-t border-[#D8E0DB]"
              >
                <div className="font-mono tabular-nums text-3xl font-bold text-[#0B462D] mb-1">
                  {metric.target}
                </div>
                <div className="text-sm font-semibold text-[#141B17] mb-0.5">
                  {metric.indicator}
                </div>
                <div className="text-xs text-[#5B6860] leading-relaxed">{metric.context}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

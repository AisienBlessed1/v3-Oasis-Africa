import {
  CORE_VALUES,
  FOUNDER_PROFILE,
  STATEMENT_OF_NEED,
  TARGET_BENEFICIARIES,
  VISION_AND_MISSION,
} from '../data/oasisData';

export function MissionAndFounder() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-[#FCFDFC] border-b border-[#D8E0DB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="max-w-3xl pb-8 mb-12 border-b border-[#D8E0DB]">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#9C7214] mb-2">
            01. About Oasis Africa &amp; Statement of Need
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B462D] tracking-tight text-balance">
            Save a Limb. Save a Life. Restore a Future.
          </h2>
          <p className="mt-3 text-base text-[#36423B] leading-relaxed">
            Oasis Africa Advanced Wound Care Initiative is a humanitarian healthcare organization
            headquartered in Benin City, Edo State, Nigeria, dedicated to reducing preventable
            amputations, expanding specialized wound care, and strengthening healthcare capacity
            across Africa.
          </p>
        </div>

        <div className="space-y-12">
          {/* Statement of Need & Vision/Mission Two-Column Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-serif text-2xl font-bold text-[#0B462D]">
                Why Limb Preservation Matters
              </h3>
              <p className="text-base text-[#141B17] leading-relaxed font-medium">
                {STATEMENT_OF_NEED.lead}
              </p>
              <p className="text-base text-[#36423B] leading-relaxed">
                {STATEMENT_OF_NEED.detail}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-[#D8E0DB] lg:pl-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#9C7214] mb-2">
                  Our Vision
                </p>
                <p className="text-sm sm:text-base text-[#141B17] leading-relaxed">
                  {VISION_AND_MISSION.vision}
                </p>
              </div>
              <div className="pt-6 border-t border-[#D8E0DB]">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#9C7214] mb-2">
                  Our Mission
                </p>
                <p className="text-sm sm:text-base text-[#141B17] leading-relaxed">
                  {VISION_AND_MISSION.mission}
                </p>
              </div>
            </div>
          </div>

          {/* Seven Core Values */}
          <div className="py-6 border-t border-b border-[#D8E0DB] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#5B6860] shrink-0">
              Core Values
            </p>
            <p className="font-serif text-base sm:text-lg font-medium text-[#0B462D] leading-relaxed">
              {CORE_VALUES.map((val, idx) => (
                <span key={val}>
                  {val}
                  {idx < CORE_VALUES.length - 1 && (
                    <span className="mx-2.5 text-[#C29124]" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </p>
          </div>

          {/* Target Beneficiaries & Founder Leadership */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Target Beneficiaries (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#9C7214] mb-2">
                  Who We Serve
                </p>
                <h3 className="font-serif text-2xl font-bold text-[#0B462D]">
                  Patients, Communities &amp; Healthcare Teams
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-sm font-semibold text-[#141B17] pb-2 mb-3 border-b border-[#D8E0DB]">
                    Patients &amp; Families
                  </h4>
                  <ul className="space-y-2.5 text-sm text-[#36423B]">
                    {TARGET_BENEFICIARIES.patientsAndCommunities.map((item) => (
                      <li key={item} className="leading-relaxed">
                        — {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#141B17] pb-2 mb-3 border-b border-[#D8E0DB]">
                    Clinicians &amp; Institutions
                  </h4>
                  <ul className="space-y-2.5 text-sm text-[#36423B]">
                    {TARGET_BENEFICIARIES.workforceAndInstitutions.map((item) => (
                      <li key={item} className="leading-relaxed">
                        — {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Founder Pull-Quote & Credentials (6 cols) */}
            <div className="lg:col-span-6 bg-[#F4F7F5] border border-[#D8E0DB] rounded-2xl p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9C7214] mb-3">
                Founder &amp; Executive Leadership
              </p>
              <blockquote className="font-serif italic text-xl sm:text-2xl text-[#0B462D] leading-snug mb-6">
                &ldquo;{FOUNDER_PROFILE.appealQuote}&rdquo;
              </blockquote>
              <div className="pb-4 mb-4 border-b border-[#D8E0DB]">
                <p className="text-base font-bold text-[#141B17]">{FOUNDER_PROFILE.name}</p>
                <p className="text-sm text-[#5B6860]">{FOUNDER_PROFILE.role}</p>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-[#36423B]">
                {FOUNDER_PROFILE.credentials.map((cred) => (
                  <li key={cred} className="leading-relaxed">
                    — {cred}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import {
  GEOGRAPHIC_PHASES,
  ROADMAP_STREAMS,
  SDG_GOALS,
  STRATEGIC_TIMELINE,
  SUSTAINABILITY_DRIVERS,
} from '../data/oasisData';

export function RoadmapSection() {
  const years: Array<2027 | 2028 | 2029 | 2030> = [2027, 2028, 2029, 2030];

  return (
    <section id="roadmap" className="py-16 lg:py-24 bg-[#F4F7F5] border-b border-[#D8E0DB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl pb-8 mb-12 border-b border-[#D8E0DB]">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#9C7214] mb-2">
            04. 2027–2030 Strategic Roadmap &amp; Global Alignment
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B462D] tracking-tight text-balance">
            From Abuja and Benin City to Pan-African Impact
          </h2>
          <p className="mt-3 text-base text-[#36423B] leading-relaxed">
            Our phased four-year roadmap expands specialized wound care, clinical training, and
            hospital infrastructure across Nigeria and partner nations in Africa.
          </p>
        </div>

        {/* Visual Implementation Schedule Matrix + Annual Milestones */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          <div className="lg:col-span-7 min-w-0 bg-white border border-[#D8E0DB] rounded-2xl p-5 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-5 border-b border-[#D8E0DB]">
              <h3 className="font-serif text-xl font-bold text-[#0B462D]">
                2027–2030 Program Timeline
              </h3>
              <span className="text-xs text-[#5B6860]">Four-year strategic rollout</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#D8E0DB] text-xs font-semibold text-[#5B6860]">
                    <th className="py-2.5 pr-4">Program Area</th>
                    {years.map((yr) => (
                      <th key={yr} className="py-2.5 px-2 text-center font-mono tabular-nums">
                        {yr}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D8E0DB]">
                  {ROADMAP_STREAMS.map((row) => (
                    <tr key={row.stream}>
                      <td className="py-3 pr-4 text-sm font-medium text-[#141B17]">
                        {row.stream}
                      </td>
                      {years.map((yr) => {
                        const active = row.years[yr];
                        return (
                          <td key={yr} className="py-3 px-2 text-center">
                            <div
                              className={`h-8 rounded-md flex items-center justify-center text-[11px] font-semibold ${
                                active
                                  ? 'bg-[#0B462D] text-white'
                                  : 'bg-[#E8F0EC]/70 text-[#5B6860]'
                              }`}
                            >
                              {active ? 'Active' : '—'}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Year-by-Year Milestone List */}
          <div className="lg:col-span-5 min-w-0 bg-white border border-[#D8E0DB] rounded-2xl p-5 sm:p-8">
            <div className="pb-5 mb-5 border-b border-[#D8E0DB]">
              <h3 className="font-serif text-xl font-bold text-[#0B462D]">
                Annual Milestones
              </h3>
            </div>
            <div className="space-y-5">
              {STRATEGIC_TIMELINE.map((item) => (
                <div
                  key={item.year}
                  className="pb-5 last:pb-0 border-b last:border-b-0 border-[#D8E0DB]"
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="font-mono tabular-nums text-sm font-bold text-[#0B462D]">
                      {item.year}
                    </span>
                    <span className="text-[#C29124]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-sm font-bold text-[#141B17]">{item.phase}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#36423B] leading-relaxed">
                    {item.milestones}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Geographic Implementation Phases */}
        <div className="mb-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 mb-6 border-b border-[#D8E0DB]">
            <h3 className="font-serif text-2xl font-bold text-[#0B462D]">
              Geographic Reach Across Nigeria &amp; Africa
            </h3>
            <p className="text-xs text-[#5B6860]">
              Step-by-step regional growth anchored in local clinical partnerships.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {GEOGRAPHIC_PHASES.map((geo) => (
              <div
                key={geo.phase}
                className="bg-white border border-[#D8E0DB] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-semibold text-[#9C7214] uppercase tracking-wider mb-1">
                    {geo.phase}
                  </div>
                  <h4 className="font-serif text-lg font-bold text-[#0B462D] mb-1">
                    {geo.location}
                  </h4>
                  <p className="text-xs font-semibold text-[#141B17] mb-3">{geo.focus}</p>
                </div>
                <p className="text-xs text-[#36423B] leading-relaxed pt-3 border-t border-[#D8E0DB]">
                  {geo.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Sustainability & Six UN Sustainable Development Goals */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sustainability Strategy (5 cols) */}
          <div className="lg:col-span-5 min-w-0 bg-white border border-[#D8E0DB] rounded-2xl p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9C7214] mb-1">
              Long-Term Continuity
            </p>
            <h3 className="font-serif text-2xl font-bold text-[#0B462D] mb-4">
              Built for Lasting Impact
            </h3>
            <p className="text-sm text-[#36423B] leading-relaxed mb-5">
              Our model pairs direct humanitarian care with local clinician training and transparent
              nonprofit stewardship so communities build lasting healthcare capability.
            </p>
            <ul className="divide-y divide-[#D8E0DB] text-xs sm:text-sm text-[#141B17]">
              {SUSTAINABILITY_DRIVERS.map((driver) => (
                <li key={driver} className="py-2.5 first:pt-0 last:pb-0 leading-relaxed">
                  — {driver}
                </li>
              ))}
            </ul>
          </div>

          {/* UN SDG Alignment (7 cols) */}
          <div className="lg:col-span-7 min-w-0 bg-white border border-[#D8E0DB] rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 mb-6 border-b border-[#D8E0DB]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#9C7214] mb-1">
                  UN Sustainable Development Goals
                </p>
                <h3 className="font-serif text-2xl font-bold text-[#0B462D]">
                  Six Goals, One Integrated Mission
                </h3>
              </div>
              <p className="text-xs text-[#5B6860] max-w-xs">
                Aligned with global health, education, and poverty-reduction priorities.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SDG_GOALS.map((goal) => (
                <div
                  key={goal.number}
                  className="rounded-xl p-4 text-white flex flex-col justify-between"
                  style={{ backgroundColor: goal.swatchHex }}
                >
                  <div className="flex items-baseline gap-2.5 mb-2">
                    <span className="font-mono tabular-nums text-2xl font-bold leading-none">
                      {goal.number}
                    </span>
                    <h4 className="font-serif text-base font-bold leading-tight">{goal.title}</h4>
                  </div>
                  <p className="text-xs text-white/95 leading-relaxed">{goal.action}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import {
  BOARD_ROLES,
  EXECUTIVE_ROLES,
  MONITORING_INDICATORS,
  PROSPECTIVE_PARTNERS,
  PartnerOrganization,
  PUBLIC_SAFEGUARDS,
} from '../data/oasisData';

type GovernanceTab = 'leadership' | 'partnerships' | 'accountability';
type PartnerFilter = 'All' | PartnerOrganization['category'];

const PARTNER_FILTERS: PartnerFilter[] = [
  'All',
  'Clinical & Academic',
  'Humanitarian & Civic',
  'Public Health & Regulatory',
  'International Support',
];

export function GovernanceSection() {
  const [activeTab, setActiveTab] = useState<GovernanceTab>('leadership');
  const [partnerFilter, setPartnerFilter] = useState<PartnerFilter>('All');

  const filteredPartners =
    partnerFilter === 'All'
      ? PROSPECTIVE_PARTNERS
      : PROSPECTIVE_PARTNERS.filter((p) => p.category === partnerFilter);

  return (
    <section id="governance" className="py-16 lg:py-24 bg-[#FCFDFC] border-b border-[#D8E0DB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b border-[#D8E0DB]">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9C7214] mb-2">
              05. Governance, Partnerships &amp; Accountability
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B462D] tracking-tight text-balance">
              Independent Oversight, Strategic Alliances &amp; Transparency
            </h2>
          </div>

          {/* Section Tabs */}
          <div
            className="flex overflow-x-auto sm:inline-flex sm:flex-wrap gap-1 p-1 bg-[#F4F7F5] border border-[#D8E0DB] rounded-xl max-w-full min-w-0"
            role="tablist"
            aria-label="Governance and partnerships"
          >
            {[
              { id: 'leadership' as GovernanceTab, label: 'Board & Leadership' },
              { id: 'partnerships' as GovernanceTab, label: 'Strategic Partners' },
              { id: 'accountability' as GovernanceTab, label: 'Impact & Safeguards' },
            ].map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#0B462D] text-white'
                      : 'text-[#36423B] hover:text-[#0B462D] hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Board & Executive Leadership */}
        {activeTab === 'leadership' && (
          <div className="space-y-8">
            <div className="bg-[#0B462D] text-white rounded-2xl p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E2B340] mb-5">
                Nonprofit Governance Structure
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { level: 'Level 01', title: 'Board of Trustees', desc: 'Independent governance & fiduciary oversight' },
                  { level: 'Level 02', title: 'Founder & Executive Director', desc: 'Ambassador Patience Karsten, DNP, FNP' },
                  { level: 'Level 03', title: 'Executive Management', desc: 'Nigeria Country Director, clinical safety, finance & compliance' },
                  { level: 'Level 04', title: 'Five Program Divisions', desc: 'Clinical, education, outreach, infrastructure & partnerships' },
                ].map((tier) => (
                  <div
                    key={tier.level}
                    className="bg-[#06291A]/75 border border-white/15 rounded-xl p-4"
                  >
                    <div className="font-mono text-xs text-[#E2B340] mb-1">{tier.level}</div>
                    <div className="font-serif text-lg font-bold mb-1">{tier.title}</div>
                    <p className="text-xs text-[#E8F0EC]/85 leading-relaxed">{tier.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="min-w-0 bg-[#F4F7F5] border border-[#D8E0DB] rounded-2xl p-6 sm:p-8">
                <div className="pb-4 mb-5 border-b border-[#D8E0DB]">
                  <h3 className="font-serif text-xl font-bold text-[#0B462D]">
                    Seven-Member Board of Trustees
                  </h3>
                  <p className="text-xs text-[#5B6860] mt-1">
                    Multidisciplinary clinical, legal, financial, academic, and humanitarian
                    oversight.
                  </p>
                </div>
                <dl className="divide-y divide-[#D8E0DB]">
                  {BOARD_ROLES.map((role) => (
                    <div key={role.position} className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-sm font-semibold text-[#141B17]">{role.position}</dt>
                      <dd className="text-xs sm:text-sm text-[#36423B] sm:text-right">{role.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="min-w-0 bg-[#F4F7F5] border border-[#D8E0DB] rounded-2xl p-6 sm:p-8">
                <div className="pb-4 mb-5 border-b border-[#D8E0DB]">
                  <h3 className="font-serif text-xl font-bold text-[#0B462D]">
                    Executive Leadership Team
                  </h3>
                  <p className="text-xs text-[#5B6860] mt-1">
                    Dedicated clinical, operational, financial, and compliance stewardship.
                  </p>
                </div>
                <dl className="divide-y divide-[#D8E0DB]">
                  {EXECUTIVE_ROLES.map((role) => (
                    <div key={role.position} className="py-3">
                      <dt className="text-sm font-semibold text-[#141B17]">{role.position}</dt>
                      <dd className="text-xs text-[#36423B] mt-0.5">{role.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Strategic & Clinical Collaborations */}
        {activeTab === 'partnerships' && (
          <div id="partnerships" className="min-w-0 max-w-full bg-white border border-[#D8E0DB] rounded-2xl p-5 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#D8E0DB]">
              <div className="min-w-0">
                <h3 className="font-serif text-2xl font-bold text-[#0B462D]">
                  Clinical, Academic &amp; Humanitarian Partners
                </h3>
                <p className="text-xs text-[#5B6860] mt-1">
                  Collaborating across teaching hospitals, nursing institutions, public health
                  agencies, and international humanitarian networks.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 max-w-full">
                {PARTNER_FILTERS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setPartnerFilter(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      partnerFilter === cat
                        ? 'bg-[#0B462D] text-white'
                        : 'bg-[#F4F7F5] text-[#36423B] hover:text-[#0B462D]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#D8E0DB] text-xs uppercase tracking-wider text-[#5B6860]">
                    <th className="py-3 pr-4 font-semibold">Institution</th>
                    <th className="py-3 px-4 font-semibold">Sector</th>
                    <th className="py-3 pl-4 font-semibold">Area of Collaboration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D8E0DB] text-sm">
                  {filteredPartners.map((partner) => (
                    <tr key={partner.institution} className="hover:bg-[#F4F7F5]/60">
                      <td className="py-3.5 pr-4 font-semibold text-[#141B17]">
                        {partner.institution}
                      </td>
                      <td className="py-3.5 px-4 text-xs font-medium text-[#9C7214] whitespace-nowrap">
                        {partner.category}
                      </td>
                      <td className="py-3.5 pl-4 text-[#36423B]">{partner.collaboration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Impact Measurement & Donor Safeguards */}
        {activeTab === 'accountability' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="min-w-0 bg-white border border-[#D8E0DB] rounded-2xl p-6 sm:p-8">
              <div className="pb-4 mb-5 border-b border-[#D8E0DB]">
                <h3 className="font-serif text-xl font-bold text-[#0B462D]">
                  Measuring Clinical &amp; Community Impact
                </h3>
                <p className="text-xs text-[#5B6860] mt-1">
                  Periodic donor reports track patient outcomes, clinician training, and transparent
                  program spending.
                </p>
              </div>
              <dl className="divide-y divide-[#D8E0DB]">
                {MONITORING_INDICATORS.map((item) => (
                  <div key={item.indicator} className="py-3">
                    <dt className="text-sm font-semibold text-[#141B17]">{item.indicator}</dt>
                    <dd className="text-xs text-[#36423B] mt-0.5">{item.measurement}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="min-w-0 bg-white border border-[#D8E0DB] rounded-2xl p-6 sm:p-8">
              <div className="flex items-start gap-3 pb-4 mb-5 border-b border-[#D8E0DB]">
                <div className="w-9 h-9 rounded-full bg-[#E8F0EC] text-[#0B462D] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#0B462D]">
                    Clinical &amp; Financial Safeguards
                  </h3>
                  <p className="text-xs text-[#5B6860] mt-0.5">
                    How Oasis Africa protects patient safety and honors every donor contribution.
                  </p>
                </div>
              </div>
              <dl className="divide-y divide-[#D8E0DB]">
                {PUBLIC_SAFEGUARDS.map((item) => (
                  <div key={item.title} className="py-3.5">
                    <dt className="text-sm font-semibold text-[#141B17]">{item.title}</dt>
                    <dd className="text-xs text-[#36423B] mt-1 leading-relaxed">{item.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

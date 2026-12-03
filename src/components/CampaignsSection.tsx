import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CAMPAIGNS, SPONSORSHIP_TIERS, SponsorshipTier } from '../data/oasisData';

interface CampaignsSectionProps {
  onSelectDonateTier: (campaignId: string, tier?: SponsorshipTier) => void;
}

function formatUsd(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export function CampaignsSection({ onSelectDonateTier }: CampaignsSectionProps) {
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>(CAMPAIGNS[0].id);

  const activeCampaign =
    CAMPAIGNS.find((c) => c.id === selectedCampaignId) ?? CAMPAIGNS[0];

  return (
    <section id="campaigns" className="py-16 lg:py-24 bg-[#FCFDFC] border-b border-[#D8E0DB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b border-[#D8E0DB]">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9C7214] mb-2">
              03. Fundraising Campaigns &amp; Donor Stewardship
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B462D] tracking-tight text-balance">
              How Every Dollar Saves Limbs and Builds Local Capacity
            </h2>
          </div>

          <div className="shrink-0 lg:text-right">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5B6860]">
              2027–2030 Combined Goal
            </p>
            <p className="font-mono tabular-nums text-3xl font-bold text-[#0B462D]">
              $700,000 USD
            </p>
            <p className="text-[11px] text-[#5B6860] mt-0.5">
              Supporting care delivery, clinician training &amp; hospital development
            </p>
          </div>
        </div>

        {/* Campaign Portfolio Selector */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {CAMPAIGNS.map((campaign) => {
            const isSelected = campaign.id === activeCampaign.id;
            return (
              <button
                key={campaign.id}
                type="button"
                onClick={() => setSelectedCampaignId(campaign.id)}
                className={`text-left rounded-xl p-6 border transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-[#0B462D] text-white border-[#0B462D]'
                    : 'bg-[#F4F7F5] text-[#141B17] border-[#D8E0DB] hover:border-[#0B462D]/50 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs mb-2">
                  <span className={isSelected ? 'text-[#E2B340] font-semibold' : 'text-[#9C7214] font-semibold'}>
                    {campaign.number}
                  </span>
                  <span className={`font-mono tabular-nums ${isSelected ? 'text-[#E8F0EC]' : 'text-[#5B6860]'}`}>
                    {campaign.portfolioShare} of goal
                  </span>
                </div>
                <h3 className={`font-serif text-xl font-bold mb-1 ${isSelected ? 'text-white' : 'text-[#0B462D]'}`}>
                  {campaign.title}
                </h3>
                <p className={`text-xs mb-4 ${isSelected ? 'text-[#E8F0EC]/85' : 'text-[#5B6860]'}`}>
                  {campaign.subtitle}
                </p>
                <div className={`font-mono tabular-nums text-2xl font-bold ${isSelected ? 'text-[#E2B340]' : 'text-[#141B17]'}`}>
                  {formatUsd(campaign.target)}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Campaign Detailed Budget Breakdown */}
        <div className="bg-white border border-[#D8E0DB] rounded-2xl p-5 sm:p-8 mb-16 min-w-0 max-w-full">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 mb-6 border-b border-[#D8E0DB]">
            <div className="max-w-2xl min-w-0">
              <div className="text-xs font-medium text-[#5B6860] mb-1">
                <span>{activeCampaign.number}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>Transparent Fund Allocation</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B462D] mb-2">
                {activeCampaign.title} — {formatUsd(activeCampaign.target)}
              </h3>
              <p className="text-sm sm:text-base text-[#36423B] leading-relaxed">
                {activeCampaign.description}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectDonateTier(activeCampaign.id)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#06291A] bg-[#E2B340] hover:bg-[#d3a331] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Support This Campaign</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          {/* Stacked Allocation Visual Bar */}
          <div className="mb-6">
            <div className="flex items-center justify-between text-xs text-[#5B6860] mb-2">
              <span>Proportional Fund Allocation</span>
              <span className="font-mono tabular-nums">100.0% · {formatUsd(activeCampaign.target)}</span>
            </div>
            <div
              className="h-4 w-full rounded-lg overflow-hidden flex gap-0.5 bg-[#F4F7F5]"
              role="img"
              aria-label={`Funding allocation bar for ${activeCampaign.title}`}
            >
              {activeCampaign.lines.map((line) => (
                <div
                  key={line.category}
                  style={{ width: `${line.sharePercent}%` }}
                  className={`${line.colorClass} h-full`}
                  title={`${line.category}: ${formatUsd(line.amount)} (${line.sharePercent}%)`}
                />
              ))}
            </div>
          </div>

          {/* Budget Line Items Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#D8E0DB] text-xs uppercase tracking-wider text-[#5B6860]">
                  <th className="py-3 pr-4 font-semibold">Program Allocation</th>
                  <th className="py-3 px-4 font-semibold text-right">Amount (USD)</th>
                  <th className="py-3 pl-4 font-semibold text-right">Share</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D8E0DB] text-sm">
                {activeCampaign.lines.map((line) => (
                  <tr key={line.category} className="hover:bg-[#F4F7F5]/60">
                    <td className="py-3.5 pr-4 font-medium text-[#141B17]">
                      <span className="inline-flex items-center gap-2.5">
                        <span
                          className={`w-2.5 h-2.5 rounded-xs shrink-0 ${line.colorClass}`}
                          aria-hidden="true"
                        />
                        <span>{line.category}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono tabular-nums font-semibold text-[#141B17] text-right">
                      {formatUsd(line.amount)}
                    </td>
                    <td className="py-3.5 pl-4 font-mono tabular-nums text-[#5B6860] text-right">
                      {line.sharePercent.toFixed(1)}%
                    </td>
                  </tr>
                ))}
                <tr className="bg-[#F4F7F5] font-semibold">
                  <td className="py-3.5 pr-4 text-[#0B462D]">Campaign Goal Total</td>
                  <td className="py-3.5 px-4 font-mono tabular-nums text-[#0B462D] text-right">
                    {formatUsd(activeCampaign.target)}
                  </td>
                  <td className="py-3.5 pl-4 font-mono tabular-nums text-[#0B462D] text-right">
                    100.0%
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {activeCampaign.note && (
            <p className="mt-4 text-xs text-[#5B6860]">{activeCampaign.note}</p>
          )}
        </div>

        {/* Corporate Sponsorship & Donor Recognition Ledger */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-6 border-b border-[#D8E0DB]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9C7214] mb-1">
                Corporate Sponsorship &amp; Giving Levels
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B462D]">
                Ways to Give &amp; Sponsor
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#5B6860] max-w-md">
              Donors receive impact reports and optional public acknowledgment. In-kind medical
              equipment, sterile wound supplies, educational resources, and clinical services are
              also welcomed.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-5">
            {SPONSORSHIP_TIERS.map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => onSelectDonateTier(activeCampaign.id, tier)}
                className="group text-left py-4 px-5 bg-[#F4F7F5] hover:bg-white border border-[#D8E0DB] hover:border-[#0B462D] rounded-xl flex flex-col justify-between transition-colors cursor-pointer"
              >
                <div>
                  <div className="font-mono tabular-nums text-lg font-bold text-[#0B462D] mb-1">
                    {tier.range}
                  </div>
                  <h4 className="font-serif text-base font-bold text-[#141B17] mb-1.5">
                    {tier.name}
                  </h4>
                  <p className="text-xs text-[#36423B] leading-relaxed mb-4">
                    {tier.recognition}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9C7214] group-hover:text-[#0B462D]">
                  <span>Give at this level</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { Target } from 'lucide-react';
import type { OwnerReportsBIData } from '../owner_reports_business_intelligence_types/OwnerReportsBusinessIntelligenceTypes';

/** Existing property suggestions: all context properties and original occupancy threshold. */
export function OwnerReportsBusinessIntelligenceGrowth({ data }: { data: OwnerReportsBIData }) {
  const { properties, beds } = data;
  return (
          <div className="bg-card border border-border rounded-2xl p-6">
            <h2 className="text-sm font-bold text-primary mb-4 flex items-center gap-2">
              <Target className="w-4 h-4 text-[#F5A623]" /> Growth Opportunities
            </h2>
            <div className="space-y-3">
              {properties.map(prop => {
                const pBeds = beds.filter(b => b.propertyId === prop.id);
                const pOccupied = pBeds.filter(b => b.status === 'Occupied');
                const pRate = pBeds.length > 0 ? Math.round((pOccupied.length / pBeds.length) * 100) : 0;
                const isUnderperforming = pRate < 75;
                return (
                  <div key={prop.id} className={`p-4 rounded-xl border ${isUnderperforming ? 'border-danger/30 bg-danger-bg/30' : 'border-success/30 bg-success-bg/30'}`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-primary">{(prop as any).name}</div>
                        <div className="text-xs text-secondary mt-0.5">
                          {isUnderperforming
                            ? '💡 Suggested: Marketing campaign, review pricing'
                            : '🌟 High performer — consider expanding capacity'}
                        </div>
                      </div>
                      <div className={`text-2xl font-black ${isUnderperforming ? 'text-danger' : 'text-success'}`}>{pRate}%</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
  );
}

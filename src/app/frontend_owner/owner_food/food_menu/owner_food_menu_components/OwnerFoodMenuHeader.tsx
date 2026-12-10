'use client';

/** Existing property selector. Property context and selection behavior remain in the planner hook. */
export function OwnerFoodMenuHeader({ properties, selectedPropertyId, setSelectedPropertyId }: { properties: { id: string; name: string }[]; selectedPropertyId: string; setSelectedPropertyId: (id: string) => void }) {
  return (
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-bold text-primary">Food Menu Planner</h1>
          <p className="text-sm text-secondary">Plan your weekly food schedule and month-end specials per PG.</p>
        </div>
        
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-secondary">Select PG:</label>
          <select 
            value={selectedPropertyId === 'all' ? properties[0]?.id : selectedPropertyId}
            onChange={(e) => {
              if (setSelectedPropertyId) setSelectedPropertyId(e.target.value);
            }}
            className="bg-input border border-border rounded-md px-3 py-2 text-sm text-primary focus:border-primary outline-none min-w-[200px] font-medium"
          >
            {properties.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
      </div>
  );
}

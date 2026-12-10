'use client';

import { UtensilsCrossed, CheckCircle2, PlusCircle } from 'lucide-react';
import { useOwnerFoodMenu } from '../owner_food_menu_hooks/useOwnerFoodMenu';
import { OwnerFoodMenuHeader } from './OwnerFoodMenuHeader';
import { OwnerFoodMenuInsights } from './OwnerFoodMenuInsights';
import { OwnerFoodMenuForm } from './OwnerFoodMenuForm';
import { OwnerFoodMenuReadView } from './OwnerFoodMenuReadView';

/** Composes the original stored planner, including no-property, loading, empty, form and read-only states. */
export function OwnerFoodMenuMain() {
  const { properties, selectedPropertyId, setSelectedPropertyId, loading, saving, successMsg, menu, isEditing, setIsEditing, hasMenu, parseDay, handleFillDummyData, handleSave, handleMealChange, handleMonthEndChange } = useOwnerFoodMenu();

  if (properties.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-secondary">
        <UtensilsCrossed className="w-12 h-12 mb-4 opacity-50" />
        <p>No properties found. Add a property to manage the food menu.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <OwnerFoodMenuHeader properties={properties} selectedPropertyId={selectedPropertyId} setSelectedPropertyId={setSelectedPropertyId} />

      {loading ? (
        <div className="motion-safe:animate-pulse h-[400px] bg-card rounded-lg border border-border"></div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-8 2xl:col-span-9 space-y-6">
            {successMsg && (
              <div className="p-4 bg-success-bg border border-[rgba(16,185,129,0.2)] rounded-md flex items-center gap-3 text-success animate-fade-in shadow-sm">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span className="font-bold text-sm">{successMsg}</span>
              </div>
            )}

            {/* Empty State */}
            {!hasMenu && !isEditing && (
              <div className="flex flex-col items-center justify-center py-20 bg-card border border-border rounded-xl text-center shadow-sm hover:shadow-md transition-shadow">
                <div className="w-20 h-20 bg-primary-subtle rounded-full flex items-center justify-center mb-6">
                  <UtensilsCrossed className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">No Menu Found</h3>
                <p className="text-secondary text-sm max-w-sm mb-8">
                  You haven't created a food menu for this property yet. Managers and Kitchen staff cannot see any menu.
                </p>
                <button 
                  onClick={() => setIsEditing(true)}
                  className="bg-primary text-white px-8 py-3 rounded-lg text-sm font-bold hover:bg-primary-hover motion-safe:transition-colors flex items-center gap-2 shadow-md hover:shadow-lg"
                >
                  <PlusCircle className="w-5 h-5" />
                  Add Your Food Menu
                </button>
              </div>
            )}

            {/* Form View */}
            {isEditing && (
              <OwnerFoodMenuForm
                menu={menu}
                hasMenu={hasMenu}
                saving={saving}
                parseDay={parseDay}
                onMealChange={handleMealChange}
                onMonthEndChange={handleMonthEndChange}
                onFillDummy={handleFillDummyData}
                onSave={handleSave}
                onCancel={() => setIsEditing(false)}
              />
            )}

            {/* Read-only View */}
            {hasMenu && !isEditing && (
              <OwnerFoodMenuReadView
                menu={menu}
                parseDay={parseDay}
                onEdit={() => setIsEditing(true)}
              />
            )}
          </div>

          {/* Right Side Panel */}
          <OwnerFoodMenuInsights />
        </div>
      )}
    </div>
  );
}

'use client';

import { Building2, ChevronDown, Check } from 'lucide-react';
import type { OwnerNavigationPropertySelectorProps } from '../owner_navigation_types/OwnerNavigationHeaderTypes';

/** Existing property context values and callbacks supplied by host; preserve selection and close order. */
export function OwnerNavigationPropertySelector({ properties, selectedPropertyId, isPropertyMenuOpen, onPropertyMenuChange, onSelectProperty }: OwnerNavigationPropertySelectorProps) {
  return (
            <div className="relative" title="Select Property">
              <button data-testid="owner_navigation-property-toggle"
                onClick={() => onPropertyMenuChange(!isPropertyMenuOpen)}
                className="flex items-center gap-2 bg-card/10 hover:bg-card/20 border border-white/20 rounded-xl px-3 py-2 transition-colors"
              >
                <Building2 className="w-4 h-4 text-[#F5A623]" />
                <span className="text-sm font-semibold text-white truncate max-w-[150px]">
                  {selectedPropertyId === 'all' ? 'My Properties' : properties.find(p => p.id === selectedPropertyId)?.name || 'My Properties'}
                </span>
                <ChevronDown className="w-4 h-4 text-white/70" />
              </button>
              
              {isPropertyMenuOpen && (
                <>
                  <div data-testid="owner_navigation-property-backdrop" className="fixed inset-0 z-10" onClick={() => onPropertyMenuChange(false)} />
                  <div className="absolute top-full left-0 mt-2 w-56 bg-card rounded-xl shadow-xl border border-border/50 z-20 py-2 overflow-hidden">
                    <div className="px-3 pb-2 mb-2 border-b border-border/50">
                      <p className="text-xs font-bold text-gray-400 uppercase">Select Property</p>
                    </div>
                    <button data-testid="owner_navigation-property-all"
                      onClick={() => { onSelectProperty('all'); onPropertyMenuChange(false); }}
                      className="w-full text-left px-4 py-2 text-sm text-secondary hover:bg-page flex items-center justify-between"
                    >
                      My Properties (All)
                      {selectedPropertyId === 'all' && <Check className="w-4 h-4 text-blue-600" />}
                    </button>
                    {properties.map(p => (
                      <button
                        key={p.id}
                        data-testid={`owner_navigation-property-select-${p.id}`}
                        onClick={() => { onSelectProperty(p.id); onPropertyMenuChange(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-secondary hover:bg-page flex items-center justify-between"
                      >
                        {p.name}
                        {selectedPropertyId === p.id && <Check className="w-4 h-4 text-blue-600" />}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
  );
}

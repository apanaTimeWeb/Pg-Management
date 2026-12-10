import { OwnerFoodWastageHeader } from './OwnerFoodWastageHeader';
import { OwnerFoodWastageKpis } from './OwnerFoodWastageKpis';
import { OwnerFoodWastageLogStatus } from './OwnerFoodWastageLogStatus';

/** Composes the existing Wastage tab presentation without introducing business state. */
export function OwnerFoodWastageMain() {
  return (
    <div className="p-5 animate-in fade-in">
      <OwnerFoodWastageHeader />
      <OwnerFoodWastageKpis />
      <OwnerFoodWastageLogStatus />
    </div>
  );
}

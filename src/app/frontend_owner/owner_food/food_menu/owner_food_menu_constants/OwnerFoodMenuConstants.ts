export const OWNER_FOOD_MENU_WEEKDAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const;

export const OWNER_FOOD_MENU_DEFAULT = {
  monday: '',
  tuesday: '',
  wednesday: '',
  thursday: '',
  friday: '',
  saturday: '',
  sunday: '',
  monthEndSpecial: ''
};

/** Returns a fresh copy of the original Fill Dummy Data values. */
export function createOwnerFoodMenuDummy() {
    const dummyDay = JSON.stringify({ breakfast: 'Poha & Tea', lunch: 'Dal, Rice, Roti, Sabji', dinner: 'Paneer Butter Masala, Naan' });
    const dummySunday = JSON.stringify({ breakfast: 'Aloo Paratha & Curd', lunch: 'Rajma Chawal', dinner: 'Chicken Curry, Roti' });
    return {
      monday: dummyDay,
      tuesday: dummyDay,
      wednesday: dummyDay,
      thursday: dummyDay,
      friday: dummyDay,
      saturday: dummyDay,
      sunday: dummySunday,
      monthEndSpecial: 'Special Veg/Non-Veg Thali with Gulab Jamun & Ice Cream'
    };
}

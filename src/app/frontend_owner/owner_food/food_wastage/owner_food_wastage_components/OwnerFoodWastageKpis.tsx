/** Original three static sample KPI cards. Values are not calculated or service-backed. */
export function OwnerFoodWastageKpis() {
  return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-red-50 border border-red-100 p-4 rounded-xl">
                <p className="text-xs font-bold text-red-600 uppercase">Total Wastage Today</p>
                <h4 className="text-2xl font-black text-red-700">4.5 Kg</h4>
              </div>
              <div className="bg-orange-50 border border-orange-100 p-4 rounded-xl">
                <p className="text-xs font-bold text-orange-600 uppercase">Estimated Loss</p>
                <h4 className="text-2xl font-black text-orange-700">₹ 350</h4>
              </div>
              <div className="bg-green-50 border border-green-100 p-4 rounded-xl">
                <p className="text-xs font-bold text-green-600 uppercase">Saved from Opt-outs</p>
                <h4 className="text-2xl font-black text-green-700">2.0 Kg</h4>
              </div>
            </div>
  );
}

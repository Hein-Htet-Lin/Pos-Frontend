import { Outlet } from 'react-router-dom';

const WaiterLayout = () => {
  return (
    // min-h-screen နဲ့ w-full သုံးပြီး မျက်နှာပြင်အပြည့် ယူမယ်
    <div className="min-h-screen w-full bg-white font-sans antialiased text-slate-900 flex flex-col">
      
      {/* Main Container: 
         Tablet မှာရော Desktop မှာရော 100% မျက်နှာပြင်အပြည့် ယူမှာဖြစ်လို့ 
         max-w-md တို့ md:max-w-2xl တို့ကို ဖယ်လိုက်ပါပြီ။
      */}
      <div className="px-5 py-5 flex-1 flex flex-col w-full overflow-x-hidden">
        <Outlet />
      </div>

    </div>
  );
};

export default WaiterLayout;
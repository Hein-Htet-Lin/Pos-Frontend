import React from 'react';
import Sidebar from '../components/SideBar';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />
      {/* lg:ml-64 ဆိုတာ Desktop မှာပဲ ဘေးကို ကပ်ပေးဖို့ပါ */}
      <main className="flex-1 p-4 md:p-8 transition-all duration-300 lg:ml-64">
        <div className="max-w-7xl mx-auto pt-12 lg:pt-0">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
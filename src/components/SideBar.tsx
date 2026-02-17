import React, { useState } from 'react';
import { LayoutDashboard, UtensilsCrossed, ClipboardList, Settings, LogOut, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { icon: <LayoutDashboard size={22} />, label: 'Dashboard', path: '/admin' },
    { icon: <UtensilsCrossed size={22} />, label: 'Tables', path: '/admin/tables' },
    { icon: <ClipboardList size={22} />, label: 'Orders', path: '/admin/orders' },
    { icon: <Settings size={22} />, label: 'Settings', path: '/admin/settings' },
  ];

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Mobile Menu Button - ဖုန်းမှာပဲ ပေါ်မယ် */}
      <button 
        onClick={toggleSidebar}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-orange-500 text-white rounded-lg shadow-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Backdrop for Mobile - ဘေးက menu ပွင့်လာရင် နောက်ခံကို မှောင်စေချင်ရင် */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar - Desktop မှာ အသေ၊ Mobile မှာ slide ဖြစ်မယ် */}
      <div className={`
        fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 z-40 transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 flex items-center gap-3 border-b border-gray-100">
          <div className="bg-orange-500 p-2 rounded-lg text-white">
            <UtensilsCrossed size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight text-gray-800">HEIN POS</span>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)} // နှိပ်ပြီးရင် menu ပြန်ပိတ်မယ်
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive 
                    ? 'bg-orange-50 text-orange-600 shadow-sm' 
                    : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button className="flex items-center gap-3 px-4 py-3 w-full text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all">
            <LogOut size={22} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
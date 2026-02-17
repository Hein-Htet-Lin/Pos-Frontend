import React from 'react';
import { Users } from 'lucide-react';
import type{ Table } from '../types/schema'; // Type ကို အတိအကျ ယူသုံးထားပါတယ်

interface TableCardProps {
  table: Table;
  onClick?: (table: Table) => void; // စားပွဲဝိုင်းကို နှိပ်ရင် အလုပ်လုပ်ဖို့ (Optional)
}

const TableCard: React.FC<TableCardProps> = ({ table, onClick }) => {
  const isAvailable = table.status === 'AVAILABLE';
  
  return (
    <div 
      onClick={() => onClick?.(table)}
      className={`
        relative p-5 rounded-3xl border-2 transition-all duration-300 cursor-pointer group
        ${isAvailable 
          ? 'bg-white border-gray-100 hover:border-green-400 hover:shadow-lg hover:shadow-green-50' 
          : 'bg-red-50 border-red-100 hover:border-red-400'}
      `}
    >
      <div className={`
        w-10 h-10 rounded-2xl flex items-center justify-center mb-4 transition-colors
        ${isAvailable 
          ? 'bg-green-100 text-green-600 group-hover:bg-green-500 group-hover:text-white' 
          : 'bg-red-500 text-white'}
      `}>
        <Users size={20} />
      </div>
      
      <h3 className="text-lg font-bold text-gray-800">{table.tableNumber}</h3>
      
      <p className={`text-xs font-semibold uppercase tracking-wider ${
        isAvailable ? 'text-green-600' : 'text-red-600'
      }`}>
        {table.status}
      </p>
      
      <div className="mt-2 text-[10px] text-gray-400">
        Capacity: {table.capacity} persons
      </div>
    </div>
  );
};

export default TableCard;
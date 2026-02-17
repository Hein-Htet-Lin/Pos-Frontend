import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTables } from '../api/tableApi';
import { Search} from 'lucide-react';
import TableCard from '../components/TableCard';
import type{ Table } from '../types/schema';
const TablesPage = () => {
  const [tables, setTables] = useState<Table[]>([]);
  const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    const isAdminView = location.pathname.includes("/admin")

    const handleTableClick = (table: Table) => {
    // Table ID ကို URL မှာ ပါအောင် ပို့ပေးလိုက်မယ်
    if(!isAdminView){
        navigate(`/order/${table.id}`);
    }

    if(isAdminView){
        navigate(`/admin/order/${table.id}`);

    }
    };

  useEffect(() => {
    // API ကနေ Table data တွေ လှမ်းယူမယ်
    const fetchTables = async () => {
      try {
        const data = await getTables();
        setTables(data);
      } catch (error) {
        console.error("Failed to fetch tables", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTables();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Restaurant Tables</h1>
          <p className="text-gray-500 text-sm">Manage and monitor your table status in real-time.</p>
        </div>
        
        <div className="flex items-center gap-2 bg-white p-2 rounded-xl shadow-sm border border-gray-100">
          <Search size={18} className="text-gray-400 ml-2" />
          <input 
            type="text" 
            placeholder="Search table..." 
            className="outline-none bg-transparent p-1 text-sm w-full md:w-48"
          />
        </div>
      </div>

      {/* Stats Summary */}
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        <StatusBadge label="All" count={tables.length} active />
        <StatusBadge label="Available" count={tables.filter((t: Table) => t.status === 'AVAILABLE').length} color="bg-green-500" />
        <StatusBadge label="Occupied" count={tables.filter((t: Table) => t.status === 'OCCUPIED').length} color="bg-red-500" />
      </div>

      {/* Responsive Grid */}
      {loading ? (
        <div className="text-center py-20 text-gray-500 italic">Loading tables...</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {tables.map((table: Table) => (
            <TableCard 
            key={table.id} 
            table={table} 
            onClick={handleTableClick}
          />
          ))}
        </div>
      )}
    </div>
  );
};

// --- Sub Components ---
// ၂။ StatusBadge အတွက် Interface သတ်မှတ်ခြင်း
interface StatusBadgeProps {
  label: string;
  count: number;
  color?: string;
  active?: boolean;
}
const StatusBadge = ({ label, count, color = "bg-orange-500", active = false }: StatusBadgeProps) => (
  <div className={`flex items-center gap-2 px-4 py-2 rounded-full border whitespace-nowrap cursor-pointer transition-all ${active ? 'bg-white border-orange-500 shadow-sm' : 'bg-transparent border-gray-200 hover:border-gray-300'}`}>
    <div className={`w-2 h-2 rounded-full ${color}`}></div>
    <span className="text-sm font-medium text-gray-700">{label}</span>
    <span className="bg-gray-100 text-gray-500 text-[10px] px-1.5 py-0.5 rounded-md">{count}</span>
  </div>
);

// const TableCard = ({ table }: {table:Table}) => {
//   const isAvailable = table.status === 'AVAILABLE';
  
//   return (
//     <div className={`
//       relative p-5 rounded-3xl border-2 transition-all duration-300 cursor-pointer group
//       ${isAvailable 
//         ? 'bg-white border-gray-100 hover:border-green-400 hover:shadow-lg hover:shadow-green-50' 
//         : 'bg-red-50 border-red-100 hover:border-red-400'}
//     `}>
//       <div className={`
//         w-10 h-10 rounded-2xl flex items-center justify-center mb-4 transition-colors
//         ${isAvailable ? 'bg-green-100 text-green-600 group-hover:bg-green-500 group-hover:text-white' : 'bg-red-500 text-white'}
//       `}>
//         <Users size={20} />
//       </div>
//       <h3 className="text-lg font-bold text-gray-800">{table.tableNumber}</h3>
//       <p className={`text-xs font-semibold uppercase tracking-wider ${isAvailable ? 'text-green-600' : 'text-red-600'}`}>
//         {table.status}
//       </p>
//     </div>
//   );
// };

export default TablesPage;
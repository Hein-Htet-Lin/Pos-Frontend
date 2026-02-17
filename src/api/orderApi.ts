import api from './axios';

export const getActiveOrderByTable = async (tableId: number) => {
  // Backend route အသစ်ကို လှမ်းခေါ်ပါမယ်
  const response = await api.get(`/orders/active-by-table/${tableId}`);
  return response.data; // ရှိရင် object ပြန်လာမယ်၊ မရှိရင် null ပြန်လာမယ်
};
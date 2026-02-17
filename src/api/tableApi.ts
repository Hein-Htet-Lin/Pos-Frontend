import api from './axios';
import type{ Table } from '../types/schema'; // Zod ကနေ infer လုပ်ထားတဲ့ Type

export const getTables = async (): Promise<Table[]> => {
  // api.get<Table[]> လို့ ရေးပေးခြင်းဖြင့် return data က Table array ဖြစ်ကြောင်း သတ်မှတ်လိုက်တာပါ
  const response = await api.get<Table[]>('/tables');
  return response.data;
};

// စားပွဲတစ်ခုတည်းရဲ့ အသေးစိတ်ကို ယူဖို့ function တစ်ခု ထပ်တိုးထားပါ
export const getTableOrderById = async (id: string | number): Promise<Table> => {
  const response = await api.get<Table>(`/tables/${id}`);
  return response.data;
};
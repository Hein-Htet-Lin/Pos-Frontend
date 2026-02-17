import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getCategories, getProducts } from "../../api/menuApi";
import type { Category, Product } from "../../types/schema";
import { useCartStore } from "../../store/useCartStore"; 
import CartSideBar from "../../components/CartSideBar";

const WaiterOrderPage = () => {

  const { data: categories, isLoading: catLoading } = useQuery({ queryKey: ['categories'], queryFn: getCategories });
  const { data: products, isLoading: prodLoading } = useQuery({ queryKey: ['products'], queryFn: getProducts });

  // Zustand မှ Data နှင့် Actions များ ယူခြင်း
  const { addToCart} = useCartStore();
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);

  if (catLoading || prodLoading) return <div className="p-10">Loading Data...</div>;

  const filteredProducts = selectedCategoryId
    ? products?.filter((p: Product) => p.categoryId === selectedCategoryId)
    : products;

  // စုစုပေါင်းတန်ဖိုး တွက်ချက်ခြင်း

  return (
    <div className="flex flex-col h-screen p-4 bg-gray-100">
      {/* Category Bar */}
      <div className="flex gap-2 overflow-x-auto pb-4">
        <button 
          onClick={() => setSelectedCategoryId(null)}
          className={`px-6 py-2 rounded-full font-medium ${!selectedCategoryId ? 'bg-orange-500 text-white' : 'bg-white text-gray-700 shadow-sm'}`}
        >
          All
        </button>
        {categories?.map((cat: Category) => (
          <button 
            key={cat.id} 
            onClick={() => setSelectedCategoryId(cat.id)}
            className={`px-6 py-2 rounded-full font-medium whitespace-nowrap ${selectedCategoryId === cat.id ? 'bg-orange-500 text-white' : 'bg-white text-gray-700 shadow-sm'}`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="flex flex-row gap-4 overflow-hidden mt-2">
        {/* Product Grid */}
        <div className="flex-1 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 overflow-y-auto pr-2">
          {filteredProducts?.map((product: Product) => (
            <div 
              key={product.id} 
              onClick={() => addToCart(product)}
              className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md cursor-pointer transition-all border-2 border-transparent hover:border-orange-400"
            >
              <h3 className="font-bold text-gray-800">{product.name}</h3>
              <p className="text-orange-600 font-semibold mt-1">${product.price}</p>
            </div>
          ))}
        </div>

        {/* Cart Sidebar */}
        <CartSideBar />
      </div>
    </div>
  );
};

export default WaiterOrderPage;
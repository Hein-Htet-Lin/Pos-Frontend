import { useCartStore } from "../store/useCartStore"; 
const CartSideBar = () => {
      const { cart, removeFromCart, updateQuantity } = useCartStore();
        const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    return (
        <div>
            <div className="w-96 bg-white rounded-2xl shadow-lg flex flex-col overflow-hidden">
          <div className="p-4 bg-gray-800 text-white">
            <h2 className="text-xl font-bold">Current Order</h2>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400">
                <p>Cart is empty</p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                  <div className="flex-1">
                    <p className="font-bold text-sm">{item.name}</p>
                    <p className="text-xs text-gray-500">${item.price} each</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border rounded-lg bg-white">
                      <button onClick={() => updateQuantity(item.id, -1)} className="px-2 py-1 hover:bg-gray-100">-</button>
                      <span className="px-2 font-bold text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="px-2 py-1 hover:bg-gray-100">+</button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 px-2">
                      ×
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-4 bg-gray-50 border-t">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-600 font-medium">Total Amount</span>
              <span className="text-2xl font-black text-gray-900">${totalPrice.toFixed(2)}</span>
            </div>
            <button 
              disabled={cart.length === 0}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-bold text-lg transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Confirm Order
            </button>
          </div>
        </div>
        </div>
    )
}

export default CartSideBar

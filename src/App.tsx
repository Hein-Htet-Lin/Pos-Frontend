import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLyout';
import TablesPage from './Pages/TablePage';
import OrderPage from './Pages/OrderPage';
import WaiterOrderPage from './Pages/Waiter/WaiterOrderPage';
import WaiterLayout from './layouts/WaiterLayout';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<MainLayout />}>
          <Route index element={<div>Dashboard Page (Coming Soon)</div>} />
          <Route path="tables" element={<TablesPage />} />
          <Route path="order/:tableId" element={<OrderPage />} />
          <Route path="orders" element={<div>Orders List Page</div>} />
          {/* တခြား routes များ... */}
        </Route>
        {/* --- Waiter Routes (Ordering) --- */}
        <Route path="/" element={<WaiterLayout />}>
          <Route index element={<TablesPage />} />
          <Route path="order/:tableId" element={<WaiterOrderPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
import { Routes, Route } from "react-router-dom";
import AdminIndex from "./AdminIndex";
import Account from "./Account";
import Product from "./Product";
import Order from "./Order";

const PrivateRouter = () => {
  return (
    <div>
      <Routes>
        {/* index nghĩa là khi truy cập /admin sẽ load AdminIndex */}
        <Route index element={<AdminIndex />} />
        <Route path="account" element={<Account />} />
        <Route path="product" element={<Product />} />
        <Route path="order" element={<Order />} />
      </Routes>
    </div>
  );
};

export default PrivateRouter;

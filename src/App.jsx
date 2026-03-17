

import { Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { useAppContext } from "./context/AppContext";

import SellerLogin from "./components/seller/SellerLogin";
import SellerLayout from "./pages/seller/SellerLayout";
import AddProduct from "./pages/seller/AddProduct";
import ProductList from "./pages/seller/ProductList";
import Orders from "./pages/seller/Orders";

const App = () => {

  const { isSeller } = useAppContext();
  const location = useLocation();
  const isSellerPath = location.pathname.includes("seller");

  return (
    <div className="text-default min-h-screen">

      <Toaster />

      <div className="px-6 md:px-16 lg:px-24 xl:px-32">

        <Routes>

          {/* Seller Login */}
          <Route path="/" element={<SellerLogin />} />

          {/* Protected Seller Routes */}
          <Route
            path="/seller"
            element={isSeller ? <SellerLayout /> : <SellerLogin />}
          >

            <Route index element={isSeller ? <AddProduct /> : null} />

            <Route
              path="add-product"
              element={isSeller ? <AddProduct /> : null}
            />

            <Route
              path="product-list"
              element={isSeller ? <ProductList /> : null}
            />

            <Route
              path="orders"
              element={isSeller ? <Orders /> : null}
            />

          </Route>

        </Routes>

      </div>

    </div>
  );
};

export default App;
import { createHashRouter } from "react-router-dom";
import FrontendLayout from "./layout/FrontendLayout";
import Home from "./views/front/Home";
import Products from "./views/front/Products";
import SingleProduct from "./views/front/SingleProduct";
import Cart from "./views/front/Cart";
import Checkout from "./views/front/Checkout";
import Login from "./views/Login";
import NotFound from "./views/front/NotFound";

export const router = createHashRouter([
  {
    //使用巢狀路由(最外框)
    path: "/",
    element: <FrontendLayout />,
    //放子元件使用children
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "product",
        element: <Products />,
      },
      {
        //需取到id會使用:
        path: "product/:id",
        element: <SingleProduct />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "checkout",
        element: <Checkout />,
      },
      {
        path: "login",
        element: <Login />,
      },
    ],
  },
  {
    //如果上面都沒遇到就會使用的畫面
    path: "*",
    element: <NotFound />,
  },
]);

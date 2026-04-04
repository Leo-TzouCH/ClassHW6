import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import "./assets/style.css";
import MessageToast from "./components/MessageToast";

//使用路由
function App() {
  return (
    <>
      <MessageToast />
      <RouterProvider router={router} />
    </>
  );
}

export default App;

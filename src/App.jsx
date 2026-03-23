import { RouterProvider } from "react-router-dom";
import { router } from "./router";

//使用路由
function App() {
  return <RouterProvider router={router} />;
}

export default App;

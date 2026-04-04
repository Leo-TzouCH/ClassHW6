//集中管理狀態

import { configureStore } from "@reduxjs/toolkit";
import messageReducer from "../slice/messageSlice";

export const store = configureStore({
  reducer: {
    message: messageReducer,
  },
});

export default store;

//需註冊到起始點 - main

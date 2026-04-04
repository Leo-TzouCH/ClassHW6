//定義狀態怎麼改

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const messageSlice = createSlice({
  name: "message",
  initialState: [
    //這邊可以填假資料確認視窗是否修改成功
    /*
    {
      id: 1,
      type: "success",
      title: "成功",
      text: "text",
    },
    */
  ],
  reducers: {
    createMessage(state, action) {
      state.push({
        //取得資料方式 - action.payload 且陣列屬性有以下4個
        id: action.payload.id,
        type: action.payload.success ? "success" : "danger",
        title: action.payload.success ? "成功" : "失敗",
        text: action.payload.message,
      });
    },
    // remove 指定某id的message移除掉
    removeMessage(state, action) {
      const index = state.findIndex((message) => message.id === action.payload);
      //沒找到回傳-1 有找到就回傳位置並移除(splice)
      if (index != -1) {
        state.splice(index, 1);
      }
    },
  },
});

export const createAsyncMessage = createAsyncThunk(
  //這是一個function -> 放: 名子(同前面)/定義名稱
  "message/createAsyncMessage",
  //執行時先createMessage 2秒後就把同id的message移除掉
  async (payload, { dispatch, requestId }) => {
    dispatch(
      createMessage({
        ...payload,
        id: requestId,
      }),
    );
    setTimeout(() => {
      dispatch(removeMessage(requestId));
    }, 3000);
  },
);

export const { createMessage, removeMessage } = messageSlice.actions;
export default messageSlice.reducer;

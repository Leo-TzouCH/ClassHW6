import { useSelector } from "react-redux";

function MessageToast() {
  //把Redux從message取出 資料取出用useSelector
  const messages = useSelector((state) => state.message);
  return (
    //position-fix要放在div外面 -> 更改彈跳視窗位置bottom-0 end-0為左上
    <div className="toast-container position-fixed top-0 end-0 p-3">
      {/*把多筆message渲染到畫面*/}
      {messages.map((message) => (
        <div
          key={message.id}
          className="toast show"
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
        >
          {/*改顏色*/}
          <div className={`toast-header text-white bg-${message.type}`}>
            <strong className="me-auto">{message.title}</strong>

            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="toast"
              aria-label="Close"
            ></button>
          </div>
          <div className="toast-body">{message.text}</div>
        </div>
      ))}
    </div>
  );
}

export default MessageToast;

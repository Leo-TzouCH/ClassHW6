import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { createAsyncMessage } from "../slice/messageSlice";

// 建立API設定
const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function ProductModal({
  /*匯入元件*/
  modalType /*判斷是新增、修正、刪除 */,
  templateProduct /*畫面上挑到的data*/,
  getProducts,
  closeModal,
}) {
  const [tempData, setTempData] = useState(templateProduct);

  //處發action(ex:createMessage、removeMessage) 用useDispatch
  //註: 觸發動作用Dispatch、取得資料用Select
  const dispatch = useDispatch();

  //點擊即傳資料進去 -> 變更templateProduct時就重新setTempData
  useEffect(() => {
    setTempData(templateProduct);
  }, [templateProduct]);

  const handleModalInputChange = (e) => {
    const { name, value, checked, type } = e.target;
    setTempData((preData) => ({
      ...preData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  //新增1-3功能
  // 1. 處理副圖網址變更
  const handleModalImageChange = (index, value) => {
    const newImagesUrl = [...(tempData.imagesUrl || [])];
    newImagesUrl[index] = value;
    setTempData((preData) => ({
      ...preData,
      imagesUrl: newImagesUrl,
    }));
  };

  // 2. 新增副圖欄位
  const handleAddImage = () => {
    const newImagesUrl = [...(tempData.imagesUrl || [])];
    newImagesUrl.push(""); // 新增一個空字串作為新圖片的 input
    setTempData((preData) => ({
      ...preData,
      imagesUrl: newImagesUrl,
    }));
  };

  // 3. 移除副圖欄位
  const handleRemoveImage = () => {
    const newImagesUrl = [...(tempData.imagesUrl || [])];
    newImagesUrl.pop(); // 移除最後一個
    setTempData((preData) => ({
      ...preData,
      imagesUrl: newImagesUrl,
    }));
  };

  //串更新產品API
  const updateProduct = async (id) => {
    let url = `${API_BASE}/api/${API_PATH}/admin/product`;
    let method = "post";
    //編輯
    if (modalType === "edit") {
      url = `${API_BASE}/api/${API_PATH}/admin/product/${id}`;
      method = "put";
    }

    //抓錯誤
    const productData = {
      data: {
        ...tempData,
        origin_price: Number(tempData.origin_price),
        price: Number(tempData.price),
        is_enabled: tempData.is_enabled ? 1 : 0,
        imagesUrl: [...tempData.imagesUrl.filter((url) => url !== "")],
      },
    };
    try {
      const response = await axios[method](url, productData);
      console.log(response.data);
      dispatch(createAsyncMessage(response.data));
      getProducts();
      closeModal();
    } catch (error) {
      console.log(error.response);
    }
  };

  //串刪除產品API
  const delProduct = async (id) => {
    try {
      const response = await axios.delete(
        `${API_BASE}/api/${API_PATH}/admin/product/${id}`,
      );
      console.log(response.data);
      {
        /*訊息print到畫面上*/
      }
      getProducts();
      closeModal();
    } catch (error) {
      console.log(error.response);
    }
  };

  //選完後上傳檔案的API(傳input上的file 所以傳e)
  const uploadImage = async (e) => {
    // 只限制1筆 所以傳0
    const file = e.target.files?.[0];
    if (!file) {
      return;
    }
    // 打API
    try {
      const formData = new FormData();
      formData.append("file-to-upload", file);

      const response = await axios.post(
        `${API_BASE}/api/${API_PATH}/admin/upload`,
        formData,
      );
      setTempData((pre) => ({
        ...pre,
        imageUrl: response.data.imageUrl,
      }));
    } catch (error) {
      console.log(error.response);
    }
  };

  return (
    <div
      className="modal fade"
      id="ProductModal"
      tabIndex="-1"
      role="dialog"
      aria-labelledby="productModalLabel"
      //aria-hidden="true"
      //ref={productModalRef}
    >
      <div className="modal-dialog modal-xl">
        <div className="modal-content border-0">
          <div
            className={`modal-header bg-${modalType === "delete" ? "danger" : "dark"} text-white`}
          >
            <h5 id="productModalLabel" className="modal-title">
              <span>
                {modalType === "delete"
                  ? "刪除"
                  : modalType === "edit"
                    ? "編輯"
                    : "新增"}
                商品
              </span>
            </h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div className="modal-body">
            {modalType === "delete" ? (
              <p className="fs-4">
                確定刪除
                <span className="text-danger">{tempData.title}嗎?</span>
              </p>
            ) : (
              <div className="row">
                <div className="col-sm-4">
                  <div className="mb-2">
                    <div className="mb-3">
                      <label htmlFor="fileUpload" className="form-label">
                        上傳圖片
                      </label>
                      <input
                        className="form-control"
                        type="file"
                        name="fileUpload"
                        id="fileUpload"
                        accept=".jpg,.jpeg,.png"
                        onChange={(e) => uploadImage(e)}
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="imageUrl" className="form-label">
                        輸入圖片網址
                      </label>
                      <input
                        type="text"
                        id="imageUrl"
                        name="imageUrl"
                        className="form-control"
                        placeholder="請輸入主圖連結"
                        value={tempData.imageUrl}
                        onChange={(e) => handleModalInputChange(e)}
                      />
                    </div>
                    {tempData.imageUrl && (
                      <img
                        className="img-fluid mb-3"
                        src={tempData.imageUrl}
                        alt="主圖預覽"
                      />
                    )}
                  </div>

                  {/* 副圖區塊 */}
                  <div>
                    <h6 className="fw-bold">副圖網址</h6>
                    {tempData.imagesUrl?.map((url, index) => (
                      <div key={index} className="mb-3">
                        <input
                          type="text"
                          className="form-control mb-2"
                          placeholder={`圖片網址 ${index + 1}`}
                          value={url}
                          onChange={(e) => {
                            // 專門處理副圖陣列更新的邏輯
                            const newImagesUrl = [...tempData.imagesUrl];
                            newImagesUrl[index] = e.target.value;
                            setTempData((pre) => ({
                              ...pre,
                              imagesUrl: newImagesUrl,
                            }));
                          }}
                        />
                        {url && (
                          <img
                            className="img-fluid"
                            src={url}
                            alt={`副圖預覽 ${index + 1}`}
                          />
                        )}
                      </div>
                    ))}

                    <button className="btn btn-outline-primary btn-sm d-block w-100 mb-2">
                      新增圖片
                    </button>
                    <button className="btn btn-outline-danger btn-sm d-block w-100">
                      刪除圖片
                    </button>
                  </div>
                </div>

                <div className="col-sm-8">
                  <div className="mb-3">
                    <label htmlFor="title" className="form-label">
                      標題
                    </label>
                    <input
                      name="title"
                      id="title"
                      type="text"
                      className="form-control"
                      placeholder="請輸入標題"
                      value={tempData.title}
                      onChange={handleModalInputChange}
                    />
                  </div>

                  <div className="row">
                    <div className="mb-3 col-md-6">
                      <label htmlFor="category" className="form-label">
                        分類
                      </label>
                      <input
                        name="category"
                        id="category"
                        type="text"
                        className="form-control"
                        placeholder="請輸入分類"
                        value={tempData.category}
                        onChange={handleModalInputChange}
                      />
                    </div>
                    <div className="mb-3 col-md-6">
                      <label htmlFor="unit" className="form-label">
                        單位
                      </label>
                      <input
                        name="unit"
                        id="unit"
                        type="text"
                        className="form-control"
                        placeholder="請輸入單位"
                        value={tempData.unit}
                        onChange={handleModalInputChange}
                      />
                    </div>
                  </div>

                  <div className="row">
                    <div className="mb-3 col-md-6">
                      <label htmlFor="origin_price" className="form-label">
                        原價
                      </label>
                      <input
                        name="origin_price"
                        id="origin_price"
                        type="number"
                        min="0"
                        className="form-control"
                        placeholder="請輸入原價"
                        value={tempData.origin_price}
                        onChange={handleModalInputChange}
                      />
                    </div>
                    <div className="mb-3 col-md-6">
                      <label htmlFor="price" className="form-label">
                        售價
                      </label>
                      <input
                        name="price"
                        id="price"
                        type="number"
                        min="0"
                        className="form-control"
                        placeholder="請輸入售價"
                        value={tempData.price}
                        onChange={handleModalInputChange}
                      />
                    </div>
                  </div>
                  <hr />

                  <div className="mb-3">
                    <label htmlFor="description" className="form-label">
                      產品描述
                    </label>
                    <textarea
                      name="description"
                      id="description"
                      className="form-control"
                      placeholder="請輸入產品描述"
                      value={tempData.description}
                      onChange={handleModalInputChange}
                    ></textarea>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="content" className="form-label">
                      說明內容
                    </label>
                    <textarea
                      name="content"
                      id="content"
                      className="form-control"
                      placeholder="請輸入說明內容"
                      value={tempData.content}
                      onChange={handleModalInputChange}
                    ></textarea>
                  </div>
                  <div className="mb-3">
                    <div className="form-check">
                      <input
                        name="is_enabled"
                        id="is_enabled"
                        className="form-check-input"
                        type="checkbox"
                        checked={tempData.is_enabled}
                        onChange={handleModalInputChange}
                      />
                      <label className="form-check-label" htmlFor="is_enabled">
                        是否啟用
                      </label>
                    </div>
                  </div>
                  {/*新增一個自訂欄位--欄位選取大中小選單*/}
                  <div className="mb-3">
                    <label className="form-check-label" htmlFor="size">
                      尺寸
                    </label>
                    <select
                      id="size"
                      name="size"
                      className="form-select"
                      aria-label="Default select example"
                      value={tempData.size}
                      onChange={(e) => handleModalInputChange(e)}
                    >
                      <option value="">請選擇</option>
                      <option value="lg">大份</option>
                      <option value="md">中份</option>
                      <option value="sm">小份</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="modal-footer">
            {/*加入串刪除產品API (onclick)*/}
            {modalType === "delete" ? (
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => delProduct(tempData.id)}
              >
                刪除
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  data-bs-dismiss="modal"
                  onClick={closeModal}
                >
                  取消
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => updateProduct(tempData.id)}
                >
                  確認
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;

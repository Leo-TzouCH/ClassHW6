import { useState, useRef, useEffect } from "react";
import axios from "axios";
import * as bootstrap from "bootstrap";
import "./assets/style.css";
import ProductModal from "./conponents/ProductModal";
import Pagination from "./conponents/Pagination";
import Login from "./views/Login";

// 建立API設定
const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

// 建立狀態管理
const INITIAL_TEMPLATE_DATA = {
  id: "",
  title: "",
  category: "",
  origin_price: "",
  price: "",
  unit: "",
  description: "",
  content: "",
  is_enabled: false,
  imageUrl: "",
  imagesUrl: [],
  size: "",
};

function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [products, setProducts] = useState([]);
  const [templateProduct, setTemplateProduct] = useState(INITIAL_TEMPLATE_DATA);
  const [modalType, setModalType] = useState("");
  const [pagination, setPagination] = useState({});

  const productModalRef = useRef(null);

  useEffect(() => {
    // 讀取 Cookie
    const token = document.cookie
      .split("; ")
      .find((row) => row.startsWith("hexToken="))
      ?.split("=")[1];

    if (token) {
      axios.defaults.headers.common["Authorization"] = token;
    }

    productModalRef.current = new bootstrap.Modal("#productModal", {
      keyboard: false,
    });

    // 檢查登入狀態
    const checkLogin = async () => {
      try {
        await axios.post(`${API_BASE}/api/user/check`);
        setIsAuth(true);
        getProducts();
      } catch (error) {
        console.log(error.response?.data.message);
      }
    };
    checkLogin();
  }, []);

  const openModal = (type, product) => {
    //console.log(product);
    setModalType(type);
    setTemplateProduct(
      {
        ...INITIAL_TEMPLATE_DATA,
        ...product,
      },

      /*(pre) => ({
      ...pre,
      ...product,
    })*/
    );
    productModalRef.current.show();
  };

  const closeModal = () => {
    productModalRef.current.hide();
  };

  // 取得產品列表
  //=1 代表沒傳就是1頁
  const getProducts = async (page = 1) => {
    try {
      const response = await axios.get(
        `${API_BASE}/api/${API_PATH}/admin/products?page=${page}`,
      );
      setProducts(response.data.products);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error(error.response);
      alert("取得產品列表失敗");
    }
  };

  return (
    <>
      {!isAuth ? (
        <Login getProducts={getProducts} setIsAuth={setIsAuth} />
      ) : (
        <div className="container mt-5">
          <div className="row">
            {/* 左邊：產品列表 */}
            <div className="col-md-6">
              <h2 className="fw-bold">產品列表</h2>
              <div className="text-end mt-4">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => openModal("create", INITIAL_TEMPLATE_DATA)}
                >
                  建立新的產品
                </button>
              </div>
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col" className="fw-bold">
                      分類
                    </th>
                    <th scope="col" className="fw-bold">
                      產品名稱
                    </th>
                    <th scope="col" className="fw-bold">
                      原價
                    </th>
                    <th scope="col" className="fw-bold">
                      售價
                    </th>
                    <th scope="col" className="fw-bold">
                      是否啟用
                    </th>
                    <th scope="col" className="fw-bold">
                      編輯
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => {
                    return (
                      <tr key={product.id}>
                        <td className="fw-bold">{product.category}</td>
                        <th scope="row" className="fw-bold">
                          {product.title}
                        </th>
                        <td className="fw-bold">{product.origin_price}</td>
                        <td className="fw-bold">{product.price}</td>
                        <td
                          className={`fw-bold ${product.is_enabled ? "text-success" : ""}`}
                        >
                          {product.is_enabled ? "啟用" : "未啟用"}
                        </td>
                        <td>
                          <div
                            className="btn-group"
                            role="group"
                            aria-label="Basic example"
                          >
                            <button
                              type="button"
                              className="btn btn-outline-primary btn-sm"
                              onClick={() => openModal("edit", product)}
                            >
                              編輯
                            </button>
                            <button
                              type="button"
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => openModal("delete", product)}
                            >
                              刪除
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <Pagination pagination={pagination} onChangePage={getProducts} />
            </div>
            {/* 右邊：產品細節 */}
            <div className="col-md-6">
              <h2 className="fw-bold">產品明細</h2>
              {templateProduct.title ? (
                <div className="card">
                  {templateProduct.imageUrl && (
                    <img
                      src={templateProduct.imageUrl}
                      className="card-img-top"
                      alt="主圖"
                    />
                  )}
                  <div className="card-body">
                    <h5 className="card-title fw-bold">
                      {templateProduct.title}
                      <span className="badge bg-primary ms-2">
                        {templateProduct.category}
                      </span>
                    </h5>
                    <p className="card-text">
                      商品描述: {templateProduct.description}
                    </p>
                    <p className="card-text">
                      商品內容: {templateProduct.content}
                    </p>
                    <div className="d-flex">
                      <p className="card-text text-secondary">
                        <del>{templateProduct.origin_price}</del>
                      </p>
                      元 / {templateProduct.price} 元
                    </div>

                    <h5 className="mt-3 fw-bold">更多圖片：</h5>
                    <div className="d-flex flex-wrap">
                      {templateProduct.imagesUrl?.map((url, index) => (
                        <img
                          key={index}
                          src={url}
                          className="images"
                          style={{
                            width: "150px",
                            height: "100px",
                            objectFit: "cover",
                            marginRight: "10px",
                            marginBottom: "10px",
                          }}
                          alt={`副圖${index + 1}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-secondary">請點擊左側「編輯」按鈕檢視詳情</p>
              )}
            </div>
          </div>
        </div>
      )}
      <ProductModal
        modalType={modalType} /*判斷是新增、修正、刪除 */
        templateProduct={templateProduct} /*畫面上挑到的data*/
        getProducts={getProducts}
        closeModal={closeModal}
      />
    </>
  );
}

export default App;

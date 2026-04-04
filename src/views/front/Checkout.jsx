import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { currency } from "../../utils/filter";
import { useForm } from "react-hook-form";
import { RotatingLines } from "react-loader-spinner";
import * as bootstrap from "bootstrap";
import SingleProduct from "./SingleProduct";
import SingleProductModal from "../../components/SingleProductModal";

// 建立API設定
const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

// 結帳頁面 - 和購物車的架構差不多所以可以直接從購物車開始改
function Checkout() {
  const [product, setProduct] = useState({});
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loadingCardId, setLoadingCardId] = useState(null);
  const [loadingProductId, setLoadingProductId] = useState(null);
  //取得動元素
  const productModalRef = useRef(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    //defaultValues:
  });

  useEffect(() => {
    const getProducts = async () => {
      try {
        //axios取資料用get
        const response = await axios.get(
          `${API_BASE}/api/${API_PATH}/products`,
        );
        //console.log(response.data.products);
        setProducts(response.data.products);
      } catch (error) {
        console.log(error.response);
      }
    };
    getProducts();
    const getCart = async () => {
      try {
        const response = await axios.get(`${API_BASE}/api/${API_PATH}/cart`);
        console.log(response.data.data);
        setCart(response.data.data);
      } catch (error) {
        console.log(error.response);
      }
    };
    getCart();
    //useEffect第一次使用需初始化且不能直接用等於 要用current 綁定id
    productModalRef.current = new bootstrap.Modal("#productModal", {
      //取消鍵盤功能
      keyboard: false,
    });

    // Modal 關閉時移除焦點
    document
      .querySelector("#productModal")
      .addEventListener("hide.bs.modal", () => {
        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.blur();
        }
      });
  }, []);

  const addCart = async (id, qty = 1) => {
    //按下按鈕就設定成產品id
    setLoadingCardId(id);
    try {
      //傳data進去
      const data = {
        product_id: id,
        qty,
      };
      const response = await axios.post(`${API_BASE}/api/${API_PATH}/cart`, {
        data,
      });
      console.log(response.data);

      const response2 = await axios.get(`${API_BASE}/api/${API_PATH}/cart`);
      console.log(response2.data.data);
      setCart(response2.data.data);
    } catch (error) {
      console.log(error.response);
      //最後清空 -> 放在catch
    } finally {
      setLoadingCardId(null);
    }
  };
  <tbody>
    {
      //多筆資料渲染用map
      products.map((product) => {
        <tr key={product.id}>
          <td style={{ width: "200px" }}>
            <div
              style={{
                height: "100px",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundImage: `url(${product.imageUrl})`,
              }}
            ></div>
          </td>
          <td>{product.title}</td>
          <td>
            <del className="h6">原價：{product.origin_price}</del>
            <div className="h5">特價：{product.price}</div>
          </td>
          <td>
            <div className="btn-group btn-group-sm">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => handleView(product.id)}
                disabled={loadingProductId === product.id}
              >
                {loadingProductId === product.id ? (
                  <RotatingLines color="gray" width={80} height={16} />
                ) : (
                  "查看更多"
                )}
              </button>
              <button
                type="button"
                className="btn btn-outline-danger"
                onClick={() => addCart(product.id)}
                disabled={loadingCardId === product.id}
              >
                {/*把加入購物車"的字串改成loading轉圈圈的效果*/}
                {loadingCardId === product.id ? (
                  <RotatingLines color="gray" width={80} height={16} />
                ) : (
                  "加到購物車"
                )}
              </button>
            </div>
          </td>
        </tr>;
      })
    }
  </tbody>;

  // 更新購物車
  const updataCart = async (cardId, productid, qty = 1) => {
    try {
      //更新用 put
      const data = {
        product_id: productid,
        qty,
      };
      const response = await axios.put(
        `${API_BASE}/api/${API_PATH}/cart/${cardId}`,
        { data },
      );
      console.log(response.data);
      //更新各項目總額&全部加總 (再打一次get api 記得要改名)
      const response2 = await axios.get(`${API_BASE}/api/${API_PATH}/cart`);
      console.log(response2.data.data);
      setCart(response2.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  //清空購物車 - 刪除(只需傳入cartId即可)
  const delCart = async (cardId) => {
    try {
      const response = await axios.delete(
        `${API_BASE}/api/${API_PATH}/cart/${cardId}`,
      );
      console.log(response.data);

      //更新各項目總額&全部加總 (再打一次get api 記得要改名)
      const response2 = await axios.get(`${API_BASE}/api/${API_PATH}/cart`);
      console.log(response2.data.data);
      setCart(response2.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  //送出購物車
  const onSubmit = async (formData) => {
    console.log(formData);
    try {
      //整理格式
      const data = {
        user: formData,
        message: formData.message,
      };
      const response = await axios.post(`${API_BASE}/api/${API_PATH}/order`, {
        data,
      });
      console.log(response.data);

      const response2 = await axios.get(`${API_BASE}/api/${API_PATH}/cart`);
      console.log(response2.data.data);
      setCart(response2.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const handleView = async (id) => {
    setLoadingProductId(id);
    try {
      const response = await axios.get(
        //注意! 雙引號不能用來包裝 API 網址，這會讓裡面的變數 ${id} 變成純文字
        `${API_BASE}/api/${API_PATH}/product/${id}`,
      );
      console.log(response.data.product);
      setProduct(response.data.product);

      //切換頁面 - 用不到
      /*navigate(`/product/${id}`, {
        state: {
          //把取道的資訊傳到"詳細頁面"上
          productData: response.data.product,
        },
      });*/
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoadingProductId(null);
    }
    //顯示到畫面
    productModalRef.current.show();
  };

  const closeModal = () => {
    productModalRef.current.show();
  };

  return (
    // src/views/front/Cart.jsx
    <div className="container">
      {/* 產品列表 */}
      <table className="table align-middle">
        <thead>
          <tr>
            <th>圖片</th>
            <th>商品名稱</th>
            <th>價格</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {
            //多筆資料渲染用map
            products.map((product) => (
              <tr key={product.id}>
                <td style={{ width: "200px" }}>
                  <div
                    style={{
                      height: "100px",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      backgroundImage: `url(${product.imageUrl})`,
                    }}
                  ></div>
                </td>
                <td></td>
                <td>
                  <del className="h6">原價：{product.origin_price}</del>
                  <div className="h5">特價：{product.price}</div>
                </td>
                <td>
                  <div className="btn-group btn-group-sm">
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => handleView(product.id)}
                      disabled={loadingProductId === product.id}
                    >
                      {loadingProductId === product.id ? (
                        <RotatingLines color="gray" width={80} height={16} />
                      ) : (
                        "查看更多"
                      )}
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-danger"
                      onClick={() => addCart(product.id)}
                      disabled={loadingCardId === product.id}
                    >
                      {/*把加入購物車"的字串改成loading轉圈圈的效果*/}
                      {loadingCardId === product.id ? (
                        <RotatingLines color="gray" width={80} height={16} />
                      ) : (
                        "加到購物車"
                      )}
                    </button>
                  </div>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
      <h2>購物車列表</h2>
      <div className="text-end mt-4">
        <button type="button" className="btn btn-outline-danger">
          清空購物車
        </button>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th scope="col"></th>
            <th scope="col">品名</th>
            <th scope="col">數量/單位</th>
            <th scope="col">小計</th>
          </tr>
        </thead>
        {/*因為值可能是空的所以要加上 ? */}
        <tbody>
          {cart?.carts?.map((cartItem) => (
            <tr key={cartItem.id}>
              <td>
                <button
                  type="button"
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => delCart(cartItem.id)}
                >
                  刪除
                </button>
              </td>
              <th scope="row">
                {
                  //品名
                  cartItem.product.title
                }
              </th>
              {/*文字、圖示或按鈕與輸入框（<input> 或 <textarea>）組合在一起的bootstrap套件*/}
              <td>
                <div className="input-group input-group-sm mb-3">
                  <input
                    type="number"
                    className="form-control"
                    aria-label="Sizing example input"
                    aria-describedby="inputGroup-sizing-sm"
                    //渲染數量到畫面 -> defaultValue
                    defaultValue={cartItem.qty}
                    //更新數量 - 要注意有2個id要綁(抓特定筆資料 & 是哪一項商品和數量)
                    //記得取得數值要用 e.target.vale
                    onChange={(e) =>
                      updataCart(
                        cartItem.id,
                        cartItem.product_id,
                        Number(e.target.value),
                      )
                    }
                  />

                  <span className="input-group-text" id="inputGroup-sizing-sm">
                    {cartItem.product.unit}
                  </span>
                </div>
              </td>
              <td className="text-end">{currency(cartItem.final_total)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td className="text-end" colSpan="3">
              總計
            </td>
            <td className="text-end">{currency(cart.final_total)}</td>
          </tr>
        </tfoot>
      </table>
      {/*結帳模板*/}
      {/* 結帳頁面 */}
      <div className="my-5 row justify-content-center">
        <form className="col-md-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-control"
              placeholder="請輸入 Email"
              defaultValue="test@gamil.com"
              //綁定在input上
              {...register("email", {
                required: "請輸入Email",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Email 格式不正確",
                },
              })}
            />
            {errors.email && (
              <p className="text-danger">{errors.email.message}</p>
            )}
          </div>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              收件人姓名
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className="form-control"
              placeholder="請輸入姓名"
              //defaultValue="小明"
              {...register("name", {
                required: "請輸入姓名",
                minLength: {
                  value: 2,
                  message: "姓名最少須2個字",
                },
              })}
            />

            {errors.mail && (
              <p className="text-danger">{errors.name.message}</p>
            )}
          </div>
          <div className="mb-3">
            <label htmlFor="tel" className="form-label">
              收件人電話
            </label>
            <input
              id="tel"
              name="tel"
              type="tel"
              className="form-control"
              placeholder="請輸入電話"
              //defaultValue="0912345678"
              {...register("tel", {
                required: "請輸入電話",
                pattern: {
                  value: /^\d+$/,
                  message: "電話僅能包含數字",
                },
                minLength: {
                  value: 8,
                  message: "電話最少為8碼",
                },
              })}
            />

            {errors.tel && <p className="text-danger">{errors.tel.message}</p>}
          </div>
          <div className="mb-3">
            <label htmlFor="address" className="form-label">
              收件人地址
            </label>
            <input
              id="address"
              name="address"
              type="text"
              className="form-control"
              placeholder="請輸入地址"
              defaultValue="臺北市信義區信義路5段7號"
              {...register("address", {
                required: "請輸入地址",
              })}
            />
            {errors.address && (
              <p className="text-danger">{errors.address.message}</p>
            )}
          </div>
          {/*留言非必填*/}
          <div className="mb-3">
            <label htmlFor="message" className="form-label">
              留言
            </label>
            <textarea
              id="message"
              className="form-control"
              cols="30"
              rows="10"
              {...register("message")}
            ></textarea>
          </div>
          <div className="text-end">
            <button type="submit" className="btn btn-danger">
              送出訂單
            </button>
          </div>
        </form>
      </div>

      <SingleProductModal
        product={product}
        addCart={addCart}
        closeModal={closeModal}
      />
    </div>
  );
}

export default Checkout;

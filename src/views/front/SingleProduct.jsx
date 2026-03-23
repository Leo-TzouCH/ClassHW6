import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import axios from "axios";

// 建立API設定
const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function SingleProduct() {
  //const location = useLocation();
  //const product = location.state?.productData;

  //取參數用react router中的useParams
  const { id } = useParams();
  const [product, setProduct] = useState();

  //一進到畫面就打api => 用useEffect
  useEffect(() => {
    const handleView = async (id) => {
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
      }
    };
    handleView(id);
  }, [id]);

  const addCart = async (id, qty = 1) => {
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
    } catch (error) {
      console.log(error.response);
    }
  };

  return !product ? (
    <h2>查無產品</h2>
  ) : (
    <div className="container mt-3">
      <div className="card" style={{ width: "18rem" }}>
        <img
          src={product.imageUrl}
          className="card-img-top"
          alt="{product.title}"
        />
        <div className="card-body">
          <h5 className="card-title">{product.title}</h5>
          <p className="card-text">{product.description}</p>
          <p className="card-text">價格:{product.price}</p>
          <p className="card-text">
            <small className="text-body-secondary">{product.unit}</small>
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => addCart(product.id)}
          >
            加入購物車
          </button>
        </div>
      </div>
    </div>
  );
}

export default SingleProduct;

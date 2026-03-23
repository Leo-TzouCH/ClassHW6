import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// 建立API設定
const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function Products() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  //一進到畫面就做事用useEffect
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
  }, []);

  const handleView = (id) => {
    //只做切頁面
    navigate(`/product/${id}`);

    /*try {
      const response = await axios.get(
        //注意! 雙引號不能用來包裝 API 網址，這會讓裡面的變數 ${id} 變成純文字
        `${API_BASE}/api/${API_PATH}/product/${id}`,
      );
      console.log(response.data.product);
      //切換頁面
      navigate(`/product/${id}`, {
        state: {
          //把取道的資訊傳到"詳細頁面"上
          productData: response.data.product,
        },
      });
    } catch (error) {
      console.log(error.response);
    }*/
  };

  return (
    <div className="container">
      <div className="row">
        {
          //多筆資料渲染到畫面上用map
          products.map((product) => (
            //記得家唯一值key
            <div className="col-md-4 mb-3" key={product.id}>
              <div className="card ">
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
                    <small className="text-body-secondary">
                      {product.unit}
                    </small>
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => handleView(product.id)}
                  >
                    查看更多
                  </button>
                </div>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  );
}

export default Products;

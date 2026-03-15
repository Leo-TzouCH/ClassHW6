import { useState } from "react";
import axios from "axios";

// 建立API設定
const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function Login({ getProducts, setIsAuth }) {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((preData) => ({
      ...preData,
      [name]: value,
    }));
  };

  //串登入功能API
  const onSubmit = async (e) => {
    try {
      e.preventDefault();
      const response = await axios.post(`${API_BASE}/admin/signin`, formData);
      const { token, expired } = response.data;

      // 寫入 Cookie
      document.cookie = `hexToken=${token}; expires=${new Date(expired).toUTCString()}; path=/`;

      // 設定 Axios 預設 Header
      axios.defaults.headers.common["Authorization"] = token;

      getProducts(); // 登入成功後直接撈資料
      setIsAuth(true); // 切換畫面
      alert("登入成功");
    } catch (error) {
      setIsAuth(false);
      console.error(error.response);
      alert("登入失敗");
    }
  };

  return (
    <div className="container login">
      <div className="row justify-content-center">
        <h1 className="mb-3 fw-bold text-center">請登入</h1>
        <div className="col-8">
          <form id="form" className="form-signin" onSubmit={onSubmit}>
            <div className="form-floating mb-3">
              <input
                type="email"
                className="form-control"
                id="username"
                name="username"
                placeholder="name@example.com"
                value={formData.username}
                onChange={handleInputChange}
                required
                autoFocus
              />
              <label htmlFor="username">Email address</label>
            </div>
            <div className="form-floating">
              <input
                type="password"
                className="form-control"
                id="password"
                name="password"
                placeholder="password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
              <label htmlFor="password">Password</label>
            </div>

            <div className="container">
              <div className="row mt-2">
                <div className="col-12">
                  <button
                    className="btn btn-lg btn-primary w-100 mt-3"
                    type="submit"
                  >
                    登入
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;

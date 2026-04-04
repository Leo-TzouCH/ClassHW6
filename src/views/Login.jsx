import { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// 建立API設定
const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function Login({ getProducts, setIsAuth }) {
  //  const [formData, setFormData] = useState({
  //    username: "",
  //    password: "",
  //  });

  //做路由的切換要引入useNavigate
  const navigate = useNavigate();

  //react hook form搭配useForm
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((preData) => ({
      ...preData,
      [name]: value,
    }));
  };

  //串登入功能API
  const onSubmit = async (formData) => {
    try {
      //e.preventDefault();
      const response = await axios.post(`${API_BASE}/admin/signin`, formData);
      console.log(response.data);
      const { token, expired } = response.data;

      // 寫入 Cookie
      document.cookie = `hexToken=${token}; expires=${new Date(expired)};`;

      // 設定 Axios 預設 Header
      axios.defaults.headers.common["Authorization"] = token;

      //登入成功後導頁
      navigate("/admin/product");

      //getProducts(); // 登入成功後直接撈資料
      //setIsAuth(true); // 切換畫面
      alert("登入成功");
      console.log(response);
    } catch (error) {
      //setIsAuth(false);
      console.error(error.response);
    }
  };

  return (
    <div className="container login">
      <div className="row justify-content-center">
        <h1 className="mb-3 fw-bold text-center">請登入</h1>
        <div className="col-8">
          <form
            id="form"
            className="form-signin"
            onSubmit={handleSubmit(onSubmit)}
          >
            {/*Email區*/}
            <div className="form-floating mb-3">
              <input
                type="email"
                className="form-control"
                id="username"
                name="username"
                placeholder="name@example.com"
                //value={formData.username}
                //onChange={handleInputChange}
                {...register("username", {
                  required: "請輸入 Email",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Email 格式不正確",
                  },
                })}
              />
              <label htmlFor="username">Email address</label>
            </div>
            {errors.username && (
              <p className="text-danger">{errors.username.message}</p>
            )}

            {/* 密碼區 */}
            <div className="form-floating">
              <input
                type="password"
                className="form-control"
                id="password"
                name="password"
                placeholder="password"
                {...register("password", {
                  required: "請輸入密碼",
                  minLength: {
                    value: 6,
                    message: "密碼最少須6碼",
                  },
                })}
              />
              <label htmlFor="password">Password</label>
            </div>
            {errors.password && (
              <p className="text-danger mt-1 mb-0">{errors.password.message}</p>
            )}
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

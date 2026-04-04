import { Outlet, Link } from "react-router-dom";

function AdminLayout() {
  return (
    <>
      <header>
        <ul className="nav">
          <li className="nav-item">
            <Link className="nav-link" to="/admin/product">
              後臺產品列表
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/admin/order">
              後臺訂單列表
            </Link>
          </li>
        </ul>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="mt-5 text-center">
        <p>2026 ㊣ React 作品實戰班</p>
      </footer>
    </>
  );
}

export default AdminLayout;

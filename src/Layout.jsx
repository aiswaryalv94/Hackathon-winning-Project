import { Outlet } from "react-router-dom";
import NavBar from "./Navbar.jsx";
const Layout = () => {
  return (
    <div className="home-page min-vh-100 bg-dark pb-5">
      <NavBar />
      <Outlet />
    </div>
  );
};

export default Layout;

import { Outlet } from "react-router-dom";
import Header from "../header/Header";
import "./Layout.css";

export default function Layout() {
  return (
    <div className="global-background">
      <Header />
      <div className="page-content">
        <Outlet />
      </div>
    </div>
  );
}

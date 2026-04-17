import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Footer from "../components/Footer";

function MainLayout({ children }) {
  const [toggle, setToggle] = useState(false);

  return (
    <div id="wrapper" className={toggle ? "sidebar-toggled" : ""}>

      <Sidebar toggle={toggle} />

      <div id="content-wrapper" className="d-flex flex-column">

        <div id="content">

          <Header onToggle={() => setToggle(!toggle)} />

          <div className="container-fluid">
            {children}
          </div>

        </div>

        <Footer />

      </div>

    </div>
  );
}

export default MainLayout;
function Sidebar() {
  return (
    <ul className="navbar-nav bg-gradient-primary sidebar sidebar-dark accordion" id="accordionSidebar">

      <a className="sidebar-brand d-flex align-items-center justify-content-center" href="/">
        <div className="sidebar-brand-icon">
          <img src="/assets/logohtml.png" style={{ width: 100, height: 100 }} />
        </div>
      </a>

      <hr className="sidebar-divider my-0" />

      <li className="nav-item active">
        <a className="nav-link" href="/">
          <span>Dashboard</span>
        </a>
      </li>

      <hr className="sidebar-divider" />

      <div className="sidebar-heading">Process</div>

      <li className="nav-item">
        <a className="nav-link" href="/stockin">
          <span>Data Barang</span>
        </a>
      </li>

      <li className="nav-item">
        <a className="nav-link" href="/stockout">
          <span>Stock Out</span>
        </a>
      </li>

      <hr className="sidebar-divider" />

      <div className="sidebar-heading">Information</div>

      <li className="nav-item">
        <a className="nav-link" href="/tables">
          <span>Hasil Clustering</span>
        </a>
      </li>

      <li className="nav-item">
        <a className="nav-link" href="/cluster">
          <span>Tabel Cluster</span>
        </a>
      </li>

    </ul>
  );
}

export default Sidebar;
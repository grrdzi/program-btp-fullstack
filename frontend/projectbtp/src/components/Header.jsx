function Header({ username = "Admin" }) {
  return (
    <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 static-top shadow">

      <ul className="navbar-nav ml-auto">

        <li className="nav-item">
          <span className="mr-2 d-none d-lg-inline font-weight-bold text-gray-600 small">
            {username}
          </span>
        </li>

      </ul>

    </nav>
  );
}

export default Header;
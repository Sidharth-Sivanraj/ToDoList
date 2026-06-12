import logo from "../assets/to-do-list.png";

function Header() {
  return (
    <header className="header">
      <div className="logo-container">
        <img
          src={logo}
          alt="To Do List Logo"
          className="logo"
        />

        <div className="header-text">
          <h1 className="title">To-Do List</h1>
          <p className="subtitle">
            Manage your daily tasks efficiently
          </p>
        </div>
      </div>
    </header>
  );
}

export default Header;
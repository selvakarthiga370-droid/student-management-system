
function Header({ onLogout }) {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <div className="header">
      <div>
        <h1>Student Management System</h1>
        <p>Welcome, {user?.name || "Student"}!</p>
      </div>

      <button
        className="logout-btn"
        onClick={onLogout}
      >
        Logout
      </button>
    </div>
  );
}

export default Header;

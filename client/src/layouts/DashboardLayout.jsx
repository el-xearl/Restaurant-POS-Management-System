import { Link, Outlet, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

function DashboardLayout() {
  const { logout, user } = useAuth()
  const navigate = useNavigate()
  function handleLogout() {
    logout()
    navigate("/")
  }
  return (
    <div className="d-flex min-vh-100 bg-light">
      <aside className="bg-dark text-white p-3" style={{ width: "250px" }}>
        <h4 className="mb-4">Restaurant POS</h4>
        <p className="small text-secondary">Logged in as: {user?.role}</p>

        <nav className="d-flex flex-column gap-2">
          <Link className="text-white text-decoration-none" to="/dashboard">
            Dashboard
          </Link>

          {(user?.role === "admin" || user?.role === "cashier") && (


            <Link className="text-white text-decoration-none" to="/orders">
              Orders
            </Link>
          )}
          {user?.role === "admin" && (


            <Link className="text-white text-decoration-none" to="/menu">
              Menu
            </Link>
          )}
          {(user?.role === "admin" || user?.role === "waiter") && (


            <Link className="text-white text-decoration-none" to="/tables">
              Tables
            </Link>
          )}
          <button
            className="btn btn-outline-light btn-sm mt-3"
            onClick={handleLogout}
          >
            Logout
          </button>
        </nav>
      </aside>

      <main className="flex-grow-1 p-4">
        <Outlet />
      </main>
    </div>
  )
}

export default DashboardLayout
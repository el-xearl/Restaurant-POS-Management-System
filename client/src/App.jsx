import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { useEffect, useState } from "react"

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom"

import initialProducts from "./data/products"
import initialOrders from "./data/orders"
import initialTables from "./data/tables"

import { AuthProvider } from "./context/AuthContext"
import ProtectedRoute from "./components/ProtectedRoute"

import LoginPage from "./pages/LoginPage"
import DashboardPage from "./pages/DashboardPage"
import OrdersPage from "./pages/OrdersPage"
import MenuPage from "./pages/MenuPage"
import TablesPage from "./pages/TablesPage"

import DashboardLayout from "./layouts/DashboardLayout"

function App() {
  const [products, setProducts] = useState(initialProducts)
  const [orders, setOrders] = useState(initialOrders)
  const [tables, setTables] = useState(() => {
    const savedTables = localStorage.getItem("tables")

    return savedTables
      ? JSON.parse(savedTables)
      : initialTables
  })

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products))
  }, [products])

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders))
  }, [orders])

  useEffect(() => {
    localStorage.setItem("tables", JSON.stringify(tables))
  }, [tables])

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />

          <Route
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route
              path="/dashboard"
              element={<DashboardPage
                products={products}
                orders={orders}
                tables={tables}
              />}
            />

            <Route
              path="/orders"
              element={
                <ProtectedRoute allowedRoles={["admin", "cashier"]}>
                  <OrdersPage
                    orders={orders}
                    setOrders={setOrders}
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/menu"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <MenuPage
                    products={products}
                    setProducts={setProducts}
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/tables"
              element={
                <ProtectedRoute allowedRoles={["admin", "waiter"]}>
                  <TablesPage
                    tables={tables}
                    setTables={setTables}
                  />
                </ProtectedRoute>
              }
            />
          </Route>
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App


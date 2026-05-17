import { toast } from "react-toastify"
import { useState } from "react"

import OrderCard from "../components/OrderCard"

function OrdersPage({ orders, setOrders }) {
  
  const [statusFilter, setStatusFilter] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")

  const [formData, setFormData] = useState({
    customer: "",
    table: "",
    total: "",
    status: "Pending",
  })

  const [editingOrderId, setEditingOrderId] = useState(null)

  function handleChange(event) {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (editingOrderId) {
      const updatedOrders = orders.map((order) =>
        order.id === editingOrderId
          ? {
            ...order,
            customer: formData.customer,
            table: Number(formData.table),
            total: Number(formData.total),
            status: formData.status,
          }
          : order
      )

      setOrders(updatedOrders)
      toast.success("Order updated!")
      setEditingOrderId(null)
    } else {
      const newOrder = {
        id: Date.now(),
        customer: formData.customer,
        table: Number(formData.table),
        total: Number(formData.total),
        status: formData.status,
      }

      setOrders([...orders, newOrder])

      toast.success("Order added successfully!")
      
    }

    setFormData({
      customer: "",
      table: "",
      total: "",
      status: "Pending",
    })
  }

  function handleStatusChange(id, newStatus) {
    const updatedOrders = orders.map((order) =>
      order.id === id
        ? {
          ...order,
          status: newStatus,
        }
        : order
    )

    setOrders(updatedOrders)
    toast.info("Order status updated!")
  }

  function handleDelete(id) {
    const filteredOrders = orders.filter(
      (order) => order.id !== id
    )

    setOrders(filteredOrders)
    toast.error("Order deleted!")
  }

  function handleEdit(order) {
    setEditingOrderId(order.id)

    setFormData({
      customer: order.customer,
      table: order.table,
      total: order.total,
      status: order.status,
    })
  }

  function handleCancelEdit() {
    setEditingOrderId(null)

    setFormData({
      customer: "",
      table: "",
      total: "",
      status: "Pending",
    })
  }

  const filteredOrders = orders.filter((order) => {
    const matchesStatus =
      statusFilter === "All"
        ? true
        : order.status === statusFilter

    const matchesSearch = order.customer
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    return matchesStatus && matchesSearch
  })

  const totalOrders = orders.length

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length

  const completedOrders = orders.filter(
    (order) => order.status === "Completed"
  ).length

  const totalRevenue = orders.reduce(
    (total, order) => total + order.total,
    0
  )

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="mb-1">Orders Management</h1>

          <p className="text-muted mb-0">
            Track restaurant orders and statuses.
          </p>
        </div>

        <div className="d-flex">
          <input
            className="form-control me-3"
            style={{ width: "250px" }}
            placeholder="Search customer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            className="form-select"
            style={{ width: "200px" }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Orders</option>
            <option value="Pending">Pending</option>
            <option value="Preparing">Preparing</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <p className="text-muted mb-1">Total Orders</p>
              <h3 className="fw-bold">{totalOrders}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <p className="text-muted mb-1">Pending Orders</p>
              <h3 className="fw-bold text-warning">{pendingOrders}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <p className="text-muted mb-1">Completed Orders</p>
              <h3 className="fw-bold text-success">{completedOrders}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <p className="text-muted mb-1">Revenue</p>
              <h3 className="fw-bold text-primary">₺{totalRevenue}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">
            {editingOrderId ? "Edit Order" : "Add Order"}
          </h5>

          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-3">
                <label className="form-label">Customer</label>
                <input
                  className="form-control"
                  name="customer"
                  value={formData.customer}
                  onChange={handleChange}
                  placeholder="Customer Name"
                  required
                />
              </div>

              <div className="col-md-2">
                <label className="form-label">Table</label>
                <input
                  className="form-control"
                  type="number"
                  name="table"
                  value={formData.table}
                  onChange={handleChange}
                  placeholder="5"
                  required
                />
              </div>

              <div className="col-md-2">
                <label className="form-label">Total</label>
                <input
                  className="form-control"
                  type="number"
                  name="total"
                  value={formData.total}
                  onChange={handleChange}
                  placeholder="450"
                  required
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Pending">Pending</option>
                  <option value="Preparing">Preparing</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div className="col-md-2 d-flex align-items-end">
                <button
                  className="btn btn-primary w-100"
                  type="submit"
                >
                  {editingOrderId ? "Update Order" : "Add Order"}
                </button>
              </div>

              {editingOrderId && (
                <div className="col-md-2 d-flex align-items-end">
                  <button
                    className="btn btn-secondary w-100"
                    type="button"
                    onClick={handleCancelEdit}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="row g-4">
        {filteredOrders.map((order) => (
          <div className="col-md-4" key={order.id}>
            <OrderCard
              order={order}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
              onEdit={handleEdit}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default OrdersPage
import { useState } from "react"

import TableCard from "../components/TableCard"

function TablesPage({tables,setTables}) {

  const [statusFilter, setStatusFilter] = useState("All")

  const [formData, setFormData] = useState({
    name: "",
    seats: "",
    status: "Available",
  })

  function handleChange(event) {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  function handleSubmit(event) {
    event.preventDefault()

    const newTable = {
      id: Date.now(),
      name: formData.name,
      seats: Number(formData.seats),
      status: formData.status,
    }

    setTables([...tables, newTable])

    setFormData({
      name: "",
      seats: "",
      status: "Available",
    })
  }

  function handleStatusChange(id, newStatus) {
    const updatedTables = tables.map((table) =>
      table.id === id
        ? {
            ...table,
            status: newStatus,
          }
        : table
    )

    setTables(updatedTables)
  }

  function handleDelete(id) {
    const filteredTables = tables.filter(
      (table) => table.id !== id
    )

    setTables(filteredTables)
  }

  const filteredTables =
    statusFilter === "All"
      ? tables
      : tables.filter(
          (table) => table.status === statusFilter
        )

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="mb-1">Tables Management</h1>

          <p className="text-muted mb-0">
            Manage restaurant tables, seats and statuses.
          </p>
        </div>

        <select
          className="form-select"
          style={{ width: "220px" }}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Tables</option>
          <option value="Available">Available</option>
          <option value="Occupied">Occupied</option>
          <option value="Reserved">Reserved</option>
        </select>
      </div>

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">Add Table</h5>

          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-4">
                <label className="form-label">Table Name</label>
                <input
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Example: Table 6"
                  required
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Seats</label>
                <input
                  className="form-control"
                  type="number"
                  name="seats"
                  value={formData.seats}
                  onChange={handleChange}
                  placeholder="4"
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
                  <option value="Available">Available</option>
                  <option value="Occupied">Occupied</option>
                  <option value="Reserved">Reserved</option>
                </select>
              </div>

              <div className="col-md-2 d-flex align-items-end">
                <button
                  className="btn btn-primary w-100"
                  type="submit"
                >
                  Add Table
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <div className="row g-4">
        {filteredTables.map((table) => (
          <div className="col-md-4" key={table.id}>
            <TableCard
              table={table}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default TablesPage
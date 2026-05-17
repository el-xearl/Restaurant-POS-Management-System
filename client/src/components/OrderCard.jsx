function OrderCard({
  order,
  onDelete,
  onStatusChange,
  onEdit,
}) {

  function getStatusClass() {

    if (order.status === "Completed") {
      return "bg-success"
    }

    if (order.status === "Preparing") {
      return "bg-warning"
    }

    return "bg-secondary"
  }

  return (
    <div className="card border-0 shadow-sm h-100">

      <div className="card-body">

        <div className="d-flex justify-content-between align-items-start mb-3">

          <div>
            <h5 className="mb-1">
              {order.customer}
            </h5>

            <p className="text-muted mb-0">
              Table #{order.table}
            </p>
          </div>

          <span className={`badge ${getStatusClass()}`}>
            {order.status}
          </span>

        </div>

        <h3 className="fw-bold">
          ₺{order.total}
        </h3>

        <select
          className="form-select mt-3"
          value={order.status}
          onChange={(e) =>
            onStatusChange(order.id, e.target.value)
          }
        >
          <option value="Pending">
            Pending
          </option>

          <option value="Preparing">
            Preparing
          </option>

          <option value="Completed">
            Completed
          </option>

        </select>

        <button
          className="btn btn-primary btn-sm mt-3 me-2"
          onClick={() => onEdit(order)}
        >
          Edit Order
        </button>

        <button
          className="btn btn-outline-danger btn-sm mt-3 me-2"
          onClick={() => onDelete(order.id)}
        >
          Delete Order
        </button>

        <button className="btn btn-dark btn-sm mt-3">
          View Details
        </button>

      </div>

    </div>
  )
}

export default OrderCard
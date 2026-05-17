function TableCard({ table, onStatusChange, onDelete }) {
    function getStatusClass() {
        if (table.status === "Available") {
            return "bg-success"
        }

        if (table.status === "Occupied") {
            return "bg-danger"
        }

        return "bg-warning"
    }

    return (
        <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                        <h4 className="fw-bold">{table.name}</h4>

                        <p className="text-muted mb-0">
                            Seats: {table.seats}
                        </p>
                    </div>

                    <span className={`badge ${getStatusClass()}`}>
                        {table.status}
                    </span>
                </div>

                <select
                    className="form-select mt-3"
                    value={table.status}
                    onChange={(e) =>
                        onStatusChange(table.id, e.target.value)
                    }
                >
                    <option value="Available">Available</option>
                    <option value="Occupied">Occupied</option>
                    <option value="Reserved">Reserved</option>
                </select>
                <button className="btn btn-outline-danger btn-sm mt-3"
                    onClick={() => onDelete(table.id)}
                >
                    Delete Table
                </button>
            </div>
        </div>
    )
}

export default TableCard
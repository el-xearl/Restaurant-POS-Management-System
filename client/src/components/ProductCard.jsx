function ProductCard({
  product,
  onDelete,
  onEdit,
}){
  return (
    <div className="card border-0 shadow-sm h-100">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h5 className="card-title">{product.name}</h5>

          <span
            className={
              product.isAvailable
                ? "badge bg-success"
                : "badge bg-danger"
            }
          >
            {product.isAvailable ? "Available" : "Unavailable"}
          </span>
        </div>

        <p className="text-muted">{product.category}</p>

        <h4 className="fw-bold">₺{product.price}</h4>

        <div className="d-flex gap-2 mt-3">
          <button className="btn btn-primary btn-sm"
          onClick={() => onEdit(product)}
          >
            Edit
          </button>

          <button
            className="btn btn-outline-danger btn-sm"
            onClick={() => onDelete(product.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
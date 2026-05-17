import { useState } from "react"

import ProductCard from "../components/ProductCard"

function MenuPage({ products, setProducts }) {
  const [editingProductId, setEditingProductId] = useState(null)

  const [searchTerm, setSearchTerm] = useState("")
  const [showAvailableOnly, setShowAvailableOnly] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    isAvailable: true,
  })

  function handleChange(event) {
    const { name, value, type, checked } = event.target

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    })
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (editingProductId) {
      const updatedProducts = products.map((product) =>
        product.id === editingProductId
          ? {
              ...product,
              name: formData.name,
              category: formData.category,
              price: Number(formData.price),
              isAvailable: formData.isAvailable,
            }
          : product
      )

      setProducts(updatedProducts)
      setEditingProductId(null)
    } else {
      const newProduct = {
        id: Date.now(),
        name: formData.name,
        category: formData.category,
        price: Number(formData.price),
        isAvailable: formData.isAvailable,
      }

      setProducts([...products, newProduct])
    }

    setFormData({
      name: "",
      category: "",
      price: "",
      isAvailable: true,
    })
  }

  function handleDelete(id) {
    const filteredProducts = products.filter(
      (product) => product.id !== id
    )

    setProducts(filteredProducts)
  }

  function handleCancelEdit() {
    setEditingProductId(null)

    setFormData({
      name: "",
      category: "",
      price: "",
      isAvailable: true,
    })
  }

  function handleEdit(product) {
    setEditingProductId(product.id)

    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      isAvailable: product.isAvailable,
    })
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesAvailability = showAvailableOnly
      ? product.isAvailable
      : true

    return matchesSearch && matchesAvailability
  })

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="mb-1">Menu Management</h1>
          <p className="text-muted mb-0">
            Manage restaurant products and menu items.
          </p>
        </div>
      </div>

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">
            {editingProductId ? "Edit Product" : "Add Product"}
          </h5>

          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-3">
                <label className="form-label">Product Name</label>
                <input
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Example: Burger"
                  required
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Category</label>
                <input
                  className="form-control"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="Example: Fast Food"
                  required
                />
              </div>

              <div className="col-md-2">
                <label className="form-label">Price</label>
                <input
                  className="form-control"
                  name="price"
                  type="number"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="180"
                  required
                />
              </div>

              <div className="col-md-2 d-flex align-items-end">
                <div className="form-check mb-2">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    name="isAvailable"
                    checked={formData.isAvailable}
                    onChange={handleChange}
                  />
                  <label className="form-check-label">Available</label>
                </div>
              </div>

              <div className="col-md-2 d-flex align-items-end">
                <button className="btn btn-primary w-100" type="submit">
                  {editingProductId ? "Update Product" : "Add Product"}
                </button>
              </div>

              {editingProductId && (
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

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-6">
              <input
                type="text"
                className="form-control"
                placeholder="Search product..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="col-md-6 d-flex align-items-center">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={showAvailableOnly}
                  onChange={(e) => setShowAvailableOnly(e.target.checked)}
                />

                <label className="form-check-label">
                  Show Available Only
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {filteredProducts.map((product) => (
          <div className="col-md-4" key={product.id}>
            <ProductCard
              product={product}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default MenuPage
import { useEffect, useState } from 'react'

const emptyForm = {
  sku: '',
  name: '',
  category_id: '',
  price: '',
  qty: '',
}

function formFromProduct(product) {
  if (!product) {
    return emptyForm
  }

  return {
    sku: product.sku,
    name: product.name,
    category_id: String(product.category_id),
    price: String(product.price),
    qty: String(product.qty),
  }
}

function ProductForm({
  categories,
  products,
  editingProduct,
  onCreate,
  onUpdate,
  onCancel,
}) {
  const [form, setForm] = useState(emptyForm)
  const [message, setMessage] = useState('')
  const isEditing = Boolean(editingProduct)

  useEffect(() => {
    setForm(formFromProduct(editingProduct))
    setMessage('')
  }, [editingProduct])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
  }

  function resetForm() {
    setForm(emptyForm)
    setMessage('')
  }

  function handleCancel() {
    resetForm()
    onCancel()
  }

  function handleSubmit(event) {
    event.preventDefault()

    const sku = isEditing
      ? editingProduct.sku
      : form.sku.trim().toUpperCase()
    const name = form.name.trim()

    if (!sku || !name || !form.category_id) {
      setMessage('Thieu thong tin bat buoc')
      return
    }

    if (Number(form.price) <= 0) {
      setMessage('Gia phai lon hon 0')
      return
    }

    if (!isEditing && products.some((product) => product.sku.toUpperCase() === sku)) {
      setMessage('SKU da ton tai')
      return
    }

    const item = {
      sku,
      name,
      category_id: Number(form.category_id),
      price: Number(form.price),
      qty: Number(form.qty),
    }

    if (isEditing) {
      onUpdate(editingProduct.sku, item)
    } else {
      onCreate(item)
    }
    resetForm()
  }

  return (
    <section className="cm-form-panel" id="create" aria-labelledby="create-heading">
      <div className="cm-form-intro">
        <p className="cm-eyebrow">QUẢN LÝ SẢN PHẨM</p>
        <h2 id="create-heading">
          {isEditing ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm mới'}
        </h2>
        <p>
          {isEditing
            ? `Đang sửa ${editingProduct.sku}. SKU được giữ nguyên.`
            : 'Điền đủ thông tin để thêm sản phẩm vào catalog.'}
        </p>
      </div>

      <form
        className="cm-product-form"
        data-testid="cm-product-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="cm-form-fields">
          <label>
            SKU
            <input
              type="text"
              name="sku"
              value={form.sku}
              readOnly={isEditing}
              data-testid="cm-form-sku"
              onChange={handleChange}
            />
          </label>

          <label>
            Tên sản phẩm
            <input
              type="text"
              name="name"
              value={form.name}
              data-testid="cm-form-name"
              onChange={handleChange}
            />
          </label>

          <label>
            Danh mục
            <select
              name="category_id"
              value={form.category_id}
              data-testid="cm-form-category"
              onChange={handleChange}
            >
              <option value="">-- Chon danh muc --</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Giá
            <input
              type="number"
              name="price"
              value={form.price}
              data-testid="cm-form-price"
              onChange={handleChange}
            />
          </label>

          <label>
            Số lượng
            <input
              type="number"
              name="qty"
              value={form.qty}
              data-testid="cm-form-qty"
              onChange={handleChange}
            />
          </label>
        </div>

        <div className="cm-form-actions">
          <button type="submit">
            {isEditing ? 'Cap nhat san pham' : 'Them san pham'}
          </button>
          {isEditing && (
            <button className="cm-secondary-button" type="button" onClick={handleCancel}>
              Huy
            </button>
          )}
          <p
            className="cm-form-message"
            aria-live="polite"
            data-testid="cm-form-msg"
          >
            {message}
          </p>
        </div>
      </form>
    </section>
  )
}

export default ProductForm

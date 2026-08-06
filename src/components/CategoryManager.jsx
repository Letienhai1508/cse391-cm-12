import { useState } from 'react'

function CategoryManager({ categories, products, onCreate, onDelete }) {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const trimmedName = name.trim()

    if (!trimmedName) {
      setMessage('Thieu thong tin bat buoc')
      return
    }

    if (categories.some((category) => (
      category.name.toLowerCase() === trimmedName.toLowerCase()
    ))) {
      setMessage('Danh muc da ton tai')
      return
    }

    const nextId = Math.max(0, ...categories.map((category) => category.id)) + 1
    onCreate({ id: nextId, name: trimmedName, description: '' })
    setName('')
    setMessage('')
  }

  function handleDelete(category) {
    const hasProducts = products.some((product) => product.category_id === category.id)

    if (hasProducts) {
      setMessage('Khong the xoa danh muc con san pham')
      return
    }

    if (window.confirm(`Xoa danh muc ${category.name}?`)) {
      onDelete(category.id)
      setMessage('')
    }
  }

  return (
    <section className="cm-category-manager" aria-labelledby="category-manager-heading">
      <div>
        <p className="cm-eyebrow">QUẢN LÝ DANH MỤC</p>
        <h2 id="category-manager-heading">Danh mục kho hàng</h2>
      </div>

      <form
        className="cm-category-form"
        data-testid="cm-category-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <label>
          Tên danh mục
          <input
            type="text"
            value={name}
            data-testid="cm-category-name"
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <button type="submit">Them danh muc</button>
        <p aria-live="polite" data-testid="cm-category-msg">{message}</p>
      </form>

      <ul className="cm-managed-categories">
        {categories.map((category) => (
          <li
            key={category.id}
            data-testid="cm-category-row"
            data-category-id={category.id}
          >
            <span>{category.name}</span>
            <button
              type="button"
              data-testid={`cm-delete-category-${category.id}`}
              onClick={() => handleDelete(category)}
            >
              Xoa
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default CategoryManager

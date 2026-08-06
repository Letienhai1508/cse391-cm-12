import { useState } from 'react'
import CategoryList from './components/CategoryList.jsx'
import CategoryManager from './components/CategoryManager.jsx'
import FilterBar from './components/FilterBar.jsx'
import Header from './components/Header.jsx'
import ProductForm from './components/ProductForm.jsx'
import ProductGrid from './components/ProductGrid.jsx'
import Stats from './components/Stats.jsx'
import {
  categories as seedCategories,
  products as seedProducts,
} from './data.js'

function App() {
  const [products, setProducts] = useState(seedProducts)
  const [categories, setCategories] = useState(seedCategories)
  const [editingSku, setEditingSku] = useState(null)
  const [categoryId, setCategoryId] = useState('all')
  const [keyword, setKeyword] = useState('')
  const [sortAsc, setSortAsc] = useState(false)

  const editingProduct = products.find((product) => product.sku === editingSku) ?? null

  const visibleProducts = products
    .filter((product) => (
      categoryId === 'all' || product.category_id === Number(categoryId)
    ))
    .filter((product) => (
      product.name.toLowerCase().includes(keyword.toLowerCase())
    ))

  const displayedProducts = sortAsc
    ? [...visibleProducts].sort((a, b) => a.price - b.price)
    : visibleProducts

  function handleCreate(item) {
    setProducts((currentProducts) => [...currentProducts, item])
  }

  function handleEdit(product) {
    setEditingSku(product.sku)
    document.querySelector('#create')?.scrollIntoView({ behavior: 'smooth' })
  }

  function handleUpdate(sku, item) {
    setProducts((currentProducts) => currentProducts.map((product) => (
      product.sku === sku ? item : product
    )))
    setEditingSku(null)
  }

  function handleDelete(product) {
    if (!window.confirm(`Xoa san pham ${product.name}?`)) {
      return
    }

    setProducts((currentProducts) => (
      currentProducts.filter((currentProduct) => currentProduct.sku !== product.sku)
    ))
    if (editingSku === product.sku) {
      setEditingSku(null)
    }
  }

  function handleCreateCategory(category) {
    setCategories((currentCategories) => [...currentCategories, category])
  }

  function handleDeleteCategory(id) {
    setCategories((currentCategories) => (
      currentCategories.filter((category) => category.id !== id)
    ))
    if (categoryId === String(id)) {
      setCategoryId('all')
    }
  }

  return (
    <>
      <Header />
      <main className="cm-main">
        {/* CM_EXPECT after_delete=7,32880000 after_edit=34770000 new_category=Phu kien block_msg=Khong the xoa danh muc con san pham */}
        <section className="cm-hero" id="home">
          <p className="cm-eyebrow">CAMPUSMART × REACT CRUD</p>
          <h2>Quản lý kho hàng trọn vẹn</h2>
          <p>
            Tạo, sửa, xóa sản phẩm và quản lý danh mục trên cùng một giao diện React.
          </p>
          <a className="cm-button" href="#create">Quản lý sản phẩm</a>
        </section>

        <Stats products={products} />
        <CategoryList categories={categories} />
        <CategoryManager
          categories={categories}
          products={products}
          onCreate={handleCreateCategory}
          onDelete={handleDeleteCategory}
        />
        <ProductForm
          categories={categories}
          products={products}
          editingProduct={editingProduct}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
          onCancel={() => setEditingSku(null)}
        />
        <FilterBar
          categories={categories}
          categoryId={categoryId}
          keyword={keyword}
          onCategoryChange={setCategoryId}
          onKeywordChange={setKeyword}
        />

        <section className="cm-results" aria-label="Kết quả lọc">
          <div>
            <p className="cm-eyebrow">KẾT QUẢ</p>
            <p className="cm-visible-count" data-testid="cm-visible-count">
              Hien thi: {displayedProducts.length} san pham
            </p>
          </div>
          <button
            className="cm-sort-button"
            type="button"
            data-testid="cm-sort-price"
            aria-pressed={sortAsc}
            onClick={() => setSortAsc((current) => !current)}
          >
            Gia tang dan
          </button>
        </section>

        <ProductGrid
          products={displayedProducts}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        <section className="cm-about" id="about">
          <p className="cm-eyebrow">GIỚI THIỆU</p>
          <h2>Hai thực thể, một nguồn dữ liệu</h2>
          <p>
            CampusMart Phiếu 12 quản lý Products và Categories bằng state. Mọi
            thao tác Create, Update, Delete đều tạo mảng mới để React cập nhật
            stats, bộ lọc, form và catalog một cách nhất quán.
          </p>
        </section>
      </main>

      <footer className="cm-footer">
        <p>&copy; 2026 CampusMart. CSE391 – Phiếu 12.</p>
      </footer>
    </>
  )
}

export default App

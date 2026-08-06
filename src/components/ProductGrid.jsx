import ProductCard from './ProductCard.jsx'

function ProductGrid({ products, onEdit, onDelete }) {
  return (
    <section id="products" aria-labelledby="product-heading">
      <p className="cm-eyebrow">SẢN PHẨM</p>
      <h2 id="product-heading">Catalog CampusMart</h2>
      <div className="cm-grid" data-testid="cm-product-table">
        {products.map((product) => (
          <ProductCard
            key={product.sku}
            product={product}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  )
}

export default ProductGrid

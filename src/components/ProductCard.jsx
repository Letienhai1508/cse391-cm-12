import { categoryName } from '../data.js'

function ProductCard({ product, onEdit, onDelete }) {
  return (
    <article
      className="cm-card"
      data-testid="cm-product-row"
      data-sku={product.sku}
    >
      <p className="cm-card-sku">{product.sku}</p>
      <h3>{product.name}</h3>
      <p className="cm-card-category">{categoryName(product.category_id)}</p>
      <p className="cm-card-price">{product.price}</p>
      <p className="cm-card-qty">So luong: {product.qty}</p>
      <div className="cm-card-actions">
        <button type="button" onClick={() => onEdit(product)}>Sua</button>
        <button type="button" onClick={() => onDelete(product)}>Xoa</button>
      </div>
    </article>
  )
}

export default ProductCard

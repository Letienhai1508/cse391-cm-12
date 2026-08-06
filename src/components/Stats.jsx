import { inventoryValue } from '../data.js'

function Stats({ products }) {
  return (
    <section
      className="cm-stats"
      data-testid="cm-inventory-total"
      aria-label="Thống kê kho"
    >
      <p className="cm-stat">So san pham = {products.length}</p>
      <p className="cm-stat">Tong gia tri kho = {inventoryValue(products)}</p>
    </section>
  )
}

export default Stats

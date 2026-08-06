function CategoryList({ categories }) {
  return (
    <section aria-labelledby="category-heading">
      <p className="cm-eyebrow">DANH MỤC</p>
      <h2 id="category-heading">Khám phá theo nhu cầu</h2>
      <ul className="cm-category-list" data-testid="cm-category-list">
        {categories.map((category) => (
          <li key={category.id}>{category.name}</li>
        ))}
      </ul>
    </section>
  )
}

export default CategoryList

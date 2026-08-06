function FilterBar({
  categories,
  categoryId,
  keyword,
  onCategoryChange,
  onKeywordChange,
}) {
  return (
    <section className="cm-filter-panel" aria-labelledby="filter-heading">
      <div>
        <p className="cm-eyebrow">BỘ LỌC</p>
        <h2 id="filter-heading">Tìm sản phẩm phù hợp</h2>
      </div>

      <div className="cm-filter-fields">
        <label>
          Danh mục
          <select
            value={categoryId}
            data-testid="cm-filter-category"
            onChange={(event) => onCategoryChange(event.target.value)}
          >
            <option value="all">Tat ca</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Tìm theo tên
          <input
            type="search"
            value={keyword}
            placeholder="Tim theo ten..."
            data-testid="cm-search"
            onChange={(event) => onKeywordChange(event.target.value)}
          />
        </label>
      </div>
    </section>
  )
}

export default FilterBar

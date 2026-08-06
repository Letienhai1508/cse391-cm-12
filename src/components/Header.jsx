function Header() {
  return (
    <header className="cm-header">
      <div className="cm-brand-block">
        <h1 data-testid="cm-brand">CampusMart</h1>
        <p>Thiết bị công nghệ dành cho sinh viên</p>
      </div>

      <nav className="cm-nav" aria-label="Menu chính">
        <a href="#home">Trang chu</a>
        <a href="#products">San pham</a>
        <a href="#about">Gioi thieu</a>
      </nav>
    </header>
  )
}

export default Header

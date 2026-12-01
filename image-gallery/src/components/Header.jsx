export default function Header() {
  return (
    <header className="header">
      <div className="header__brand">
        <span className="header__logo" aria-hidden="true">◐</span>
        <span className="header__name">Lumen</span>
      </div>
      <h1 className="header__title">Find a photo, keep it.</h1>
      <p className="header__subtitle">
        Search free, high-resolution photos shared by Unsplash photographers.
      </p>
    </header>
  );
}

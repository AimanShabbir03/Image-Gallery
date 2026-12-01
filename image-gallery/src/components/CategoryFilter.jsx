export default function CategoryFilter({ categories, active, onSelect }) {
  return (
    <nav className="categories" aria-label="Categories">
      {categories.map((category) => (
        <button
          key={category.label}
          type="button"
          className={`chip ${active === category.label ? 'chip--active' : ''}`}
          aria-pressed={active === category.label}
          onClick={() => onSelect(category)}
        >
          {category.label}
        </button>
      ))}
    </nav>
  );
}

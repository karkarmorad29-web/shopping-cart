import type { FilterBarProps } from "../types";

export function FilterBar({
    search,
    activeCategory,
    categories,
    onSearchChange,
    onCategoryChange,
}: FilterBarProps) {
    return (
        <div className="filter-bar">
            <input
                className="search-input"
                type="text"
                placeholder="🔍 Cerca prodotto..."
                value={search}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => onSearchChange(e.target.value)}
            />
            <div className="category-tabs">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        className={`tab ${activeCategory === cat ? "tab-active" : ""}`}
                        onClick={() => onCategoryChange(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>
        </div>
    );
}

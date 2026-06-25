import { useState, useMemo } from "react";
import "./App.css";
import { products } from "./data";
import type { CartItem, Product, Category } from "./types";
import { ProductCard } from "./components/ProductCard";
import { Cart } from "./components/Cart";
import { FilterBar } from "./components/FilterBar";

const ALL_CATEGORIES: Array<Category | "Tutti"> = [
  "Tutti",
  "Frutta",
  "Verdura",
  "Latticini",
  "Panetteria",
  "Bevande",
];

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [search, setSearch] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<Category | "Tutti">("Tutti");

  // ── Cart handlers ──────────────────────────────────────────────────────────

  function addToCart(product: Product): void {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }

  function removeOneFromCart(productId: number): void {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(productId: number): void {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  }

  function clearCart(): void {
    setCartItems([]);
  }

  // ── Filtered products ──────────────────────────────────────────────────────

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCategory = activeCategory === "Tutti" || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  function getQuantityInCart(productId: number): number {
    return cartItems.find((item) => item.product.id === productId)?.quantity ?? 0;
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🛍️ Carrello della Spesa</h1>
        <p className="app-subtitle">Scegli i tuoi prodotti freschi</p>
      </header>

      <div className="app-body">
        <main className="product-section">
          <FilterBar
            search={search}
            activeCategory={activeCategory}
            categories={ALL_CATEGORIES}
            onSearchChange={setSearch}
            onCategoryChange={setActiveCategory}
          />

          {filteredProducts.length === 0 ? (
            <p className="no-results">Nessun prodotto trovato.</p>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  quantityInCart={getQuantityInCart(product.id)}
                  onAdd={addToCart}
                  onRemove={removeOneFromCart}
                />
              ))}
            </div>
          )}
        </main>

        <Cart
          items={cartItems}
          onIncrement={(productId: number) => {
            const product = products.find((p) => p.id === productId);
            if (product) addToCart(product);
          }}
          onDecrement={removeOneFromCart}
          onRemove={removeFromCart}
          onClear={clearCart}
        />
      </div>
    </div>
  );
}

export default App;

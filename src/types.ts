// ─── Domain Types ─────────────────────────────────────────────────────────────

export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    category: Category;
    image: string;
    stock: number;
}

export type Category = "Frutta" | "Verdura" | "Latticini" | "Panetteria" | "Bevande";

export interface CartItem {
    product: Product;
    quantity: number;
}

// ─── Props Types ──────────────────────────────────────────────────────────────

export interface ProductCardProps {
    product: Product;
    quantityInCart: number;
    onAdd: (product: Product) => void;
    onRemove: (productId: number) => void;
}

export interface CartProps {
    items: CartItem[];
    onIncrement: (productId: number) => void;
    onDecrement: (productId: number) => void;
    onRemove: (productId: number) => void;
    onClear: () => void;
}

export interface CartItemRowProps {
    item: CartItem;
    onIncrement: (productId: number) => void;
    onDecrement: (productId: number) => void;
    onRemove: (productId: number) => void;
}

export interface CartSummaryProps {
    items: CartItem[];
    onClear: () => void;
}

export interface FilterBarProps {
    search: string;
    activeCategory: Category | "Tutti";
    categories: Array<Category | "Tutti">;
    onSearchChange: (value: string) => void;
    onCategoryChange: (cat: Category | "Tutti") => void;
}

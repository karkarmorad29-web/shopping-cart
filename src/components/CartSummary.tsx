import type { CartItem } from "../types";

interface CartSummaryProps {
    items: CartItem[];
    onClear: () => void;
    onCheckout: () => void;
}

export function CartSummary({ items, onClear, onCheckout }: CartSummaryProps) {
    const totalItems: number = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice: number = items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
    );

    return (
        <div className="cart-summary">
            <div className="summary-row">
                <span>Articoli:</span>
                <strong>{totalItems}</strong>
            </div>
            <div className="summary-row total">
                <span>Totale:</span>
                <strong>€{totalPrice.toFixed(2)}</strong>
            </div>
            <button className="btn btn-checkout" onClick={onCheckout} disabled={items.length === 0}>
                Procedi all'acquisto
            </button>
            <button className="btn btn-clear" onClick={onClear} disabled={items.length === 0}>
                Svuota carrello
            </button>
        </div>
    );
}

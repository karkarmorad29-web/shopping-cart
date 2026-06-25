import type { CartProps } from "../types";
import { CartItemRow } from "./CartItemRow";
import { CartSummary } from "./CartSummary";

export function Cart({ items, onIncrement, onDecrement, onRemove, onClear }: CartProps) {
    function handleCheckout(): void {
        alert(`Ordine confermato! Totale: €${items
            .reduce((sum, i) => sum + i.product.price * i.quantity, 0)
            .toFixed(2)}`);
        onClear();
    }

    return (
        <aside className="cart">
            <h2 className="cart-title">
                🛒 Carrello
                {items.length > 0 && (
                    <span className="cart-badge">
                        {items.reduce((sum, i) => sum + i.quantity, 0)}
                    </span>
                )}
            </h2>

            {items.length === 0 ? (
                <p className="cart-empty">Il carrello è vuoto.</p>
            ) : (
                <div className="cart-items">
                    {items.map((item) => (
                        <CartItemRow
                            key={item.product.id}
                            item={item}
                            onIncrement={onIncrement}
                            onDecrement={onDecrement}
                            onRemove={onRemove}
                        />
                    ))}
                </div>
            )}

            <CartSummary items={items} onClear={onClear} onCheckout={handleCheckout} />
        </aside>
    );
}

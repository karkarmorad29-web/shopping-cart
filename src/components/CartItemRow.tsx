import type { CartItemRowProps } from "../types";

export function CartItemRow({ item, onIncrement, onDecrement, onRemove }: CartItemRowProps) {
    const subtotal: number = item.product.price * item.quantity;

    return (
        <div className="cart-item-row">
            <span className="cart-item-emoji">{item.product.image}</span>
            <div className="cart-item-info">
                <span className="cart-item-name">{item.product.name}</span>
                <span className="cart-item-unit">€{item.product.price.toFixed(2)} / pz</span>
            </div>
            <div className="cart-item-qty">
                <button
                    className="qty-btn"
                    onClick={() => onDecrement(item.product.id)}
                    aria-label="Diminuisci quantità"
                >
                    −
                </button>
                <span className="qty-value">{item.quantity}</span>
                <button
                    className="qty-btn"
                    onClick={() => onIncrement(item.product.id)}
                    disabled={item.quantity >= item.product.stock}
                    aria-label="Aumenta quantità"
                >
                    +
                </button>
            </div>
            <span className="cart-item-subtotal">€{subtotal.toFixed(2)}</span>
            <button
                className="btn-remove"
                onClick={() => onRemove(item.product.id)}
                aria-label={`Rimuovi ${item.product.name}`}
            >
                ✕
            </button>
        </div>
    );
}

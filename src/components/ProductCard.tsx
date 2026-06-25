import type { ProductCardProps } from "../types";

export function ProductCard({ product, quantityInCart, onAdd, onRemove }: ProductCardProps) {
    const isOutOfStock: boolean = product.stock === 0;
    const isMaxReached: boolean = quantityInCart >= product.stock;

    return (
        <div className={`product-card ${isOutOfStock ? "out-of-stock" : ""}`}>
            <div className="product-image">{product.image}</div>
            <div className="product-body">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-footer">
                    <span className="product-price">€{product.price.toFixed(2)}</span>
                    <div className="product-actions">
                        {quantityInCart > 0 && (
                            <button
                                className="qty-btn"
                                onClick={() => onRemove(product.id)}
                                aria-label="Rimuovi uno"
                            >
                                −
                            </button>
                        )}
                        {quantityInCart > 0 && (
                            <span className="qty-badge">{quantityInCart}</span>
                        )}
                        <button
                            className="btn btn-add"
                            onClick={() => onAdd(product)}
                            disabled={isOutOfStock || isMaxReached}
                        >
                            {isOutOfStock
                                ? "Esaurito"
                                : isMaxReached
                                    ? "Max"
                                    : quantityInCart > 0
                                        ? "Aggiungi"
                                        : "Al carrello"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

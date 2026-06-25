# ??? Carrello della Spesa

Applicazione e-commerce interattiva costruita con **React + TypeScript**, riscritta partendo da un esercizio del corso Boolean Frontend Specialization – Modulo 2 Advanced React.

## ?? Demo live

> _Aggiungi qui il link dopo il deploy (es. `https://shopping-cart-ts.netlify.app`)_

## ?? Screenshot

> _Aggiungi uno screenshot dell'interfaccia_

## ? Funzionalità

- ?? **Carrello in tempo reale** — aggiunta, rimozione, modifica quantità
- ?? **Controllo stock** — bottone disabilitato se la quantità supera la disponibilità
- ?? **Ricerca prodotti** live per nome e descrizione
- ??? **Filtro per categoria** — Frutta, Verdura, Latticini, Panetteria, Bevande
- ?? **Totale dinamico** aggiornato ad ogni modifica
- ? **Checkout** con conferma e svuotamento carrello
- ?? Interfaccia dark mode responsive

## ??? Tecnologie

| Tecnologia | Versione |
|---|---|
| React | 19.x |
| TypeScript | 5.x |
| Vite | 8.x |

## ?? Struttura del progetto

```
src/
+-- types.ts                     # Interfacce e props types
+-- data.ts                      # Catalogo prodotti tipizzato
+-- App.tsx                      # Stato globale (useState, useMemo)
+-- components/
    +-- FilterBar.tsx            # Ricerca + filtro categoria
    +-- ProductCard.tsx          # Scheda prodotto con controllo stock
    +-- Cart.tsx                 # Sidebar carrello
    +-- CartItemRow.tsx          # Riga singolo prodotto nel carrello
    +-- CartSummary.tsx          # Totale + pulsanti azione
```

## ?? Tipizzazione TypeScript

- **Props componenti** — ogni componente ha la propria interfaccia (`ProductCardProps`, `CartProps`, ecc.)
- **useState** — `useState<CartItem[]>`, `useState<Category | "Tutti">`, ecc.
- **useMemo** — tipo inferito automaticamente dall'array filtrato
- **Handler eventi** — `React.ChangeEvent<HTMLInputElement>` tipizzato esplicitamente

## ?? Avvio in locale

```bash
npm install
npm run dev
```

## ?? Build di produzione

```bash
npm run build
```

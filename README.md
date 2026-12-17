# Mr. Twelve

A storefront and ledger for an outlet selling home appliances (and e-bikes) on cash or twelve equal monthly instalments.

## Pages
- `index.html` — landing page
- `pages/inventory.html` — inventory list with search, category filter, edit and delete
- `pages/add-item.html` — add or edit an inventory item (name, category, type, stock, cash price, instalment price)
- `pages/customers.html` — customer ledger with cash price, instalment price, total profit, monthly profit, instalments received, balance instalments, balance amount; "+1 instalment" records a payment
- `pages/add-customer.html` — record a sale (customer, date, item, mode, prices, instalments received)

## Data
Browser-only demo: data is stored in `localStorage`, so it stays in this browser only and is not shared with other visitors. Clearing browser data erases it.

## Calculations
- monthly instalment = instalment price / 12
- total profit = instalment price − cash price
- monthly profit = total profit / 12
- balance instalments = 12 − instalments received
- balance amount = balance instalments × monthly instalment

## Run
Open `index.html` in a browser, or use the editor preview. No build step or server needed.
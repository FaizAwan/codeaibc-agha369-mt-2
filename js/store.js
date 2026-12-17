/* Data layer: localStorage-backed store for inventory and sales (browser-only demo). */
const MT = {
  KEY_ITEMS: "mrtwelve_items",
  KEY_SALES: "mrtwelve_sales",

  read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      console.error("Could not read saved data", e);
      return fallback;
    }
  },
  write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error("Could not save data", e);
      alert("Saving failed — your browser storage may be full.");
    }
  },
  uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); },

  // ---- inventory ----
  getItems() { return MT.read(MT.KEY_ITEMS, []); },
  saveItem(item) {
    const items = MT.getItems();
    if (item.id) {
      const i = items.findIndex(x => x.id === item.id);
      if (i >= 0) items[i] = item; else items.push(item);
    } else {
      item.id = MT.uid();
      items.push(item);
    }
    MT.write(MT.KEY_ITEMS, items);
  },
  deleteItem(id) {
    MT.write(MT.KEY_ITEMS, MT.getItems().filter(x => x.id !== id));
  },
  findItem(id) { return MT.getItems().find(x => x.id === id) || null; },

  // ---- sales ----
  getSales() { return MT.read(MT.KEY_SALES, []); },
  saveSale(sale) {
    const sales = MT.getSales();
    if (sale.id) {
      const i = sales.findIndex(x => x.id === sale.id);
      if (i >= 0) sales[i] = sale; else sales.push(sale);
    } else {
      sale.id = MT.uid();
      sales.push(sale);
    }
    MT.write(MT.KEY_SALES, sales);
  },
  deleteSale(id) {
    MT.write(MT.KEY_SALES, MT.getSales().filter(x => x.id !== id));
  },

  /* Money maths for one sale.
     monthly = instalmentPrice / 12
     totalProfit = instalmentPrice - cashPrice
     monthlyProfit = totalProfit / 12
     balanceInstalments = 12 - received
     balanceAmount = balanceInstalments * monthly */
  calc(sale) {
    const monthly = Math.round(sale.instalmentPrice / 12);
    const totalProfit = sale.instalmentPrice - sale.cashPrice;
    const monthlyProfit = Math.round(totalProfit / 12);
    const received = Math.min(Math.max(sale.instalmentsReceived || 0, 0), 12);
    const balanceInstalments = 12 - received;
    const balanceAmount = balanceInstalments * monthly;
    return { monthly, totalProfit, monthlyProfit, received, balanceInstalments, balanceAmount };
  },

  formatMoney(n) { return "Rs " + Number(n || 0).toLocaleString("en-PK"); },

  toast(msg) {
    let t = document.querySelector(".toast");
    if (!t) {
      t = document.createElement("div");
      t.className = "toast";
      t.setAttribute("role", "status");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2600);
  }
};
function validateOrder({ price, quantity }) {
  return Number.isFinite(price) &&
    Number.isFinite(quantity) &&
    price > 0 &&
    quantity > 0;
}

module.exports = { validateOrder };

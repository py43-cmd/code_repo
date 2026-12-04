function calculateUniqueTotal(transactions) {
  const seen = new Set();
  let total = 0;

  for (const transaction of transactions) {
    if (seen.has(transaction.id)) {
      continue;
    }

    seen.add(transaction.id);
    total += transaction.amount;
  }

  return total;
}

module.exports = { calculateUniqueTotal };

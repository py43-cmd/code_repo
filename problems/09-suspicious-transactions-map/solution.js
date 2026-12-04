function inspectTransactions(transactions) {
  const amountsById = new Map();
  const suspicious = [];

  for (const transaction of transactions) {
    if (!amountsById.has(transaction.id)) {
      amountsById.set(transaction.id, transaction.amount);
      continue;
    }

    const previousAmount = amountsById.get(transaction.id);

    if (previousAmount !== transaction.amount) {
      suspicious.push({
        id: transaction.id,
        previousAmount,
        currentAmount: transaction.amount
      });
    }
  }

  return suspicious;
}

module.exports = { inspectTransactions };

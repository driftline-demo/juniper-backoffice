// Member credit balances (in-memory for now).
const balances = new Map();

function balance(memberId) {
  return balances.get(memberId) ?? 10;
}

function credit(memberId, amount) {
  balances.set(memberId, balance(memberId) + amount);
  return balance(memberId);
}

module.exports = { balance, credit };

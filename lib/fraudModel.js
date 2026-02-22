export function predictFraud(data) {
  const amount = Number(data.amount);
  const hour = Number(data.hour);

  let riskScore = 0;

  if (amount > 20000) riskScore += 40;
  if (hour < 5 || hour > 23) riskScore += 30;
  if (data.location === "International") riskScore += 20;
  if (data.device === "yes") riskScore += 20;

  return riskScore > 50 ? "Fraud" : "Safe";
}

export function predictBatch(rows) {
  return rows.map(row => ({
    ...row,
    result: predictFraud(row)
  }));
}
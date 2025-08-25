function simulateFinance({ income, expenses, debt, investment, extraPayment, years }) {
  let netWorth = 0;
  let debtRemaining = debt;
  let investmentValue = investment;
  const results = [];

  for (let year = 1; year <= years; year++) {
    const annualSavings = income - expenses;
    debtRemaining -= extraPayment;
    investmentValue *= 1.07; // Assume 7% annual return
    netWorth = annualSavings * year + investmentValue - Math.max(0, debtRemaining);

    results.push({
      year,
      netWorth: Math.round(netWorth),
      debtRemaining: Math.max(0, Math.round(debtRemaining)),
      investmentValue: Math.round(investmentValue)
    });
  }

  return results;
}

function runSimulation() {
  const income = parseFloat(document.getElementById('income').value);
  const expenses = parseFloat(document.getElementById('expenses').value);
  const debt = parseFloat(document.getElementById('debt').value);
  const investment = parseFloat(document.getElementById('investment').value);
  const extraPayment = parseFloat(document.getElementById('extraPayment').value);
  const years = parseInt(document.getElementById('years').value);

  const results = simulateFinance({ income, expenses, debt, investment, extraPayment, years });

  const labels = results.map(r => `Year ${r.year}`);
  const netWorthData = results.map(r => r.netWorth);
  const debtData = results.map(r => r.debtRemaining);
  const investmentData = results.map(r => r.investmentValue);

  const ctx = document.getElementById('financeChart').getContext('2d');
  if (window.financeChart) window.financeChart.destroy();

  window.financeChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Net Worth',
          data: netWorthData,
          borderColor: 'green',
          fill: false
        },
        {
          label: 'Debt Remaining',
          data: debtData,
          borderColor: 'red',
          fill: false
        },
        {
          label: 'Investment Value',
          data: investmentData,
          borderColor: 'blue',
          fill: false
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'top' },
        title: { display: true, text: 'Financial Projection Over Time' }
      }
    }
  });
}
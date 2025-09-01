document.addEventListener('DOMContentLoaded', () => {
  const loadTransactionsBtn = document.getElementById('loadTransactionsBtn');
  const transactionsTableBody = document.querySelector('#transactionsTable tbody');
  const statusDiv = document.getElementById('status');

  const updateStatus = (message, isError = false) => {
    statusDiv.textContent = message;
    statusDiv.className = isError ? 'status-error' : 'status-success';
  };

  const fetchTransactions = async () => {
    transactionsTableBody.innerHTML = ''; // Clear table on new request
    updateStatus('Loading transactions...', false);

    try {
      // This fetch request is made to our own server, which hosts this file.
      const response = await fetch('/api/transactions');
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status} - ${response.statusText}`);
      }
      const transactions = await response.json();
      displayTransactions(transactions);
      updateStatus('Transactions loaded successfully!', false);
    } catch (error) {
      console.error("Could not fetch transactions:", error);
      updateStatus(`Error: ${error.message}. Check the browser console and ensure the backend server is running.`, true);
      transactionsTableBody.innerHTML = `<tr><td colspan="5">Failed to load data.</td></tr>`;
    }
  };

  const displayTransactions = (transactions) => {
    transactionsTableBody.innerHTML = ''; // Clear existing rows

    if (transactions.length === 0) {
      transactionsTableBody.innerHTML = `<tr><td colspan="5">No transactions found.</td></tr>`;
      return;
    }

    transactions.forEach(tx => {
      const row = document.createElement('tr');
      const riskClass = tx.risk === 'high' ? 'high-risk' : 'low-risk';

      row.innerHTML = `
        <td>${tx.id}</td>
        <td>${tx.from}</td>
        <td>${tx.to}</td>
        <td>$${tx.amount.toLocaleString()}</td>
        <td class="${riskClass}">${tx.risk.charAt(0).toUpperCase() + tx.risk.slice(1)}</td>
      `;
      transactionsTableBody.appendChild(row);
    });
  };

  loadTransactionsBtn.addEventListener('click', fetchTransactions);
});
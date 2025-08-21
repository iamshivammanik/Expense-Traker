// Get Elements
const form = document.getElementById('transaction-form');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const typeInput = document.getElementById('type');
const transactionList = document.getElementById('transaction-list');

// Get Elements for totals
const totalIncomeEl = document.getElementById('total-income');
const totalExpenseEl = document.getElementById('total-expense');
const balanceEl = document.getElementById('balance');

// Load old data from localStorage
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

// Function to save data into localStorage
function saveTransactions() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Function to create transaction HTML list item
function addTransactionToList(transaction, index) {
  const li = document.createElement('li');
  li.classList.add(transaction.type === 'income' ? 'income' : 'expense');
  li.innerHTML = `
    ${transaction.description} 
    <span>${transaction.type === 'income' ? '+' : '-'}${parseFloat(transaction.amount).toFixed(2)} THB</span>
    <button class="delete-btn" onclick="deleteTransaction(${index})">Delete</button>
  `;
  transactionList.appendChild(li);
}

// Function to calculate totals
function updateSummary() {
  let income = 0;
  let expense = 0;

  transactions.forEach(t => {
    if (t.type === 'income') {
      income += parseFloat(t.amount);
    } else {
      expense += parseFloat(t.amount);
    }
  });

  const balance = income - expense;

  totalIncomeEl.textContent = income.toFixed(2) + ' THB';
  totalExpenseEl.textContent = expense.toFixed(2) + ' THB';
  balanceEl.textContent = balance.toFixed(2) + ' THB';
}

// Function to render all transactions
function renderTransactions() {
  transactionList.innerHTML = '';
  transactions.forEach((transaction, index) => {
    addTransactionToList(transaction, index);
  });
  updateSummary();
}

// Function to delete a transaction
function deleteTransaction(index) {
  if (confirm('Do you want to delete this transaction?')) {
    transactions.splice(index, 1); // remove from array
    saveTransactions();            // save updated list
    renderTransactions();          // re-render UI
  }
}

// When form is submitted
form.addEventListener('submit', function(event) {
  event.preventDefault();
  
  const description = descriptionInput.value.trim();
  const amount = amountInput.value.trim();
  const type = typeInput.value;

  if (description === '' || amount === '') {
    alert('Please fill in all fields');
    return;
  }

  const transaction = {
    description,
    amount,
    type
  };

  transactions.push(transaction);
  saveTransactions();
  renderTransactions();

  // Clear form
  descriptionInput.value = '';
  amountInput.value = '';
});

// Load data when page opens
renderTransactions();
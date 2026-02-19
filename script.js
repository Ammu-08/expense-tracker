// DOM Elements
const transactionForm = document.getElementById('transactionForm');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const transactionList = document.getElementById('transactionList');
const balanceElement = document.getElementById('balance');
const incomeElement = document.getElementById('income');
const expenseElement = document.getElementById('expense');

// Transactions array
let transactions = [];

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    renderTransactions();
    updateSummary();
});

// Form submit event
transactionForm.addEventListener('submit', addTransaction);

// Add new transaction
function addTransaction(e) {
    e.preventDefault();
    
    const description = descriptionInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const type = document.querySelector('input[name="type"]:checked').value;
    
    // Validate inputs
    if (description === '') {
        alert('Please enter a description');
        return;
    }
    
    if (isNaN(amount) || amount <= 0) {
        alert('Please enter a valid amount greater than 0');
        return;
    }
    
    // Create transaction object
    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type
    };
    
    // Add to transactions array
    transactions.push(transaction);
    
    // Update UI
    renderTransactions();
    updateSummary();
    
    // Reset form
    transactionForm.reset();
    descriptionInput.focus();
}

// Delete transaction
function deleteTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    renderTransactions();
    updateSummary();
}

// Render all transactions
function renderTransactions() {
    transactionList.innerHTML = '';
    
    if (transactions.length === 0) {
        transactionList.innerHTML = '<li class="empty-message">No transactions yet. Add your first transaction!</li>';
        return;
    }
    
    transactions.forEach(transaction => {
        const li = document.createElement('li');
        li.className = `transaction-item ${transaction.type}`;
        
        li.innerHTML = `
            <div class="transaction-details">
                <div class="transaction-description">${transaction.description}</div>
                <div class="transaction-type">${transaction.type}</div>
            </div>
            <div class="transaction-amount ${transaction.type}">
                ${transaction.type === 'income' ? '+' : '-'}₹${transaction.amount.toFixed(2)}
            </div>
            <button class="btn-delete" onclick="deleteTransaction(${transaction.id})">Delete</button>
        `;
        
        transactionList.appendChild(li);
    });
}

// Update balance, income, and expense summary
function updateSummary() {
    // Calculate total income
    const totalIncome = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    
    // Calculate total expenses
    const totalExpense = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
    
    // Calculate balance
    const balance = totalIncome - totalExpense;
    
    // Update UI
    balanceElement.textContent = `₹${balance.toFixed(2)}`;
    incomeElement.textContent = `₹${totalIncome.toFixed(2)}`;
    expenseElement.textContent = `₹${totalExpense.toFixed(2)}`;
}

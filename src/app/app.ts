import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpenseService, Transaction } from './services/expense.service';
import { Dashboard } from './components/dashboard/dashboard';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule, 
    Dashboard,
    FormsModule
  ],
  templateUrl: './app.html'
})
export class App {

  private expenseService = inject(ExpenseService);
  

  public authService = { logout: () => {}, currentUser: signal(null) }; 

  editingTransaction = signal<Transaction | null>(null);

  startEdit(transaction: Transaction) {
    this.editingTransaction.set({ ...transaction });
  }

  async saveUpdate() {
    const transaction = this.editingTransaction();
    if (transaction && transaction.id) {
      await this.expenseService.updateTransaction(transaction.id, transaction);
      this.cancelEdit();
    }
  }

  cancelEdit() {
    this.editingTransaction.set(null);
  }

  async test() {
    await this.expenseService.addTransaction({
      amount: 100,
      category: 'Food',
      date: new Date(),
      type: 'expense'
    });
    console.log('Added!');
  }

  async handleLogin() {
    console.log('Login bypassed');
  }
}
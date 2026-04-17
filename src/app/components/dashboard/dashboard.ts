import { Component, computed, inject, signal, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpenseService, Transaction } from '../../services/expense.service';
import Chart from 'chart.js/auto';
import { AfterViewInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatRadioModule } from '@angular/material/radio';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, 
    FormsModule,
     MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatRadioModule,
    MatTableModule,
    MatIconModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements AfterViewInit {

  private expenseService = inject(ExpenseService);
  searchTerm = signal('');
  
  displayedColumns: string[] = ['date', 'category', 'amount', 'type'];
  
  pieChart: any;
  barChart: any;

  transactions = this.expenseService.transactions;

  newTransaction: Partial<Transaction> = {
    type: 'expense', 
    date: new Date().toISOString().substring(0, 10),
  };

  categories = ['Food', 'Rent', 'Utilities', 'Travel', 'Entertainment', 'Salary', 'Groceries'];
  
  totalIncome = computed(() => 
    this.transactions().filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0)
  );

  totalExpense = computed(() => 
    this.transactions().filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0)
  );

  netBalance = computed(() => this.totalIncome() - this.totalExpense());

async onSubmit(form: any) { // Pass the form here
  if (this.newTransaction.amount !== undefined && this.newTransaction.category) {
    try {
      const transactionData: Transaction = {
        amount: this.newTransaction.amount,
        category: this.newTransaction.category,
        date: this.newTransaction.date || new Date().toISOString().split('T')[0],
        type: this.newTransaction.type as 'income' | 'expense',
        notes: this.newTransaction.notes || ''
      };

      await this.expenseService.addTransaction(transactionData);
      this.updateCharts();
      
      
      this.resetForm();
      form.resetForm(); // This clears the Angular validation state
    } catch (error) {
      console.error("Error:", error);
    }
  }
}
private resetForm() {
    this.newTransaction = {
      type: 'expense',
      date: new Date().toISOString().substring(0, 10),
      amount: undefined,
      category: '',
      notes: ''
    };
  }
  filteredTransactions = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const all = this.expenseService.transactions();
    
    if (!term) return all;

    return all.filter(t => 
      t.category.toLowerCase().includes(term) || 
      (t.notes && t.notes.toLowerCase().includes(term))
    );
  });
  updateSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }
  onDelete(id: string) {
    if (confirm('Are you sure you want to delete this?')) {
      this.expenseService.deleteTransaction(id);
      this.updateCharts();
    }
  }
  @Output() editRequested = new EventEmitter<Transaction>();
  onEdit(t: Transaction) {
    this.editRequested.emit(t);
  }
  monthlyBudget = signal(1000);

  totalExpenses = computed(() =>
  this.transactions()
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)
);
createCharts() {
  const transactions = this.transactions();


  const categoryMap: any = {};

  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    });

  const pieLabels = Object.keys(categoryMap);
  const pieData = Object.values(categoryMap);


  this.pieChart = new Chart('pieCanvas', {
    type: 'pie',
    data: {
      labels: pieLabels,
      datasets: [{
        data: pieData
      }]
    }
  });


  const income = this.totalIncome();
  const expense = this.totalExpense();


  this.barChart = new Chart('barCanvas', {
    type: 'bar',
    data: {
      labels: ['Income', 'Expense'],
      datasets: [{
        data: [income, expense]
      }]
    }
  });
}
ngAfterViewInit() {
  this.initCharts();
}
initCharts() {
  this.pieChart = new Chart('pieCanvas', {
    type: 'pie',
    data: {
      labels: [],
      datasets: [{
        data: []
      }]
    },
    options: {
      animation: false
    }
  });

  this.barChart = new Chart('barCanvas', {
    type: 'bar',
    data: {
      labels: ['Income', 'Expense'],
      datasets: [{
        data: [0, 0]
      }]
    },
    options: {
      animation: false
    }
  });

  this.updateCharts();
}
updateCharts() {
  const transactions = this.transactions();

  const categoryMap: any = {};

  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + t.amount;
    });

  const pieLabels = Object.keys(categoryMap);
  const pieData = Object.values(categoryMap);

  this.pieChart.data.labels = pieLabels;
  this.pieChart.data.datasets[0].data = pieData;

  const colors = [
    '#ff6384',
    '#36a2eb',
    '#ffcd56',
    '#4bc0c0',
    '#9966ff',
    '#ff9f40',
    '#2ecc71',
    '#e74c3c'
  ];

  this.pieChart.data.datasets[0].backgroundColor =
    pieData.map((_, i) => colors[i % colors.length]);

  this.pieChart.update();

  this.barChart.data.datasets[0].data = [
    this.totalIncome(),
    this.totalExpense()
  ];

  this.barChart.update();
}
refreshCharts() {
  this.updateCharts();
}

}


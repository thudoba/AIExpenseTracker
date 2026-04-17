import { Injectable, signal } from '@angular/core';
import { getFirestore, collection, addDoc, onSnapshot, query, doc, deleteDoc, updateDoc } from 'firebase/firestore';

export interface Transaction {
  id?: string;
  amount: number;
  category: string;
  date: any;
  type: 'income' | 'expense';
  notes?: string;
}

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private db = getFirestore(); 
  private collectionRef = collection(this.db, 'transactions');
  transactions = signal<Transaction[]>([]);

  constructor() {
    onSnapshot(query(this.collectionRef), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Transaction));
      this.transactions.set(data);
    });
  }

  async addTransaction(data: Transaction) {
    return await addDoc(this.collectionRef, { ...data, userId: 'guest-user' });
  }

  async deleteTransaction(id: string) {
    await deleteDoc(doc(this.db, 'transactions', id));
  }

  async updateTransaction(id: string, data: Partial<Transaction>) {
    await updateDoc(doc(this.db, 'transactions', id), data);
  }
}
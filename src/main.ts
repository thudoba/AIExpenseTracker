import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: "AIzaSyDqJZ3twrYEGKArxKqKbG4Wnobko2uGVf4",
  authDomain: "expense-tracker-9175a.firebaseapp.com",
  projectId: "expense-tracker-9175a",
  storageBucket: "expense-tracker-9175a.firebasestorage.app",
  messagingSenderId: "644639038060",
  appId: "1:644639038060:web:da109367e999ef52ab9649",
  measurementId: "G-6PW547FC1S"
};

initializeApp(firebaseConfig);

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
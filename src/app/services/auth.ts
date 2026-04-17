import { inject, Injectable, signal, NgZone } from '@angular/core';
import { Auth, user, signInWithPopup, GoogleAuthProvider, signOut, User } from '@angular/fire/auth';
import { Router } from '@angular/router';
import { signInWithRedirect, getRedirectResult } from 'firebase/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private firebaseAuth = inject(Auth);
  private router = inject(Router);
  //private zone = inject(NgZone);

  //private provider = new GoogleAuthProvider();

  currentUser = signal({
    uid: 'guest-123',
    displayName: 'Guest User'
  });
  
  constructor() {

  // user(this.firebaseAuth).subscribe((u) => {
  //   this.currentUser.set(u);
  // });


  getRedirectResult(this.firebaseAuth)
    .then((result) => {
      if (result) {
        console.log("Redirect login successful!", result.user);
        this.router.navigate(['/']);
      }
    })
    .catch((error) => {
      console.error("Error after redirect:", error.code, error.message);
    });
}

  async loginWithGoogle(): Promise<void> {
    // const provider = new GoogleAuthProvider();
    // provider.setCustomParameters({prompt: 'select_account'});

    // try {
    //   //const result = await signInWithPopup(this.firebaseAuth, provider);
    //   await signInWithRedirect(this.firebaseAuth, provider);
    //   //return result;
    // } catch (error: any) {
    //   console.error("Detailed Login failed:", error.code, error.message);
    // }
    return;
  }
  
  
  async logout() {
    // await signOut(this.firebaseAuth);
    // this.router.navigate(['/login']);
    return;
  }
}
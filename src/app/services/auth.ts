import { Injectable, signal } from '@angular/core';
@Injectable({providedIn:'root'})
export class AuthService{
 private readonly storageKey='bookstore-auth';
 readonly authState=signal(localStorage.getItem(this.storageKey)==='true');
 login(email:string,password:string){if(email.trim()&&password.trim().length>=4){localStorage.setItem(this.storageKey,'true');this.authState.set(true);return true}return false}
 register(name:string,email:string,password:string){if(name.trim().length>=2&&email.trim()&&password.trim().length>=6){localStorage.setItem(this.storageKey,'true');this.authState.set(true);return true}return false}
 logout(){localStorage.setItem(this.storageKey,'false');this.authState.set(false)}
 isAuthenticated(){return this.authState()}
}

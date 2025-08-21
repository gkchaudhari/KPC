import { inject, Injectable } from '@angular/core';
import { SignInPayload, SignUpPayload } from '../payload/user.payload';
import { HttpClient } from '@angular/common/http';
import { DEV_API_ENDPOINT } from '../env/env';

@Injectable({
  providedIn: 'root'
})
export class Auth {

   private httpClient = inject(HttpClient);

   signUp(signUpPayload: SignUpPayload){
   return this.httpClient.post(`${DEV_API_ENDPOINT}/auth/sign-up`, signUpPayload);
   }

   signIn(signInPayload: SignInPayload){
    return this.httpClient.post(`${DEV_API_ENDPOINT}/auth/sign-in`, signInPayload);
   }

   signOut(){
    //do something
   }
  
}

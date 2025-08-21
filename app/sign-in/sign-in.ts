import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../service/auth';
import { SignInPayload, SignUpPayload } from '../payload/user.payload';

@Component({
  selector: 'app-sign-in',
  imports: [ReactiveFormsModule],
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.scss'
})
export class SignIn {
 private router = inject(Router);
  private authService = inject(Auth);

  signInForm:FormGroup = new FormGroup({
    email: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required])
  })

  onSubmit(){
    console.log(this.signInForm.value)
    if(this.signInForm.invalid){
      return;
    }

    const payload = this.signInForm.value as SignInPayload;

    this.authService.signIn(payload).subscribe({
      next:(res)=>{
        if(!res){
          return;
        }
        console.log("signin successfully");
      },
      complete:()=>{
        this.router.navigate(['/dashboard']);
      },
      error:(error)=>{
        console.log(error);
      }
    })
    
  }
}

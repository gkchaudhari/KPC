import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../service/auth';
import { SignUpPayload } from '../payload/user.payload';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-sing-up',
  imports: [ReactiveFormsModule],
  templateUrl: './sing-up.html',
  styleUrl: './sing-up.scss'
})
export class SingUp {
  
  private router = inject(Router);
  private authService = inject(Auth);

  signUpForm:FormGroup = new FormGroup({
    name: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required])
  })

  onSubmit(){
    console.log(this.signUpForm.value)
    if(this.signUpForm.invalid){
      return;
    }

    const payload = this.signUpForm.value as SignUpPayload;

    this.authService.signUp(payload).subscribe({
      next:(res)=>{
        if(!res){
          return;
        }
        console.log("signup successfully");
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

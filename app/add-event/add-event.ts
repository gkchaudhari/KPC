import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-event',
  imports: [ReactiveFormsModule],
  templateUrl: './add-event.html',
  styleUrl: './add-event.scss'
})
export class AddEvent {
eventForm: FormGroup = new FormGroup({
    images: new FormControl('', [Validators.required]),
    title: new FormControl('', [Validators.required]),
    description: new FormControl('', [Validators.required])
  });


  onSubmitForm(){
    console.log(this.eventForm.value);
    
    if(this.eventForm.invalid){
      return;
    }
    
  }
}

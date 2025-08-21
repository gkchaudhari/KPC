import { Component, inject, input } from '@angular/core';
import { EventService } from '../event-service';

@Component({
  selector: 'app-list-event',
  imports: [],
  templateUrl: './list-event.html',
  styleUrl: './list-event.scss'
})
export class ListEvent {
    events : {image: string, title: string, description: string}[] = [];
    eventService = inject(EventService);
    
    ngOnInit(): void {
      this.events = (this.eventService.getAllEvent());
      
    }

}

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { DEV_API_ENDPOINT } from './env/env';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  httpClient = inject(HttpClient);

  // getAllEvent(){
  //   return this.httpClient.get(`${DEV_API_ENDPOINT}/event`);
  // }

  
  getAllEvent(){
    return [
      {image:'src/assets/images/IMG-20250725-WA0012.jpg',title: "Title",
        description: "aksdnfoiasdfosjdifoajsoifjasofjaoisdfjoisadjfioasdj"
      },
           {image:'src/assets/images/IMG-20250725-WA0012.jpg',title: "Title",
        description: "aksdnfoiasdfosjdifoajsoifjasofjaoisdfjoisadjfioasdj"
      }
      ,     {image:'src/assets/images/IMG-20250725-WA0012.jpg',title: "Title",
        description: "aksdnfoiasdfosjdifoajsoifjasofjaoisdfjoisadjfioasdj"
      }
    ];
  }
}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TowFAService {
  private apiUrl = 'http://localhost:3000/api/v1/2fa';

  constructor(private http: HttpClient) {}

  generate2FA(userId: string) {
    return this.http.get<any>(`${this.apiUrl}/generate/${userId}`);
  }

  verify2FA(userId: string, token: string) {
    return this.http.post<any>(`${this.apiUrl}/verify`, { userId, token });
  }

  validateLogin(userId: string, token: string) {
    return this.http.post<any>(`${this.apiUrl}/validate`, { userId, token });
  }
}

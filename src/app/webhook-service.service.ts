import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WebhookServiceService {

  http = inject(HttpClient);

  sendRow(row: any) {
    return this.http.post('http://localhost:3000/api/send-row', row);
  }
}

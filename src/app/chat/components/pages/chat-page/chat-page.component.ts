import { Component, inject } from '@angular/core';
import { SidebarComponent } from "../../elements/sidebar/sidebar.component";
import { CommonModule } from '@angular/common';
import { LoaderComponent } from "../../../../loader/loader.component";
import { WebhookServiceService } from '../../../../webhook-service.service';

@Component({
  selector: 'app-chat-page',
  imports: [CommonModule, LoaderComponent],
  templateUrl: './chat-page.component.html',
  styleUrl: './chat-page.component.css'
})
export class ChatPageComponent {

  stage: 'upload' | 'processing' | 'thinking' = 'upload';

  csvData: any[] = [];
  validationErrors: string[] = [];

  apiService = inject(WebhookServiceService);


  onFileSelected(event: any): void {
    const file = event.target.files[0];

    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        const csvContent = e.target.result;
        this.parseCsv(csvContent);
      };
      reader.readAsText(file);
    }
  }


  parseCsv(csvContent: string) {
    const lines = csvContent.split('\n').filter(line => line.trim() !== '');
    const headers = lines[0].split(',').map(h => h.trim());
    const data = [];

    for (let i = 1; i < lines.length; i++) {
      const currentLine = lines[i].split(',');
      if (currentLine.length === headers.length) {
        const row: any = {};
        for (let j = 0; j < headers.length; j++) {
          row[headers[j]] = currentLine[j]?.trim() || '';
        }
        data.push(row);
      }
    }
    this.csvData = data;
    this.stage = 'thinking';
    this.sendCsvRows();
  }


  async sendCsvRows() {
    for (let i = 0; i < this.csvData.length; i++) {
      const row = this.csvData[i];

      // Simulate sending a row (replace with real HTTP call)
      this.apiService.sendRow(row).subscribe();

      console.log(`Row ${i + 1} sent:`, row);

      // Wait 200ms before sending the next one
      await this.delay(300);
    }

    this.stage = 'processing';

  }

  delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }


}

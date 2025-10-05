import { Component } from '@angular/core';
import { SidebarComponent } from "../../elements/sidebar/sidebar.component";
import { CommonModule } from '@angular/common';
import { LoaderComponent } from "../../../../loader/loader.component";

@Component({
  selector: 'app-chat-page',
  imports: [CommonModule, LoaderComponent],
  templateUrl: './chat-page.component.html',
  styleUrl: './chat-page.component.css'
})
export class ChatPageComponent {

  stage: 'upload' | 'validate' | 'thinking' = 'validate';

  csvData: any[] = [];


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
    // manual parsing (for basic CSVs):
    const lines = csvContent.split('\n');
    const headers = lines[0].split(',');
    const data = [];

    for (let i = 1; i < lines.length; i++) {
      const currentLine = lines[i].split(',');
      if (currentLine.length === headers.length) {
        const row: any = {};
        for (let j = 0; j < headers.length; j++) {
          row[headers[j].trim()] = currentLine[j].trim();
        }
        data.push(row);
      }
    }
    this.csvData = data;
    console.log(this.csvData);
  }

}

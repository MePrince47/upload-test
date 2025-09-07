import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UploadListComponent } from './components/upload-list/upload-list';

@Component({
  selector: 'app-root',
  imports: [UploadListComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('front');
}

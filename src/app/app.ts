import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navabar } from "./navabar/navabar";
import { Footer } from "./footer/footer";
import { Service } from "./pages/service/service";
import { Exinterprolation } from "./exinterprolation/exinterprolation";

@Component({
  selector: 'app-root',
  imports: [Navabar, Footer, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angularproject');
}

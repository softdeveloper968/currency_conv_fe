import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
// import { NgClass } from "../../node_modules/@angular/common/common_module.d";

@Component({
  selector: 'app-root',
  standalone: true,
  // imports: [RouterOutlet, RouterLink, MatToolbarModule, MatButtonModule, MatIconModule, NgClass],
  imports: [RouterOutlet, RouterLink, MatToolbarModule, MatButtonModule, MatIconModule],

  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  dark = signal<boolean>(false);
  toggleDark() {
    this.dark.update(v => !v);
    document.documentElement.classList.toggle('dark', this.dark());
  }
}

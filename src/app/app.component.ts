import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavPageComponent } from "./components/shared/nav-page/nav-page.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavPageComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  tittle = 'Learn Angular';
}
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'nav-page',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './nav-page.component.html',
})
export class NavPageComponent {}

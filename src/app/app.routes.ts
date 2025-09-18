import { Routes } from '@angular/router';
import { HeroPageComponent } from './pages/hero/hero-page.component';
import { CounterPageComponent } from './pages/counter-page/counter-page.component';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { DragonballPageComponent } from './pages/dragonball/dragonball-page/dragonball-page.component';

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent
  },
  {
    path: 'hero',
    component: HeroPageComponent
  },
  {
    path: 'counter',
    component: CounterPageComponent
  },
  {
    path: 'dragonball',
    component: DragonballPageComponent
  }
];

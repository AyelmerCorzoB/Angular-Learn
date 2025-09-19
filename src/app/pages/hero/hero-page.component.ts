import { Component, signal, computed } from '@angular/core';
import { UpperCasePipe, NgFor, NgIf } from '@angular/common';

interface Hero {
  name: string;
  age: number;
}

@Component({
  selector: 'hero-page',
  templateUrl: './hero-page.component.html',
  imports: [UpperCasePipe, NgFor, NgIf],
  standalone: true,
})
export class HeroPageComponent {
  heroes = signal<Hero[]>([
    {
      name: 'Ironman',
      age: 45,
    },
    {
      name: 'Spiderman',
      age: 22,
    },
    {
      name: 'Hulk',
      age: 40,
    },
    {
      name: 'Thor',
      age: 1500,
    },
    {
      name: 'Black Widow',
      age: 35,
    },
    {
      name: 'Captain America',
      age: 100,
    },
    {
      name: 'Doctor Strange',
      age: 42,
    },
    {
      name: 'Black Panther',
      age: 39,
    },
    {
      name: 'Ant-Man',
      age: 38,
    },
  ]);

  selectedHero = signal<Hero | null>(null);

  heroDescription = computed(() => {
    const h = this.selectedHero();
    return h ? `${h.name} - ${h.age}` : '';
  });

  selectHero(hero: Hero) {
    this.selectedHero.set(hero);
  }

  reset() {
    this.selectedHero.set(null);
  }
}

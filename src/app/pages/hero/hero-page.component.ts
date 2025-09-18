import { Component, signal, computed } from '@angular/core';
import { UpperCasePipe, NgFor, NgIf } from '@angular/common';

interface Hero {
  name: string;
  age: number;
  image: string;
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
      image:
        'https://i.pinimg.com/736x/da/5a/33/da5a33cc06f4106bbf20e0c68d28eea6.jpg',
    },
    {
      name: 'Spiderman',
      age: 22,
      image:
        'https://i.pinimg.com/474x/06/00/e5/0600e58e0fea095bb7cd82f3e7e7a263.jpg',
    },
    {
      name: 'Hulk',
      age: 40,
      image:
        'https://i.pinimg.com/736x/bc/60/03/bc60032afd38550741c1c74d0562de2f.jpg',
    },
    {
      name: 'Thor',
      age: 1500,
      image:
        'https://i.pinimg.com/564x/51/a3/79/51a37965e2eb15ad28d85b905d96f24e.jpg',
    },
    {
      name: 'Black Widow',
      age: 35,
      image:
        'https://i.pinimg.com/736x/e9/1f/a7/e91fa769b8b415666c53acdc05a31a72.jpg',
    },
    {
      name: 'Captain America',
      age: 100,
      image:
        'https://i.pinimg.com/736x/13/8a/b1/138ab1588ee061065f626c726705a39b.jpg',
    },
    {
      name: 'Doctor Strange',
      age: 42,
      image:
        'https://storage.googleapis.com/hipcomic/p/8a40aadcca2bd35935b94b213ddf22e3-800.jpg',
    },
    {
      name: 'Black Panther',
      age: 39,
      image:
        'https://i.pinimg.com/736x/2b/22/0a/2b220ad838ecdc3056d2847726fae843.jpg',
    },
    {
      name: 'Ant-Man',age: 38,
      image: 'https://i.pinimg.com/564x/c6/3b/ca/c63bca921b6a5fae36c99958af5d547b.jpg',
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

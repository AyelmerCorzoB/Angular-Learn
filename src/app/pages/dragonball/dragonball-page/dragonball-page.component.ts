import { Component, signal, computed } from '@angular/core';
import { UpperCasePipe, NgFor, NgIf } from '@angular/common';

interface Hero {
  name: string;
  power: number;
  image: string;
}

@Component({
  selector: 'app-dragonball-page',
  imports: [UpperCasePipe, NgFor, NgIf],
  templateUrl: './dragonball-page.component.html',
})
export class DragonballPageComponent {
  heroes = signal<Hero[]>([
    {
      name: 'Son Goku',
      power: 40,
      image:
        'https://i.pinimg.com/564x/92/e2/81/92e281a5253d87fb20093e8a1197cbe1.jpg',
    },
    {
      name: 'Vegeta',
      power: 47,
      image:
        'https://i.pinimg.com/736x/3a/55/7a/3a557aa0f26b01ba904a123052fecb02.jpg',
    },
    {
      name: 'Piccolo',
      power: 58,
      image:
        'https://preview.redd.it/orange-piccolo-discussion-v0-2eawbv5unh6b1.jpg?width=1080&crop=smart&auto=webp&s=0aa0d56ad00f6f8ba490b0f1ea0896b346c773c0',
    },
    {
      name: 'Gohan',
      power: 38,
      image:
        'https://i.pinimg.com/736x/bb/f4/1a/bbf41a2e6dcfe17d3bd2671401d6fb33.jpg',
    },
    {
      name: 'Trunks',
      power: 24,
      image:
        'https://pm1.aminoapps.com/6523/d720af17f817d19f6cd7433236b7910fc9ceee3d_hq.jpg',
    },
    {
      name: 'Bulma',
      power: 47,
      image:
        'https://pm1.aminoapps.com/6332/3b6c6c434b2cb7e2c2a56a426b29402756ad899b_00.jpg',
    },
    {
      name: 'Freezer',
      power: 9999,
      image:
        'https://i.pinimg.com/736x/90/87/42/908742b733885fd04615e9d563c77223.jpg',
    },
    {
      name: 'Android 18',
      power: 27,
      image:
        'https://static.wikitide.net/greatcharacterswiki/8/86/Android18.png',
    },
    {
      name: 'Majin Buu',
      power: 1000,
      image:
        'https://e7.pngegg.com/pngimages/714/785/png-clipart-majin-buu-goku-trunks-vegeta-gotenks-majin-boo-dragon-ball-super-trunks-cartoon-thumbnail.png',
    },
  ]);

  selectedHero = signal<Hero | null>(null);

  newHeroName = signal<string>('');
  newHeroPower = signal<number | null>(null);
  newHeroImage = signal<string>('');

  heroDescription = computed(() => {
    const h = this.selectedHero();
    return h ? `${h.name} - ${h.power}` : '';
  });

  selectHero(hero: Hero) {
    this.selectedHero.set(hero);
  }

  reset() {
    this.selectedHero.set(null);
  }

  addHero() {
    if (!this.newHeroName() || !this.newHeroPower() || !this.newHeroImage()) {
      return;
    }

    const nuevoHeroe: Hero = {
      name: this.newHeroName(),
      power: this.newHeroPower()!,
      image: this.newHeroImage(),
    };

    this.heroes.update((prev) => [...prev, nuevoHeroe]);

    // limpiar formulario
    this.newHeroName.set('');
    this.newHeroPower.set(null);
    this.newHeroImage.set('');
  }
}
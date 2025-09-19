import { Component, signal } from '@angular/core';
import { CharacterListComponent } from '../../../components/dragonball/character-list/character-list.component';
import { CharacterAppComponent } from "../../../components/dragonball/character-add/character-add.component";

interface Character {
  id: number;
  name: string;
  power: number;
}

@Component({
  templateUrl: './dragonball-page.component.html',
  imports: [CharacterListComponent, CharacterAppComponent],
})
export class DragonballPageComponent {
  name = signal('Gohan');
  power = signal(100);

  characters = signal<Character[]>([
    { id: 1, name: 'Goku', power: 19500 },
    // { id: 2, name: 'Vegeta', power: 19001 },
    // { id: 3, name: 'Piccolo', power: 15000 },
    // { id: 4, name: 'Yamcha', power: 500 },
  ]);

  // powerClasses = computed(() => {
  //   return{
  //     'text-danger': true
  //   }
  // })
}
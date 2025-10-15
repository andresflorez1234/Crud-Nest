import axios from 'axios';
import type { PokeapiResponse, Move } from '../interfaces/pokeapi-response.interface';

//private, public, protected, readonly
//static

export class Pokemon {

    get imageUrl(): string {
        return `https://pokemon.com/${this.id}.jpg`;
    }

    public readonly id: number;
    public name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }

    scream() {
        console.log(`${ this.name.toUpperCase() }!!!`);
        this.speak
    }

    speak() {
        console.log(`${ this.name }, ${ this.name}`);
    }

    async getMoves(): Promise<Move[]> {
        //const moves = 10;
        const {data} = await axios.get<PokeapiResponse>('https://pokeapi.co/api/v2/pokemon/4');
        console.log(data.moves[0].move.name.toUpperCase());

        return data.moves;
    }

}

export const charmander = new Pokemon(4, 'Charmander');

charmander.getMoves();

//console.log(charmander.getMoves() );
//charmander.id = 10;
//charmander.name = "andres"
//charmander.scream();
//charmander.speak();
//console.log(charmander);
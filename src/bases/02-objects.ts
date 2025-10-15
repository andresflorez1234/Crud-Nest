//import { name } from './01-types';
export const pokemonIds = [ 1, 20, 30, 34, 66];

export interface Pokemon {
    id: number;
    name: string;
    age?: number;
}

export const bulbasur:Pokemon = {
    id: 1,
    name: 'Bulbasaur',
    age: 2
}

export const charmander: Pokemon = {
    id: 5,
    name: 'Charmander',
    age: 1
}

export const pokemons: Pokemon[] = [];

pokemons.push(charmander, bulbasur);

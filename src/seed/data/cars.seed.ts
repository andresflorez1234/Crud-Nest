import { v4 as uuid } from 'uuid';
import { Car } from '../../cars/entities/car.entity';


export const CARS_SEED: Car[] = [
    {
        id: uuid(),
        brand: 'Toyota',
        model: 'Land cruiser prado',
    },
    {
        id: uuid(),
        brand: 'Volvo',
        model: 'XC60',
    },
    {
        id: uuid(),
        brand: 'Mazda',
        model: 'CX50'
    },
    {
        id: uuid(),
        brand: 'Jeep',
        model: 'wrangler'
    }
]
import { v4 as uuid } from 'uuid';
import { Brand } from 'src/brands/entities/brand.entity';


export const BRAND_SEED: Brand[] = [
    {
        id: uuid(),
        name: 'Toyota',
        createdAt: new Date().getTime(),
        updatedAt: new Date().getTime(),
    },
    {
        id: uuid(),
        name: 'Volvo',
        createdAt: new Date().getTime(),
        updatedAt: new Date().getTime(),
    },
    {
        id: uuid(),
        name: 'Mazda',
        createdAt: new Date().getTime(),
        updatedAt: new Date().getTime(),
    },
    {
        id: uuid(),
        name: 'Jeep',
        createdAt: new Date().getTime(),
        updatedAt: new Date().getTime(),
    }
]
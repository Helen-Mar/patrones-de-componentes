import type { Product } from "../interfaces/interfaces";

const product = {
    id: '1',
    title: 'coffee mug',
    img: './coffee-mug.png'
}

const product2 = {
    id: '2',
    title: 'coffee mug - meme',
    img: './coffeemug2.png'
}

export const products: Product[] = [product, product2];
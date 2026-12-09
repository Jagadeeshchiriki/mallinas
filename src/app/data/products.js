import dark100Image from '../../../public/images/products/dark4-100.png';
import dark80Image from '../../../public/images/products/dark2-80.png';
import dark70Image from '../../../public/images/products/dark1-70.png';
import dark90Image from '../../../public/images/products/dark2-90.png';
import monkfruitImage from '../../../public/images/products/dark_monkfruit.png';
import darkCoffeeImage from '../../../public/images/products/dark_coffee.png';
import darkAlmondImage from '../../../public/images/products/dark_almonds.png';
import darkHazelnutImage from '../../../public/images/products/dark_hazelnuts.png';
import darkCashewnutImage from '../../../public/images/products/dark_cashewnuts.png';
import mangoImage from '../../../public/images/products/milk_mango.png';
import antioxidantImage from '../../../public/images/products/anti_oxidant.png';
import milkHazelnutImage from '../../../public/images/products/milk_hazelnuts.png';
import darkPralineImage from '../../../public/images/products/prallins1.png';
import milkPralineImage from '../../../public/images/products/taste-milk-praline.png';
import milkCoffeeImage from '../../../public/images/products/milk_coffee.png';
import milkAlmondImage from '../../../public/images/products/milk_almonds.png';
import milkCashewnutsImage from '../../../public/images/products/milk_cashewnuts.png';

export const PRODUCTS = [
  { id: 'dark-100', name: '100% Dark Chocolate', price: 'Rs. 200.00', priceVal: 200, image: dark100Image },
  { id: 'dark-90', name: '90% Dark Chocolate', price: 'Rs. 200.00', priceVal: 200, image: dark90Image },
  { id: 'dark-80', name: '80% Dark Chocolate', price: 'Rs. 200.00', priceVal: 200, image: dark80Image },
  { id: 'dark-70', name: '70% Dark Chocolate', price: 'Rs. 200.00', priceVal: 200, image: dark70Image },
  { id: 'dark-almond', name: '70% Dark Chocolate with Almonds', price: 'Rs. 200.00', priceVal: 200, image: darkAlmondImage },
  { id: 'dark-hazelnut', name: '70% Dark Chocolate with Hazelnuts', price: 'Rs. 200.00', priceVal: 200, image: darkHazelnutImage },
  { id: 'dark-cashewnut', name: '70% Dark Chocolate with Cashewnuts', price: 'Rs. 200.00', priceVal: 200, image: darkCashewnutImage },
  { id: 'monkfruit', name: '70% Dark Chocolate with Monk Fruit', price: 'Rs. 200.00', priceVal: 200, image: monkfruitImage },
  { id: 'dark-coffee', name: '70% Dark Chocolate with Coffee', price: 'Rs. 200.00', priceVal: 200, image: darkCoffeeImage },
  { id: 'mango', name: '50% Milk Chocolate with Mango', price: 'Rs. 200.00', priceVal: 200, image: mangoImage },
  { id: 'antioxidant', name: 'Anti-Oxidant Bar', price: 'Rs. 200.00', priceVal: 200, image: antioxidantImage },
  { id: 'milk-hazelnut', name: '50% Milk Chocolate with Hazelnuts', price: 'Rs. 200.00', priceVal: 200, image: milkHazelnutImage },
  { id: 'milk-coffee', name: '50% Milk Chocolate with Coffee', price: 'Rs. 200.00', priceVal: 200, image: milkCoffeeImage },
  { id: 'milk-almond', name: '50% Milk Chocolate with Almonds', price: 'Rs. 200.00', priceVal: 200, image: milkAlmondImage },
  { id: 'milk-cashewnuts', name: '50% Milk Chocolate with Cashewnuts', price: 'Rs. 200.00', priceVal: 200, image: milkCashewnutsImage },
  { id: 'dark-praline', name: 'Artisan Dark Praline', price: 'Rs. 40.00', priceVal: 40, image: darkPralineImage },
  { id: 'milk-praline', name: 'Silky Milk Praline', price: 'Rs. 40.00', priceVal: 40, image: milkPralineImage },
];

export function getProductById(productId) {
  return PRODUCTS.find((product) => product.id === productId);
}

export function getProductDescription(product) {
  const flavour = product.name.replace(/^(100%|90%|80%|70%|50%)\s*/i, '').toLowerCase();

  return `A carefully crafted ${flavour} made from cacao grown in the Godavari region. Slow processing preserves its natural character, creating a smooth texture and a balanced, lingering finish.`;
}

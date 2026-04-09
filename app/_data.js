export const products = [
  { id: '1', name: 'BURGER', price: 28, image: require('../assets/burger1.png'), isSale: false },
  { id: '2', name: 'PIZZA', price: 35, image: require('../assets/pizza2.png'), isSale: true, salePrice: 20 },
  { id: '3', name: 'FISH & CHIPS', price: 10, image: require('../assets/fish&chips.jpg'), isSale: false },
  { id: '4', name: 'ICE CREAM', price: 20, image: require('../assets/kem.jpg'), isSale: true, salePrice: 12 },
];

export const categories = [
  { id: 'c1', name: 'Pizza', image: require('../assets/pizza.png'), bg: '#2ecc71' },
  { id: 'c2', name: 'Burger', image: require('../assets/burger.png'), bg: '#f5f6fa' },
  { id: 'c3', name: 'Drink', image: require('../assets/drink.png'), bg: '#f5f6fa' },
  { id: 'c4', name: 'Rice', image: require('../assets/rice.png'), bg: '#f5f6fa' },
];
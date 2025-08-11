// src/data/mockFoodData.js

const mockFoodData = [
  {
    id: 'f1',
    name: 'Fried Rice',
    image: require('../assets/images/food/biryani.jpeg'), // Use require for dynamic imports
    description: 'A flavorful mixed rice dish.',
  },
  {
    id: 'f2',
    name: 'Chappathi',
    image: require('../assets/images/food/chappathi.jpeg'),
    description: '',
  },
  {
    id: 'f3',
    name: 'Noodles',
    image: require('../assets/images/food/noodles.jpeg'),
    description: 'Stir-fried noodles with vegetables.',
  },
  {
    id: 'f4',
    name: 'Appam',
    image: require('../assets/images/food/appam.jpeg'),
    description: 'Rice Appam.',
  },
  {
    id: 'f5',
    name: 'Soup',
    image: require('../assets/images/food/soup.jpeg'),
    description: 'Freshly made soup.',
  },
  {
    id: 'f6',
    name: 'Sadhya',
    image: require('../assets/images/food/Sadhya.jpeg'),
    description: 'Healthy and fresh Sadhya.',
  },
  {
    id: 'f7',
    name: 'Ice cream',
    image: require('../assets/images/food/Ice_cream.jpeg'),
    description: 'cold and comforting Ice cream.',
  },
  {
    id: 'f8',
    name: 'Gulab Jamun',
    image: require('../assets/images/food/Gulab_Jamun.jpeg'),
    description: 'warm Gulab Jamun.',
  },
];

export default mockFoodData;
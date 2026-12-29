const products = [
    { name: "Laptop", price: 50000, stock: 5, category: "Electronics" },
    { name: "Mouse", price: 500, stock: 0, category: "Accessories" },
    { name: "Keyboard", price: 1500, stock: 10, category: "Accessories" },
    { name: "Monitor", price: 12000, stock: 3, category: "Electronics" },
    { name: "Headphones", price: 2000, stock: 0, category: "Accessories" }
];

const productNames=products.map(product=>product.name);

const productStock=products.filter(product=>product.stock>0);

const inventoryValue=products.reduce((sum,product)=>{
  return sum+product.stock*product.price;
},0);

const firstProduct=products.find(product=>product.name);

const checkStock=products.some(product=>product.stock===0);

const checkEvery=products.every(product=>product.price>100);

const diplay=products.filter(product=>product.stock>0).map(product=>product.name);

console.log(productNames);
console.log(productStock);
console.log(inventoryValue);
console.log(firstProduct);
console.log(checkStock);
console.log(checkEvery);
console.log(diplay);

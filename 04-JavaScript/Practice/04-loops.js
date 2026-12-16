let totalStock = 0;
let inventoryValue = 0;
let outOfStock = 0;
let highestPrice = 0;
let mostExpensiveProduct = null;

for (const product of products) {

    const status = product.stock === 0
        ? "Out of stock"
        : `Stock: ${product.stock}`;

    console.log(
        `${product.name} | Rs.${product.price} | ${status}`
    );

    totalStock += product.stock;

    inventoryValue += product.price * product.stock;

    if (product.stock === 0) {
        outOfStock++;
    }

    if (mostExpensiveProduct === null ||
        product.price > highestPrice) {

        highestPrice = product.price;
        mostExpensiveProduct = product;
    }
}

console.log("----- Inventory Summary -----");

console.log(`Total Products: ${products.length}`);
console.log(`Total Stock: ${totalStock}`);
console.log(`Inventory Value: Rs.${inventoryValue}`);
console.log(`Out of Stock Products: ${outOfStock}`);

if (mostExpensiveProduct !== null) {
    console.log(`Most Expensive Product: ${mostExpensiveProduct.name}`);
    console.log(`Highest Price: Rs.${highestPrice}`);
} else {
    console.log("No products available");
}
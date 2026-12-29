const products = [
    { id: 1, name: "Laptop", price: 45000, stock: 5 },
    { id: 2, name: "Mouse", price: 500, stock: 10 },
    { id: 3, name: "Keyboard", price: 1500, stock: 8 },
    { id: 4, name: "Monitor", price: 12000, stock: 0 },
    { id: 5, name: "Headphones", price: 2000, stock: 6 }
];

const cart = [];

console.log("TASK 1: Understand the dataset");

console.log(products[0].name);
console.log(products.length + " products");

const outOfStock = products.find(product => product.stock === 0);
console.log("Out of stock: " + outOfStock.name);


console.log("\nTASK 2: Display all products");

for (let product of products) {
    console.log(product.name + " - Rs." + product.price);
}


console.log("\nTASK 3: Extract product names");

const names = products.map(product => product.name);
console.log(names);


console.log("\nTASK 4: Find affordable products");

const affordable = products.filter(product => product.price <= 2000);

affordable.forEach(product => {
    console.log(product.name + " - Rs." + product.price);
});


console.log("\nTASK 5: Search by product ID");

function findProduct(id) {
    return products.find(product => product.id === id);
}

console.log(findProduct(3));

const missing = findProduct(100);

if (missing === undefined) {
    console.log("Product not found");
}


console.log("\nTASK 6: Show products in stock");

const available = products.filter(product => product.stock > 0);

available.forEach(product => {
    console.log(product.name);
});


console.log("\nTASK 7: Use destructuring");

for (const { name, price } of products) {
    console.log(name + " - Rs." + price);
}

const [first, second] = products;

console.log("First two products: " + first.name + ", " + second.name);

console.log("\nTASK 8: Add products to the cart");

function addToCart(id) {
    const product = findProduct(id);

    if (product === undefined) {
        console.log("Product not found");
    } else if (product.stock <= 0) {
        console.log("Out of stock");
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price
        });

        product.stock--;
        console.log(product.name + " added to cart.");
    }
}

addToCart(2);
addToCart(3);
addToCart(4);
addToCart(100);


console.log("\nTASK 9: Display the cart");

cart.forEach(({ name, price }, index) => {
    console.log((index + 1) + ". " + name + " - Rs." + price);
});


console.log("\nTASK 10: Generate the bill");

function calculateTotal() {
    let total = 0;

    for (let item of cart) {
        total += item.price;
    }

    return total;
}

function generateBill() {
    let total = calculateTotal();
    let discount = total * 0.10;
    let finalTotal = total - discount;

    console.log("Subtotal: Rs." + total.toFixed(2));
    console.log("Discount (10%): Rs." + discount.toFixed(2));
    console.log("Final total: Rs." + finalTotal.toFixed(2));
}

generateBill();

console.log("\nTASK 11: push()");

let inventory = products.map(product => ({ ...product }));

inventory.push({
    id: 6,
    name: "Charger",
    price: 700,
    stock: 12
});

console.log(inventory.length + " products");
console.log("Last product: " + inventory[inventory.length - 1].name);


console.log("\nTASK 12: pop()");

inventory = products.map(product => ({ ...product }));

let removed = inventory.pop();

console.log(removed.name + " removed");
console.log(inventory.length + " products remain");


console.log("\nTASK 13: unshift()");

inventory = products.map(product => ({ ...product }));

inventory.unshift({
    id: 6,
    name: "Charger",
    price: 700,
    stock: 12
});

console.log("First product: " + inventory[0].name);
console.log(inventory.length + " products");


console.log("\nTASK 14: shift()");

inventory = products.map(product => ({ ...product }));

let firstRemoved = inventory.shift();

console.log(firstRemoved.name + " removed");
console.log(inventory.length + " products remain");


console.log("\nTASK 15: slice()");

inventory = products.map(product => ({ ...product }));

let selected = inventory.slice(0, 3);

selected.forEach(product => {
    console.log(product.name);
});

console.log("Original length: " + inventory.length);


console.log("\nTASK 16: splice()");

inventory = products.map(product => ({ ...product }));

let deleted = inventory.splice(2, 1);

console.log(deleted[0].name + " removed");
console.log(inventory.length + " products remain");


console.log("\nTASK 17: for...in");

inventory = products.map(product => ({ ...product }));

const mouse = inventory.find(product => product.name === "Mouse");

for (let key in mouse) {
    console.log(key + ": " + mouse[key]);
}


console.log("\nTASK 18: map()");

inventory = products.map(product => ({ ...product }));

const discountedProducts = inventory.map(product => ({
    ...product,
    price: product.price * 0.90
}));

const discountedMouse = discountedProducts.find(product => product.name === "Mouse");

console.log("Mouse: Rs." + discountedMouse.price);
console.log("Original price: Rs." + mouse.price);
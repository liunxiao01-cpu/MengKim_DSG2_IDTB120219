function getCartTotalAmount() {
    let total = 0;

    for(const item of SHOPPING_CART) {
        const product = PRODUCTS.find(p => p.id === item.id);

        if (product) {
            const subtotal = product.price * item.quantity;
            total = total += subtotal;
        }
    }
    return total;
}

function addProductToCart(productId, quantity) {
    const product = PRODUCTS.find(p => p.id === productId);

    if (!product) {
        return "Product not found!";
    }

    const cartItem = SHOPPING_CART.find(item => item.id === productId)

    if (cartItem) {
        cartItem.quantity += quantity;
    } else {
        SHOPPING_CART.push({id: productId, quantity: quantity});
    }

    return "Product added successfully!";
}

const PRODUCTS = [
  { id: 1, name: "Apple", price: 2.5 },
  { id: 2, name: "Banana", price: 1.5 },
  { id: 3, name: "Orange", price: 3 },
  { id: 4, name: "Rice", price: 1.5 },
  { id: 5, name: "Chocolate", price: 3 },
];

const SHOPPING_CART = [
  { id: 1, quantity: 2 },
  { id: 3, quantity: 1 },
];

console.log(getCartTotalAmount());
console.log(addProductToCart(1, 1));





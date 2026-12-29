const cart = [
    { name: "Keyboard", price: 1500, quantity: 2 },
    { name: "Mouse", price: 500, quantity: 1 },
    { name: "Headphones", price: 2000, quantity: 1 }
];

const gst = 18;

function calculateSubtotal(cart) {
    let totalPrice = 0;

    for (const product of cart) {
        totalPrice += product.price * product.quantity;
    }

    return totalPrice;
}

function calculateDiscount(subtotal) {
    if (subtotal >= 5000) {
        return subtotal * 0.10;
    } else if (subtotal >= 2000) {
        return subtotal * 0.05;
    }

    return 0;
}

const calculateGST = amount => (amount * gst) / 100;

const calculateDelivery = amount => amount >= 1000 ? 0 : 100;

function generateInvoice(cart) {

    if (cart.length === 0) {
        console.log("Cart is empty");
        return;
    }

    const subtotal = calculateSubtotal(cart);

    const discount = calculateDiscount(subtotal);

    const discountedAmount = subtotal - discount;

    const gstAmount = calculateGST(discountedAmount);

    const delivery = calculateDelivery(discountedAmount);

    const finalAmount = discountedAmount + gstAmount + delivery;

    console.log(`Subtotal: Rs.${subtotal}`);
    console.log(`Discount: Rs.${discount}`);
    console.log(`Discounted Amount: Rs.${discountedAmount}`);
    console.log(`GST: Rs.${gstAmount}`);
    console.log(`Delivery: Rs.${delivery}`);
    console.log(`Final Amount: Rs.${finalAmount}`);
}

generateInvoice(cart);
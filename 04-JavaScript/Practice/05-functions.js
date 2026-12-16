const cart = [
    { name: "Keyboard", price: 1500, quantity: 2 },
    { name: "Mouse", price: 500, quantity: 1 },
    { name: "Headphones", price: 2000, quantity: 1 }
];
const gst=18;
function calculateSubtoal(cart){
  let totalPrice=0;
  for(const product of cart){
    totalPrice+=product.price;
  }
  return totalPrice;
}

function calculateDiscount(subtotal){
  let discountPrice=0;
if(subtotal>=5000){
  discountPrice=(subtotal*10)/100;
}
else if(subtotal>=2000&& subtotal<5000){
discountPrice=(subtotal*5)/100;
}
else{
  discountPrice=0;
}
return subtotal+discountPrice;
}

function calculateGST(amount){
let gstPrice= (amount*gst)/100;
return amount+gstPrice;
}
function calculateDelivery(amount){
  if(amount>=1000){
    return 0;
  }else{
    return 100;
  }
}
let subtotal=calculateSubtoal(cart);
let discount=calculateDiscount(subtotal);
let gst1=calculateGST(discount);
let delivery=calculateDelivery(discount);
const final=gst1+delivery;
console.log(`final payable amount :Rs.${final}`);

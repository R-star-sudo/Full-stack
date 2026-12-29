const product = "Keyboard";
const price = "1500";
const quantity = "3";
const discount = 10;
const gst = 18;
let subtotal=price*quantity;
let discountPrice=(subtotal*discount)/100;
let discountAmount=subtotal-discountPrice;
let gstPrice=(discountAmount*gst)/100;
let final=discountAmount+gstPrice;
console.log(`Product: ${product}`);
console.log(`Quantity: ${quantity}`);
console.log(`Subtotal : Rs.${(subtotal)}`);
console.log(`Discount:Rs.${(discountPrice)}`);
console.log(`Discount Amount:Rs.${(discountAmount)}`);
console.log(`GST:Rs.${(gstPrice)}`);
console.log(`Final Amount: Rs.${(final)}`);
if(final>1000){
  console.log("Delivery Free");
}else{
  console.log("delivery not free");
}
// const delivery=final>=100 ? "Free" :"Paid";
// console.log(`Delivery: ${delivery}`);
// java script me int nhi number hote hai
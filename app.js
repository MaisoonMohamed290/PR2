
const products= [
    {id:1 , name:"Dior" , category:"Makeup" , price:10000 , quantity:2}, 
    {id:2 , name:"Chanel" , category:"Makeup" , price:5000 , quantity:1}, 
    {id:3 , name:"YSL" , category:"Bags" , price:15000 , quantity:2}, 
    {id:4 , name:"Alo" , category:"sport clothes" , price:20000 , quantity:5}, 
];

const getProductsByid =(id)=>{
return products.find(product=>product.id === id);
}; 
console.log(getProductsByid(3));


const getProductsBycategory=(category)=>{
return products.filter(product=>product.category===category);
};
console.log(getProductsBycategory('Makeup'));


function applyDiscount() {
  return products.map(function(product) {
    if (product.price > 20000) {
      return {
        id: product.id,
        name: product.name,
        category: product.category,
        price: product.price * 0.9,
        quantity: product.quantity
      };
    } else {
      return product;
    }
  });
}
console.log(applyDiscount(products));


function isStockAvailable(id,requiredQuantity){
const product= products.find(function(product){
return product.id===id; 
});
if(!product) return false;
return product.quantity>=requiredQuantity
}
console.log(isStockAvailable(1,5));


function calculateTotalValue() {
    let totalValue=0;
    products.forEach(product=>{
    totalValue+=product.price*product.quantity;
})
 return totalValue;
 };
console.log(calculateTotalValue(5000*2));




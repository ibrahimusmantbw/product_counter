
let priceInput = document.getElementById("enter_price");
let quantityInput = document.getElementById("enter_quantity");
let calculateButton = document.getElementById("calculate");
let result = document.getElementById("result");
calculateButton.addEventListener("click", function() {
         let price = Number(priceInput.value);
         let quantity = Number(quantityInput.value);
         let total = price + quantity;
         result.textContent = "Output: " + total;
});





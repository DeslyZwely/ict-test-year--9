function calculateTotal() {
  const burgerQty = parseInt(document.getElementById("burgerQty").value);
  const friesQty = parseInt(document.getElementById("friesQty").value);
  if (
    isNaN(burgerQty) || burgerQty <= 0 || !Number.isInteger(burgerQty) ||
    isNaN(friesQty) || friesQty <= 0 || !Number.isInteger(friesQty)
  ) 
  {
    alert("Please enter valid positive integer quantities for all items.");
    return;
  }
  const burgerPrice = 4.00;
  const friesPrice = 2.50;
  const subtotal = (burgerQty * burgerPrice) + (friesQty * friesPrice);
  const vat = subtotal * 0.05;
  const total = subtotal + vat;
  document.getElementById("subtotal").innerText = "Subtotal: $" + subtotal.toFixed(2);
  document.getElementById("vat").innerText = "VAT (5%): $" + vat.toFixed(2);
  document.getElementById("total").innerText = "Total: $" + total.toFixed(2);
  document.getElementById("resultsCard").style.display = "block";
}

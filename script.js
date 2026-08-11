document.addEventListener("DOMContentLoaded", function () {
    const orderForm = document.getElementById("orderForm");

    if (orderForm) {
        orderForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("fullName").value;
            const phone = document.getElementById("phone").value;
            const brand = document.getElementById("selectBrand").value;
            const size = document.getElementById("shoeSize").value;
            const address = document.getElementById("address").value;

            alert(`${name}\n${brand} ( ${size}). ${phone}\n: ${address}`);

            orderForm.reset();
        });
    }
});
function addToCart(productName) {
    alert(`"${productName}`);
    
    const selectBrand = document.getElementById("selectBrand");
    if (productName.includes("Nike")) selectBrand.value = "Nike";
    else if (productName.includes("Vans")) selectBrand.value = "Vans";
    else if (productName.includes("Hoka")) selectBrand.value = "Hoka";
    else if (productName.includes("New Balance")) selectBrand.value = "New Balance";

    document.querySelector(".order-form-container").scrollIntoView({ behavior: 'smooth' });
}
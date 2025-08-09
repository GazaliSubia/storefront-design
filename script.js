document.querySelectorAll(".plus-btn, .product button, .add-cart").forEach(btn => {
    btn.addEventListener("click", () => {
        alert("تمت إضافة المنتج إلى السلة!");
    });
});

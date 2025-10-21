document.addEventListener("DOMContentLoaded", function () {
    let cartItem = JSON.parse(localStorage.getItem('cartItem'));
    let cartItem1 = JSON.parse(localStorage.getItem('cartItem1'));
    let cartItem2 = JSON.parse(localStorage.getItem('cartItem2'));
    let cartItem3 = JSON.parse(localStorage.getItem('cartItem3'));
    let cartItem4 = JSON.parse(localStorage.getItem('cartItem4'));
    const cartItemsDiv = document.querySelector(".left");

    function showItems() {
        cartItemsDiv.innerHTML = "";

        let cartEmpty = true;
        if (cartItem && cartItem.quantity > 0) {
            cartEmpty = false;
            for (let i = 0; i < cartItem.quantity; i++) {
                cartItemsDiv.innerHTML += `<div>
                    <div class="buy">
                        <div class="product">
                            <img src="./product.png" alt="">
                        </div>
                        <div class="desc">
                            <h3>iPhone 13 Pertamax - The Ultimate Edition -<br>
                                Black - 128GB Storage 
                            </h3>
                            <h3>$1,300</h3>
                            <div class="tags">
                                <img src="./tag1.png" alt="">
                                <img src="./tag2.png" alt="">
                            </div>
                            <div class="btn">
                                <a href=""><button class="remove-btn">Remove</button></a>
                            </div>
                        </div>
                    </div>
                    <hr style="margin: 30px 0;">
                </div>`;
            }
        }

        if (cartItem1 && cartItem1.quantity > 0) {
            cartEmpty = false;
            for (let i = 0; i < cartItem1.quantity; i++) {
                cartItemsDiv.innerHTML += `<div>
                    <div class="buy">
                        <div class="product">
                            <img src="assets/Featured 2.png" alt="">
                        </div>
                        <div class="desc">
                            <h3>Airpods Pertamax
                            </h3>
                            <h3>$600</h3>
                            <div class="tags">
                                <img src="assets/AIRPODS.png" alt="">
                                <img src="assets/PERTAMAX.png" alt="">
                            </div>
                            <div class="btn">
                                <a href=""><button class="remove-btn1">Remove</button></a>
                            </div>
                        </div>
                    </div>
                    <hr style="margin: 30px 0;">
                </div>`;
            }
        }
        if (cartItem2 && cartItem2.quantity > 0) {
            cartEmpty = false;
            for (let i = 0; i < cartItem2.quantity; i++) {
                cartItemsDiv.innerHTML += `<div>
                    <div class="buy">
                        <div class="product">
                            <img src="assets/Featured 3.png" alt="">
                        </div>
                        <div class="desc">
                            <h3>Macbook 2017 Pertamax
                            </h3>
                            <h3>$5,300</h3>
                            <div class="tags">
                                <img src="assets/Macbook.png" alt="">
                                <img src="assets/PERTAMAX.png" alt="">
                            </div>
                            <div class="btn">
                                <a href=""><button class="remove-btn2">Remove</button></a>
                            </div>
                        </div>
                    </div>
                    <hr style="margin: 30px 0;">
                </div>`;
            }
        }
        if (cartItem3 && cartItem3.quantity > 0) {
            cartEmpty = false;
            for (let i = 0; i < cartItem3.quantity; i++) {
                cartItemsDiv.innerHTML += `<div>
                    <div class="buy">
                        <div class="product">
                            <img src="assets/New 1.png" alt="">
                        </div>
                        <div class="desc">
                            <h3>PC RTX 3070 Pertamax
                            </h3>
                            <h3>$800</h3>
                            <div class="tags">
                                <img src="assets/PC.png" alt="">
                                <img src="assets/PERTAMAX.png" alt="">
                            </div>
                            <div class="btn">
                                <a href=""><button class="remove-btn3">Remove</button></a>
                            </div>
                        </div>
                    </div>
                    <hr style="margin: 30px 0;">
                </div>`;
            }
        }
        if (cartItem4 && cartItem4.quantity > 0) {
            cartEmpty = false;
            for (let i = 0; i < cartItem4.quantity; i++) {
                cartItemsDiv.innerHTML += `<div>
                    <div class="buy">
                        <div class="product">
                            <img src="assets/New 2.png" alt="">
                        </div>
                        <div class="desc">
                            <h3>PS 5 Pertamax
                            </h3>
                            <h3>$700</h3>
                            <div class="tags">
                                <img src="assets/PS 5.png" alt="">
                                <img src="./tag2.png" alt="">
                            </div>
                            <div class="btn">
                                <a href=""><button class="remove-btn4">Remove</button></a>
                            </div>
                        </div>
                    </div>
                    <hr style="margin: 30px 0;">
                </div>`;
            }
        }

        if(cartEmpty === true){
            cartItemsDiv.innerHTML += `
            <div>
                <h3>Cart is empty</h3>
            </div>`;
        }
    }


    function showPrice() {
        const rightSum = document.querySelector(".right-sum");
        const totalDiv = document.querySelector(".total");


            let subtotal = 0;

            if (cartItem && cartItem.quantity > 0) {
                subtotal += 1300 * cartItem.quantity;
            }
            if (cartItem1 && cartItem1.quantity > 0) {
                subtotal += 600 * cartItem1.quantity;
            }
            if (cartItem2 && cartItem2.quantity > 0) {
                subtotal += 5300 * cartItem2.quantity;
            }
            if (cartItem3 && cartItem3.quantity > 0) {
                subtotal += 800 * cartItem3.quantity;
            }
            if (cartItem4 && cartItem4.quantity > 0) {
                subtotal += 700 * cartItem4.quantity;
            }

            var discount = subtotal / 5;
            var tax = (subtotal - discount) / 10;
            var total = subtotal - discount + tax;

            rightSum.innerHTML = `
            <div>
                <h3>$${subtotal}</h3>
                <h3>- $${discount}</h3>
                <h3>+ $${tax}</h3>
            </div>`;

            totalDiv.innerHTML = `
            <div>
                <h3>TOTAL:</h3>
                <h3>$${total}</h3>    
            </div>`;
        }

    cartItemsDiv.addEventListener("click", function (event) {
        if (event.target.classList.contains("remove-btn")) {
            cartItem.quantity--;
            if (cartItem.quantity === 0) {
                cartItem = null;
                localStorage.removeItem("cartItem");
            } else {
                localStorage.setItem("cartItem", JSON.stringify(cartItem));
            }
            showItems();
            showPrice();
        }
        if (event.target.classList.contains("remove-btn1")) {
            cartItem1.quantity--;
            if (cartItem1.quantity === 0) {
                cartItem1 = null;
                localStorage.removeItem("cartItem1");
            } else {
                localStorage.setItem("cartItem1", JSON.stringify(cartItem1));
            }
            showItems();
            showPrice();
        }
        if (event.target.classList.contains("remove-btn2")) {
            cartItem2.quantity--;
            if (cartItem2.quantity === 0) {
                cartItem2 = null;
                localStorage.removeItem("cartItem2");
            } else {
                localStorage.setItem("cartItem2", JSON.stringify(cartItem2));
            }
            showItems();
            showPrice();
        }
        if (event.target.classList.contains("remove-btn3")) {
            cartItem3.quantity--;
            if (cartItem3.quantity === 0) {
                cartItem3 = null;
                localStorage.removeItem("cartItem3");
            } else {
                localStorage.setItem("cartItem3", JSON.stringify(cartItem3));
            }
            showItems();
            showPrice();
        }
        if (event.target.classList.contains("remove-btn4")) {
            cartItem4.quantity--;
            if (cartItem4.quantity === 0) {
                cartItem4 = null;
                localStorage.removeItem("cartItem4");
            } else {
                localStorage.setItem("cartItem4", JSON.stringify(cartItem4));
            }
            showItems();
            showPrice();
        }
    });

    showItems();
    showPrice();
});

function showPopup() {
    document.getElementById("popupContainer").style.display = "flex";
}

function confirmPayment() {
    hidePopup();
}

function hidePopup() {
    document.getElementById("popupContainer").style.display = "none";
}

window.onload = function () {
    showPopup();
};

document.getElementById("checkoutForm").addEventListener("submit", function (event) {
    event.preventDefault();
});

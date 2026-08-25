const products = [

    {
        name: "Vitamin C Tablets",
        cat: "Medical",
        shop: "Sharma Medical Store",
        price: 120,
        old: 150,
        icon: "💊"
    },

    {
        name: "Premium Basmati Rice",
        cat: "Grocery",
        shop: "Fresh Basket",
        price: 450,
        old: 500,
        icon: "🍚"
    },

    {
        name: "Wireless Earbuds",
        cat: "Electronics",
        shop: "Digital World",
        price: 899,
        old: 1199,
        icon: "🎧"
    },

    {
        name: "Cotton Casual T-Shirt",
        cat: "Fashion",
        shop: "Fashion Point",
        price: 499,
        old: 699,
        icon: "👕"
    },

    {
        name: "Premium Notebook",
        cat: "Stationery",
        shop: "Student Store",
        price: 99,
        old: 120,
        icon: "📓"
    },

    {
        name: "Fresh Apples",
        cat: "Grocery",
        shop: "Fresh Basket",
        price: 160,
        old: 190,
        icon: "🍎"
    },

    {
        name: "Digital BP Monitor",
        cat: "Medical",
        shop: "Sharma Medical Store",
        price: 1299,
        old: 1499,
        icon: "🩺"
    },

    {
        name: "Smart Phone",
        cat: "Electronics",
        shop: "Digital World",
        price: 11999,
        old: 13999,
        icon: "📱"
    }

];


let cart = [];


/* DISPLAY PRODUCTS */

function renderProducts(list = products) {

    const grid =
        document.getElementById("productGrid");


    grid.innerHTML = list.length

        ? list.map((p, i) => `

            <article class="product">

                <div class="product-image">

                    ${p.icon}

                </div>


                <span class="tag">

                    ${p.cat}

                </span>


                <h3>

                    ${p.name}

                </h3>


                <p>

                    ${p.shop}

                </p>


                <div class="product-bottom">

                    <div>

                        <strong>

                            ₹${p.price}

                        </strong>

                        <del>

                            ₹${p.old}

                        </del>

                    </div>


                    <button
                        class="add"
                        onclick="addToCart(${i})">

                        + Add

                    </button>

                </div>

            </article>

        `).join("")

        : `

            <p style="color:#8792a3">

                No products found.

            </p>

        `;

}


renderProducts();



/* ADD TO CART */

function addToCart(i) {

    const product =
        products[i];


    const found =
        cart.find(
            x => x.name === product.name
        );


    if (found) {

        found.qty++;

    } else {

        cart.push({

            ...product,

            qty: 1

        });

    }


    updateCart();


    toast(
        product.name +
        " added to cart 🛒"
    );

}



/* UPDATE CART COUNT */

function updateCart() {

    document
        .getElementById("cartCount")
        .textContent =
        cart.reduce(
            (total, item) =>
                total + item.qty,
            0
        );

}



/* OPEN CART */

function openCart() {

    renderCart();

    document
        .getElementById("cartModal")
        .style.display = "grid";

}



/* CLOSE CART */

function closeCart() {

    document
        .getElementById("cartModal")
        .style.display = "none";

}



/* RENDER CART */

function renderCart() {

    const box =
        document.getElementById("cartItems");


    let total = 0;


    if (cart.length === 0) {

        box.innerHTML = `

            <p style="color:#8792a3">

                Your cart is empty.

            </p>

        `;

    } else {

        box.innerHTML = cart.map(

            (item, index) => {

                total +=
                    item.price *
                    item.qty;


                return `

                    <div class="cart-item">

                        <span>

                            <b>
                                ${item.name}
                            </b>

                            <br>

                            ₹${item.price}
                            ×
                            ${item.qty}

                        </span>


                        <span>

                            ₹${item.price * item.qty}

                            <button
                                onclick="removeItem(${index})">

                                ✕

                            </button>

                        </span>

                    </div>

                `;

            }

        ).join("");

    }


    document
        .getElementById("cartTotal")
        .textContent =
        "₹" + total;

}



/* REMOVE ITEM */

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

    renderCart();

}



/* CHECKOUT */

function checkout() {

    if (!cart.length) {

        alert(
            "Your cart is empty!"
        );

        return;

    }


    alert(
        "🎉 Demo order placed successfully!"
    );


    cart = [];


    updateCart();

    closeCart();

}



/* CATEGORY FILTER */

function filterProducts(category) {

    const filtered =
        products.filter(
            product =>
                product.cat === category
        );


    renderProducts(filtered);


    document
        .getElementById("products")
        .scrollIntoView({
            behavior: "smooth"
        });

}



/* SEARCH */

function searchProducts() {

    const query =
        document
            .getElementById("search")
            .value
            .toLowerCase();


    const filtered =
        products.filter(product =>

            (
                product.name +
                " " +
                product.cat +
                " " +
                product.shop

            )
            .toLowerCase()
            .includes(query)

        );


    renderProducts(filtered);

}



/* SHOPKEEPER POPUP */

function showSeller() {

    document
        .getElementById("sellerModal")
        .style.display = "grid";

}


function closeSeller() {

    document
        .getElementById("sellerModal")
        .style.display = "none";

}



/* TOP POPUP */

function closePopup() {

    document
        .getElementById("topPopup")
        .remove();

}



/* TOAST MESSAGE */

function toast(message) {

    const toast =
        document.createElement("div");


    toast.textContent =
        message;


    toast.style = `

        position:fixed;

        right:25px;

        bottom:25px;

        background:#69f48b;

        color:#06110a;

        padding:13px 18px;

        border-radius:12px;

        font-weight:800;

        z-index:2000;

        box-shadow:
        0 10px 30px #0008;

    `;


    document.body.appendChild(toast);


    setTimeout(() => {

        toast.remove();

    }, 1800);

}
function closePromo(){

    const popup =
        document.getElementById("promoPopup");

    popup.style.animation =
        "popupExit .5s ease forwards";

    setTimeout(() => {

        popup.remove();

    }, 500);

}
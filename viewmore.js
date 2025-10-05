document.addEventListener("DOMContentLoaded", () => {
    let products = JSON.parse(localStorage.getItem("products"));
    let productId = localStorage.getItem("productId");
    let productDetails = document.getElementById("productDetails");

    if (productId && products) {
        let selectedProduct = products.find((val) => {
            return val.id == productId;
        })

        if (selectedProduct) {

            let reviewsHTML = selectedProduct.reviews.map(review => {
                return `
                    <div class="review-card">
                        <p>${"⭐".repeat(review.rating)}</p>
                        <p id="cmnt">${review.comment}</p>
                        <p >By <strong id="rname">${review.reviewerName}</strong> on ${Date(review.date)}</p>
                    </div>
                    <hr>
                `;
            });

            productDetails.innerHTML = `
            <div id="main">
                <div id="sub">
                    <div id=img>
                    <img src="${selectedProduct.images[0]}"/>
                    </div>
                    <div id="data">
                        <h2>${selectedProduct.title}</h2>
                        <h4>Brand:</h4><p>${selectedProduct.brand}</p>
                        <h4>Category:</h4><p>${selectedProduct.category}</p>
                        <h4>Description:</h4><p>${selectedProduct.description}</p>
                        <strong><p>Price: &#8377;${Math.round(selectedProduct.price * 87)}</p></strong>

                        <button id="b1" >Back</button>
                        <button id="b2" >Add to Cart</button>
                    </div>
                </div>
                <div id="review">
                    <h2>Customer Reviews</h2>
                    <hr>
                    ${reviewsHTML}
                </div>
            </div>
            `
            document.getElementById("b1").addEventListener("click",()=>{
             window.location.href = "./home.html";

            })
            document.getElementById("b2").addEventListener("click",()=>{
                addtocart(selectedProduct);
            })
        }
        else {
            productDetails.innerHTML = "<p>No Record Found..!</p>"
        }
    } else {
        productDetails.innerHTML = "<p>No Record Found..!</p>"
    }
})


function addtocart(product) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart",JSON.stringify(cart));
    console.log(product);
    
    alert("Item added to cart Successfully")
}

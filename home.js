let products = [];

function fetchData() {
    fetch("https://dummyjson.com/products")
        .then((res) => res.json())
        .then((val) => {
            products = val.products;
            console.log(products);
            localStorage.setItem("products", JSON.stringify(products));
            fetchProduct(products);
        });
}

function fetchProduct(product) {
    let output = "";
    product.forEach((v) => {
        output += `
        <main id="main">
            <div class="prodImage">
                <img src="${v.images[0]}" />
            </div>
            <p class="title">${v.title}</p>
            <div class="rating">
                <span class="rating-box">
                    Rating: ${"⭐".repeat(Math.round(v.rating))}
                </span>
            </div>
            <div class="pricebox">
                <div class="price"><strong>Price: &#8377;${Math.round(v.price*87)}</strong></div>
                <div><button class="view" onclick="viewMore(${v.id})">View More</button></div>
            </div>
        </main>`;
    });
    document.getElementById("containerBox").innerHTML = output;
}

document.getElementById("searchProduct").addEventListener("input", function searchItem(e) {
    let searchTerm = e.target.value.toLowerCase();
    console.log(searchTerm);

    let filteredProduct = products.filter((val) => {
        return (
            val.title.toLowerCase().includes(searchTerm) ||
            val.category.toLowerCase().includes(searchTerm)
        );
    });
    fetchProduct(filteredProduct);
});


function viewMore(productId){
        localStorage.setItem("productId",productId);
        window.location.href="./viewmore.html";
}


fetchData();

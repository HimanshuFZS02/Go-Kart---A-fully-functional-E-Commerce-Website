document.addEventListener("DOMContentLoaded",()=>{
    displayCart();
})

function displayCart(){
    let cart=JSON.parse(localStorage.getItem("cart"))
    let cartContent=document.getElementById("cartContent");
    let totalPrice =document.getElementById("totalPrice");


    cartContent.innerHTML="";
    totalBill=0;
    if(cart.length==0){
        cartContent.innerHTML="<p>Your Cart is Empty start Shopping..!</p>"
        totalPrice.innerHTML=0;
        return;
    }

    cart.map((product,index)=>{

        totalBill +=product.price *87;

        let prodElement=document.createElement("div")
        prodElement.setAttribute("class","prod-info");
        prodElement.innerHTML=`
            <img src="${product.thumbnail}">
            <div id="detail">
            <h2>${product.title}</h2>
            <p><strong>Category: </strong>${product.category}</p>
            <p><strong>Price: </strong>&#8377;${Math.round(product.price*87)}</p>
            <button id="remove">Remove</button>
            </div>

        `

        let removeBtn = prodElement.querySelector("#remove");
        removeBtn.addEventListener("click", () => {
            cart.splice(index, 1);
            localStorage.setItem("cart", JSON.stringify(cart));
            displayCart();
        });

        cartContent.appendChild(prodElement);


        
    })

}
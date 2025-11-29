let cart=[]
let total=0


function addToCart(name,price){
cart.push({name,price})
 total+=price

updatecart()
}

function removeFromCart(index){

total-=cart[index].price
cart.splice(index,1)
updatecart()


}
function updatecart(){
    const list=document.getElementById("cart-list")
    list.innerHTML=""


    cart.forEach((item,index)=>{


const li=document.createElement("li")
li.textContent=`${item.name} - ${item.price}`

const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.onclick = () => removeFromCart(index); 
        li.appendChild(removeBtn); 

list.appendChild(li)




    })
    document.getElementById("total").textContent = total; 


}
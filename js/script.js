let products = [
   //0
    {
        name: "Classic Watch",
        price: 199.99,
        image: "img/w1.jpg", 
        description: "A timeless classic watch with leather strap.",
        modaladded: "classicWatchModal",
        downloadlink: "img/p1.docx"
    },
    //1
    {
        name: "Sport Watch",    
        price: 249.99,
        image: "img/w2.jpg",
        description: "Durable sport watch with water resistance.", 
        modaladded: "sportWatchModal" ,
        downloadlink: "img/p2.docx"
    },
    //2
    {
        name: "Digital Watch",
        price: 149.99,
        image: "img/w3.jpg",
        description: "Modern digital watch with multiple functions.",
        modaladded: "digitalWatchModal"
    }
    , {
        name: "Digital Watch",
        price: 149.99,
        image: "img/w3.jpg",
        description: "Modern digital watch with multiple functions.",
    },
     {
        name: "Digital Watch",
        price: 149.99,
        image: "img/w3.jpg",
        description: "Modern digital watch with multiple functions.",
    }
]  

for(let i=0; i<products.length; i++){
document.getElementById("data").innerHTML +=
`
  <div class="col-lg-4 col-md-6 col-12">
        
   
<div class="card" style="width: 18rem;">
  <img src="${products[i].image}" class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">${products[i].name}</h5>
    <p class="card-text">${products[i].description}</p>
    <p class="card-text">${products[i].price}</p>
  <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#${products[i].modaladded}">
 
Read More 
</button>
<a href="${products[i].downloadlink}" class="btn btn-success">Download</a>

  </div>
</div>

 </div>


`
}

const product = [
    {title: "Iphone 17",
    price:"$1100",
    rating : 4.9,
    thumbnail:"MGFH4.jpeg",
},
    {
        title:"Samsung Z fold",
        price:"$1200",
        rating: 5.0,
        thumbnail:"Screenshot 2026-04-25 at 5.16.34 PM.png",
    },
    {
        title:"Camera",
        price:"$1000",
        rating:4.6,
        thumbnail:"204462-image2_1.webp",

    }



]


// const newCard=document.createElement('div');
// newCard.className='card';
// newCard.innerHTML = `
//         <img
//                src="https://cloud-computing-lectures-likhilesh-abcdxyz.s3.ap-south-1.amazonaws.com/likhi-laptop.jpg" />
//            <div class="product-info">
//                <h4>${product.title}</h4>
//                <p>Price: ${product.price}</p>
//                <p>Rating: ${product.rating}⭐️</p>
//            </div>
// `;
// const root = document.getElementById('root');
// root.appendChild(newCard);

// const newCard2=document.createElement('div');
// newCard2.className='card';
// newCard.innerHTML = `
//         <img
//                src="./MGFH4.jpeg" />
//            <div class="product-info">
//                <h4>${product[0].title}</h4>
//                <p>Price: ${product[0].price}</p>
//                <p>Rating: ${product[0].rating}⭐️</p>
//            </div>`;
// root.appendChild(newCard2);

// const newCard3=document.createElement('div');
// newCard3.className='card';
// newCard3.innerHTML = `
//         <img
//                src="./Screenshot 2026-04-25 at 5.16.34 PM.png" />
//            <div class="product-info">
//                <h4>${product[1].title}</h4>
//                <p>Price: ${product[1].price}</p>
//                <p>Rating: ${product[1].rating}⭐️</p>
//            </div>`;
// root.appendChild(newCard3);

// const newCard4=document.createElement('div');
// newCard4.className='card';
// newCard4.innerHTML = `
//         <img
//                src="./204462-image2_1.webp" />
//            <div class="product-info">
//                <h4>${product[2].title}</h4>
//                <p>Price: ${product[2].price}</p>
//                <p>Rating: ${product[2].rating}⭐️</p>
//            </div>`;
// root.appendChild(newCard4);

function main(arr){
    for (let i = 0; i < arr.length; i++) {
       	const newCard = document.createElement("div");
       	newCard.className = "card";
       	newCard.innerHTML = `
       		<img src="${arr[i].thumbnail}" />
       		<div class="product-info">
           			<h4> ${arr[i].title} </h4>
          		 	<p>Price: ${arr[i].price} </p>
          		 	<p>Rating: ${arr[i].rating} ⭐️</p>
       		</div>
   		`;
       	const root = document.getElementById("root");
       	root.appendChild(newCard);
}
}
main(product);


 async function getData() {
    const URL = "https://dummyjson.com/products?select=title,price,rating,thumbnail";
    const response = await fetch(URL);
    const data = await response.json();
    console.log(data);
 
    main(data.products);
 }
 
 getData();

/*const main = document.getElementById('main');
const h1 = main.firstElementChild;
const section = h1.nextElementSibling;
const article = section.firstElementChild;
const h2 = article.firstElementChild;
const div = h2.nextElementSibling;
const products = div.children;
*/
const main = document.getElementById('main');
//const cart = main.firstElementChild.nextElementSibling.firstElementChild.nextElementSibling.lastElementChild.firstElementChild.nextElementSibling;

const cart = main.firstElementChild.nextElementSibling.firstElementChild.nextElementSibling.firstElementChild.nextElementSibling;

const product = Array.from(main.firstElementChild.nextElementSibling.firstElementChild.firstElementChild.nextElementSibling.children);

console.log(product);

product.forEach((product) =>{
    product.addEventListener('click', ()=>{




        const div = document.createElement('div');
        const productName = document.createElement('h6');
        const price = document.createElement('small');
        

        productName.innerText = product.firstElementChild.nextElementSibling.innerText;
        
        console.log(product.firstElementChild.nextElementSibling.innerText)

        div.classList.add('gap-5','bg-pink-200',',flex', 'justify-between', 'items-center', 'border-b', 'py-2', 'px-2', 'text-gray-700');
        div.append(productName);
        console.log(div);


        cart.append(div);



        div.classList.add('flex')
})
    })


console.log(product);
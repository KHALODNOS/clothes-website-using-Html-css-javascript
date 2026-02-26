let menu = document.querySelector('.header .hamo');
let searchFormBtn = document.querySelector('#search-btn');
let closeBtn = document.querySelector('#close-btn');

let menuBtn = document.querySelector('#menu-btn');
let searchForm = document.querySelector('.search-form');


searchFormBtn.onclick = () => {
    searchForm.classList.toggle('active');
}

menuBtn.onclick = () => {
    menu.classList.toggle('active');
}

closeBtn.onclick = () => {
    menu.classList.remove('active')
}

window.onscroll = () => {
    searchForm.classList.remove('active')
}

let mainImage = document.getElementById('main-image');
let smallImage = document.getElementsByClassName('small-img');



smallImage[0].onclick = function () {
    mainImage.src = smallImage[0].src;
} 
smallImage[1].onclick = function () {
    mainImage.src = smallImage[1].src;
} 
smallImage[2].onclick = function () {
    mainImage.src = smallImage[2].src;
} 
smallImage[3].onclick = function () {
    mainImage.src = smallImage[3].src;
} 

let p = 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Facere cupiditate et excepturi, debitis molestias voluptates nostrum tempore non quaerat, voluptatem voluptatibus eum dolores enim quae ut. Quas, architecto debitis. Neque sit maxime ratione nulla similique eaque sunt fuga quidem obcaecati, dolor repudiandae dolorum quas suscipit adipisci enim iste mollitia eius. Explicabo blanditiis, officiis quis ad itaque excepturi ea cum . Cupiditate, cum molestias ea, nulla sed minima maxime saepe dignissimos eveniet nesciunt provident soluta iste natus, aliquid libero sint consectetur neque!'

console.log(p.length)





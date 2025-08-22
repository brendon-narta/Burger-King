const burger = document.getElementById('burger')
const burger2 = document.getElementById('burger2')
const burger3 = document.getElementById('burger3')
const burger4 = document.getElementById('burger4')

let currentIndex = 0;
const images = document.querySelectorAll("#col2 img");

function showImage(index) {
    for (let i = 0; i < images.length; i++) {
        images[i].style.display = "none";
    }
    images[index].style.display = "block";
}

function previousImage() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }
    showImage(currentIndex);
}

function nextImage() {
    currentIndex++;
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    showImage(currentIndex);
}



// NDRRIM FAQESH
const home = document.getElementById('home')
const egjitha = document.getElementById('egjitha')

const offers = document.getElementById('offers')
const dy = document.getElementById('dy')

const delivery = document.getElementById('delivery')
const tre = document.getElementById('tre')

const locations = document.getElementById('locations')
const kater = document.getElementById('kater')


function br1() {
    egjitha.style.display = 'block'
    dy.style.display = 'none'
    tre.style.display = 'none'
    kater.style.display = 'none'

    home.style.textDecoration = 'underline';
    offers.style.textDecoration = 'none';
    delivery.style.textDecoration = 'none';
    locations.style.textDecoration = 'none';
}

function br2() {
    dy.style.display = 'block'
    egjitha.style.display = 'none'
    tre.style.display = 'none'
    kater.style.display = 'none'

    offers.style.textDecoration = 'underline';
    home.style.textDecoration = 'none';
    delivery.style.textDecoration = 'none';
    locations.style.textDecoration = 'none';
}

function br3() {
    tre.style.display = 'block'
    kater.style.display = 'none'
    dy.style.display = 'none'
    egjitha.style.display = 'none'

    delivery.style.textDecoration = 'underline';
    offers.style.textDecoration = 'none';
    home.style.textDecoration = 'none';
    locations.style.textDecoration = 'none';
}

function br4() {
  kater.style.display = 'block'
  tre.style.display = 'none'
  dy.style.display = 'none'
  egjitha.style.display = 'none'

  locations.style.textDecoration = 'underline';
  delivery.style.textDecoration = 'none';
  offers.style.textDecoration = 'none';
  home.style.textDecoration = 'none';
}


// Navbarrrr
function closeNavbarOnItemClick() {
    const navbarToggler = document.querySelector(".navbar-toggler");
    const navbarCollapse = document.querySelector(".navbar-collapse");
  
    const navLinks = document.querySelectorAll(".nav-link");
  
    const maxWidth = 988;
  
    function isMobile() {
      return window.innerWidth <= maxWidth;
    }
  
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (isMobile()) {
          navbarToggler.click();
        }
      });
    });
  }
  
  document.addEventListener("DOMContentLoaded", closeNavbarOnItemClick);
  


//   BUTONNN Order Now
function ordernow() {
   br3()
}


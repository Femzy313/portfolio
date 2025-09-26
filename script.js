const header = document.querySelector('nav');

window.addEventListener('scroll', function () {
  header.classList.toggle('sticky', this.window.scrollY > 100);
});
let btn1 = document.getElementsByClassName('btn1')
let menuBar = document.querySelector('.menubar');
let navLinks = document.querySelector('.link-container');

let whatsapp = document.querySelector('.social-media i:nth-child(1)')

console.log(btn1)
/*btn1.addEventListener('click', () =>{
  window.open("https://wa.me/+2348145582190", "_blank");
})*/
menuBar.addEventListener('click', () => {
  navLinks.classList.toggle('active');

  window.addEventListener('scroll', () => {
    navLinks.classList.remove('active');
  });
});

/*
whatsapp.addEventListener('click', ()=>{
  const phoneNumber = "2348145582190";
  const message = "Hello, I'm interested in your service!";
  const url = `https://wa.me/${phoneNumber}?${message}`;
  window.open(url, "-b")
})*/


function openwhatsapp() {
  const phoneNumber = "2348145582190";
  const url = `https:// wa.me/${phoneNumber}`
  window.open(url, "-blank")
}

function openfacebook () {
  const url = "";
  window.open(url, "-blank")
}
function openlinkedin () {
  const url = "";
  window.open(url, "-blank")
}
function opengmail () {
  const url = "atoyebipeter2002@gmail.com";
  window.open(url, "-blank")
}
const swiper = new Swiper('.swiper', {
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  breakpoints: {
    455: { slidesPerView: 1 },      
    768: { slidesPerView: 2 },    
    2650: { slidesPerView: 3 },   
  }
}); 

let name = document.getElementById('name');
let email = document.getElementById('email');
let login = document.getElementById('btnlogin')

window.onload = ()=>{
  name.innerHTML = localStorage.getItem('username') 
  email.innerHTML=localStorage.getItem('useremail')
  if (localStorage.getItem('username') && localStorage.getItem('useremail')) {
    login.classList.add('d-none')
  }else{
    login.classList.add('d-block')
    name.innerHTML='ضيف'
    email.innerHTML='غير معرف'
  }
}



function save(){
  localStorage.setItem('username',document.getElementById('username1').value);
  localStorage.setItem('useremail',document.getElementById('useremail').value);
  name.innerHTML = localStorage.getItem('username') 
  email.innerHTML=localStorage.getItem('useremail')
  login.classList.add('d-none')
}




let btn = document.getElementById('scroll');
window.onscroll = ()=>{
  if (scrollY >= 600) {
    btn.style.display='block';
  }else {
    btn.style.display='none';
  }
}
function scrollup(){
  scrollTo({top:0,behavior:'smooth'})
}


// form contactus
var form = document.getElementById("my-form");
  
  async function handleSubmit(event) {
    event.preventDefault();
    var status = document.getElementById("my-form-status");
    var data = new FormData(event.target);
    fetch(event.target.action, {
      method: form.method,
      body: data,
      headers: {
          'Accept': 'application/json'
      }
    }).then(response => {
      if (response.ok) {
        alert('تم الارسال بنجاح')
        form.reset()
      } else {
        response.json().then(data => {
          if (Object.hasOwn(data, 'errors')) {
            console.log(data["errors"].map(error => error["message"]).join(", "))
          } else {
            console.log( "Oops! There was a problem submitting your form")
          }
        })
      }
    }).catch(error => {
      console.log("Oops! There was a problem submitting your form")
    });
  }
  form.addEventListener("submit", handleSubmit)
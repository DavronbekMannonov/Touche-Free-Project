let headerContent2 = document.querySelector('.header__content2')

window.addEventListener('scroll', () => {
   if (scrollY < 10) {
      headerContent2.style.background = null
   }else{
      headerContent2.style.background = "rgb(75, 73, 73)"
     
   }
   
})

let About = document.querySelector('#about')
let Menu = document.querySelector('#menu')

  
window.addEventListener('scroll', () => {
   
   if (scrollY > 600 && scrollY < 1200) {
       About.style.color = 'rgb(44, 158, 9)'
       Menu.style.color = null
   }else if(scrollY < 1000){
      About.style.color = null
   }
   else if(scrollY > 1300){
      About.style.color = null
      Menu.style.color = 'rgb(44, 158, 9)'
   }

   
})


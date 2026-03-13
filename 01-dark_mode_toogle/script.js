const btn = document.getElementById('toggleBtn')
const heading= document.querySelector('h1')
btn.addEventListener('click', ()=> {
     document.body.classList.toggle("dark")

     if(document.body.classList.contains('dark')) {
        btn.textContent='Light Mode Toggle'
        heading.textContent='Dark Mode Enabled'
     } 
     else{ 
        btn.textContent='Dark Mode Toggle'
        heading.textContent='Light Mode Enabled'
     }
})
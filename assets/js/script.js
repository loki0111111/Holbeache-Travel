const openNav = document.getElementById('open-nav')
const closeNav = document.getElementById('close-nav')
const thirdNav = document.getElementById('third-nav')
const abta = document.getElementById('abta')
const year = document.getElementById('year')

openNav.addEventListener('click', () => {
    thirdNav.style.display = 'block'
    abta.style.display = 'none'
})

closeNav.addEventListener('click', () => {
    thirdNav.style.display = 'none'
    abta.style.display = 'block'
})

window.addEventListener('resize', () => {
    if (window.innerWidth > 600) {
        thirdNav.style.display = 'none';
    } 
});


const yearNow = new Date().getFullYear()
year.innerHTML = yearNow
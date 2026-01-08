window.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('nav');
    const header = document.querySelector('header');
    
    // On calcule la position où le menu doit devenir collant
    const stickyPos = nav.offsetTop;

    window.addEventListener('scroll', () => {
        // window.pageYOffset ou window.scrollY indique le défilement
        if (window.pageYOffset >= stickyPos) {
            nav.classList.add('is-sticky');
        } else {
            nav.classList.remove('is-sticky');
        }
    });
});
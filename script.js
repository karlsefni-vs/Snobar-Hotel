const navbar = document.getElementById('navbar')

// ===Accessibility Settings===

const openButton = document.getElementById('open-sidebar-button')

const media = window.matchMedia ( "(width < 1000px) ")

media.addEventListener( 'change', (e) => updateNavbar(e))

function updateNavbar (e) {
    const isMobile = e.matches

    if(isMobile) {
        navbar.setAttribute('inert', ' ')
    }
    else{
        //desktop device
          navbar.removeAttribute ('inert', ' ')
    }
}

// ===Navbar Mobile===

function openSidebar () {
    navbar.classList.add('show')
    openButton.setAttribute('aria-expanded', 'true')
    navbar.removeAttribute ('inert', ' ')
}

function closeSidebar () {
    navbar.classList.remove('show')
    openButton.setAttribute('aria-expanded', 'false')
    navbar.setAttribute('inert', ' ')
}

updateNavbar (media)

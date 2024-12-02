// header button, burger button and media menu on click

let headerButton = document.querySelector('.header_button');
let buttonBurger = document.querySelector('.button_burger');
let headerMenu = document.querySelector('.header_nav-media');
let fullBody = document.querySelector('body');
let headerMenuItem = document.querySelector('.header_media-item');
let overlay = document.querySelector('.media_overlay');

headerButton.addEventListener('click', function(){
    buttonBurger.classList.toggle('click');
    headerMenu.classList.toggle('click');
    fullBody.classList.toggle('click');
    overlay.classList.toggle('click');
});

// when clicking on any link (interactive or non-interactive) in the menu, the burger menu smoothly hides to the right, and the cross smoothly transforms into a burger icon if a user stays on the same page

headerMenu.querySelectorAll('.header_media-item').forEach(function (link) {
    link.addEventListener('click', function () {
        hideMenuBar ()
    });

    function hideMenuBar() {
        if (headerMenu.classList.contains('click')) {
            headerMenu.classList.remove('click');
            fullBody.classList.toggle('click');
        };
    };

});



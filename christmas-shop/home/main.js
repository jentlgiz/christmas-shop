// header button, burger button and media menu on click

let headerButton = document.querySelector('.header_button');
let buttonBurger = document.querySelector('.button_burger');
let headerMenu = document.querySelector('.header_nav-media');
let fullBody = document.querySelector('body');
let headerMenuItem = document.querySelector('.header_media-item');

headerButton.addEventListener('click', function(){
    buttonBurger.classList.toggle('click');
    headerMenu.classList.toggle('click');
    fullBody.classList.toggle('click');
});


// headerMenuItem.addEventListener('click', function() {
//     headerMenu.classList.remove('click');
// });

// media menu hiding scenario when clicking on any link (interactive or non-interactive)


// let headerMenuOpen = document.querySelector('.header_nav-media click');

// headerMenuOpen.querySelectorAll(headerMenuItem).forEach(function (link) {
//     link.addEventListener('click', function () {
//         hideMenuBar ()
//     });
// });

// function hideMenuBar() {
//             if (headerMenu.classList.contains('click')) {
//                 headerMenu.classList.remove('click')
//             };
//         };

// headerMenu.querySelectorAll('a').forEach(function (link) {
//     link.addEventListener('click', function() {
//         hideMenuBar ()
//     });
// });

// function hideMenuBar() {
//         if (headerMenuOpen.classList.contains('click')) {
//             headerMenuOpen.classList.remove('click')
//         };
//     };



// header button on click

document.querySelector('.header_button').addEventListener('click', function(){
    document.querySelector('.button_burger').classList.toggle('click');
    document.querySelector('.header_nav-media').classList.toggle('click');
    document.querySelector('body').classList.toggle('click');
});
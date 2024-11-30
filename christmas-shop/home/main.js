// header button burger on click

document.querySelector('.header_button').addEventListener('click', function(){
    document.querySelector('.burger_top').classList.toggle('click');
    document.querySelector('.burger_bottom').classList.toggle('click');
});
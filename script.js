const burger = document.querySelector('.burger');
const menu = document.querySelector('.header__nav');

burger.addEventListener('click', () => {
    menu.classList.toggle('active');
});

const swiper1 = new Swiper('.car-swiper', {
    slidesPerView: 1,
    allowTouchMove: false,
});

const swiper2 = new Swiper('.car-swiper-2', {
    slidesPerView: 1,
    allowTouchMove: false,
});

const colors1 = document.querySelectorAll('.car-card:first-child .color');

colors1.forEach(color => {

    color.addEventListener('click', () => {

        colors1.forEach(item => {
            item.classList.remove('color--active');
        });

        color.classList.add('color--active');

        swiper1.slideTo(color.dataset.index);

    });

});

const colors2 = document.querySelectorAll('.car-card:last-child .color');

colors2.forEach(color => {

    color.addEventListener('click', () => {

        colors2.forEach(item => {
            item.classList.remove('color--active');
        });

        color.classList.add('color--active');

        swiper2.slideTo(color.dataset.index);

    });

});

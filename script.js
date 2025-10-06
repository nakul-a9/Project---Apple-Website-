const mobileCarousel = document.querySelector('#mobileCarousel');
const carousel = new bootstrap.Carousel(mobileCarousel, {
  interval: 2500, // 2.5 sec me slide change
  ride: 'carousel'
});
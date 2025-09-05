const swiperIntance = document.querySelector('swiper-container');

/** Swiper buttons */
const prevBtn = document.querySelectorAll('[data-prev]');
const nextBtn = document.querySelectorAll('[data-next]');
prevBtn.forEach((el) => {
  el.addEventListener('click', () => {
    swiperIntance.swiper.slidePrev();
  });
});

nextBtn.forEach((el) => {
  el.addEventListener('click', () => {
    swiperIntance.swiper.slideNext();
  });
});

const clearClasses = () => {
  prevBtn.forEach((el) => {
    el.classList.remove('opacity-20');
  });
  nextBtn.forEach((el) => {
    el.classList.remove('opacity-20');
  });
};

function waitForSwiperInstance() {
  if (!swiperIntance.swiper) {
    requestAnimationFrame(waitForSwiperInstance);
    return;
  }
  if (swiperIntance.swiper.isBeginning) {
    prevBtn.forEach((el) => {
      el.classList.add('opacity-20');
    });
  }
  if (swiperIntance.swiper.isEnd) {
    nextBtn.forEach((el) => {
      el.classList.add('opacity-20');
    });
  }

  swiperIntance.swiper.on('slideChange', () => {
    clearClasses();
    if (swiperIntance.swiper.isBeginning) {
      prevBtn.forEach((el) => {
        el.classList.add('opacity-20');
      });
    }
    if (swiperIntance.swiper.isEnd) {
      nextBtn.forEach((el) => {
        el.classList.add('opacity-20');
      });
    }
  });
}

document.addEventListener('DOMContentLoaded', waitForSwiperInstance);

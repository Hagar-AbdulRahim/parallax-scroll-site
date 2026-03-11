let stars = document.getElementById('stars');
let moon = document.getElementById('moon');
let m3 = document.getElementById('mountain3');
let m4 = document.getElementById('mountains4');
let river = document.getElementById('river');
let boat = document.getElementById('boat');
let nouvil = document.querySelector('.novil');

window.onscroll = function () {
  let value = scrollY;

  stars.style.left = value + 'px';
  moon.style.top = value * 4 + 'px';
  m3.style.top = value * 2 + 'px';
  m4.style.top = value * 1.5 + 'px';
  river.style.top = value * 6 + 'px';

  boat.style.top = value + 'px';
  boat.style.left = value * 3 + 'px';

  nouvil.style.fontSize = value + 'px';

  if (scrollY >= 67) {
    nouvil.style.fontSize = '67px';
    nouvil.style.position = 'fixed';
    if (this.scrollY >= 404.5) {
      nouvil.style.display = 'none';
    } else nouvil.style.display = 'block';
  }
  if (scrollY > 116.5) {
    document.querySelector('.main').style.background =
      'linear-gradient(#376281,#10001f)';
  } else {
    document.querySelector('.main').style.background =
      'linear-gradient(#200016,#10001f)';
  }
};

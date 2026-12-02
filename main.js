'use strict';

const menuButton = document.getElementById('menu-button');
const mainMenu = document.getElementById('main-menu');

if (menuButton && mainMenu) {
  menuButton.addEventListener('click', function () {
    const isOpen = mainMenu.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
}

const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}

const carSelect = document.getElementById('car');
if (carSelect) {
  const selectedCar = new URLSearchParams(window.location.search).get('car');
  if (selectedCar) {
    carSelect.value = selectedCar;
  }
}

const bookingForm = document.getElementById('booking-form');
const formMessage = document.getElementById('form-message');
if (bookingForm && formMessage) {
  bookingForm.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!bookingForm.checkValidity()) {
      formMessage.textContent = 'Please fill in all required fields correctly.';
      formMessage.className = 'form-message error';
      bookingForm.reportValidity();
      return;
    }
    formMessage.textContent = 'Thank you. Your booking request is ready. This student form does not send data.';
    formMessage.className = 'form-message success';
  });
}

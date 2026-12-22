const addCar = document.querySelector('.add-car');
const dialog = document.querySelector('.vin-modal');
const dialogClose = document.querySelector('.vin-modal__close');

addCar.addEventListener('click', () => {
  dialog.showModal();
});

dialogClose.addEventListener('click', () => {
  dialog.close();
});
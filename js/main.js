const addCar = document.querySelector('.add-car');
const dialog = document.querySelector('.vin-modal');
const dialogClose = document.querySelector('.vin-modal__close');
const carList = document.querySelector('.car');

const carItem = document.createElement('ul')

addCar.addEventListener('click', () => {
  dialog.showModal();
});

dialogClose.addEventListener('click', () => {
  dialog.close();
});

const renderCars = () => {
  const carItem = document.createElement('li');
  carItem.className('car__item');
  const carCard = document.createElement('article');
  carCard.className('car__card');
  const carImg = document.createElement('img');
  carImg.className('car__img');
  const carMake = document.createElement('h3');
  const carYear = document.createElement('p');

  carCard.append(carImg, carMake, carYear);
  carItem.append(carCard);
  carList.append(carItem);
}

const addCar = document.querySelector(".add-car");
const dialog = document.querySelector(".vin-modal");
const dialogClose = document.querySelector(".vin-modal__close");
const carList = document.querySelector(".car");

const carItem = document.createElement("ul");

addCar.addEventListener("click", () => {
  dialog.showModal();
});

dialogClose.addEventListener("click", () => {
  dialog.close();
});

const cars = [
  {
    make: "BMW",
    model: "F20",
    year: 2019,
    image: "assets/images/f20_2019.jpg",
  },
  {
    make: "Audi",
    model: "A6",
    year: 2016,
    image: "assets/images/audi_a6.jpg",
  },
  {
    make: "BMW",
    model: "F20",
    year: 2016,
    image: "assets/images/f20_2016.jpg",
  },
  {
    make: "BMW",
    model: "F10",
    year: 2016,
    image: "assets/images/bmw_f10.jpg",
  },
  {
    make: "Honda",
    model: "Accord",
    year: 2019,
    image: "assets/images/honda_accord.jpg",
  },
];

const renderCars = (carsData) => {

  carsData.forEach(car => {
    const carItem = document.createElement("li");
    carItem.classList.add("car__item");
    const carCard = document.createElement("article");
    carCard.classList.add("car__card");
    const carImg = document.createElement("img");
    carImg.classList.add("car__img");
    const carTitle = document.createElement("h3");
    const carYear = document.createElement("p");

    carTitle.textContent = `${car.make} ${car.model}`;
    carYear.textContent = car.year;
    carImg.src = car.image;
    carImg.alt = `${car.make} ${car.model}`;
  
    carCard.append(carImg, carTitle, carYear);
    carItem.append(carCard);
    carList.append(carItem);
  });
};

renderCars(cars);

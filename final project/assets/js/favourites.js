document.getElementById("nav-logo").addEventListener("click", function(){
    window.location.href = "index.html";
  });
const favouritesContainer = document.querySelector(".car-cards");

const renderFavourites = () => {
  favouritesContainer.innerHTML = "";

  const carRentalData = JSON.parse(localStorage.getItem('carRentalData')) || { cars: [] };

  let likedCars = JSON.parse(localStorage.getItem('likedCars')) || [];
  likedCars = [...new Set(likedCars)]; 

  localStorage.setItem('likedCars', JSON.stringify(likedCars));

  if (likedCars.length === 0) {
    favouritesContainer.innerHTML = `
      <div class="no-favorites">
        <p>There are no liked cars. You can like cars from the home page !</p>
      </div>
    `;
    return;
  }

likedCars.forEach(carName => {
    const car = carRentalData.cars.find(c => c.name === carName); 
    if (car) {
      favouritesContainer.innerHTML += `
        <div class="car-card">
          <div class="card-top">
            <div class="card_text">
              <p class="car_name">${car.name}</p>
              <p class="sport">${car.type}</p>
            </div>
            <label class="heart liked">
              <input type="checkbox" onchange="removeFromFavorites('${car.name}')">
              <svg id="Layer_1" version="1.0" viewBox="0 0 24 24" xml:space="preserve" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><path d="M16.4,4C14.6,4,13,4.9,12,6.3C11,4.9,9.4,4,7.6,4C4.5,4,2,6.5,2,9.6C2,14,12,22,12,22s10-8,10-12.4C22,6.5,19.5,4,16.4,4z"></path></svg>
            </label>
          </div>
          <div class="car-photo">
            <img src="./assets/images/${car.image}" alt="${car.name}">
            <div class="white-blur"></div>
          </div>
          <div class="spesification">
            <div class="gasoline">
              <img src="./assets/images/Gasoline.svg" alt="">
              <p>${car.specifications.gasoline}</p>
            </div>
            <div class="car">
              <img src="./assets/images/Car.svg" alt="">
              <p>${car.specifications.transmission}</p>
            </div>
            <div class="capacity">
              <img src="./assets/images/capacity.svg" alt="">
              <p>${car.specifications.capacity}</p>
            </div>
          </div>
          <div class="price-button">
            <div class="price">
              <p><b>$${car.pricing.regularPrice}/</b>day</p>
              ${car.pricing.discountedPrice ? `<del>$${car.pricing.discountedPrice}</del>` : ''}
            </div>
            <button onclick="selectCar('${car.name}')">Rent Now</button>
          </div>
        </div>
      `;
    }
  });
};

function removeFromFavorites(carName) {
  let likedCars = JSON.parse(localStorage.getItem('likedCars')) || [];
  likedCars = likedCars.filter(name => name !== carName);
  localStorage.setItem('likedCars', JSON.stringify(likedCars));

  renderFavourites();
}

function selectCar(carName) {
  const carRentalData = JSON.parse(localStorage.getItem('carRentalData')) || { cars: [] };
  const selectedCar = carRentalData.cars.find(car => car.name === carName);

  if (selectedCar) {
    localStorage.setItem('selectedCar', JSON.stringify(selectedCar));
    window.location.href = 'renting.html'; 
  }
}

renderFavourites();


const settingsBtn = document.querySelector('.icon.settings');
const menuPopup = document.getElementById('menu-popup');

settingsBtn.addEventListener('click', () => {
  if (menuPopup.style.display === 'none' || menuPopup.style.display === '') {
    menuPopup.style.display = 'block';
  } else {
    menuPopup.style.display = 'none';
  }
});

document.addEventListener('click', (e) => {
  if (!settingsBtn.contains(e.target) && !menuPopup.contains(e.target)) {
    menuPopup.style.display = 'none';
  }
});

function showNotificationAlert() {
  alert("There are no notifications!");
}
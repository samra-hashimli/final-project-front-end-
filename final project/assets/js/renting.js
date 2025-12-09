document.getElementById("rent-btn").addEventListener("click", function(){
    window.location.href = "payment.html";
});

document.getElementById("nav-logo").addEventListener("click", function(){
    window.location.href = "index.html";
});


window.onload = function () {
    const selectedCar = JSON.parse(localStorage.getItem('selectedCar'));
  
    if (selectedCar) {
      const carNameElement = document.querySelector('.car-header h2');
      if (carNameElement) carNameElement.innerText = selectedCar.name;
      const priceElement = document.querySelector('.price-nissan p b');
      if (priceElement) priceElement.innerText = `$${selectedCar.pricing.regularPrice}/`;
      const delPriceElement = document.querySelector('.price-nissan del');
      if (delPriceElement) {
        if (selectedCar.pricing.discountedPrice) {
          delPriceElement.style.display = 'inline';
          delPriceElement.innerText = `$${selectedCar.pricing.discountedPrice}`;
        } else {
          delPriceElement.style.display = 'none';
        }
      }
  
      const descriptionElement = document.querySelector('.card-text p');
      if (descriptionElement) {
        let updatedText = descriptionElement.innerText;
        updatedText = updatedText.replace(/NISMO|nismo/gi, selectedCar.name.split(' ')[0].toUpperCase());
        updatedText = updatedText.replace(/Nissan|nissan/gi, selectedCar.name.split(' ')[0]);
  
        descriptionElement.innerText = updatedText;
      }
    }
  };
  

  const carRentalData = { 
    "cars": [ 
      { 
        "name": "Koenigsegg", 
        "type": "Sport", 
        "liked": true, 
        "image": "Koenigsegg.png", 
        "specifications": { 
          "gasoline": "90L", 
          "transmission": "Manual", 
          "capacity": "2 People" 
        }, 
        "pricing": { 
          "regularPrice": "99.00", 
          "discountedPrice": null 
        } 
      }, 
      { 
        "name": "Nissan GT-R", 
        "type": "Sport", 
        "liked": false, 
        "image": "Nissan GT-R.png", 
        "specifications": { 
          "gasoline": "80L", 
          "transmission": "Manual", 
          "capacity": "2 People" 
        }, 
        "pricing": { 
          "regularPrice": "80.00", 
          "discountedPrice": "100.00" 
        } 
      }, 
      { 
        "name": "Rolls-Royce", 
        "type": "Sport", 
        "liked": true, 
        "image": "Rolls-Royce.png", 
        "specifications": { 
          "gasoline": "70L", 
          "transmission": "Manual", 
          "capacity": "2 People" 
        }, 
        "pricing": { 
          "regularPrice": "96.00", 
          "discountedPrice": null 
        } 
      },
      { 
        "name": "All New Rush", 
        "type": "SUV", 
        "liked": false, 
        "image": "All New Rush.png", 
        "specifications": { 
          "gasoline": "70L", 
          "transmission": "Manual", 
          "capacity": "6 People" 
        }, 
        "pricing": { 
          "regularPrice": "72.00", 
          "discountedPrice": "80.00" 
        } 
      }, 
      { 
        "name": "CR-V", 
        "type": "SUV", 
        "liked": true, 
        "image": "CR-V.png", 
        "specifications": { 
          "gasoline": "80L", 
          "transmission": "Manual", 
          "capacity": "6 People" 
        }, 
        "pricing": { 
          "regularPrice": "80.00", 
          "discountedPrice": null 
        } 
      }, 
      { 
        "name": "All New Terios", 
        "type": "SUV", 
        "liked": false, 
        "image": "All New Terios.png", 
        "specifications": { 
          "gasoline": "90L", 
          "transmission": "Manual", 
          "capacity": "6 People" 
        }, 
        "pricing": { 
          "regularPrice": "74.00", 
          "discountedPrice": null 
        } 
      },
      
    ]
  };

  let carsContainer = document.querySelector(".car-cards")


const renderCars = (cars) => {
    if (carsContainer) {
        carsContainer.innerHTML = ""; 
        cars.forEach((car) => {
            const likeIcon = car.liked ? './assets/images/Like.svg' : './assets/images/Unlike.svg'; 
            carsContainer.innerHTML += `
                <div class="car-card">
                    <div class="card-top">
                        <div class="card_text">
                            <p class="car_name">${car.name}</p>
                            <p class="sport">${car.type}</p>
                        </div>
                    <label class="heart unliked">
                        <input type="checkbox">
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
        });
    }
};

renderCars(carRentalData.cars);

const filter = document.querySelector(".filter-part");

filter.querySelectorAll("input").forEach((inp) => {
  inp.addEventListener("change", (e) => {
    console.log(e.target.checked);
    if (e.target.checked) {
      const newCars = carRentalData.cars.filter((car) =>
        car.type.toLowerCase() === e.target.id.toLowerCase()
      );
      console.log(newCars);
      renderCars(newCars);
    } else {
      renderCars(carRentalData.cars);
    }
  });
});
const allFilterInputs = document.querySelectorAll(".filter-part input");

allFilterInputs.forEach((input) => {
  input.addEventListener("change", () => {
    const typeCheckboxes = document.querySelectorAll(".filter-part:nth-child(1) input:checked");
    const selectedTypes = Array.from(typeCheckboxes).map((checkbox) => checkbox.id);

    const capacityCheckboxes = document.querySelectorAll(".filter-part:nth-child(2) input:checked");
    const selectedCapacities = Array.from(capacityCheckboxes).map((checkbox) => checkbox.id);

    const filteredCars = carRentalData.cars.filter((car) => {
      let matchesType;
      if (selectedTypes.length > 0) {
        matchesType = selectedTypes.includes(car.type);
      }else {
        matchesType = true;
      }

      let matchesCapacity;
      if (selectedCapacities.length > 0) {
        matchesCapacity = selectedCapacities.some((cap) => {
          const capacityNumber = cap.toLowerCase().split(" ")[0];
          return car.specifications.capacity.toLowerCase().includes(capacityNumber);
        });
      }else {
        matchesCapacity = true;
      }

      return matchesType && matchesCapacity;
    });

    renderCars(filteredCars);
  });
});


function changeBanner(el) {
  const mainImg = document.getElementById("main-banner-img");
  mainImg.src = el.src;
  const text = document.getElementById("banner-text");
  if (el.src.includes("banner-nissan.svg")) {
    text.style.display = "block";
  }else {
    text.style.display = "none";
  }

  document.querySelectorAll(".banner-other-pics img").forEach(img => {
    img.classList.remove("selected");
  });
  el.classList.add("selected");
}



function selectCar(carName) {
  const selectedCar = carRentalData.cars.find(car => car.name === carName);

  if (selectedCar) {
    localStorage.setItem('selectedCar', JSON.stringify(selectedCar));
    window.location.href = 'payment.html'; 
  }
}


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
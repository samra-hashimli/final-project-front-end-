document.getElementById("nav-logo").addEventListener("click", function(){
  window.location.href = "index.html";
});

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
    { 
      "name": "MG ZX Exclusice", 
      "type": "Hatchback", 
      "liked": true, 
      "image": "MG ZX Exclusice.png", 
      "specifications": { 
        "gasoline": "70L", 
        "transmission": "Manual", 
        "capacity": "4 People" 
      }, 
      "pricing": { 
        "regularPrice": "76.00", 
        "discountedPrice": "80.00" 
      } 
    },
    { 
      "name": "MG ZX Excite", 
      "type": "Hatchback", 
      "liked": true, 
      "image": "Nissan GT-R.png",
      "specifications": { 
        "gasoline": "90L", 
        "transmission": "Manual", 
        "capacity": "4 People" 
      }, 
      "pricing": { 
        "regularPrice": "74.00", 
        "discountedPrice": null 
      } 
    },
    { 
      "name": "Volkswagen Golf", 
      "type": "Hatchback", 
      "liked": false, 
      "image": "Koenigsegg.png",
      "specifications": { 
        "gasoline": "60L", 
        "transmission": "Automatic", 
        "capacity": "8 People" 
      }, 
      "pricing": { 
        "regularPrice": "68.00", 
        "discountedPrice": "72.00" 
      } 
    },
    { 
      "name": "Toyota Sienna", 
      "type": "MPV", 
      "liked": true, 
      "image": "CR-V.png",
      "specifications": { 
        "gasoline": "75L", 
        "transmission": "Automatic", 
        "capacity": "8 People" 
      }, 
      "pricing": { 
        "regularPrice": "85.00", 
        "discountedPrice": null 
      } 
    },
    { 
      "name": "Honda Odyssey", 
      "type": "MPV", 
      "liked": false, 
      "image": "All New Rush.png",
      "specifications": { 
        "gasoline": "78L", 
        "transmission": "Automatic", 
        "capacity": "8 People" 
      }, 
      "pricing": { 
        "regularPrice": "88.00", 
        "discountedPrice": "92.00" 
      } 
    },
    { 
      "name": "Kia Carnival", 
      "type": "MPV", 
      "liked": true, 
      "image": "Rolls-Royce.png",
      "specifications": { 
        "gasoline": "80L", 
        "transmission": "Automatic", 
        "capacity": "2 People" 
      }, 
      "pricing": { 
        "regularPrice": "82.00", 
        "discountedPrice": null 
      } 
    },
    { 
      "name": "Toyota Camry", 
      "type": "Sedan", 
      "liked": true, 
      "image": "New MG ZS.png",
      "specifications": { 
        "gasoline": "65L", 
        "transmission": "Automatic", 
        "capacity": "4 People" 
      }, 
      "pricing": { 
        "regularPrice": "70.00", 
        "discountedPrice": null 
      } 
    },
    { 
      "name": "Honda Accord", 
      "type": "Sedan", 
      "liked": false, 
      "image": "All New Terios.png",
      "specifications": { 
        "gasoline": "60L", 
        "transmission": "Automatic", 
        "capacity": "8 People" 
      }, 
      "pricing": { 
        "regularPrice": "72.00", 
        "discountedPrice": "76.00" 
      } 
    },
    { 
      "name": "Mercedes-Benz", 
      "type": "Sedan", 
      "liked": true, 
      "image": "MG ZX Exclusice.png",
      "specifications": { 
        "gasoline": "70L", 
        "transmission": "Automatic", 
        "capacity": "2 People" 
      }, 
      "pricing": { 
        "regularPrice": "95.00", 
        "discountedPrice": null 
      } 
    },
    { 
      "name": "BMW M4", 
      "type": "Coupe", 
      "liked": true, 
      "image": "Koenigsegg.png", 
      "specifications": { 
        "gasoline": "60L", 
        "transmission": "Automatic", 
        "capacity": "4 People" 
      }, 
      "pricing": { 
        "regularPrice": "90.00", 
        "discountedPrice": null 
      } 
    },
    { 
      "name": "Audi RS5", 
      "type": "Coupe", 
      "liked": false, 
      "image": "Nissan GT-R.png", 
      "specifications": { 
        "gasoline": "65L", 
        "transmission": "Automatic", 
        "capacity": "4 People" 
      }, 
      "pricing": { 
        "regularPrice": "88.00", 
        "discountedPrice": "92.00" 
      } 
    },
    { 
      "name": "Mercedes-AMG", 
      "type": "Coupe", 
      "liked": true, 
      "image": "CR-V.png", 
      "specifications": { 
        "gasoline": "70L", 
        "transmission": "Automatic", 
        "capacity": "4   People" 
      }, 
      "pricing": { 
        "regularPrice": "94.00", 
        "discountedPrice": null 
      } 
    }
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
    }else {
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

function selectCar(carName) {
  const selectedCar = carRentalData.cars.find(car => car.name === carName);

  if (selectedCar) {
    localStorage.setItem('selectedCar', JSON.stringify(selectedCar));
    window.location.href = 'renting.html'; 
  }
}


let pickCards = document.querySelectorAll('.pick-cards .card');

pickCards.forEach(card => {
  let locationPart = card.querySelector('.location-part');
  let datePart = card.querySelector('.date-part');
  let timePart = card.querySelector('.time-part');

  createDropdown(locationPart, ['Baku', 'Ganja', 'Sumqayit', 'Lankaran', 'Shaki']);
  createDropdown(datePart, ['2025/05/3', '2025/05/4', '2025/05/5', '2025/05/6']);
  createDropdown(timePart, ['06:00', '10:00', '14:00', '18:00', '20:00']);
});

function createDropdown(part, items) {

  let dropdown = document.createElement('div');
  dropdown.classList.add('dropdown');
  dropdown.style.display = 'none';
  dropdown.style.position = 'absolute';
  dropdown.style.background = '#fff';
  dropdown.style.border = '1px solid #ddd';
  dropdown.style.borderRadius = '8px';
  dropdown.style.marginTop = '8px';
  dropdown.style.zIndex = '1000';
  dropdown.style.minWidth = '150px';
  dropdown.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)';
  dropdown.style.transition = 'all 0.3s ease';
  dropdown.style.overflow = 'hidden';

  items.forEach(item => {
    let option = document.createElement('div');
    option.classList.add('option');
    option.textContent = item;
    option.style.padding = '10px 15px';
    option.style.cursor = 'pointer';
    option.style.fontSize = '14px';
    option.style.transition = 'background 0.2s ease';
    option.addEventListener('mouseover', () => {
      option.style.background = '#f0f0f0';
    });
    option.addEventListener('mouseout', () => {
      option.style.background = 'white';
    });
    option.addEventListener('click', () => {
      part.querySelector('p').innerHTML = item + ' <i class="fa-solid fa-chevron-down fa-sm"></i>';
      dropdown.style.display = 'none';
    });
    dropdown.appendChild(option);
  });

  part.style.position = 'relative';
  part.appendChild(dropdown);
  part.addEventListener('click', function(event) {
    event.stopPropagation();
    let isDropdownCurrentlyOpen = dropdown.style.display === 'block';
    closeAllDropdowns();
    if (isDropdownCurrentlyOpen) {
      dropdown.style.display = 'none';
    }else {
      dropdown.style.display = 'block';
    }
  });
}

document.addEventListener('click', closeAllDropdowns);
function closeAllDropdowns() {
  document.querySelectorAll('.dropdown').forEach(drop => {
    drop.style.display = 'none';
  });
}


function toggleFavorite(carName) {
  let likedCars = JSON.parse(localStorage.getItem("likedCars")) || [];

  if (likedCars.includes(carName)) {
    likedCars = likedCars.filter(name => name !== carName);
    const carCards = document.querySelectorAll('.car-card');
    carCards.forEach(card => {
      const cardName = card.querySelector('.car_name').textContent;
      if (cardName === carName) {
        const checkbox = card.querySelector('.heart input');
        if (checkbox) checkbox.checked = false;
      }
    });
  }else {
    if (!likedCars.includes(carName)) {
      likedCars.push(carName);
      const carCards = document.querySelectorAll('.car-card');
      carCards.forEach(card => {
        const cardName = card.querySelector('.car_name').textContent;
        if (cardName === carName) {
          const checkbox = card.querySelector('.heart input');
          if (checkbox) checkbox.checked = true;
        }
      });
    }
  }

  localStorage.setItem("likedCars", JSON.stringify(likedCars));
}

const likeButtons = document.querySelectorAll('.heart input'); 

likeButtons.forEach(button => {
  button.addEventListener('change', (event) => {
    const carCard = event.target.closest('.car-card');
    const carName = carCard.querySelector('.car_name').textContent; 
    let likedCars = JSON.parse(localStorage.getItem('likedCars')) || []; 
    if (event.target.checked) {
      likedCars.push(carName);
    } else {
      likedCars = likedCars.filter(name => name !== carName);
    }
    localStorage.setItem('likedCars', JSON.stringify(likedCars)); 
  });
});

localStorage.setItem('carRentalData', JSON.stringify(carRentalData));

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
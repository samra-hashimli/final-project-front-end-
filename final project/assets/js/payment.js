document.getElementById("nav-logo").addEventListener("click", function(){
    window.location.href = "index.html";
});

window.onload = function () {
  const selectedCar = JSON.parse(localStorage.getItem('selectedCar'));

  if (selectedCar) {
    const carNameElement = document.querySelector('.nissan-text h1');
    if (carNameElement) {
      carNameElement.innerText = selectedCar.name;
    }

    const subtotalPriceElement = document.querySelector('.lower-part .price:nth-child(1) p');
    if (subtotalPriceElement) {
      subtotalPriceElement.innerText = `$${selectedCar.pricing.regularPrice.toFixed(2)}`;
    }

    const totalPriceElement = document.querySelector('.total-price-part .total-price');
    if (totalPriceElement) {
      totalPriceElement.innerText = `$${selectedCar.pricing.regularPrice.toFixed(2)}`;
    }
  }
};
  


document.getElementById("rentNow").addEventListener("click", function() {
  const inputs = document.querySelectorAll("input");
  inputs.forEach(input => {
    if (input.type === "checkbox" || input.type === "radio") {
      input.checked = false;
    } else {
      input.value = "";
    }
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  alert("Information saved successfully!");
  window.location.href = "index.html";
});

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
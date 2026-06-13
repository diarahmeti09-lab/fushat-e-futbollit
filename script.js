const fieldsGrid = document.querySelector("#fieldsGrid");
const cityTitle = document.querySelector("#cityTitle");
const chosenField = document.querySelector("#chosenField");
const citySearch = document.querySelector("#citySearch");
const bookingForm = document.querySelector(".booking-form");
const reservationsList = document.querySelector("#reservationsList");
const reservationControls = document.querySelector("#reservationControls");
const message = document.querySelector("#message");
const dateInput = document.querySelector("#date");
const timeSelect = document.querySelector("#time");

const fieldsByCity = {
  Gjilan: [
    {
      name: "Fusha Genti",
      description: "Fushe me bari artificial, e mire per 5 vs 5.",
      price: "20 EUR / ore",
      style: "field-a",
      image: "1"
    },
    {
      name: "San Siro",
      description: "Fushe me ndricim te forte per ndeshje ne mbremje.",
      price: "25 EUR / ore",
      style: "field-b",
      image: "2"
    },
    {
      name: "Arena Sport",
      description: "Fushe me hapesire me te madhe per ekipe shoqerie.",
      price: "30 EUR / ore",
      style: "field-c",
      image: "3"
    }
  ],
  Ferizaj: [
    {
      name: "Fusha Champion",
      description: "Fushe e paster dhe e pershtatshme per turnire te vogla.",
      price: "22 EUR / ore",
      style: "field-d",
      image: "4"
    },
    {
      name: "Top Arena",
      description: "Fushe moderne me zhveshtore dhe ndricim te mire.",
      price: "28 EUR / ore",
      style: "field-e",
      image: "5"
    },
    {
      name: "Fusha Fitore",
      description: "Zgjedhje e mire per ndeshje me shoke pas shkolles.",
      price: "18 EUR / ore",
      style: "field-f",
      image: "6"
    }
  ],
  Viti: [
    {
      name: "Fusha Vllaznia",
      description: "Fushe e qete, e mire per ekipe 5 vs 5.",
      price: "18 EUR / ore",
      style: "field-a",
      image: "7"
    },
    {
      name: "Arena Viti",
      description: "Fushe me hapesire te mire dhe parking afer.",
      price: "24 EUR / ore",
      style: "field-b",
      image: "8"
    },
    {
      name: "Fusha Rinia",
      description: "Fushe e thjeshte dhe praktike per rezervime te shpejta.",
      price: "16 EUR / ore",
      style: "field-c",
      image: "9"
    }
  ],
  Prishtina: [
    {
      name: "Fusha Dardania",
      description: "Fushe moderne per ndeshje me shoqeri dhe ekipe.",
      price: "30 EUR / ore",
      style: "field-d",
      image: "10"
    },
    {
      name: "Arena Prishtina",
      description: "Fushe me ndricim te mire dhe hapesire te madhe.",
      price: "35 EUR / ore",
      style: "field-e",
      image: "11"
    },
    {
      name: "Fusha 2 Korriku",
      description: "Fushe praktike per rezervime pasdite dhe ne mbremje.",
      price: "28 EUR / ore",
      style: "field-f",
      image: "12"
    }
  ],
  Kamenice: [
    {
      name: "Fusha Kamenica",
      description: "Fushe e mire per lojera te shpejta 5 vs 5.",
      price: "17 EUR / ore",
      style: "field-a",
      image: "13"
    },
    {
      name: "Arena Iliria",
      description: "Fushe me ambient te qete dhe ndricim per mbremje.",
      price: "20 EUR / ore",
      style: "field-b",
      image: "14"
    },
    {
      name: "Fusha Bashkimi",
      description: "Zgjedhje e mire per ekipe te vogla dhe turnire lokale.",
      price: "19 EUR / ore",
      style: "field-c",
      image: "15"
    }
  ]
};

let selectedCity = "Gjilan";
let selectedField = fieldsByCity[selectedCity][0].name;
let reservations = [];
let reservationPage = 1;
const reservationsPerPage = 3;
const availableTimes = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];

const today = new Date().toISOString().split("T")[0];
dateInput.min = today;
dateInput.value = today;
createRandomReservations();
dateInput.addEventListener("change", updateTimeOptions);
timeSelect.addEventListener("change", updateTimeSelectColor);


function createRandomReservations() {
  Object.keys(fieldsByCity).forEach(function(city) {
    fieldsByCity[city].forEach(function(field) {
      const shuffledTimes = availableTimes.slice().sort(function() {
        return Math.random() - 0.5;
      });
      const reservedCount = Math.floor(Math.random() * 3) + 2;

      shuffledTimes.slice(0, reservedCount).forEach(function(time) {
        reservations.push({
          name: "Rezervim online",
          phone: "---",
          city: city,
          field: field.name,
          date: today,
          time: time,
          random: true
        });
      });
    });
  });
}
citySearch.addEventListener("change", function() {
  const typedCity = citySearch.value.trim();

  if (fieldsByCity[typedCity]) {
    selectedCity = typedCity;
    selectedField = fieldsByCity[selectedCity][0].name;
    message.textContent = "";
    renderFields();
    return;
  }

  cityTitle.textContent = typedCity || "Gjilan";
  fieldsGrid.innerHTML = '<p class="empty">Ky qytet nuk eshte ne liste. Provo nje qytet nga lista.</p>';
  chosenField.textContent = "Zgjedh nje qytet nga lista";
});

bookingForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const phone = document.querySelector("#phone").value.trim();
  const date = document.querySelector("#date").value;
  const time = getSelectedTime();

  if (!fieldsByCity[citySearch.value.trim()]) {
    message.textContent = "Zgjedh nje qytet nga lista.";
    message.style.color = "#b42318";
    return;
  }

  const selectedOption = getSelectedTimeOption();
  const isTaken = selectedOption && selectedOption.dataset.taken === "true";

  if (isTaken) {
    message.textContent = "Ky orar eshte i zene per kete fushe. Zgjedh nje ore tjeter.";
    message.style.color = "#b42318";
    return;
  }

  const reservation = {
    name: name,
    phone: phone,
    city: selectedCity,
    field: selectedField,
    date: date,
    time: time
  };

  reservations.unshift(reservation);
  reservationPage = 1;
  showReservations();
  document.querySelector("#name").value = "";
  document.querySelector("#phone").value = "";
  timeSelect.value = "";
  dateInput.min = today;
  updateTimeOptions();
  message.textContent = "Rezervimi u ruajt me sukses! .";
  message.style.color = "#2d6a4f";
});

function renderFields() {
  fieldsGrid.innerHTML = "";
  cityTitle.textContent = selectedCity;

  fieldsByCity[selectedCity].forEach(function(field, index) {
    const card = document.createElement("article");
    card.className = "field-card";

    if (index === 0) {
      card.classList.add("selected");
    }

    card.innerHTML = `
      <div class="field-image ${field.style}"><img src="${field.image}" alt="${field.name}"></div>
      <h3>${field.name}</h3>
      <p>${field.description}</p>
      <strong>${field.price}</strong>
    `;

    card.addEventListener("click", function() {
      document.querySelectorAll(".field-card").forEach(function(item) {
        item.classList.remove("selected");
      });

      card.classList.add("selected");
      selectedField = field.name;
      updateChosenField();
      updateTimeOptions();
    });

    fieldsGrid.appendChild(card);
  });

  updateChosenField();
  updateTimeOptions();
}

function updateChosenField() {
  chosenField.textContent = selectedCity + " - " + selectedField;
}




function getSelectedTimeOption() {
  return timeSelect.options[timeSelect.selectedIndex] || null;
}
function getSelectedTime() {
  const selectedOption = timeSelect.options[timeSelect.selectedIndex];

  if (!selectedOption) {
    return "";
  }

  return selectedOption.dataset.time || getCleanTime(selectedOption.value) || getCleanTime(selectedOption.textContent);
}
function getCleanTime(value) {
  if (!value) {
    return "";
  }

  return value.split(" ")[0];
}
function isTimeTaken(time) {
  const cleanTime = getCleanTime(time);

  return reservations.some(function(reservation) {
    return reservation.city === selectedCity &&
      reservation.field === selectedField &&
      reservation.date === dateInput.value &&
      reservation.time === cleanTime;
  });
}

function updateTimeOptions() {
  const previousValue = getSelectedTime();
  timeSelect.innerHTML = '<option value="">Zgjedh oren</option>';
  timeSelect.classList.remove("selected-free", "selected-taken");

  availableTimes.forEach(function(time) {
    const taken = isTimeTaken(time);
    const option = document.createElement("option");
    option.value = time;
    option.dataset.time = time;
    option.dataset.taken = taken ? "true" : "false";
    option.textContent = time + (taken ? " - e zene" : " - e lire");
    option.className = taken ? "time-taken" : "time-free";
    option.disabled = taken;
    timeSelect.appendChild(option);

  });

  if (previousValue && !isTimeTaken(previousValue)) {
    timeSelect.value = previousValue;
  }

  updateTimeSelectColor();
}

function updateTimeSelectColor() {
  timeSelect.classList.remove("selected-free", "selected-taken");

  const selectedOption = getSelectedTimeOption();

  if (!selectedOption || !selectedOption.value) {
    return;
  }

  if (selectedOption.dataset.taken === "true") {
    timeSelect.classList.add("selected-taken");
  } else {
    timeSelect.classList.add("selected-free");
  }
}
function showReservations() {
  reservationsList.innerHTML = "";
  if (reservationControls) {
    reservationControls.innerHTML = "";
  }

  if (reservations.length === 0) {
    reservationsList.innerHTML = '<p class="empty">Ende nuk ka rezervime.</p>';
    return;
  }

  const totalPages = Math.ceil(reservations.length / reservationsPerPage);

  if (reservationPage > totalPages) {
    reservationPage = totalPages;
  }

  const start = (reservationPage - 1) * reservationsPerPage;
  const visibleReservations = reservations.slice(start, start + reservationsPerPage);

  visibleReservations.forEach(function(reservation) {
    const reservationBox = document.createElement("div");
    reservationBox.className = "reservation";

    reservationBox.innerHTML = `
      <strong>${reservation.city} - ${reservation.field}</strong>
      <p>${reservation.date} ne oren ${reservation.time}</p>
      <p>${reservation.name} - ${reservation.phone}</p>
    `;

    reservationsList.appendChild(reservationBox);
  });

  const prevButton = document.createElement("button");
  prevButton.type = "button";
  prevButton.className = "page-button";
  prevButton.textContent = "Para";
  prevButton.disabled = reservationPage === 1;

  const pageText = document.createElement("span");
  pageText.className = "page-text";
  pageText.textContent = "Faqja " + reservationPage + " / " + totalPages;

  const nextButton = document.createElement("button");
  nextButton.type = "button";
  nextButton.className = "page-button";
  nextButton.textContent = "Tjeter";
  nextButton.disabled = reservationPage === totalPages;

  prevButton.addEventListener("click", function() {
    if (reservationPage > 1) {
      reservationPage--;
      showReservations();
    }
  });

  nextButton.addEventListener("click", function() {
    if (reservationPage < totalPages) {
      reservationPage++;
      showReservations();
    }
  });
  if (reservationControls) {
    reservationControls.appendChild(prevButton);
    reservationControls.appendChild(pageText);
    reservationControls.appendChild(nextButton);
  }
}

renderFields();
showReservations();






















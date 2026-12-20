import "./style.css";

const div = document.querySelector("div");
const form = document.querySelector("form");

function processVisual(status) {
  div.innerHTML = "";

  const h2 = document.createElement("h2");
  const temp = document.createElement("p");
  const conditions = document.createElement("p");

  const tempMetric = document.createElement("button");
  tempMetric.textContent = "°C";
  tempMetric.classList.add("temp-metric");
  let isCelcius = true;
  tempMetric.addEventListener("click", () => {
    isCelcius = !isCelcius;
    if (isCelcius) {
      temp.firstChild.textContent = `Temperature: ${status.currentConditions.temp}`;
      tempMetric.textContent = "°C";
    } else {
      temp.firstChild.textContent = `Temperature: ${(status.currentConditions.temp * 9) / 5 + 32}`;
      tempMetric.textContent = "°F";
    }
  });

  h2.textContent = `Location: ${status.resolvedAddress}`;
  temp.textContent = `Temperature: ${status.currentConditions.temp}`;
  conditions.textContent = `Condition: ${status.currentConditions.conditions}`;

  temp.appendChild(tempMetric);

  div.appendChild(h2);
  div.appendChild(temp);
  div.appendChild(conditions);
}

function findWeather(location) {
  fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric`,
  )
    .then((messages) => {
      return messages.json();
    })
    .then((messages) => {
      console.log(messages);
      processVisual(messages);
    })
    .catch((error) => {
      console.log(error);
    });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const inp = document.querySelector("input");
  let location = inp.value;
  inp.value = "";
  findWeather(location);
});

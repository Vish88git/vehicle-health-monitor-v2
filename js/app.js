// ── Tab Switching ──
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.getAttribute("data-tab");

    tabButtons.forEach((btn) => btn.classList.remove("active"));
    tabContents.forEach((section) => section.classList.remove("active"));

    button.classList.add("active");
    document.getElementById(target).classList.add("active");
  });
});

// ── Gauge Configuration ──
const gaugeConfig = (color) => ({
  type: "doughnut",
  data: {
    datasets: [
      {
        data: [0, 100],
        backgroundColor: [color, "#2c2c3e"],
        borderWidth: 0,
        circumference: 180,
        rotation: 270,
      },
    ],
  },
  options: {
    responsive: true,
    cutout: "75%",
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false },
    },
  },
});

// ── Create Gauges ──
const rpmGauge = new Chart(
  document.getElementById("gauge-rpm"),
  gaugeConfig("#00d4ff"),
);
const speedGauge = new Chart(
  document.getElementById("gauge-speed"),
  gaugeConfig("#30d158"),
);
const tempGauge = new Chart(
  document.getElementById("gauge-temp"),
  gaugeConfig("#ff9500"),
);
const battGauge = new Chart(
  document.getElementById("gauge-batt"),
  gaugeConfig("#bf5af2"),
);
const loadGauge = new Chart(
  document.getElementById("gauge-load"),
  gaugeConfig("#ff3b30"),
);

// ── Update Gauge Helper ──
function updateGauge(chart, value, max) {
  chart.data.datasets[0].data = [value, max - value];
  chart.update();
}

// ── Simulated OBD-II Data ──
function generateTelemetry() {
  return {
    rpm: Math.floor(Math.random() * 5000) + 800,
    speed: Math.floor(Math.random() * 180),
    temp: Math.floor(Math.random() * 40) + 75,
    batt: (Math.random() * 2 + 12).toFixed(1),
    load: Math.floor(Math.random() * 80) + 10,
  };
}

// ── Update Dashboard ──
function updateDashboard() {
  const data = generateTelemetry();

  updateGauge(rpmGauge, data.rpm, 8000);
  updateGauge(speedGauge, data.speed, 220);
  updateGauge(tempGauge, data.temp, 130);
  updateGauge(battGauge, data.batt, 15);
  updateGauge(loadGauge, data.load, 100);

  document.getElementById("val-rpm").innerHTML = `${data.rpm} <span>rpm</span>`;
  document.getElementById("val-speed").innerHTML =
    `${data.speed} <span>km/h</span>`;
  document.getElementById("val-temp").innerHTML =
    `${data.temp} <span>°C</span>`;
  document.getElementById("val-batt").innerHTML = `${data.batt} <span>V</span>`;
  document.getElementById("val-load").innerHTML = `${data.load} <span>%</span>`;
}

// ── Start Simulation ──
updateDashboard();
setInterval(updateDashboard, 1500);

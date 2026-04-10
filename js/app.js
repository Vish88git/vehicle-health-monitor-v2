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

// ── DTC Fault Code Database ──
const dtcDatabase = [
  {
    code: "P0420",
    system: "Powertrain",
    description: "Catalyst System Efficiency Below Threshold",
    action: "Inspect catalytic converter and oxygen sensors",
    severity: 6,
  },
  {
    code: "P0301",
    system: "Powertrain",
    description: "Cylinder 1 Misfire Detected",
    action: "Check spark plugs, ignition coil, and fuel injector",
    severity: 8,
  },
  {
    code: "P0171",
    system: "Powertrain",
    description: "System Too Lean — Bank 1",
    action: "Inspect MAF sensor, vacuum leaks, and fuel pressure",
    severity: 7,
  },
  {
    code: "U0100",
    system: "Network",
    description: "Lost Communication With ECM/PCM",
    action: "Check CAN bus wiring and ECU power supply immediately",
    severity: 10,
  },
  {
    code: "C0035",
    system: "Chassis",
    description: "Left Front Wheel Speed Sensor Circuit",
    action: "Inspect wheel speed sensor and ABS module",
    severity: 9,
  },
  {
    code: "B0001",
    system: "Body",
    description: "Driver Frontal Stage 1 Deployment Control",
    action: "Inspect airbag system — do not drive until inspected",
    severity: 10,
  },
  {
    code: "P0562",
    system: "Powertrain",
    description: "System Voltage Low",
    action: "Test battery and alternator output",
    severity: 5,
  },
  {
    code: "P0128",
    system: "Powertrain",
    description: "Coolant Temperature Below Thermostat Regulating Temperature",
    action: "Replace thermostat",
    severity: 3,
  },
];

// ── Severity Helpers ──
function getSeverityClass(severity) {
  if (severity >= 9) return "critical";
  if (severity >= 7) return "high";
  if (severity >= 5) return "medium";
  return "low";
}

function getSeverityLabel(severity) {
  if (severity >= 9) return "CRITICAL";
  if (severity >= 7) return "HIGH";
  if (severity >= 5) return "MEDIUM";
  return "LOW";
}

// ── Render Fault Cards ──
function renderFaults() {
  const activeFaults = dtcDatabase.filter(() => Math.random() > 0.4);

  let critical = 0,
    high = 0,
    medium = 0,
    low = 0;

  const faultList = document.getElementById("fault-list");
  faultList.innerHTML = "";

  activeFaults.forEach((fault) => {
    const severityClass = getSeverityClass(fault.severity);
    const severityLabel = getSeverityLabel(fault.severity);

    if (severityClass === "critical") critical++;
    else if (severityClass === "high") high++;
    else if (severityClass === "medium") medium++;
    else low++;

    faultList.innerHTML += `
      <div class="fault-card">
        <div class="fault-code">${fault.code}</div>
        <div class="fault-info">
          <div class="fault-system">${fault.system}</div>
          <div class="fault-description">${fault.description}</div>
          <div class="fault-action">⚡ ${fault.action}</div>
        </div>
        <div class="severity-badge severity-${severityClass}">
          S${fault.severity} — ${severityLabel}
        </div>
      </div>
    `;
  });

  document.getElementById("count-critical").textContent =
    `${critical} Critical`;
  document.getElementById("count-high").textContent = `${high} High`;
  document.getElementById("count-medium").textContent = `${medium} Medium`;
  document.getElementById("count-low").textContent = `${low} Low`;
}

// ── Initialise Faults ──
renderFaults();

// ── AI Assistant ──
const chatWindow = document.getElementById("chat-window");
const chatInput = document.getElementById("chat-input");
const chatSend = document.getElementById("chat-send");

function addMessage(role, text) {
  const message = document.createElement("div");
  message.classList.add("chat-message", role);
  message.innerHTML = `<div class="message-bubble">${text}</div>`;
  chatWindow.appendChild(message);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function addTypingIndicator() {
  const indicator = document.createElement("div");
  indicator.classList.add("typing-indicator");
  indicator.id = "typing";
  indicator.textContent = "AI is thinking...";
  chatWindow.appendChild(indicator);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function removeTypingIndicator() {
  const indicator = document.getElementById("typing");
  if (indicator) indicator.remove();
}

async function sendMessage() {
  const userText = chatInput.value.trim();
  if (!userText) return;

  addMessage("user", userText);
  chatInput.value = "";
  chatSend.disabled = true;
  addTypingIndicator();

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userText }),
    });

    const data = await response.json();
    removeTypingIndicator();
    addMessage("assistant", data.reply);
  } catch (error) {
    removeTypingIndicator();
    addMessage(
      "assistant",
      "Sorry, I could not connect to the AI. Please try again.",
    );
  } finally {
    chatSend.disabled = false;
  }
}

chatSend.addEventListener("click", sendMessage);

chatInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});

// ── Critical Fault Modal ──
const criticalModal = document.getElementById("critical-modal");
const modalFaultInfo = document.getElementById("modal-fault-info");
const modalBook = document.getElementById("modal-book");
const modalDismiss = document.getElementById("modal-dismiss");

let criticalFaultData = null;

function showCriticalModal(fault) {
  criticalFaultData = fault;
  modalFaultInfo.innerHTML = `
    <strong>${fault.code}</strong> — ${fault.description}<br/>
    <small>${fault.system} | Severity S${fault.severity}</small>
  `;
  criticalModal.classList.add("active");
}

modalDismiss.addEventListener("click", () => {
  criticalModal.classList.remove("active");
});

modalBook.addEventListener("click", () => {
  criticalModal.classList.remove("active");
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.remove("active");
    if (btn.getAttribute("data-tab") === "service") {
      btn.classList.add("active");
    }
  });
  document.querySelectorAll(".tab-content").forEach((section) => {
    section.classList.remove("active");
  });
  document.getElementById("service").classList.add("active");
  initServiceTab();
});

// ── Patch renderFaults to check for critical faults ──
const originalRenderFaults = renderFaults;
renderFaults = function () {
  originalRenderFaults();
  const activeCritical = dtcDatabase.filter(
    (f) => f.severity >= 9 && Math.random() > 0.5,
  );
  if (activeCritical.length > 0) {
    setTimeout(() => showCriticalModal(activeCritical[0]), 1500);
  }
};
renderFaults();

// ── Service Tab ──
let serviceMap = null;
let selectedCentre = null;

function initServiceTab() {
  if (serviceMap) return;

  serviceMap = L.map("service-map").setView([12.9716, 77.5946], 13);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors",
  }).addTo(serviceMap);

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        serviceMap.setView([lat, lng], 13);
        L.marker([lat, lng])
          .addTo(serviceMap)
          .bindPopup("📍 Your Location")
          .openPopup();
        fetchServiceCentres(lat, lng);
      },
      () => {
        fetchServiceCentres(12.9716, 77.5946);
      },
    );
  } else {
    fetchServiceCentres(12.9716, 77.5946);
  }
}

const fallbackCentres = [
  { name: "Maruti Suzuki Service - Rajajinagar", lat: 12.9916, lng: 77.5556 },
  {
    name: "Hyundai Authorized Service - Yeshwanthpur",
    lat: 13.0284,
    lng: 77.5455,
  },
  { name: "Tata Motors Service - Hebbal", lat: 13.0354, lng: 77.5997 },
  { name: "Toyota Service Centre - Malleshwaram", lat: 13.0035, lng: 77.5708 },
  { name: "Honda Cars Service - Jayanagar", lat: 12.9308, lng: 77.5839 },
  { name: "Mahindra Service - Electronic City", lat: 12.8399, lng: 77.677 },
  { name: "Volkswagen Service - Indiranagar", lat: 12.9784, lng: 77.6408 },
  { name: "BMW Service Centre - Whitefield", lat: 12.9698, lng: 77.7499 },
];

async function fetchServiceCentres(lat, lng) {
  const bbox = `${lat - 0.1},${lng - 0.1},${lat + 0.1},${lng + 0.1}`;
  const query = `[out:json];node["amenity"="car_repair"](${bbox});out 20;`;

  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("timeout")), 8000),
  );

  try {
    const response = await Promise.race([
      fetch("https://overpass.kumi.systems/api/interpreter", {
        method: "POST",
        body: query,
      }),
      timeout,
    ]);

    const data = await response.json();

    if (data.elements && data.elements.length > 0) {
      renderServiceCentres(data.elements, lat, lng);
    } else {
      renderServiceCentres(
        fallbackCentres.map((c) => ({
          lat: c.lat,
          lon: c.lng,
          tags: { name: c.name },
        })),
        lat,
        lng,
      );
    }
  } catch (error) {
    renderServiceCentres(
      fallbackCentres.map((c) => ({
        lat: c.lat,
        lon: c.lng,
        tags: { name: c.name },
      })),
      lat,
      lng,
    );
  }
}

function getDistance(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return (R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1);
}

function renderServiceCentres(elements, userLat, userLng) {
  const centreList = document.getElementById("centre-list");
  centreList.innerHTML = "";

  const centres = elements
    .filter((el) => el.lat && (el.lon || el.lng))
    .slice(0, 8)
    .map((el) => ({
      name: el.tags?.name || "Car Repair Centre",
      lat: el.lat,
      lng: el.lon || el.lng,
      distance: getDistance(userLat, userLng, el.lat, el.lon || el.lng),
    }))
    .sort((a, b) => a.distance - b.distance);

  if (centres.length === 0) {
    centreList.innerHTML =
      "<p style='color:var(--text-secondary)'>No service centres found nearby.</p>";
    return;
  }

  centres.forEach((centre, index) => {
    const marker = L.marker([centre.lat, centre.lng])
      .addTo(serviceMap)
      .bindPopup(
        `<strong>${centre.name}</strong><br/>${centre.distance} km away`,
      );

    const card = document.createElement("div");
    card.classList.add("service-centre-card");
    card.innerHTML = `
      <div class="centre-name">${centre.name}</div>
      <div class="centre-distance">📍 ${centre.distance} km away</div>
    `;

    card.addEventListener("click", () => {
      document.querySelectorAll(".service-centre-card").forEach((c) => {
        c.classList.remove("selected");
      });
      card.classList.add("selected");
      selectedCentre = centre;
      serviceMap.setView([centre.lat, centre.lng], 15);
      marker.openPopup();
      showBookingForm(centre);
    });

    centreList.appendChild(card);
  });
}

function showBookingForm(centre) {
  const bookingForm = document.getElementById("booking-form");
  const activeFaults = dtcDatabase
    .filter((f) => f.severity >= 5)
    .map((f) => f.code)
    .join(", ");

  document.getElementById("booking-centre").value = centre.name;
  document.getElementById("booking-faults").value = activeFaults;
  bookingForm.classList.add("visible");
  document.getElementById("booking-confirmed").classList.remove("visible");
}

document.getElementById("btn-confirm-booking").addEventListener("click", () => {
  const centre = document.getElementById("booking-centre").value;
  const slot = document.getElementById("booking-slot").value;
  const share = document.getElementById("booking-share").value;

  const slotText = {
    next: "next available slot",
    tomorrow: "tomorrow morning",
    week: "this week",
    custom: "your selected date",
  }[slot];

  const shareText =
    share === "yes"
      ? "Your DTC codes and telemetry data have been securely transmitted to the service centre for pre-diagnosis."
      : "Your appointment has been booked. No diagnostic data was shared.";

  document.getElementById("booking-confirmation-text").innerHTML = `
    Appointment booked at <strong>${centre}</strong> for <strong>${slotText}</strong>.<br/><br/>
    ${shareText}
  `;

  document.getElementById("booking-form").classList.remove("visible");
  document.getElementById("booking-confirmed").classList.add("visible");
});

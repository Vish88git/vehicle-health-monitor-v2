// ── Vehicle DTC Databases ──
const iceDTCDatabase = [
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

const bevDTCDatabase = [
  {
    code: "P0A80",
    system: "Battery",
    description: "Replace Hybrid/EV Battery Pack",
    action: "Immediate BMS inspection — do not fast charge",
    severity: 10,
  },
  {
    code: "P0A09",
    system: "Battery",
    description: "DC/DC Converter Status Circuit High",
    action: "Inspect DC-DC converter and 12V auxiliary system",
    severity: 8,
  },
  {
    code: "P0A78",
    system: "Motor",
    description: "Motor Electronics Coolant Temperature Sensor Circuit",
    action: "Inspect motor cooling system and temperature sensor",
    severity: 7,
  },
  {
    code: "P0A1F",
    system: "Battery",
    description: "Battery Energy Control Module Performance",
    action: "Check BMS calibration and cell balancing",
    severity: 9,
  },
  {
    code: "P0A94",
    system: "Charging",
    description: "DC/DC Converter Performance",
    action: "Inspect onboard charger and DC-DC converter",
    severity: 6,
  },
  {
    code: "U0108",
    system: "Network",
    description: "Lost Communication With Alternative Fuel Control Module",
    action: "Check CAN bus wiring between BMS and VCU",
    severity: 10,
  },
  {
    code: "P0AA6",
    system: "Battery",
    description: "Hybrid/EV Battery Voltage Interlock Circuit",
    action: "HV interlock failure — do not touch HV components",
    severity: 10,
  },
  {
    code: "P0C73",
    system: "Motor",
    description: "Electric Motor Position Sensor Circuit Performance",
    action: "Inspect resolver/encoder on drive motor",
    severity: 7,
  },
];

let dtcDatabase = iceDTCDatabase;
const vehicleButtons = document.querySelectorAll(".vehicle-btn");
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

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

// ── Tab Switching ──
tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.getAttribute("data-tab");

    tabButtons.forEach((btn) => btn.classList.remove("active"));
    tabContents.forEach((section) => section.classList.remove("active"));

    button.classList.add("active");
    document.getElementById(target).classList.add("active");

    if (target === "service") {
      initServiceTab();
    }
  });
});

// ── Login Modal ──
const loginModal = document.getElementById("login-modal");
const loginBtn = document.getElementById("login-btn");
const loginVehicleCards = document.querySelectorAll(".login-vehicle-card");

let selectedLoginVehicle = "ice";

loginVehicleCards.forEach((card) => {
  card.addEventListener("click", () => {
    loginVehicleCards.forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    selectedLoginVehicle = card.getAttribute("data-login-vehicle");
  });
});

loginBtn.addEventListener("click", () => {
  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value.trim();

  if (!email || !password) {
    alert("Please enter your email and password.");
    return;
  }

  loginModal.classList.remove("active");

  currentVehicle = selectedLoginVehicle;
  vehicleButtons.forEach((b) => {
    b.classList.remove("active");
    if (b.getAttribute("data-vehicle") === selectedLoginVehicle) {
      b.classList.add("active");
    }
  });

  if (selectedLoginVehicle === "bev") {
    document.getElementById("ice-gauges").style.display = "none";
    document.getElementById("bev-gauges").style.display = "grid";
    dtcDatabase = bevDTCDatabase;
  }

  updateDashboard();
  renderFaults();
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
// ── ICE Gauges ──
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
const loadGauge = new Chart(
  document.getElementById("gauge-load"),
  gaugeConfig("#ff3b30"),
);
const iatGauge = new Chart(
  document.getElementById("gauge-iat"),
  gaugeConfig("#bf5af2"),
);
const fuelGauge = new Chart(
  document.getElementById("gauge-fuel"),
  gaugeConfig("#30d158"),
);
const afrGauge = new Chart(
  document.getElementById("gauge-afr"),
  gaugeConfig("#ffd60a"),
);
const cmvGauge = new Chart(
  document.getElementById("gauge-cmv"),
  gaugeConfig("#00d4ff"),
);

// ── BEV Gauges ──
const socGauge = new Chart(
  document.getElementById("gauge-soc"),
  gaugeConfig("#30d158"),
);
const sohGauge = new Chart(
  document.getElementById("gauge-soh"),
  gaugeConfig("#00d4ff"),
);
const bevSpeedGauge = new Chart(
  document.getElementById("gauge-bev-speed"),
  gaugeConfig("#30d158"),
);
const battTempGauge = new Chart(
  document.getElementById("gauge-batt-temp"),
  gaugeConfig("#ff9500"),
);
const torqueGauge = new Chart(
  document.getElementById("gauge-torque"),
  gaugeConfig("#bf5af2"),
);
const motorTempGauge = new Chart(
  document.getElementById("gauge-motor-temp"),
  gaugeConfig("#ff9500"),
);
const regenGauge = new Chart(
  document.getElementById("gauge-regen"),
  gaugeConfig("#30d158"),
);
const hvGauge = new Chart(
  document.getElementById("gauge-hv"),
  gaugeConfig("#ffd60a"),
);
const auxGauge = new Chart(
  document.getElementById("gauge-aux"),
  gaugeConfig("#00d4ff"),
);
const insGauge = new Chart(
  document.getElementById("gauge-ins"),
  gaugeConfig("#30d158"),
);
// ── Update Gauge Helper ──
function updateGauge(chart, value, max) {
  chart.data.datasets[0].data = [value, max - value];
  chart.update();
}

// ── Simulated OBD-II Data ──
// ── Current Vehicle State ──
let currentVehicle = "ice";

// ── ICE Telemetry ──
function generateICETelemetry() {
  return {
    rpm: Math.floor(Math.random() * 5000) + 800,
    speed: Math.floor(Math.random() * 180),
    temp: Math.floor(Math.random() * 40) + 75,
    load: Math.floor(Math.random() * 80) + 10,
    iat: Math.floor(Math.random() * 20) + 25,
    fuel: Math.floor(Math.random() * 60) + 20,
    afr: (Math.random() * 0.4 + 0.8).toFixed(2),
    cmv: (Math.random() * 2 + 12).toFixed(1),
  };
}

// ── BEV Telemetry ──
function generateBEVTelemetry() {
  return {
    soc: Math.floor(Math.random() * 60) + 30,
    soh: Math.floor(Math.random() * 10) + 88,
    bevSpeed: Math.floor(Math.random() * 150),
    battTemp: Math.floor(Math.random() * 20) + 25,
    torque: Math.floor(Math.random() * 200) + 50,
    motorTemp: Math.floor(Math.random() * 30) + 40,
    regen: (Math.random() * 30).toFixed(1),
    hv: Math.floor(Math.random() * 50) + 330,
    aux: (Math.random() * 2 + 12).toFixed(1),
    ins: Math.floor(Math.random() * 500) + 800,
  };
}

function generateTelemetry() {
  return currentVehicle === "ice"
    ? generateICETelemetry()
    : generateBEVTelemetry();
}

async function postTelemetryUpdate() {
  const vehicleId =
    currentVehicle === "ice" ? "KA-01-AB-1234" : "KA-01-CD-5678";

  const iceUpdate = {
    rpm: Math.floor(Math.random() * 2000) + 1500,
    speed: Math.floor(Math.random() * 60) + 60,
    coolantTemp: Math.floor(Math.random() * 15) + 85,
    engineLoad: Math.floor(Math.random() * 30) + 50,
    fuelLevel: Math.floor(Math.random() * 20) + 40,
    afr: parseFloat((Math.random() * 0.3 + 13.5).toFixed(1)),
    iat: Math.floor(Math.random() * 10) + 30,
    cmv: parseFloat((Math.random() * 1 + 13.2).toFixed(1)),
  };

  const bevUpdate = {
    soc: Math.floor(Math.random() * 20) + 70,
    speed: Math.floor(Math.random() * 40) + 40,
    batteryPackTemp: Math.floor(Math.random() * 10) + 25,
    motorTorque: Math.floor(Math.random() * 80) + 100,
    hvPackVoltage: Math.floor(Math.random() * 30) + 380,
    motorTemp: Math.floor(Math.random() * 15) + 35,
    soh: Math.floor(Math.random() * 5) + 90,
    regen: parseFloat((Math.random() * 20).toFixed(1)),
    aux: parseFloat((Math.random() * 1 + 13).toFixed(1)),
    ins: Math.floor(Math.random() * 200) + 1000,
  };

  const payload = currentVehicle === "ice" ? iceUpdate : bevUpdate;

  try {
    await fetch(`/api/telemetry?vehicleId=${vehicleId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    console.error("Failed to post telemetry update:", error);
  }
}

// ── Update Dashboard ──
async function updateDashboard() {
  const vehicleId =
    currentVehicle === "ice" ? "KA-01-AB-1234" : "KA-01-CD-5678";

  try {
    const response = await fetch(`/api/telemetry?vehicleId=${vehicleId}`);
    const data = await response.json();

    if (currentVehicle === "ice") {
      updateGauge(rpmGauge, data.rpm, 8000);
      updateGauge(speedGauge, data.speed, 220);
      updateGauge(tempGauge, data.coolantTemp, 130);
      updateGauge(loadGauge, data.engineLoad, 100);
      updateGauge(fuelGauge, data.fuelLevel, 100);
      updateGauge(afrGauge, data.afr * 100, 150);
      updateGauge(iatGauge, data.iat, 60);
      updateGauge(cmvGauge, data.cmv, 15);

      document.getElementById("val-rpm").innerHTML =
        `${data.rpm} <span>rpm</span>`;
      document.getElementById("val-speed").innerHTML =
        `${data.speed} <span>km/h</span>`;
      document.getElementById("val-temp").innerHTML =
        `${data.coolantTemp} <span>°C</span>`;
      document.getElementById("val-load").innerHTML =
        `${data.engineLoad} <span>%</span>`;
      document.getElementById("val-fuel").innerHTML =
        `${data.fuelLevel} <span>%</span>`;
      document.getElementById("val-afr").innerHTML =
        `${data.afr} <span>λ</span>`;
      document.getElementById("val-iat").innerHTML =
        `${data.iat} <span>°C</span>`;
      document.getElementById("val-cmv").innerHTML =
        `${data.cmv} <span>V</span>`;
    } else {
      updateGauge(socGauge, data.soc, 100);
      updateGauge(bevSpeedGauge, data.speed, 200);
      updateGauge(battTempGauge, data.batteryPackTemp, 60);
      updateGauge(torqueGauge, data.motorTorque, 300);
      updateGauge(motorTempGauge, data.motorTemp, 120);
      updateGauge(hvGauge, data.hvPackVoltage, 420);
      updateGauge(sohGauge, data.soh, 100);
      updateGauge(regenGauge, data.regen, 50);
      updateGauge(auxGauge, data.aux, 15);
      updateGauge(insGauge, data.ins, 1500);

      document.getElementById("val-soc").innerHTML =
        `${data.soc} <span>%</span>`;
      document.getElementById("val-bev-speed").innerHTML =
        `${data.speed} <span>km/h</span>`;
      document.getElementById("val-batt-temp").innerHTML =
        `${data.batteryPackTemp} <span>°C</span>`;
      document.getElementById("val-torque").innerHTML =
        `${data.motorTorque} <span>Nm</span>`;
      document.getElementById("val-motor-temp").innerHTML =
        `${data.motorTemp} <span>°C</span>`;
      document.getElementById("val-hv").innerHTML =
        `${data.hvPackVoltage} <span>V</span>`;
      document.getElementById("val-soh").innerHTML =
        `${data.soh} <span>%</span>`;
      document.getElementById("val-regen").innerHTML =
        `${data.regen} <span>kW</span>`;
      document.getElementById("val-aux").innerHTML =
        `${data.aux} <span>V</span>`;
      document.getElementById("val-ins").innerHTML =
        `${data.ins} <span>kΩ</span>`;
    }
  } catch (error) {
    console.error("Failed to fetch telemetry:", error);
  }
}
// ── Vehicle Switching ──

vehicleButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentVehicle = btn.getAttribute("data-vehicle");

    vehicleButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    if (currentVehicle === "ice") {
      document.getElementById("ice-gauges").style.display = "grid";
      document.getElementById("bev-gauges").style.display = "none";
      dtcDatabase = iceDTCDatabase;
    } else {
      document.getElementById("ice-gauges").style.display = "none";
      document.getElementById("bev-gauges").style.display = "grid";
      dtcDatabase = bevDTCDatabase;
    }

    updateDashboard();
    renderFaults();
  });
});

// ── Diagnostic Scan Button ──
document.getElementById("scan-btn").addEventListener("click", () => {
  renderFaults();
  const criticalFaults = dtcDatabase.filter((f) => f.severity >= 9);
  if (criticalFaults.length > 0) {
    setTimeout(() => showCriticalModal(criticalFaults[0]), 500);
  }
});

// ── Start Simulation ──
updateDashboard();
setInterval(async () => {
  await postTelemetryUpdate();
  await updateDashboard();
}, 3000);

// ── AI Assistant ──
const chatWindow = document.getElementById("chat-window");
const chatInput = document.getElementById("chat-input");
const chatSend = document.getElementById("chat-send");

function addMessage(role, text) {
  const message = document.createElement("div");
  message.classList.add("chat-message", role);
  const formatted = text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\n/g, "<br/>");
  message.innerHTML = `<div class="message-bubble">${formatted}</div>`;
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
      body: JSON.stringify({ message: userText, vehicle: currentVehicle }),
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

// ── OEM Telemetry ──
let telemetryActive = true;
let telemetryInterval = null;
let dataPointsSent = 0;
const streamLog = document.getElementById("stream-log");
const telemetryToggle = document.getElementById("telemetry-toggle");
const toggleStatus = document.getElementById("toggle-status");
const streamIndicator = document.getElementById("stream-indicator");

function getTimestamp() {
  const now = new Date();
  return now.toTimeString().split(" ")[0];
}

function generateStreamEntry() {
  const entry = document.createElement("div");
  entry.classList.add("stream-entry");

  let dataString;
  if (currentVehicle === "ice") {
    const t = generateICETelemetry();
    dataString = `RPM:${t.rpm} SPD:${t.speed}km/h TMP:${t.temp}°C AFR:${t.afr}λ FUEL:${t.fuel}%`;
  } else {
    const t = generateBEVTelemetry();
    dataString = `SOC:${t.soc}% SOH:${t.soh}% SPD:${t.bevSpeed}km/h TRQ:${t.torque}Nm HV:${t.hv}V`;
  }

  entry.innerHTML = `
    <span class="stream-time">${getTimestamp()}</span>
    <span class="stream-id">VH-KA-2024-00847</span>
    <span class="stream-data">${dataString}</span>
  `;
  streamLog.insertBefore(entry, streamLog.firstChild);

  if (streamLog.children.length > 20) {
    streamLog.removeChild(streamLog.lastChild);
  }

  dataPointsSent++;
  document.getElementById("data-points-sent").textContent =
    dataPointsSent.toLocaleString();
}

function startTelemetry() {
  telemetryActive = true;
  streamIndicator.textContent = "● TRANSMITTING";
  streamIndicator.classList.remove("paused");
  toggleStatus.textContent = "Active";
  toggleStatus.style.color = "var(--accent-ok)";
  telemetryInterval = setInterval(generateStreamEntry, 2000);
}

function stopTelemetry() {
  telemetryActive = false;
  streamIndicator.textContent = "● PAUSED";
  streamIndicator.classList.add("paused");
  toggleStatus.textContent = "Paused";
  toggleStatus.style.color = "var(--text-secondary)";
  clearInterval(telemetryInterval);
}

telemetryToggle.addEventListener("change", () => {
  if (telemetryToggle.checked) {
    startTelemetry();
  } else {
    stopTelemetry();
  }
});

startTelemetry();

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

  const criticalCount = dtcDatabase.filter((f) => f.severity >= 9).length;
  const badge = document.getElementById("service-alert-badge");
  if (badge) {
    badge.textContent = criticalCount > 0 ? `${criticalCount} Critical` : "";
  }
}

// ── Store & Forward — Local Fault Log ──
function logFaultToLocal(fault) {
  const timestamp = new Date().toISOString();
  const telemetry = generateTelemetry();
  const snapshot = {
    timestamp,
    vehicle:
      currentVehicle === "ice"
        ? "Nexon Petrol KA-01-AB-1234"
        : "Nexon EV Max KA-01-CD-5678",
    fault: {
      code: fault.code,
      system: fault.system,
      description: fault.description,
      severity: fault.severity,
    },
    freezeFrame: telemetry,
    synced: false,
  };

  const existing = JSON.parse(localStorage.getItem("faultLog") || "[]");
  existing.unshift(snapshot);
  localStorage.setItem("faultLog", JSON.stringify(existing.slice(0, 50)));
  renderFaultLog();
}

function renderFaultLog() {
  const faultLog = document.getElementById("fault-log");
  const logs = JSON.parse(localStorage.getItem("faultLog") || "[]");

  if (logs.length === 0) {
    faultLog.innerHTML = `<p style="color:var(--text-secondary); padding:8px;">No fault events logged yet. Run a diagnostic scan to capture fault data.</p>`;
    return;
  }

  faultLog.innerHTML = "";
  logs.forEach((log) => {
    const entry = document.createElement("div");
    entry.classList.add("stream-entry");
    entry.style.marginBottom = "4px";
    entry.innerHTML = `
      <span class="stream-time">${new Date(log.timestamp).toLocaleTimeString()}</span>
      <span class="stream-id">${log.fault.code}</span>
      <span class="stream-data" style="color:${log.synced ? "var(--accent-ok)" : "var(--accent-warn)"}">
        ${log.fault.description} | S${log.fault.severity} | ${log.synced ? "✅ Synced" : "⏳ Pending sync"}
      </span>
    `;
    faultLog.appendChild(entry);
  });
}

document.getElementById("sync-now-btn").addEventListener("click", () => {
  const logs = JSON.parse(localStorage.getItem("faultLog") || "[]");
  if (logs.length === 0) {
    alert("No fault data to sync.");
    return;
  }

  const unsynced = logs.filter((l) => !l.synced);
  if (unsynced.length === 0) {
    alert("All fault data already synced to OEM cloud.");
    return;
  }

  const updated = logs.map((l) => ({ ...l, synced: true }));
  localStorage.setItem("faultLog", JSON.stringify(updated));

  const now = new Date().toLocaleString();
  document.getElementById("last-synced").textContent = `Last synced: ${now}`;
  renderFaultLog();

  alert(
    `✅ ${unsynced.length} fault event(s) successfully transmitted to OEM cloud.`,
  );
});

// ── Hook fault logging into scan button ──
const originalScanBtn = document.getElementById("scan-btn");
originalScanBtn.addEventListener("click", () => {
  const criticalFaults = dtcDatabase.filter((f) => f.severity >= 7);
  criticalFaults.forEach((fault) => logFaultToLocal(fault));
});

renderFaultLog();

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

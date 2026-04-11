# 🚗 Vehicle Health Monitor

A simulated OBD-II vehicle diagnostics dashboard built for automotive portfolio demonstration. Designed to showcase domain knowledge in connected vehicle architecture, ePowertrain diagnostics, and Software Defined Vehicle (SDV) concepts.

**Live Demo:** https://vehicle-health-monitor.vercel.app

---

## What This Project Demonstrates

This is not just a web application — it is a working simulation of a connected vehicle diagnostics platform, demonstrating real automotive engineering concepts:

- **OBD-II Parameter IDs (PIDs)** — RPM, VSS, coolant temp, MAF-derived engine load, AFR, IAT
- **EV Diagnostics** — SOC, SOH, HV pack voltage, insulation resistance, motor torque, regen energy
- **FMEA Severity Classification** — S1–S10 fault severity aligned with ISO 26262 HARA methodology
- **DTC Code Structure** — P/B/C/U prefix system, real fault codes from production vehicles
- **Store and Forward Architecture** — local fault log with freeze frame capture, batched OEM cloud sync
- **Connected Vehicle Data Flywheel** — vehicle telemetry → OEM cloud → ML training → edge AI deployment

---

## Features

### 🔐 Login & Vehicle Selection

- Simulated driver authentication
- Dual vehicle profile — ICE (Nexon Petrol) and BEV (Nexon EV Max)

### 📊 Live Dashboard

- 8 real-time ICE gauges — RPM, Speed, Coolant Temp, Engine Load, IAT, Fuel Level, AFR, Control Module Voltage
- 10 real-time BEV gauges — SOC, SOH, Speed, Battery Pack Temp, Motor Torque, Motor Temp, Regen Energy, HV Pack Voltage, 12V Auxiliary, Insulation Resistance
- Simulated CAN bus telemetry updating every 1.5 seconds

### ⚠️ Fault Codes (DTC)

- Active DTC simulation for both ICE and BEV systems
- FMEA-style severity classification (Critical/High/Medium/Low)
- Real fault codes — P0301, U0100, C0035, P0A80, P0AA6, U0108 and more
- Run Diagnostic Scan triggers critical fault modal with service booking option

### 🤖 AI Diagnostics Assistant

- GPT-4o-mini powered fault code explanation
- Plain English descriptions of OBD-II codes
- System affected, common causes, and recommended action
- Secure API proxy via Vercel Serverless Functions

### 🗺️ Service Centre Finder

- Geolocation-based service centre discovery
- Leaflet.js map with OpenStreetMap tiles
- Appointment booking with diagnostic data sharing consent
- Pre-diagnosis data packet transmitted to service centre

### 📡 OEM Telemetry Dashboard

- Live data stream simulation — vehicle → OEM cloud
- Store and forward architecture — local fault log with freeze frames
- Weekly sync scheduler with manual sync option
- Fleet intelligence panel — 2,847 vehicles, 14 countries, ML pipeline status
- GDPR/IT Act 2000 compliance panel
- Driver opt-out toggle

---

## Tech Stack

| Layer      | Technology                                   |
| ---------- | -------------------------------------------- |
| Frontend   | HTML5, CSS3, Vanilla JavaScript              |
| Charts     | Chart.js                                     |
| Maps       | Leaflet.js + OpenStreetMap                   |
| AI         | OpenAI GPT-4o-mini                           |
| Backend    | Vercel Serverless Functions                  |
| Deployment | Vercel + GitHub CI/CD                        |
| Storage    | Browser localStorage (fault log persistence) |

---

## Automotive Domain Concepts

| Concept         | Implementation                                        |
| --------------- | ----------------------------------------------------- |
| OBD-II PIDs     | 8 ICE parameters mapped to real PID codes             |
| ISO 26262 HARA  | S1–S10 severity scale on all fault codes              |
| AUTOSAR DEM     | Fault detection, freeze frame, NvM storage simulation |
| UDS (ISO 14229) | Diagnostic session concept in store & forward         |
| CAN Bus         | Simulated telemetry stream with vehicle ID            |
| ECE R100        | Insulation resistance monitoring for HV safety        |
| GDPR / IT Act   | Data sharing consent and opt-out implementation       |

---

## Project Structure

vehicle-health-monitor/
├── index.html # Main application shell
├── css/
│ └── style.css # Dark theme, automotive UI
├── js/
│ └── app.js # All frontend logic
├── api/
│ └── chat.js # Vercel serverless — OpenAI proxy
└── assets/
├── car.png # Main logo
├── gasoline.png # ICE vehicle icon
└── EV.png # BEV vehicle icon

---

## Author

**Vishwas H S**
Senior Automotive Product & Program Leader | SDV | ePowertrain | ADAS
15+ years experience across Stellantis, Jaguar Land Rover domains

[GitHub](https://github.com/Vish88git) | [LinkedIn](https://linkedin.com/in/your-linkedin)

---

_Built as part of an automotive portfolio demonstrating connected vehicle architecture, diagnostic systems knowledge, and full-stack development capability._

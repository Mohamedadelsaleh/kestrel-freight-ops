/* Kestrel Freight — demo dataset.
   Every name, plate and figure here is invented for the demo. Nothing in this
   file describes a real company, customer or vehicle. */
(function () {
  const D = {};

  D.depots = [
    { code: "DAR", name: "Dartford Crossdock", region: "South East", docks: 14, busy: 9 },
    { code: "RUG", name: "Rugby Hub", region: "Midlands", docks: 22, busy: 15 },
    { code: "LDS", name: "Leeds North", region: "North", docks: 11, busy: 4 },
    { code: "AVO", name: "Avonmouth", region: "South West", docks: 8, busy: 7 }
  ];

  D.drivers = [
    { id: "DR-104", name: "R. Okonkwo", depot: "DAR", vehicle: "KX23 VBD", type: "Artic 44t", hosLeft: 3.2, hosTotal: 9, status: "driving", load: "KF-8412", phone: "ext 4104" },
    { id: "DR-118", name: "S. Whitlock", depot: "DAR", vehicle: "KX22 OPL", type: "18t rigid", hosLeft: 5.6, hosTotal: 9, status: "loading", load: "KF-8427", phone: "ext 4118" },
    { id: "DR-121", name: "M. Duarte", depot: "RUG", vehicle: "KX24 RRT", type: "Artic 44t", hosLeft: 1.4, hosTotal: 9, status: "break", load: "KF-8409", phone: "ext 4121" },
    { id: "DR-133", name: "A. Kilbride", depot: "RUG", vehicle: "KX21 WQC", type: "18t rigid", hosLeft: 7.1, hosTotal: 9, status: "available", load: null, phone: "ext 4133" },
    { id: "DR-140", name: "T. Nkemelu", depot: "LDS", vehicle: "KX25 HJK", type: "Artic 44t", hosLeft: 6.3, hosTotal: 9, status: "driving", load: "KF-8431", phone: "ext 4140" },
    { id: "DR-152", name: "J. Fenwick", depot: "LDS", vehicle: "KX23 CZA", type: "7.5t", hosLeft: 8.0, hosTotal: 9, status: "available", load: null, phone: "ext 4152" },
    { id: "DR-166", name: "P. Achebe", depot: "AVO", vehicle: "KX22 NNB", type: "18t rigid", hosLeft: 2.1, hosTotal: 9, status: "driving", load: "KF-8419", phone: "ext 4166" },
    { id: "DR-171", name: "L. Sandvik", depot: "AVO", vehicle: "KX24 PDM", type: "Artic 44t", hosLeft: 4.8, hosTotal: 9, status: "loading", load: "KF-8423", phone: "ext 4171" },
    { id: "DR-178", name: "C. Boateng", depot: "RUG", vehicle: "KX25 TGH", type: "Artic 44t", hosLeft: 8.4, hosTotal: 9, status: "available", load: null, phone: "ext 4178" },
    { id: "DR-183", name: "H. Almeida", depot: "DAR", vehicle: "KX21 XSR", type: "7.5t", hosLeft: 6.9, hosTotal: 9, status: "available", load: null, phone: "ext 4183" }
  ];

  D.customers = [
    "Ashcombe Retail", "Pemberton Foods", "Vantage Components", "Cobham Garden Co",
    "Ellis & Pike", "Wexford Beverages", "Tarn Pharmaceuticals", "Marlow Home",
    "Beckworth Timber", "Orrell Electrical"
  ];

  /* minute offsets are from "now" so the board always reads as live */
  D.loads = [
    { id: "KF-8412", customer: "Ashcombe Retail", from: "DAR", to: "LDS", pallets: 22, kg: 11400, status: "in transit", driver: "DR-104", etaMin: 74, windowMin: 60, delay: 14, priority: "high", temp: null, lane: "DAR-LDS", ref: "ASH-77120" },
    { id: "KF-8419", customer: "Wexford Beverages", from: "AVO", to: "RUG", pallets: 18, kg: 9600, status: "in transit", driver: "DR-166", etaMin: 132, windowMin: 150, delay: 0, priority: "normal", temp: 4, lane: "AVO-RUG", ref: "WXB-33104" },
    { id: "KF-8427", customer: "Pemberton Foods", from: "DAR", to: "AVO", pallets: 12, kg: 6100, status: "loading", driver: "DR-118", etaMin: 210, windowMin: 240, delay: 0, priority: "normal", temp: 2, lane: "DAR-AVO", ref: "PEM-90881" },
    { id: "KF-8409", customer: "Vantage Components", from: "RUG", to: "DAR", pallets: 26, kg: 15800, status: "in transit", driver: "DR-121", etaMin: 41, windowMin: 45, delay: 9, priority: "high", temp: null, lane: "RUG-DAR", ref: "VAN-55207" },
    { id: "KF-8431", customer: "Cobham Garden Co", from: "LDS", to: "RUG", pallets: 20, kg: 8700, status: "in transit", driver: "DR-140", etaMin: 96, windowMin: 120, delay: 0, priority: "normal", temp: null, lane: "LDS-RUG", ref: "CGC-11493" },
    { id: "KF-8423", customer: "Tarn Pharmaceuticals", from: "AVO", to: "DAR", pallets: 8, kg: 2400, status: "loading", driver: "DR-171", etaMin: 168, windowMin: 180, delay: 0, priority: "high", temp: 15, lane: "AVO-DAR", ref: "TRN-66018" },
    { id: "KF-8436", customer: "Ellis & Pike", from: "DAR", to: "RUG", pallets: 14, kg: 7300, status: "planned", driver: null, etaMin: null, windowMin: 70, delay: 0, priority: "normal", temp: null, lane: "DAR-RUG", ref: "ELP-22940" },
    { id: "KF-8437", customer: "Marlow Home", from: "RUG", to: "LDS", pallets: 30, kg: 16200, status: "planned", driver: null, etaMin: null, windowMin: 105, delay: 0, priority: "normal", temp: null, lane: "RUG-LDS", ref: "MWH-47311" },
    { id: "KF-8438", customer: "Beckworth Timber", from: "LDS", to: "AVO", pallets: 24, kg: 18900, status: "planned", driver: null, etaMin: null, windowMin: 150, delay: 0, priority: "low", temp: null, lane: "LDS-AVO", ref: "BWT-81002" },
    { id: "KF-8439", customer: "Orrell Electrical", from: "AVO", to: "RUG", pallets: 10, kg: 4300, status: "planned", driver: null, etaMin: null, windowMin: 210, delay: 0, priority: "normal", temp: null, lane: "AVO-RUG", ref: "ORE-19377" },
    { id: "KF-8440", customer: "Pemberton Foods", from: "DAR", to: "LDS", pallets: 16, kg: 8200, status: "planned", driver: null, etaMin: null, windowMin: 300, delay: 0, priority: "high", temp: 2, lane: "DAR-LDS", ref: "PEM-90902" },
    { id: "KF-8402", customer: "Ashcombe Retail", from: "RUG", to: "AVO", pallets: 19, kg: 9100, status: "delivered", driver: "DR-133", etaMin: -95, windowMin: -120, delay: 0, priority: "normal", temp: null, lane: "RUG-AVO", ref: "ASH-77088" },
    { id: "KF-8404", customer: "Wexford Beverages", from: "LDS", to: "DAR", pallets: 21, kg: 10200, status: "delivered", driver: "DR-152", etaMin: -160, windowMin: -180, delay: 22, priority: "normal", temp: 4, lane: "LDS-DAR", ref: "WXB-33088" },
    { id: "KF-8406", customer: "Vantage Components", from: "DAR", to: "AVO", pallets: 9, kg: 5100, status: "delivered", driver: "DR-183", etaMin: -220, windowMin: -240, delay: 0, priority: "normal", temp: null, lane: "DAR-AVO", ref: "VAN-55188" },
    { id: "KF-8414", customer: "Cobham Garden Co", from: "RUG", to: "DAR", pallets: 15, kg: 6900, status: "exception", driver: "DR-178", etaMin: 58, windowMin: 30, delay: 41, priority: "high", temp: null, lane: "RUG-DAR", ref: "CGC-11510" },
    { id: "KF-8416", customer: "Marlow Home", from: "LDS", to: "RUG", pallets: 11, kg: 4700, status: "at risk", driver: "DR-140", etaMin: 88, windowMin: 75, delay: 18, priority: "normal", temp: null, lane: "LDS-RUG", ref: "MWH-47290" },
    { id: "KF-8420", customer: "Ellis & Pike", from: "AVO", to: "LDS", pallets: 13, kg: 6400, status: "at risk", driver: "DR-166", etaMin: 245, windowMin: 210, delay: 35, priority: "normal", temp: null, lane: "AVO-LDS", ref: "ELP-22918" },
    { id: "KF-8422", customer: "Tarn Pharmaceuticals", from: "DAR", to: "RUG", pallets: 6, kg: 1900, status: "in transit", driver: "DR-118", etaMin: 120, windowMin: 130, delay: 0, priority: "high", temp: 15, lane: "DAR-RUG", ref: "TRN-65990" },
    { id: "KF-8425", customer: "Beckworth Timber", from: "RUG", to: "LDS", pallets: 28, kg: 20100, status: "in transit", driver: "DR-121", etaMin: 155, windowMin: 165, delay: 0, priority: "low", temp: null, lane: "RUG-LDS", ref: "BWT-80977" },
    { id: "KF-8429", customer: "Orrell Electrical", from: "LDS", to: "DAR", pallets: 7, kg: 2800, status: "loading", driver: "DR-152", etaMin: 190, windowMin: 210, delay: 0, priority: "normal", temp: null, lane: "LDS-DAR", ref: "ORE-19360" }
  ];

  D.incidents = [
    { id: "EX-3301", load: "KF-8414", type: "Refused delivery", severity: "high", openedMin: -38, depot: "DAR", detail: "Consignee rejected two pallets: damaged shrink wrap on delivery. Return to crossdock booked, credit note pending.", owner: "S. Whitlock", status: "open" },
    { id: "EX-3302", load: "KF-8420", type: "Road closure", severity: "medium", openedMin: -64, depot: "AVO", detail: "A-road closed for resurfacing; 22 mile diversion adds 35 minutes. Customer notified of revised window.", owner: "P. Achebe", status: "open" },
    { id: "EX-3303", load: "KF-8409", type: "Driver hours", severity: "high", openedMin: -12, depot: "RUG", detail: "Driver at 1h 24m remaining on a 45m run plus return. Relief driver required at Dartford or the return leg is cancelled.", owner: "M. Duarte", status: "open" },
    { id: "EX-3304", load: "KF-8416", type: "Late departure", severity: "medium", openedMin: -95, depot: "LDS", detail: "Trailer swap delayed loading by 18 minutes. Recovery planned via M1 services handover.", owner: "T. Nkemelu", status: "acknowledged" },
    { id: "EX-3305", load: "KF-8404", type: "Late delivery", severity: "low", openedMin: -320, depot: "LDS", detail: "Delivered 22 minutes outside the booked window. Store accepted; logged for the weekly review.", owner: "J. Fenwick", status: "resolved" },
    { id: "EX-3306", load: "KF-8402", type: "Temperature excursion", severity: "medium", openedMin: -410, depot: "RUG", detail: "Chiller probe logged 5.2C for nine minutes at the rear door. Product quarantined on arrival, customer QA informed.", owner: "A. Kilbride", status: "resolved" },
    { id: "EX-3307", load: "KF-8438", type: "Oversize load", severity: "low", openedMin: -20, depot: "LDS", detail: "Timber packs exceed standard deck height; needs a step-frame rather than the planned curtain-sider.", owner: "unassigned", status: "open" }
  ];

  D.lanes = [
    { name: "DAR → LDS", otd: 94, loads: 128, avgH: 4.6 },
    { name: "RUG → DAR", otd: 91, loads: 164, avgH: 2.9 },
    { name: "AVO → RUG", otd: 88, loads: 96, avgH: 2.2 },
    { name: "LDS → RUG", otd: 96, loads: 112, avgH: 1.8 },
    { name: "DAR → AVO", otd: 83, loads: 74, avgH: 3.4 },
    { name: "AVO → LDS", otd: 79, loads: 58, avgH: 5.1 },
    { name: "RUG → LDS", otd: 93, loads: 141, avgH: 2.4 },
    { name: "LDS → DAR", otd: 87, loads: 103, avgH: 4.9 }
  ];

  /* on-time performance, last 14 days, by depot */
  D.otd = [
    { day: "24 Nov", DAR: 92, RUG: 95, LDS: 88, AVO: 84 },
    { day: "25 Nov", DAR: 94, RUG: 93, LDS: 90, AVO: 86 },
    { day: "26 Nov", DAR: 90, RUG: 96, LDS: 87, AVO: 82 },
    { day: "27 Nov", DAR: 88, RUG: 94, LDS: 91, AVO: 85 },
    { day: "28 Nov", DAR: 95, RUG: 92, LDS: 89, AVO: 88 },
    { day: "29 Nov", DAR: 93, RUG: 97, LDS: 92, AVO: 87 },
    { day: "30 Nov", DAR: 91, RUG: 95, LDS: 86, AVO: 80 },
    { day: "1 Dec", DAR: 89, RUG: 93, LDS: 90, AVO: 83 },
    { day: "2 Dec", DAR: 96, RUG: 94, LDS: 93, AVO: 89 },
    { day: "3 Dec", DAR: 94, RUG: 96, LDS: 88, AVO: 86 },
    { day: "4 Dec", DAR: 92, RUG: 91, LDS: 87, AVO: 84 },
    { day: "5 Dec", DAR: 90, RUG: 93, LDS: 91, AVO: 85 },
    { day: "6 Dec", DAR: 93, RUG: 95, LDS: 89, AVO: 88 },
    { day: "7 Dec", DAR: 95, RUG: 96, LDS: 92, AVO: 90 }
  ];

  D.scanTemplate = [
    { at: -300, what: "Load created", where: "Planner: A. Mercer" },
    { at: -260, what: "Collection booked", where: "Carrier slot confirmed" },
    { at: -180, what: "Loaded at origin", where: "Dock scan, pallets verified" },
    { at: -150, what: "Departed origin", where: "Gate ANPR logged" },
    { at: -60, what: "Arrived at hub", where: "Inbound scan" },
    { at: 0, what: "Out for delivery", where: "Route released to driver" }
  ];

  window.KF = D;
})();

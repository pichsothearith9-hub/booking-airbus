"use strict";
const buses = [
  {
    id: 1,
    operator: "VET",
    name: "Air Bus (Middle-left toilet)",
    from: "Phnom Penh",
    to: "Siem Reap",
    depart: "07:00",
    arrive: "14:00",
    duration: "07:00h",
    price: 15,
    oldPrice: 18,
    seats: 35,
    available: 10,
    boarding: "Phnom Penh (Cannon Rifle Roundabout Park)",
    dropoff: "Siem Reap Bus Station",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 2,
    operator: "VET",
    name: "Air Bus First Class",
    from: "Phnom Penh",
    to: "Siem Reap",
    depart: "12:30",
    arrive: "19:30",
    duration: "07:00h",
    price: 26,
    oldPrice: 28,
    seats: 35,
    available: 10,
    boarding: "Phnom Penh (Cannon Rifle Roundabout Park)",
    dropoff: "Siem Reap Bus Station",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 3,
    operator: "MEKONG",
    name: "Luxury Sleeper Bus",
    from: "Phnom Penh",
    to: "Siem Reap",
    depart: "20:00",
    arrive: "03:00",
    duration: "07:00h",
    price: 22,
    oldPrice: 25,
    seats: 30,
    available: 8,
    boarding: "Phnom Penh Night Market",
    dropoff: "Siem Reap Center",
    image:
      "https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 4,
    operator: "GIANT IBIS",
    name: "Premium Express",
    from: "Phnom Penh",
    to: "Kampot",
    depart: "08:30",
    arrive: "11:30",
    duration: "03:00h",
    price: 12,
    oldPrice: 15,
    seats: 24,
    available: 12,
    boarding: "Phnom Penh Office",
    dropoff: "Kampot Center",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 5,
    operator: "VET",
    name: "Air Bus First Class",
    from: "Phnom Penh",
    to: "Sihanoukville",
    depart: "14:00",
    arrive: "18:00",
    duration: "04:00h",
    price: 18,
    oldPrice: 20,
    seats: 32,
    available: 6,
    boarding: "Phnom Penh Central",
    dropoff: "Sihanoukville Station",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 6,
    operator: "VET",
    name: "Air Bus Express",
    from: "Phnom Penh",
    to: "Battambang",
    depart: "07:30",
    arrive: "12:30",
    duration: "05:00h",
    price: 10,
    oldPrice: 12,
    seats: 35,
    available: 14,
    boarding: "Phnom Penh Central",
    dropoff: "Battambang Bus Station",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 7,
    operator: "MEKONG",
    name: "Express Bus",
    from: "Phnom Penh",
    to: "Banteay Meanchey (Sisophon)",
    depart: "06:30",
    arrive: "12:30",
    duration: "06:00h",
    price: 11,
    oldPrice: 13,
    seats: 30,
    available: 9,
    boarding: "Phnom Penh Central",
    dropoff: "Sisophon Bus Station",
    image:
      "https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 8,
    operator: "VET",
    name: "Air Bus Standard",
    from: "Phnom Penh",
    to: "Kampong Cham",
    depart: "08:00",
    arrive: "10:30",
    duration: "02:30h",
    price: 5,
    oldPrice: 6,
    seats: 35,
    available: 20,
    boarding: "Phnom Penh Central",
    dropoff: "Kampong Cham Bus Station",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 9,
    operator: "VET",
    name: "Air Bus Standard",
    from: "Phnom Penh",
    to: "Tbong Khmum (Suong)",
    depart: "09:00",
    arrive: "11:30",
    duration: "02:30h",
    price: 5,
    oldPrice: 6,
    seats: 35,
    available: 18,
    boarding: "Phnom Penh Central",
    dropoff: "Suong Bus Station",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 10,
    operator: "MEKONG",
    name: "Mini Van",
    from: "Phnom Penh",
    to: "Kampong Chhnang",
    depart: "09:00",
    arrive: "11:00",
    duration: "02:00h",
    price: 4,
    oldPrice: 5,
    seats: 15,
    available: 7,
    boarding: "Phnom Penh Central",
    dropoff: "Kampong Chhnang Center",
    image:
      "https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 11,
    operator: "VET",
    name: "Air Bus Standard",
    from: "Phnom Penh",
    to: "Kampong Speu (Chbar Mon)",
    depart: "08:00",
    arrive: "09:30",
    duration: "01:30h",
    price: 3,
    oldPrice: 4,
    seats: 35,
    available: 22,
    boarding: "Phnom Penh Central",
    dropoff: "Chbar Mon Station",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 12,
    operator: "VET",
    name: "Air Bus Express",
    from: "Phnom Penh",
    to: "Kampong Thom",
    depart: "07:30",
    arrive: "10:30",
    duration: "03:00h",
    price: 7,
    oldPrice: 8,
    seats: 35,
    available: 15,
    boarding: "Phnom Penh Central",
    dropoff: "Kampong Thom Bus Station",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 13,
    operator: "MEKONG",
    name: "Mini Van",
    from: "Phnom Penh",
    to: "Kandal (Ta Khmau)",
    depart: "10:00",
    arrive: "10:45",
    duration: "00:45h",
    price: 2,
    oldPrice: 3,
    seats: 15,
    available: 11,
    boarding: "Phnom Penh Central",
    dropoff: "Ta Khmau Center",
    image:
      "https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 14,
    operator: "GIANT IBIS",
    name: "Premium Express",
    from: "Phnom Penh",
    to: "Kep",
    depart: "07:30",
    arrive: "11:00",
    duration: "03:30h",
    price: 9,
    oldPrice: 11,
    seats: 24,
    available: 10,
    boarding: "Phnom Penh Office",
    dropoff: "Kep Center",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 15,
    operator: "VET",
    name: "Air Bus First Class",
    from: "Phnom Penh",
    to: "Koh Kong",
    depart: "07:00",
    arrive: "12:00",
    duration: "05:00h",
    price: 12,
    oldPrice: 14,
    seats: 32,
    available: 12,
    boarding: "Phnom Penh Central",
    dropoff: "Koh Kong Bus Station",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 16,
    operator: "MEKONG",
    name: "Express Bus",
    from: "Phnom Penh",
    to: "Kratie",
    depart: "07:30",
    arrive: "12:30",
    duration: "05:00h",
    price: 10,
    oldPrice: 12,
    seats: 30,
    available: 13,
    boarding: "Phnom Penh Central",
    dropoff: "Kratie Bus Station",
    image:
      "https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 17,
    operator: "VET",
    name: "Air Bus Express",
    from: "Phnom Penh",
    to: "Mondulkiri (Sen Monorom)",
    depart: "07:00",
    arrive: "13:30",
    duration: "06:30h",
    price: 14,
    oldPrice: 16,
    seats: 35,
    available: 8,
    boarding: "Phnom Penh Central",
    dropoff: "Sen Monorom Center",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 18,
    operator: "MEKONG",
    name: "Express Bus",
    from: "Phnom Penh",
    to: "Oddar Meanchey (Samraong)",
    depart: "06:30",
    arrive: "14:30",
    duration: "08:00h",
    price: 14,
    oldPrice: 16,
    seats: 30,
    available: 10,
    boarding: "Phnom Penh Central",
    dropoff: "Samraong Center",
    image:
      "https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 19,
    operator: "VET",
    name: "Air Bus Express",
    from: "Phnom Penh",
    to: "Pailin",
    depart: "07:00",
    arrive: "13:00",
    duration: "06:00h",
    price: 11,
    oldPrice: 13,
    seats: 35,
    available: 16,
    boarding: "Phnom Penh Central",
    dropoff: "Pailin Center",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 20,
    operator: "MEKONG",
    name: "Express Bus",
    from: "Phnom Penh",
    to: "Preah Vihear (Tbeng Meanchey)",
    depart: "07:00",
    arrive: "14:00",
    duration: "07:00h",
    price: 13,
    oldPrice: 15,
    seats: 30,
    available: 9,
    boarding: "Phnom Penh Central",
    dropoff: "Tbeng Meanchey Center",
    image:
      "https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 21,
    operator: "VET",
    name: "Air Bus Standard",
    from: "Phnom Penh",
    to: "Prey Veng",
    depart: "09:00",
    arrive: "11:30",
    duration: "02:30h",
    price: 4,
    oldPrice: 5,
    seats: 35,
    available: 19,
    boarding: "Phnom Penh Central",
    dropoff: "Prey Veng Bus Station",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 22,
    operator: "VET",
    name: "Air Bus Express",
    from: "Phnom Penh",
    to: "Pursat",
    depart: "08:00",
    arrive: "12:00",
    duration: "04:00h",
    price: 8,
    oldPrice: 9,
    seats: 35,
    available: 17,
    boarding: "Phnom Penh Central",
    dropoff: "Pursat Bus Station",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 23,
    operator: "MEKONG",
    name: "Luxury Bus",
    from: "Phnom Penh",
    to: "Ratanakiri (Banlung)",
    depart: "06:30",
    arrive: "15:30",
    duration: "09:00h",
    price: 17,
    oldPrice: 19,
    seats: 30,
    available: 7,
    boarding: "Phnom Penh Central",
    dropoff: "Banlung Center",
    image:
      "https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 24,
    operator: "VET",
    name: "Air Bus First Class",
    from: "Phnom Penh",
    to: "Stung Treng",
    depart: "07:00",
    arrive: "14:00",
    duration: "07:00h",
    price: 14,
    oldPrice: 16,
    seats: 32,
    available: 11,
    boarding: "Phnom Penh Central",
    dropoff: "Stung Treng Bus Station",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 25,
    operator: "VET",
    name: "Air Bus Standard",
    from: "Phnom Penh",
    to: "Svay Rieng",
    depart: "08:00",
    arrive: "11:00",
    duration: "03:00h",
    price: 5,
    oldPrice: 6,
    seats: 35,
    available: 21,
    boarding: "Phnom Penh Central",
    dropoff: "Svay Rieng Bus Station",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 26,
    operator: "MEKONG",
    name: "Mini Van",
    from: "Phnom Penh",
    to: "Takeo (Doun Kaev)",
    depart: "08:30",
    arrive: "10:00",
    duration: "01:30h",
    price: 3,
    oldPrice: 4,
    seats: 15,
    available: 9,
    boarding: "Phnom Penh Central",
    dropoff: "Doun Kaev Center",
    image:
      "https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?auto=format&fit=crop&w=500&q=80",
  },
];
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const today = new Date();

const iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);

$("#travelDate").min = iso;
$("#travelDate").value = iso;
$("#bookingDate").min = iso;

let selectedBus = null;
let pendingBooking = null;
let scanner = null;

let bookings = JSON.parse(localStorage.getItem("triply-bookings") || "[]");

let activeTime = "all";

function money(amount) {
  return "$" + Number(amount).toFixed(2);
}

function show(id) {
  $("#" + id).classList.add("open");
}

function hide(id) {
  $("#" + id).classList.remove("open");
}

function timeGroup(time) {
  const hour = Number(time.split(":")[0]);
  if (hour < 12) return "morning";
  if (hour < 18) return "afternoon";
  return "evening";
}
function filtered() {
  const from = $("#fromCity").value;
  const to = $("#toCity").value;
  return buses.filter((bus) => {
    const correctRoute = bus.from === from && (!to || bus.to === to);

    const correctTime =
      activeTime === "all" || timeGroup(bus.depart) === activeTime;

    return correctRoute && correctTime;
  });
}

function render() {
  const list = filtered();

  $("#resultCount").textContent = `រកឃើញ ${list.length} ជើងឡានក្រុង`;

  $("#busList").innerHTML = list
    .map(
      (bus) => `

    <article class="bus-card">

      <div class="bus-main">

        <img
          class="bus-image"
          src="${bus.image}"
          alt="${bus.name}"
        >

        <div>

          <div class="operator">${bus.operator}</div>

          <div class="bus-name">
            ${bus.name}
          </div>

          <div class="bus-desc">
            ផ្លូវផ្ទាល់ • មានម៉ាស៊ីនត្រជាក់
          </div>

        </div>

        <div class="schedule">

          <div>
            <small>Departure</small>
            <strong>${bus.depart}</strong>
          </div>

          <span>⟶</span>

          <div>
            <small>Duration</small>
            <strong class="duration">${bus.duration}</strong>
          </div>

          <span>⟶</span>

          <div>
            <small>Arrival</small>
            <strong>${bus.arrive}</strong>
          </div>

        </div>

        <div class="seats-price">

          <div class="seats">
            ${bus.available}/${bus.seats} Seats
          </div>

          <div class="price">
            <span class="old-price">
              ${money(bus.oldPrice)}
            </span>
            ${money(bus.price)}
          </div>

        </div>

      </div>

      <div class="bus-bottom">

        <span>
          <i class="fa-solid fa-location-dot"></i>
          Boarding: ${bus.boarding} · ${bus.depart}
        </span>

        <span>
          <i class="fa-solid fa-location-dot"></i>
          Drop Off: ${bus.dropoff} · ${bus.arrive}
        </span>

        <button
          class="book-btn"
          data-book="${bus.id}"
        >
          Book Now
        </button>

      </div>

    </article>

  `,
    )
    .join("");

  $("#emptyState").hidden = list.length > 0;
}

function setTime(time) {
  activeTime = time;

  $("#timeFilter").value = time;

  $$(".chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.time === time);
  });

  render();
}

$("#searchBtn").addEventListener("click", () => {
  if ($("#fromCity").value === $("#toCity").value) {
    alert("សូមជ្រើសរើសទីក្រុងចេញ និងទៅកាន់ខុសគ្នា");
    return;
  }

  render();

  $("#results").scrollIntoView({
    behavior: "smooth",
  });
});

$("#timeFilter").addEventListener("change", (event) => {
  setTime(event.target.value);
});

$("#timeChips").addEventListener("click", (event) => {
  const chip = event.target.closest("[data-time]");

  if (chip) {
    setTime(chip.dataset.time);
  }
});

$("#busList").addEventListener("click", (event) => {
  const button = event.target.closest("[data-book]");

  if (!button) return;

  selectedBus = buses.find((bus) => bus.id === Number(button.dataset.book));

  openBooking();
});

function openBooking() {
  $("#bookingTripInfo").textContent =
    `${selectedBus.from} → ${selectedBus.to} · ${selectedBus.depart} · ${selectedBus.operator}`;

  $("#bookingDate").value = $("#travelDate").value || iso;

  $("#seatCount").value = "1";

  updateBookingTotal();

  show("bookingOverlay");
}

function updateBookingTotal() {
  const count = Number($("#seatCount").value);

  $("#bookingTotal").textContent = money(selectedBus.price * count);
}

$("#seatCount").addEventListener("change", updateBookingTotal);

$("#bookingForm").addEventListener("submit", (event) => {
  event.preventDefault();

  if (!$("#bookingForm").reportValidity()) {
    return;
  }

  const count = Number($("#seatCount").value);

  if (count > selectedBus.available) {
    alert("ចំនួនកៅអីមិនគ្រប់គ្រាន់ទេ");
    return;
  }

  pendingBooking = {
    name: $("#passengerName").value.trim(),

    phone: $("#passengerPhone").value.trim(),

    date: $("#bookingDate").value,

    count: count,

    total: selectedBus.price * count,

    bus: selectedBus,

    method: "ABA KHQR",
  };

  $("#paymentAmount").textContent = money(pendingBooking.total);

  hide("bookingOverlay");

  show("paymentOverlay");
});
$("#payNowBtn").addEventListener("click", () => {
  if (!pendingBooking) return;

  pendingBooking.method = $('input[name="paymentMethod"]:checked').value;
  const code =
    "TRP-" +
    Date.now().toString(36).toUpperCase() +
    "-" +
    Math.random().toString(36).slice(2, 6).toUpperCase();

  const booking = {
    ...pendingBooking,

    code: code,

    status: "PAID",

    used: false,

    createdAt: new Date().toISOString(),
  };

  bookings.push(booking);

  localStorage.setItem("triply-bookings", JSON.stringify(bookings));

  pendingBooking = null;

  hide("paymentOverlay");

  showTicket(booking);

  render();
});
function showTicket(booking) {
  $("#ticketFrom").textContent = booking.bus.from;

  $("#ticketTo").textContent = booking.bus.to;

  $("#ticketDetails").innerHTML = `

    <div>
      <b>Passenger</b><br>
      ${booking.name}
    </div>

    <div>
      <b>Travel date</b><br>
      ${booking.date}
    </div>

    <div>
      <b>Departure</b><br>
      ${booking.bus.depart}
    </div>

    <div>
      <b>Seats</b><br>
      ${booking.count}
    </div>

    <div>
      <b>Phone</b><br>
      ${booking.phone}
    </div>

    <div>
      <b>Paid</b><br>
      ${money(booking.total)}
    </div>

  `;

  $("#ticketCode").textContent = booking.code;

  $("#ticketQr").innerHTML = "";

  new QRCode($("#ticketQr"), {
    text: booking.code,

    width: 170,

    height: 170,

    correctLevel: QRCode.CorrectLevel.M,
  });

  show("ticketOverlay");
}

$("#doneTicketBtn").addEventListener("click", () => {
  hide("ticketOverlay");
});

// ======================================
// MY TICKETS
// ======================================

$("#myTicketsBtn").addEventListener("click", () => {
  const list = [...bookings].reverse();

  $("#myTicketsList").innerHTML = list.length
    ? list
        .map(
          (booking) => `

      <div class="ticket-row">

        <b>
          ${booking.bus.from} → ${booking.bus.to}
        </b>

        <br>

        ${booking.date} · ${booking.bus.depart}

        <br>

        Booking ID:
        <b>${booking.code}</b>

        <br>

        Status:
        ${booking.used ? "USED" : "PAID"}

        <br>

        <button
          class="outline-btn"
          data-ticket="${booking.code}"
        >
          បង្ហាញ QR
        </button>

      </div>

    `,
        )
        .join("")
    : "មិនទាន់មានការកក់សំបុត្រទេ។";

  show("myTicketsOverlay");
});

$("#myTicketsList").addEventListener("click", (event) => {
  const code = event.target.dataset.ticket;

  const booking = bookings.find((item) => item.code === code);

  if (booking) {
    hide("myTicketsOverlay");

    showTicket(booking);
  }
});

// ======================================
// CLOSE MODALS
// ======================================

$$("[data-close]").forEach((button) => {
  button.addEventListener("click", () => {
    hide(button.dataset.close);

    if (button.dataset.close === "scannerOverlay") {
      stopScanner();
    }
  });
});

$$(".overlay").forEach((overlay) => {
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      overlay.classList.remove("open");

      if (overlay.id === "scannerOverlay") {
        stopScanner();
      }
    }
  });
});

// ======================================
// STAFF QR SCANNER
// ======================================

function scanCode(code) {
  const booking = bookings.find((item) => item.code === String(code).trim());

  if (!booking) {
    setScan("រកមិនឃើញ Booking ID នេះទេ។", false);

    return;
  }

  if (booking.status !== "PAID") {
    setScan("សំបុត្រមិនទាន់បានបង់ប្រាក់ទេ។", false);

    return;
  }

  if (booking.used) {
    setScan(`សំបុត្រនេះបានប្រើរួចហើយ! (${booking.code})`, false);

    return;
  }

  booking.used = true;

  booking.usedAt = new Date().toISOString();

  localStorage.setItem("triply-bookings", JSON.stringify(bookings));

  setScan(
    `ត្រឹមត្រូវ! អនុញ្ញាតឱ្យឡើងឡាន។ ${booking.name} · ${booking.bus.from} → ${booking.bus.to} · ${booking.code}`,
    true,
  );
}

function setScan(message, success) {
  $("#scanResult").className = "scan-result " + (success ? "good" : "bad");

  $("#scanResult").textContent = message;
}

function stopScanner() {
  if (scanner) {
    scanner.stop().catch(() => {});

    scanner.clear();

    scanner = null;
  }
}

$("#staffScanBtn").addEventListener("click", () => {
  show("scannerOverlay");

  $("#scanResult").textContent = "";

  if (window.Html5Qrcode) {
    scanner = new Html5Qrcode("qrReader");

    scanner
      .start(
        { facingMode: "environment" },

        {
          fps: 10,
          qrbox: {
            width: 220,
            height: 220,
          },
        },

        (text) => {
          scanCode(text);

          stopScanner();
        },

        () => {},
      )
      .catch(() => {
        setScan(
          "មិនអាចបើកកាមេរ៉ាបានទេ។ សូមប្រើការបញ្ចូល Booking ID ដោយដៃ។",
          false,
        );
      });
  }
});

$("#manualScanBtn").addEventListener("click", () => {
  scanCode($("#manualCode").value);
});

$("#manualCode").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    scanCode(event.target.value);
  }
});
render();

const menuItems = document.querySelectorAll(".menu-item");

menuItems.forEach((item) => {
  item.querySelector("a").addEventListener("click", function (e) {
    e.preventDefault();

    const isOpen = item.classList.contains("active");

    menuItems.forEach((menu) => {
      menu.classList.remove("active");
    });

    if (!isOpen) {
      item.classList.add("active");
    }
  });
});

// Click outside to close
document.addEventListener("click", function (e) {
  if (!e.target.closest(".menu-item")) {
    menuItems.forEach((item) => {
      item.classList.remove("active");
    });
  }
});
function toggleLanguage() {
  document.getElementById("languageOptions").classList.toggle("show");
}

function changeLanguage(lang, name, flag) {
  document.getElementById("selectedText").textContent = name;

  document.getElementById("selectedFlag").src =
    `https://flagcdn.com/w40/${flag}.png`;

  document.documentElement.lang = lang;

  document.getElementById("languageOptions").classList.remove("show");

  console.log("Selected language:", lang);
} 
// =====================================
// TRIPLY LANGUAGE SWITCHER
// KHMER / ENGLISH / KOREAN / CHINESE
// =====================================

function toggleLanguage() {
    document.getElementById("languageOptions")
        .classList.toggle("show");
}


// GOOGLE TRANSLATE INITIALIZATION
function googleTranslateElementInit() {

    new google.translate.TranslateElement({

        pageLanguage: 'km',

        includedLanguages: 'km,en,ko,zh-CN',

        autoDisplay: false

    }, 'google_translate_element');

}


// CHANGE LANGUAGE
function changeLanguage(lang, name, flag) {

    // Change selected flag
    document.getElementById("selectedFlag").src =
        `https://flagcdn.com/w40/${flag}.png`;

    // Change selected language name
    document.getElementById("selectedText").textContent = name;

    // Close dropdown
    document.getElementById("languageOptions")
        .classList.remove("show");

    // Change HTML language
    document.documentElement.lang = lang;

    // Get Google Translate dropdown
    const select = document.querySelector(".goog-te-combo");

    if (select) {

        select.value = lang;

        select.dispatchEvent(new Event("change"));

    } else {

        console.log("Google Translate is loading...");

    }

}


// CLOSE DROPDOWN WHEN CLICK OUTSIDE
document.addEventListener("click", function(event) {

    const switcher = document.querySelector(".language-switcher");

    if (switcher && !switcher.contains(event.target)) {

        document.getElementById("languageOptions")
            .classList.remove("show");

    }

});

// LOGIN MODAL
const loginBtn = document.getElementById("loginBtn");
const loginOverlay = document.getElementById("loginOverlay");
const closeLogin = document.getElementById("closeLogin");

loginBtn.addEventListener("click", () => {
    loginOverlay.classList.add("active");
});

closeLogin.addEventListener("click", () => {
    loginOverlay.classList.remove("active");
});

loginOverlay.addEventListener("click", (e) => {
    if (e.target === loginOverlay) {
        loginOverlay.classList.remove("active");
    }
});
document.getElementById("togglePassword").addEventListener("click", function () {
    const password = document.getElementById("loginPassword");
    if (password.type === "password") {
        password.type = "text";
        this.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        password.type = "password";
        this.classList.replace("fa-eye-slash", "fa-eye");
    }
});
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Login UI Demo! Please connect to your backend for real authentication.");
});
const registerOverlay = document.getElementById("registerOverlay");
const openRegister = document.getElementById("openRegister");
const closeRegister = document.getElementById("closeRegister");
const backToLogin = document.getElementById("backToLogin");

openRegister.addEventListener("click", function(e) {
    e.preventDefault();

    loginOverlay.classList.remove("active");
    registerOverlay.classList.add("active");
});

closeRegister.addEventListener("click", function() {
    registerOverlay.classList.remove("active");
});

backToLogin.addEventListener("click", function(e) {
    e.preventDefault();

    registerOverlay.classList.remove("active");
    loginOverlay.classList.add("active");
});

// ==================================
// REGISTER VALIDATION (FRONTEND DEMO)
// ==================================

document.getElementById("registerForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const phone = document.getElementById("registerPhone").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirm = document.getElementById("confirmPassword").value;

    if (password.length < 8) {
        alert("Password must contain at least 8 characters!");
        return;
    }

    if (password !== confirm) {
        alert("Passwords do not match!");
        return;
    }

    // Demo only: do not store passwords in localStorage.
    alert("Registration form completed! Connect PHP + MySQL to create your account.");

});

// CLOSE REGISTER WHEN CLICK OUTSIDE
registerOverlay.addEventListener("click", function(e) {
    if (e.target === registerOverlay) {
        registerOverlay.classList.remove("active");
    }
});

// Swap From and To
document.getElementById("swapCities").addEventListener("click", function () {

    const from = document.getElementById("fromCity");
    const to = document.getElementById("toCity");

    const temp = from.value;

    from.value = to.value;
    to.value = temp;

});

// Validate Search
document.getElementById("searchBtn").addEventListener("click", function () {

    const from = document.getElementById("fromCity").value;
    const to = document.getElementById("toCity").value;
    const date = document.getElementById("travelDate").value;

    if (!to) {
        alert("សូមជ្រើសរើសទីក្រុងគោលដៅ!");
        return;
    }

    if (from === to) {
        alert("ទីក្រុងចេញដំណើរ និងគោលដៅមិនអាចដូចគ្នាបានទេ!");
        return;
    }

    if (!date) {
        alert("សូមជ្រើសរើសថ្ងៃធ្វើដំណើរ!");
        return;
    }

    alert(
        "From: " + from +
        "\nTo: " + to +
        "\nDate: " + date
    );

});

const topbar = document.getElementById("topbar");

window.addEventListener("scroll", () => {
  topbar.classList.toggle("scrolled", window.scrollY > 30);
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const opened = mainNav.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", opened);

  menuToggle.innerHTML = opened
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

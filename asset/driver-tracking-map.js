"use strict";

(() => {
  const orders = document.getElementById("customerOrders");
  if (!orders) return;

  const dialog = document.createElement("dialog");
  dialog.className = "border-0 rounded-4 shadow p-3 p-md-4";
  dialog.style.width = "min(640px, calc(100% - 2rem))";
  dialog.setAttribute("aria-labelledby", "driverTrackingTitle");
  dialog.innerHTML = `
    <div class="d-flex justify-content-between align-items-center gap-3 mb-2">
      <h2 id="driverTrackingTitle" class="h5 mb-0">Vị trí tài xế · Mô phỏng</h2>
      <form method="dialog"><button class="btn btn-sm btn-outline-dark" autofocus>Đóng</button></form>
    </div>
    <div data-map class="border rounded mb-2" style="height: min(48vh, 360px)"></div>
    <p data-status class="small mb-0"></p>
    <a data-link href="#" target="_blank" rel="noopener noreferrer">Mở trên OpenStreetMap</a>`;
  document.body.append(dialog);

  const canvas = dialog.querySelector("[data-map]");
  const status = dialog.querySelector("[data-status]");
  const link = dialog.querySelector("[data-link]");
  let orderId;
  let map;
  let marker;

  function findButton() {
    return [...orders.querySelectorAll("[data-driver-map]")]
      .find(button => button.dataset.driverMap === orderId);
  }

  function refresh() {
    const button = findButton();
    if (!button) {
      canvas.hidden = true;
      link.hidden = true;
      status.textContent = "Đơn đã kết thúc theo dõi hoặc vị trí hiện không có sẵn.";
      return;
    }

    const lat = Number(button.dataset.latitude);
    const lon = Number(button.dataset.longitude);
    const position = [lat, lon];
    status.textContent = `Tọa độ mô phỏng: ${lat.toFixed(5)}, ${lon.toFixed(5)}`;
    link.href = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=16/${lat}/${lon}`;
    link.hidden = false;
    canvas.hidden = !window.L;
    if (!window.L) {
      status.textContent += " · Bản đồ nhúng chưa tải được.";
      return;
    }

    if (!map) {
      map = L.map(canvas, { scrollWheelZoom: false }).setView(position, 16);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(map);
      marker = L.circleMarker(position, {
        radius: 9, color: "#fff", weight: 2, fillColor: "#198754", fillOpacity: 1
      }).addTo(map);
    } else {
      marker.setLatLng(position);
      if (!map.getBounds().contains(position)) map.panTo(position);
    }
  }

  orders.addEventListener("click", event => {
    const button = event.target.closest("[data-driver-map]");
    if (!button) return;
    orderId = button.dataset.driverMap;
    dialog.showModal();
    refresh();
  });

  new MutationObserver(() => {
    if (dialog.open) refresh();
  }).observe(orders, { childList: true });

  dialog.addEventListener("close", () => {
    map?.remove();
    map = undefined;
    marker = undefined;
    (findButton() || document.getElementById("customerOrdersHeading"))?.focus();
  });
})();

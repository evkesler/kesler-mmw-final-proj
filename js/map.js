// ======================================================================
//  EDIT THIS PART: your five locations
//  - lat/lng: right-click a spot in Google Maps, click the numbers at the
//    top of the menu to copy them, and paste them here.
//  - page: the file each pin opens when clicked.
//  - label: which side of the pin the name appears on ("left", "right",
//    "top" or "bottom"). Change it if two labels overlap.
// ======================================================================
const locations = [
  { name: "Badshahi Mosque",   lat: 31.5880, lng: 74.3106, page: "locations/location1.html", label: "left"   },
  { name: "Data Darbar",       lat: 31.5785024371449, lng: 74.30409929589051, page: "locations/location2.html", label: "left"   },
  { name: "Hazuri Bagh",  lat: 31.58857617919333, lng: 74.31182949589078, page: "locations/location3.html", label: "top"    },
  { name: "Shrine of Shah Jamal", lat: 31.529814271386147, lng: 74.32899259798882, page: "locations/location4.html", label: "right" },
  { name: "Wazir Khan Mosque", lat: 31.583453827916713, lng: 74.3236574112328, page: "locations/location5.html", label: "bottom" },
];

// ======================================================================
//  You shouldn't need to change anything below this line.
// ======================================================================
const map = L.map("map");

// Map background from OpenStreetMap (the credit line is required by their terms)
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);

const markers = locations.map((loc) => {
  const marker = L.marker([loc.lat, loc.lng], { title: loc.name, alt: loc.name }).addTo(map);

  // Always-visible label next to each pin
  const side = loc.label || "right";
  // Leaflet's default pin is 25x41px and adds its own tooltip anchor of (16, -28),
  // so these offsets cancel that out and put each label's arrow right at the pin.
  const offsets = { right: [-2, 8], left: [-30, 8], top: [-16, -15], bottom: [-16, 30] };
  marker.bindTooltip(loc.name, { permanent: true, direction: side, offset: offsets[side] || offsets.right, className: "pin-label" });

  // Clicking the pin opens that location's page
  marker.on("click", () => { window.location.href = loc.page; });

  return marker;
});

// Zoom the map so all pins fit on screen
map.fitBounds(L.featureGroup(markers).getBounds().pad(0.1));
// Nudge the view south (positive y = down) so the pins sit a little higher on screen
map.panBy([0, -40], { animate: false });

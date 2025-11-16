class TouristSpot {
  constructor(name, lat, lng, visitors) {
    this.name = name;
    this.lat = lat;
    this.lng = lng;
    this.visitors = visitors;
  }
}

// data
const spots = [
  new TouristSpot("Monastery of Transfiguration", 8.114479,125.136420, [1200, 1500, 1700, 2000, 2300, 2500]),
  new TouristSpot("Kaamulan Grounds",8.159552,125.133741, [2427, 2453, 3472, 5000, 1600, 1900]),
  new TouristSpot("Plaza Rizal",  8.154221,125.128937,[500, 700, 950, 1100, 1300, 1600]),
  new TouristSpot("Mt. Capistrano", 8.010552, 125.177238, [400,258, 367, 600, 746, 609] ),
  new TouristSpot("Sabangan", 8.20831, 125.14765, [800, 950, 1200, 1600, 2000, 2400])
];

//initialize map
const map = L.map('map').setView([8.1545, 125.1322], 12);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// chart
const ctx = document.getElementById('visitorChart');
let visitorChart;

function updateChart(spot) {
  const data = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: `Visitors - ${spot.name}`, 
      data: spot.visitors,
      borderColor: '#a78bfa',
      backgroundColor: 'rgba(167,139,250,0.3)',
      fill: true,
      tension: 0.3
    }]
  };

  if (visitorChart) visitorChart.destroy();
  visitorChart = new Chart(ctx, {
    type: 'line',
    data: data,
    options: {
      responsive: true,
      scales: {
        y: { beginAtZero: true }
      },
      plugins: {
        legend: { display: true, position: 'bottom' }
      }
    }
  });
}

//Markers 
spots.forEach(spot => {
  const marker = L.marker([spot.lat, spot.lng]).addTo(map);
  marker.bindPopup(`<b>${spot.name}</b>`); 
  marker.on('click', () => updateChart(spot));
});

updateChart(spots[0]);

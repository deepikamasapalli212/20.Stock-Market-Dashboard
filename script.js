let chart;

function loadStock() {

const symbol = document.getElementById("symbolInput").value.trim().toUpperCase();
if (!symbol) return;

document.getElementById("stockInfo").innerHTML = "Loading...";

// Generate fake realistic stock data
let prices = [];
let basePrice = Math.random() * 200 + 100;

for (let i = 0; i < 30; i++) {
basePrice += (Math.random() - 0.5) * 5;
prices.push(parseFloat(basePrice.toFixed(2)));
}

const labels = Array.from({length: 30}, (_, i) => "Day " + (i + 1));

const latestPrice = prices[prices.length - 1];
const previousPrice = prices[prices.length - 2];

const change = latestPrice - previousPrice;
const changePercent = ((change / previousPrice) * 100).toFixed(2);

const changeClass = change >= 0 ? "green" : "red";

document.getElementById("stockInfo").innerHTML = `
<h3>${symbol}</h3>
<p>Price: $${latestPrice.toFixed(2)}</p>
<p class="${changeClass}">
Change: ${change.toFixed(2)} (${changePercent}%)
</p>
`;

drawChart(labels, prices, symbol);
}

function drawChart(labels, data, symbol) {

const ctx = document.getElementById("stockChart").getContext("2d");

if (chart) chart.destroy();

chart = new Chart(ctx, {
type: "line",
data: {
labels: labels,
datasets: [{
label: symbol + " Price",
data: data,
borderColor: "#4cafef",
backgroundColor: "rgba(76,175,239,0.2)",
fill: true,
tension: 0.3
}]
},
options: {
responsive: true,
plugins: {
legend: {
labels: { color: "white" }
}
},
scales: {
x: { ticks: { color: "white" } },
y: { ticks: { color: "white" } }
}
}
});
}

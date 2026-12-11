// 📦 Where our data lives
const DATA_URL = './data/data.json';

// 🚚 Go and get the data
async function loadData() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) throw new Error(`HTTP error ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('Could not load data:', error);
    return null;
  }
}

// ✏️ Put a value inside the element with this id
const setText = (id, value) => {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
};

// 🔢 Fill the 4 stat boxes
function renderStats(stats) {
  setText('stat-views', stats.views.toLocaleString('en-IN'));
  setText('stat-followers', stats.followers.toLocaleString('en-IN'));
  setText('stat-following', stats.following.toLocaleString('en-IN'));
  setText('stat-saved', stats.savedPosts.toLocaleString('en-IN'));
}

// 👤 Fill the profile card
function renderProfile(profile) {
  setText('profile-name', profile.name);
  setText('profile-username', profile.username);
}

// 📊 Draw the Profile Visit chart with our data
function renderVisitsChart(visits) {
  const chartBox = document.querySelector('#chart-profile-visit');
  if (!chartBox || typeof ApexCharts === 'undefined') return;

  chartBox.innerHTML = ''; // remove Mazer's old demo chart

  const chart = new ApexCharts(chartBox, {
    chart: { type: 'bar', height: 300, toolbar: { show: false } },
    series: [{ name: 'Visits', data: visits.map((v) => v.visits) }],
    xaxis: { categories: visits.map((v) => v.month) },
    colors: ['#435ebe'],
    dataLabels: { enabled: false },
    plotOptions: { bar: { borderRadius: 4 } },
  });
  chart.render();
}

// 🚀 Start
async function init() {
  const data = await loadData();
  if (!data) return;
  renderStats(data.stats);
  renderProfile(data.profile);
  renderVisitsChart(data.profileVisits);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
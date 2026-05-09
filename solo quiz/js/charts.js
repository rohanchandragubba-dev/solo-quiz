// charts.js — Chart rendering for MindSpace using Chart.js

let scoreChartInstance = null;
let topicChartInstance = null;

window.renderCharts = function(dates, scores, topicData) {
  const scoreCtx = document.getElementById('score-chart');
  const topicCtx = document.getElementById('topic-chart');
  
  if (!scoreCtx || !topicCtx) return;

  // Destroy existing charts to prevent duplication
  if (scoreChartInstance) scoreChartInstance.destroy();
  if (topicChartInstance) topicChartInstance.destroy();

  // Score History (Line Chart)
  scoreChartInstance = new Chart(scoreCtx, {
    type: 'line',
    data: {
      labels: dates,
      datasets: [{
        label: 'Score %',
        data: scores,
        borderColor: '#a855f7', // purple-main
        backgroundColor: 'rgba(168, 85, 247, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#22d3ee', // cyan-main
        pointBorderColor: '#fff',
        pointRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          grid: { color: 'rgba(255,255,255,0.05)' },
          ticks: { color: '#9ca3af' }
        },
        x: {
          grid: { display: false },
          ticks: { color: '#9ca3af' }
        }
      }
    }
  });

  // Topic Performance (Bar Chart)
  topicChartInstance = new Chart(topicCtx, {
    type: 'bar',
    data: {
      labels: topicData.labels,
      datasets: [{
        label: 'Average Score %',
        data: topicData.data,
        backgroundColor: [
          'rgba(168, 85, 247, 0.7)',
          'rgba(99, 102, 241, 0.7)',
          'rgba(34, 211, 238, 0.7)',
          'rgba(74, 222, 128, 0.7)',
          'rgba(245, 158, 11, 0.7)'
        ],
        borderColor: [
          '#a855f7',
          '#6366f1',
          '#22d3ee',
          '#4ade80',
          '#f59e0b'
        ],
        borderWidth: 1,
        borderRadius: 3,
        barThickness: 12,
        maxBarThickness: 16
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          grid: { color: 'rgba(255,255,255,0.05)' },
          ticks: { color: '#9ca3af' }
        },
        x: {
          grid: { display: false },
          ticks: { 
            color: '#9ca3af',
            maxRotation: 45,
            minRotation: 45,
            callback: function(value) {
              const label = this.getLabelForValue(value);
              return label.length > 10 ? label.substring(0, 10) + '...' : label;
            }
          }
        }
      }
    }
  });
};

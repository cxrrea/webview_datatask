const yearlyData = [
  { year: 2010, deaths: 1136947, rate: 6.0, variation: 0, cause: 'Cardiovasculares', status: 'pre' },
  { year: 2011, deaths: 1170498, rate: 6.1, variation: 2.9, cause: 'Cardiovasculares', status: 'pre' },
  { year: 2012, deaths: 1179754, rate: 6.1, variation: 0.8, cause: 'Cardiovasculares', status: 'pre' },
  { year: 2013, deaths: 1197645, rate: 6.1, variation: 1.5, cause: 'Cardiovasculares', status: 'pre' },
  { year: 2014, deaths: 1227039, rate: 6.2, variation: 2.5, cause: 'Cardiovasculares', status: 'pre' },
  { year: 2015, deaths: 1264175, rate: 6.4, variation: 3.0, cause: 'Cardiovasculares', status: 'pre' },
  { year: 2016, deaths: 1309774, rate: 6.5, variation: 3.6, cause: 'Cardiovasculares', status: 'pre' },
  { year: 2017, deaths: 1312663, rate: 6.5, variation: 0.2, cause: 'Cardiovasculares', status: 'pre' },
  { year: 2018, deaths: 1311970, rate: 6.4, variation: -0.1, cause: 'Cardiovasculares', status: 'pre' },
  { year: 2019, deaths: 1345543, rate: 6.4, variation: 2.6, cause: 'Cardiovasculares', status: 'pre' },
  { year: 2020, deaths: 1541556, rate: 7.3, variation: 14.6, cause: 'COVID-19', status: 'pandemic' },
  { year: 2021, deaths: 1734246, rate: 8.1, variation: 12.5, cause: 'COVID-19', status: 'pandemic' },
  { year: 2022, deaths: 1473694, rate: 6.9, variation: -15.0, cause: 'Cardiovasculares', status: 'pandemic' },
  { year: 2023, deaths: 1429075, rate: 6.6, variation: -3.0, cause: 'Cardiovasculares', status: 'post' },
  { year: 2024, deaths: 1398234, rate: 6.4, variation: -2.2, cause: 'Cardiovasculares', status: 'post' },
  { year: 2025, deaths: 1372000, rate: 6.2, variation: -2.0, cause: 'Cardiovasculares', status: 'post' }
];

const causesData = {
  labels: ['Doenças Cardiovasculares', 'Neoplasias (Câncer)', 'COVID-19', 'Doenças Respiratórias', 'Causas Externas', 'Outras'],
  values: [365421, 238156, 178542, 169234, 168723, 278158],
  percentages: [26.1, 17.0, 12.8, 12.1, 12.1, 19.9]
};

const statesData = {
  labels: ['SP', 'MG', 'RJ', 'BA', 'RS', 'PR', 'PE', 'CE', 'PA', 'SC'],
  values: [367421, 178234, 152341, 121456, 104567, 95432, 81234, 75123, 68945, 62341]
};

const ageData = {
  labels: ['0-9', '10-19', '20-29', '30-39', '40-49', '50-59', '60-69', '70-79', '80+'],
  values: [42134, 18567, 35421, 58234, 98567, 178234, 285341, 342156, 370421]
};

const ctxTemporal = document.getElementById('temporalChart').getContext('2d');
new Chart(ctxTemporal, {
  type: 'line',
  data: {
    labels: yearlyData.map(d => d.year),
    datasets: [
      {
        label: 'Total de Óbitos',
        data: yearlyData.map(d => d.deaths),
        borderColor: '#667eea',
        backgroundColor: 'rgba(102, 126, 234, 0.1)',
        tension: 0.4,
        fill: true,
        yAxisID: 'y'
      },
      {
        label: 'Taxa por 1.000 hab',
        data: yearlyData.map(d => d.rate),
        borderColor: '#f56565',
        backgroundColor: 'rgba(245, 101, 101, 0.1)',
        tension: 0.4,
        fill: true,
        yAxisID: 'y1'
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    scales: {
      y: { type: 'linear', position: 'left', title: { display: true, text: 'Total de Óbitos' } },
      y1: { type: 'linear', position: 'right', title: { display: true, text: 'Taxa por 1.000 hab' }, grid: { drawOnChartArea: false } }
    },
    plugins: {
      legend: { display: true, position: 'top' },
      tooltip: {
        callbacks: {
          label: function (context) {
            let label = context.dataset.label ? context.dataset.label + ': ' : '';
            if (context.parsed.y !== null) {
              label += context.datasetIndex === 0
                ? context.parsed.y.toLocaleString('pt-BR')
                : context.parsed.y.toFixed(1);
            }
            return label;
          }
        }
      }
    }
  }
});

const ctxCauses = document.getElementById('causesChart').getContext('2d');
new Chart(ctxCauses, {
  type: 'doughnut',
  data: {
    labels: causesData.labels,
    datasets: [{ data: causesData.values, backgroundColor: ['#ef4444', '#8b5cf6', '#f97316', '#3b82f6', '#10b981', '#6b7280'] }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' },
      tooltip: {
        callbacks: {
          label: function (context) {
            const percentage = causesData.percentages[context.dataIndex];
            return `${context.label}: ${context.parsed.toLocaleString('pt-BR')} (${percentage}%)`;
          }
        }
      }
    }
  }
});

const ctxStates = document.getElementById('statesChart').getContext('2d');
new Chart(ctxStates, {
  type: 'bar',
  data: {
    labels: statesData.labels,
    datasets: [{ label: 'Óbitos', data: statesData.values, backgroundColor: '#667eea' }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y',
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: context => `Óbitos: ${context.parsed.x.toLocaleString('pt-BR')}`
        }
      }
    }
  }
});

const ctxAge = document.getElementById('ageChart').getContext('2d');
new Chart(ctxAge, {
  type: 'bar',
  data: {
    labels: ageData.labels,
    datasets: [{ label: 'Óbitos', data: ageData.values, backgroundColor: '#10b981' }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: context => `Óbitos: ${context.parsed.y.toLocaleString('pt-BR')}`
        }
      }
    }
  }
});

const ctxGender = document.getElementById('genderChart').getContext('2d');
new Chart(ctxGender, {
  type: 'pie',
  data: {
    labels: ['Masculino', 'Feminino'],
    datasets: [{ data: [52, 48], backgroundColor: ['#3b82f6', '#ec4899'] }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' },
      tooltip: { callbacks: { label: context => `${context.label}: ${context.parsed}%` } }
    }
  }
});

function populateTable() {
  const tbody = document.getElementById('dataTable');
  tbody.innerHTML = '';
  yearlyData.forEach(data => {
    const row = tbody.insertRow();
    row.innerHTML = `
      <td><strong>${data.year}</strong></td>
      <td>${data.deaths.toLocaleString('pt-BR')}</td>
      <td>${data.rate.toFixed(1)}</td>
      <td>${data.variation > 0 ? '+' : ''}${data.variation.toFixed(1)}%</td>
      <td>${data.cause}</td>
      <td>
        <span class="badge ${
          data.status === 'pandemic'
            ? 'badge-red'
            : data.status === 'post'
            ? 'badge-green'
            : 'badge-blue'
        }">
          ${
            data.status === 'pandemic'
              ? 'Pandemia'
              : data.status === 'post'
              ? 'Pós-pandemia'
              : 'Pré-pandemia'
          }
        </span>
      </td>
    `;
  });
}

function updateDashboard() {
  alert('Dashboard atualizado! Em uma versão completa, os dados seriam recarregados do servidor.');
}

function exportData() {
  let csv = 'Ano,Total de Óbitos,Taxa por 1.000 hab,Variação Anual,Principal Causa\n';
  yearlyData.forEach(d => {
    csv += `${d.year},${d.deaths},${d.rate},${d.variation},${d.cause}\n`;
  });
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'analise_mortalidade_brasil.csv';
  a.click();
}

populateTable();

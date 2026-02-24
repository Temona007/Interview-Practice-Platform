// Dashboard - analytics and performance tracking
document.addEventListener('DOMContentLoaded', () => {
  const stats = DEMO_DATA.userStats;

  document.getElementById('totalSessions').textContent = stats.totalSessions;
  document.getElementById('avgScore').textContent = stats.avgScore + '%';
  document.getElementById('behavioralScore').textContent = stats.behavioralScore + '%';
  document.getElementById('systemScore').textContent = stats.systemDesignScore + '%';
  document.getElementById('codingScore').textContent = stats.codingScore + '%';

  const tbody = document.getElementById('sessionsTable');
  tbody.innerHTML = stats.recentSessions.map(s =>
    `<tr><td>${s.date}</td><td>${s.type}</td><td>${s.score}%</td></tr>`
  ).join('');
});

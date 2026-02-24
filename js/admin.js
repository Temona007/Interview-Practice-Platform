// Admin panel - manage questions and review metrics
document.addEventListener('DOMContentLoaded', () => {
  const metrics = DEMO_DATA.adminMetrics;

  document.getElementById('totalUsers').textContent = metrics.totalUsers;
  document.getElementById('adminTotalSessions').textContent = metrics.totalSessions;
  document.getElementById('avgDuration').textContent = metrics.avgSessionDuration;

  const popularEl = document.getElementById('popularQuestions');
  popularEl.innerHTML = metrics.popularQuestions.map(q =>
    `<li><span>${q.question}</span><span>${q.attempts} attempts</span></li>`
  ).join('');

  const behavioralEl = document.getElementById('behavioralList');
  behavioralEl.innerHTML = DEMO_DATA.behavioralQuestions.map(q =>
    `<li><span>${q.question.substring(0, 60)}...</span></li>`
  ).join('');

  const systemEl = document.getElementById('systemList');
  systemEl.innerHTML = DEMO_DATA.systemDesignQuestions.map(q =>
    `<li><span>${q.title}</span></li>`
  ).join('');
});

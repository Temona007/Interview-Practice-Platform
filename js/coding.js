// Coding environment with automated evaluation and hints
let currentProblem = null;
let hintIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
  renderProblemDropdown();
  loadProblem(DEMO_DATA.codingProblems[0]);
  document.getElementById('problemDropdown').addEventListener('change', (e) => {
    const id = parseInt(e.target.value);
    const problem = DEMO_DATA.codingProblems.find(p => p.id === id);
    if (problem) loadProblem(problem);
  });
  document.getElementById('runTests').addEventListener('click', runTests);
  document.getElementById('resetCode').addEventListener('click', resetCode);
});

function renderProblemDropdown() {
  const select = document.getElementById('problemDropdown');
  select.innerHTML = DEMO_DATA.codingProblems.map(p =>
    `<option value="${p.id}">${p.title} (${p.difficulty})</option>`
  ).join('');
}

function loadProblem(problem) {
  currentProblem = problem;
  hintIndex = 0;

  document.getElementById('problemDescription').innerHTML = `
    <span class="category">${problem.difficulty}</span>
    <h4>${problem.title}</h4>
    <p>${problem.description}</p>
  `;

  document.getElementById('codeEditor').value = problem.starterCode;

  const hintEl = document.getElementById('hintButtons');
  hintEl.innerHTML = problem.hints.map((_, i) =>
    `<button class="hint-btn" data-index="${i}">Hint ${i + 1}</button>`
  ).join('');

  hintEl.querySelectorAll('.hint-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.index);
      const content = document.getElementById('hintContent');
      content.textContent = problem.hints[idx];
      content.style.display = 'block';
    });
  });

  document.getElementById('hintContent').style.display = 'none';
  document.getElementById('testResults').innerHTML = '';
}

function runTests() {
  const code = document.getElementById('codeEditor').value;
  const resultsEl = document.getElementById('testResults');

  if (!currentProblem) return;

  resultsEl.innerHTML = '<h4 style="margin-bottom: 0.5rem">Test Results</h4>';

  let passed = 0;
  let testFn;
  try {
    eval(code);
    testFn = eval(currentProblem.functionName);
  } catch (e) {
    resultsEl.innerHTML += `<div class="test-case fail"><span>✗</span> Syntax error: ${e.message}</div>`;
    return;
  }

  currentProblem.testCases.forEach((tc, i) => {
    try {
      const result = testFn(...tc.input);
      const isPass = JSON.stringify(result) === JSON.stringify(tc.expected);
      if (isPass) passed++;

      const div = document.createElement('div');
      div.className = `test-case ${isPass ? 'pass' : 'fail'}`;
      div.innerHTML = `
        <span>${isPass ? '✓' : '✗'}</span>
        <span>Test ${i + 1}: ${isPass ? 'Passed' : 'Failed'}</span>
        ${!isPass ? `<small>Expected: ${JSON.stringify(tc.expected)}, Got: ${JSON.stringify(result)}</small>` : ''}
      `;
      resultsEl.appendChild(div);
    } catch (err) {
      const div = document.createElement('div');
      div.className = 'test-case fail';
      div.innerHTML = `<span>✗</span> <span>Test ${i + 1}: Error - ${err.message}</span>`;
      resultsEl.appendChild(div);
    }
  });

  const score = Math.round((passed / currentProblem.testCases.length) * 100);
  const summary = document.createElement('div');
  summary.className = 'feedback-item score';
  summary.style.marginTop = '1rem';
  summary.innerHTML = `<strong>Score: ${score}/100</strong> — ${passed}/${currentProblem.testCases.length} tests passed`;
  resultsEl.appendChild(summary);
}

function resetCode() {
  if (currentProblem) {
    document.getElementById('codeEditor').value = currentProblem.starterCode;
    document.getElementById('testResults').innerHTML = '';
  }
}

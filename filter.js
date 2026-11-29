'use strict';
const search = document.getElementById('q');
const year = document.getElementById('yr');
const topic = document.getElementById('area');
const papers = Array.from(document.querySelectorAll('article[data-year]'));
document.querySelector('.filters').hidden = false;

function showMatches() {
  const words = search.value.toLowerCase().trim().split(/\s+/);
  let count = 0;
  for (const paper of papers) {
    const content = paper.textContent.toLowerCase();
    const match = (!year.value || paper.dataset.year === year.value)
      && (!topic.value || paper.dataset.topic === topic.value)
      && words.every(word => content.includes(word));
    paper.hidden = !match;
    if (match) count++;
  }
  document.getElementById('count').textContent = count === 1 ? '1 record' : count + ' records';
}
search.addEventListener('input', showMatches);
year.addEventListener('change', showMatches);
topic.addEventListener('change', showMatches);

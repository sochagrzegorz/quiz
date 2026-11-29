import { tests } from './testy.js';

const $ = id => document.getElementById(id);
const attempts = new Map();
let group = 'A';

function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}
function current() { return attempts.get(group); }
function selectGroup(key) {
  group = key;
  if (!attempts.has(key)) {
    attempts.set(key, { index: 0, answers: Array(20).fill(null), finished: false });
  }
  for (const tab of document.querySelectorAll('.test-tab')) {
    tab.setAttribute('aria-pressed', String(tab.dataset.test === key));
  }
  $('print-link').href = './test-grupa-' + key.toLowerCase() + '.pdf';
  $('print-link').textContent = 'Pobierz test ' + key + ' do druku (PDF)';
  if (current().finished) showResult();
  else render();
}
function optionsFor(q) {
  if (q.kind === 'fill') return q.words.map(word => [word, word]);
  if (q.kind === 'truth') return [[true, 'Prawda'], [false, 'Fałsz']];
  return q.options.map((text, i) => [i, text]);
}
function updateProgress() {
  const count = current().answers.filter(answer => answer !== null).length;
  $('answer-count').textContent = 'Udzielone odpowiedzi: ' + count + ' z 20';
  $('progress-percent').textContent = count * 5 + '%';
  $('progress-bar').style.width = count * 5 + '%';
}
function render(focus = false) {
  const state = current(), q = tests[group].questions[state.index];
  $('summary').hidden = true;
  $('quiz').hidden = false;
  $('notice').textContent = '';
  $('test-title').textContent = 'Test ' + group;
  $('progress-label').textContent = 'Pytanie ' + (state.index + 1) + ' z 20';
  updateProgress();
  const title = element('h3', 'question', q.question + (q.kind === 'fill' ? ' …' : ''));
  title.tabIndex = -1;
  const wrap = element('div', 'question-wrap', '');
  wrap.append(title);
  const chip = element('div', 'section-chip', q.section);
  const choices = element('div', q.kind === 'truth' ? 'truth-options' : 'options', '');
  const options = optionsFor(q);
  for (const [value, label] of options) {
    const selected = state.answers[state.index] === value;
    const button = element('button', selected ? 'option selected' : 'option', '');
    button.type = 'button';
    button.setAttribute('aria-pressed', String(selected));
    if (q.kind === 'choice') {
      button.append(element('span', 'letter', String.fromCharCode(65 + value)));
    }
    button.append(element('span', '', label));
    button.onclick = () => {
      state.answers[state.index] = value;
      for (const item of choices.children) {
        item.classList.toggle('selected', item === button);
        item.setAttribute('aria-pressed', String(item === button));
      }
      $('notice').textContent = '';
      updateProgress();
    };
    choices.append(button);
  }
  $('question-area').replaceChildren(chip, wrap, choices);
  $('previous').disabled = state.index === 0;
  $('next').textContent = state.index === 19 ? 'Sprawdź wynik' : 'Dalej →';
  if (focus) { title.focus({preventScroll: true}); title.scrollIntoView({block: 'nearest'}); }
}
function grade(score) {
  return [[20,'celujący'],[18,'bardzo dobry'],[15,'dobry'],[11,'dostateczny'],
    [7,'dopuszczający'],[0,'niedostateczny']].find(([min]) => score >= min)[1];
}
function showResult() {
  const state = current(), questions = tests[group].questions;
  let score = 0;
  const list = element('ol', 'review-list', '');
  questions.forEach((q, i) => {
    const right = state.answers[i] === q.answer;
    if (right) score++;
    const labels = new Map(optionsFor(q));
    const item = element('li', right ? 'review-item good' : 'review-item', '');
    item.append(element('b', '', (i + 1) + '. ' + q.question));
    const own = labels.get(state.answers[i]), expected = labels.get(q.answer);
    item.append(element('p', '', right ? 'Dobrze! ' + expected :
      'Do powtórki. Twój wybór: ' + own + '. Poprawna odpowiedź: ' + expected));
    list.append(item);
  });
  const heading = element('h2', '', 'Twój wynik · Test ' + group);
  heading.tabIndex = -1;
  const review = element('section', 'review', '');
  review.append(element('h3', '', 'Twoje odpowiedzi'), list);
  const restart = element('button','button primary restart','Rozwiąż ten test ponownie');
  restart.onclick = () => { attempts.delete(group); selectGroup(group); $('test-title').scrollIntoView(); };
  $('summary').replaceChildren(heading, element('div','big-score',score + '/20'),
    element('p','grade','Ocena: ' + grade(score)), restart, review);
  state.finished = true;
  $('quiz').hidden = true;
  $('summary').hidden = false;
  heading.focus();
}
$('previous').onclick = () => { if (current().index > 0) current().index--; render(true); };
$('next').onclick = () => {
  const state = current();
  if (state.answers[state.index] === null) {
    $('notice').textContent = 'Wybierz odpowiedź, aby przejść dalej.';
    return;
  }
  if (state.index === 19) showResult();
  else { state.index++; render(true); }
};
for (const button of document.querySelectorAll('.test-tab')) {
  button.onclick = () => selectGroup(button.dataset.test);
}
selectGroup('A');

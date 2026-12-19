(() => {
  'use strict';
  const { hints, practice, transfer } = window.LearnDontCopy;
  const $ = id => document.getElementById(id);
  const show = (id, value) => { $(id).textContent = value; };
  let step = 0;
  let solutionRequests = 0;
  let practiceDone = false;
  const feedback = {
    format: 'Enter a fraction, for example 3/8.',
    correct: 'Correct. Three sixths plus two sixths gives five sixths. Try a new problem without hints.',
    'add-denominators': '2/5 is less than 1/2. What happened when you added the denominators?',
    'try-again': 'Check that you have made both denominators the same before adding the numerators.'
  };
  function hint(index) {
    step = index + 1;
    show('hint-level', hints[index].title);
    show('hint-text', hints[index].text);
    $('hint-card').hidden = false;
    $('next-hint').disabled = step === hints.length;
  }
  function concludePractice() {
    practiceDone = true;
    $('practice-answer').disabled = true;
    $('practice-submit').disabled = true;
    $('next-hint').disabled = true;
    $('show-solution').disabled = true;
    $('start-transfer').hidden = false;
    $('start-transfer').focus();
  }
  $('practice').addEventListener('submit', event => {
    event.preventDefault();
    if (practiceDone) return;
    const result = practice($('practice-answer').value);
    show('practice-feedback', feedback[result]);
    if (result === 'correct') concludePractice();
  });
  $('next-hint').addEventListener('click', () => {
    if (step < hints.length) hint(step);
  });
  $('show-solution').addEventListener('click', () => {
    solutionRequests++;
    if (solutionRequests === 1) {
      hint(hints.length - 1);
      show('practice-feedback', 'Try your question after the worked example, or ask again for the full solution.');
      $('show-solution').textContent = 'Show this solution';
      return;
    }
    show('practice-feedback', '1/2 = 3/6 and 1/3 = 2/6. Add the numerators and keep the denominator: 5/6.');
    concludePractice();
  });
  $('start-transfer').addEventListener('click', () => {
    $('practice-step').hidden = true;
    $('transfer-step').hidden = false;
    $('transfer-denominator').focus();
  });
  $('transfer').addEventListener('submit', event => {
    event.preventDefault();
    const result = transfer($('transfer-denominator').value, $('transfer-answer').value);
    if (!result) {
      show('transfer-feedback', 'Enter a whole number for the denominator and a fraction for the sum.');
      return;
    }
    show('transfer-feedback', `${result.score} of 2 key points. `
      + (result.common ? 'Your common denominator works. ' : 'A common denominator must be divisible by 3 and 4. ')
      + (result.sum ? 'Your sum is correct.' : 'The sum is 11/12. The denominator stays the same when you add like-sized pieces.'));
    $('transfer-denominator').disabled = true;
    $('transfer-answer').disabled = true;
    $('transfer-submit').disabled = true;
  });
  $('restart').addEventListener('click', () => {
    step = 0;
    solutionRequests = 0;
    practiceDone = false;
    $('practice').reset();
    $('transfer').reset();
    for (const id of ['practice-answer', 'practice-submit', 'next-hint', 'show-solution', 'transfer-denominator', 'transfer-answer', 'transfer-submit']) $(id).disabled = false;
    for (const id of ['hint-card', 'start-transfer', 'transfer-step']) $(id).hidden = true;
    $('practice-step').hidden = false;
    for (const id of ['practice-feedback', 'transfer-feedback']) show(id, '');
    show('show-solution', 'I want the solution');
    $('practice-answer').focus();
  });
})();

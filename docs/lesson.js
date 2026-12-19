((root) => {
  'use strict';
  const hints = [
    { title: '1 · Question', text: 'Is your answer greater than one half? Adding a positive fraction to one half should make it larger.' },
    { title: '2 · Pointer', text: 'The denominators describe different slice sizes. What common denominator works for 2 and 3?' },
    { title: '3 · Partial step', text: 'Rewrite 1/2 as 3/6. What is 1/3 in sixths? Once the pieces have the same size, count how many you have.' },
    { title: '4 · Worked example', text: 'Try a similar problem. For 1/4 + 1/6, write both as twelfths: 3/12 + 2/12 = 5/12. The denominator stays 12 because the size of each piece stays the same. Now return to your problem.' }
  ];
  function parseFraction(value) {
    const match = String(value).trim().match(/^(\d{1,6})\s*[/⁄]\s*(\d{1,6})$/u);
    if (!match || Number(match[2]) === 0) return null;
    return [Number(match[1]), Number(match[2])];
  }
  const equals = ([n, d], numerator, denominator) => n * denominator === numerator * d;
  function practice(value) {
    const fraction = parseFraction(value);
    if (!fraction) return 'format';
    if (equals(fraction, 5, 6)) return 'correct';
    if (equals(fraction, 2, 5)) return 'add-denominators';
    return 'try-again';
  }
  function transfer(denominator, value) {
    const fraction = parseFraction(value);
    const clean = String(denominator).trim();
    if (!fraction || !/^\d{1,6}$/.test(clean)) return null;
    const d = Number(clean);
    const common = d > 0 && d % 3 === 0 && d % 4 === 0;
    const sum = equals(fraction, 11, 12);
    return { common, sum, score: Number(common) + Number(sum) };
  }
  const model = { hints, practice, transfer };
  if (typeof module !== 'undefined' && module.exports) module.exports = model;
  else root.LearnDontCopy = model;
})(globalThis);

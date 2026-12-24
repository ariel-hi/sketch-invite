// I’m Ariel from CopySprig. This prints a message locally. Nothing gets posted.
// Run with Node.js 22 or later. Change the two lines for your own event.
import { parseArgs } from 'node:util';

const examples = new Map([
  ['en', ['Sketch club', 'Bring a pencil']],
  ['es', ['Club de dibujo', 'Trae un lápiz']],
  ['pt', ['Clube de desenho', 'Traga um lápis']]
]);

function discordSeconds(input) {
  // An explicit offset keeps the result independent of the computer's zone.
  const match = /^(\d{4}-\d\d-\d\dT\d\d:\d\d)(Z|[+-](?:0\d|1[0-3]):[0-5]\d|[+-]14:00)$/.exec(input);
  if (!match || match[2] === '-00:00') throw Error('Include Z or a numeric offset, for example 2027-01-16T14:00-08:00.');
  const wallTime = new Date(match[1] + ':00Z');
  // Reject dates JavaScript silently rolls forward, such as February 30.
  if (!Number.isFinite(+wallTime) || wallTime.toISOString().slice(0,16) !== match[1]) throw Error('Check the calendar date and time.');
  const seconds = Date.parse(input) / 1000;
  if (!Number.isSafeInteger(seconds) || seconds < 0) throw Error('Use a date from 1970 onward.');
  return seconds;
}

try {
  const {positionals} = parseArgs({allowPositionals:true});
  const [time, language = 'en'] = positionals;
  if (!time || positionals.length > 2 || !examples.has(language)) throw Error('Usage: node invite.mjs 2027-01-16T14:00-08:00 [en|es|pt]');
  const seconds = discordSeconds(time);
  const [title, note] = examples.get(language);
  console.log([
    '✧ ' + title + ' ✧',
    '─ ⋆ ✦ ⋆ ─',
    '<t:' + seconds + ':F> · <t:' + seconds + ':R>',
    '✦ ' + note,
    '⋆ ˚ ✧ ˚ ⋆'
  ].join('\n'));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}

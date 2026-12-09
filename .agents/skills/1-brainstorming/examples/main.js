module.exports = (h) => ({
  title: 'Reti e Internet',
  header: 'Reti e Internet · Brainstorming · Biennio · capitoli 1 e 4 (nuova versione)',
  chapters: [{ n: 1, ...require('./c1.js')(h) }, { n: 4, ...require('./c4.js')(h) }],
});

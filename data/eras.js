/* Eras drafts — built from the Classic teams, grouped by the year each season started
   (so 1999/00 counts as the 90s and 2019/20 as the 10s). */
(function () {
  const ERAS = [['era90', '90s', 1990, 'The 1990s'], ['era00', '00s', 2000, 'The 2000s'], ['era10', '10s', 2010, 'The 2010s'], ['era20', '20s', 2020, 'The 2020s']];
  const all = SAT.modes.classic.teams;
  ERAS.forEach(([key, label, from, sub]) => {
    const teams = all.filter(t => { const y = parseInt(t.season, 10); return y >= from && y < from + 10; })
      .sort((a, b) => parseInt(a.season) - parseInt(b.season) || a.name.localeCompare(b.name));
    SAT.addMode(key, { title: label + ' Eras', sub, teams, era: true });
  });
})();

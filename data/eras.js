/* Eras drafts — only the big clubs below are allowed. Built from the Classic teams plus extra
   Eras-only seasons (data/eras-more.js), grouped by the year each season started
   (so 1999/00 counts as the 90s and 2019/20 as the 10s). */
(function () {
  const ALLOWED = new Set([
    'Arsenal', 'Chelsea', 'Liverpool', 'Manchester City', 'Manchester United', 'Tottenham Hotspur',
    'Real Madrid', 'Atlético Madrid', 'Barcelona',
    'Paris Saint-Germain', 'Lyon', 'Marseille', 'Monaco', 'Lille',
    'Roma', 'Lazio', 'AC Milan', 'Inter', 'Napoli', 'Juventus',
    'Bayern Munich', 'Borussia Dortmund', 'Bayer Leverkusen',
    'PSV Eindhoven', 'Feyenoord', 'Ajax'
  ]);
  SAT.eraClubs = ALLOWED;
  const ERAS = [['era90', '90s', 1990, 'The 1990s'], ['era00', '00s', 2000, 'The 2000s'], ['era10', '10s', 2010, 'The 2010s'], ['era20', '20s', 2020, 'The 2020s']];
  const all = SAT.modes.classic.teams.concat(SAT.eraOnlyTeams || []);
  ERAS.forEach(([key, label, from, sub]) => {
    const teams = all.filter(t => { const y = parseInt(t.season, 10); return ALLOWED.has(t.name) && y >= from && y < from + 10; })
      .sort((a, b) => parseInt(a.season) - parseInt(b.season) || a.name.localeCompare(b.name));
    SAT.addMode(key, { title: label + ' Eras', sub, teams, era: true });
  });
})();

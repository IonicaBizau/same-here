// One small picture per category, drawn on a 100 × 100 grid.
// Classes: k ink, w white, v vermilion, y support colour, l ink line, t white line.
export const ART = {
  art: '<path class="w" d="M50 14c-24 0-40 15-40 35s15 37 34 37c9 0 9-7 6-12-4-7 1-13 9-13h12c12 0 19-7 19-17 0-18-17-30-40-30z"/><circle class="v" cx="30" cy="44" r="7"/><circle class="k" cx="45" cy="29" r="7"/><circle class="y" cx="65" cy="31" r="7"/>',
  craft: '<circle class="v" cx="46" cy="56" r="32"/><path class="t" d="M20 42q26 8 46-10M15 58q34 8 58-14M24 78q34-2 52-30"/><path class="l" d="M60 84q18 8 28-4M62 40 90 10M52 34 76 8"/><circle class="k" cx="90" cy="10" r="4"/><circle class="k" cx="76" cy="8" r="4"/>',
  make: '<path class="v" d="M44 38h13v50q-6 5-13 0z"/><path class="k" d="M20 18h44q16 2 20 20-10-8-20-6v8H20z"/><path class="w" d="M20 18h9v22h-9z"/>',
  food: '<path class="w" d="M50 12c16 0 18 14 32 16 12 4 8 22-4 24H22C10 50 6 32 18 28c14-2 16-16 32-16z"/><path class="w" d="M26 50h48v32H26z"/><path class="v" d="M26 68h48v18H26z"/><path class="l" d="M40 42v14M60 42v14"/>',
  drink: '<path class="w" d="M18 42h54v24q0 20-20 20H38q-20 0-20-20z"/><path class="v" d="M24 48h42v9H24z"/><path class="l" d="M72 50q16-2 16 10T70 70M34 32q-6-8 0-16M52 32q-6-8 0-16"/>',
  garden: '<path class="v" d="M26 60h48l-6 30H32z"/><path class="l" d="M50 60V34"/><path class="w" d="M50 44Q24 46 18 18 46 16 50 44z"/><path class="k" d="M50 40Q54 14 82 12 82 40 50 40z"/>',
  nature: '<path class="v" d="M14 58Q14 30 42 28q6-14 20-12 12 2 14 14l14 6-14 6q0 34-34 36-22 0-28-20z"/><path class="k" d="M24 52q22-10 34 4-10 20-34-4z"/><circle class="w" cx="63" cy="29" r="5"/><circle class="k" cx="64" cy="29" r="2.4"/><path class="l" d="M42 78v12M54 76v14"/>',
  adventure: '<circle class="v" cx="74" cy="26" r="13"/><path class="k" d="M4 86 38 26l34 60z"/><path class="w" d="M38 26 26 47l8 6 6-6 7 6 4-4z"/><path class="w" d="M48 86 70 48l24 38z"/>',
  water: '<path class="w" d="M46 12v50H14z"/><path class="v" d="M52 22v40h28z"/><path class="k" d="M10 66h80q-6 16-20 16H28Q14 82 10 66z"/><path class="l" d="M6 92q11-8 22 0t22 0 22 0 22 0"/>',
  winter: '<g class="l"><path d="M50 10v80M15 30l70 40M15 70l70-40"/><path d="m40 16 10 9 10-9M40 84l10-9 10 9M18 42l12-3-3-13M82 58l-12 3 3 13M18 58l12 3-3 13M82 42l-12-3 3-13"/></g><circle class="v" cx="50" cy="50" r="10"/>',
  sport: '<circle class="v" cx="50" cy="50" r="38"/><path class="t" d="M50 12v76M12 50h76M24 22q22 28 0 56M76 22q-22 28 0 56"/>',
  move: '<circle class="v" cx="58" cy="18" r="10"/><path class="l" style="stroke-width:9" d="M54 34 46 58l18 12-4 20M46 58 34 72 16 74M54 36l18 12 14-8M52 36 34 38 26 52"/>',
  calm: '<path class="v" d="M50 24q18 20 0 50-18-30 0-50z"/><path class="w" d="M20 38q26 4 30 38Q20 72 20 38zM80 38q-26 4-30 38 30-4 30-38z"/><path class="k" d="M8 62q30-4 42 18-28 12-42-18zM92 62q-30-4-42 18 28 12 42-18z"/>',
  music: '<path class="k" d="M36 20 80 10v12L36 32z"/><path class="l" d="M37 24v50M79 14v50"/><ellipse class="v" cx="27" cy="76" rx="14" ry="11"/><ellipse class="w" cx="69" cy="66" rx="14" ry="11"/>',
  stage: '<path class="k" d="M10 32h20l7-12h26l7 12h20v50H10z"/><circle class="w" cx="50" cy="56" r="20"/><circle class="v" cx="50" cy="56" r="12"/><circle class="w" cx="80" cy="41" r="4"/>',
  words: '<path class="w" d="M50 28Q32 16 8 22v56q24-6 42 6z"/><path class="v" d="M50 28q18-12 42-6v56q-24-6-42 6z"/><path class="l" d="M18 36q12-2 22 3M18 50q12-2 22 3M50 28v56"/>',
  game: '<path class="w" d="m50 8 38 20-38 20-38-20z"/><path class="v" d="M12 28l38 20v44L12 72z"/><path class="k" d="M88 28 50 48v44l38-20z"/><ellipse class="k" cx="50" cy="28" rx="7" ry="4"/><circle class="w" cx="24" cy="48" r="4.5"/><circle class="w" cx="38" cy="72" r="4.5"/><circle class="w" cx="69" cy="60" r="4.5"/>',
  tech: '<path class="l" d="M36 8v84M50 8v84M64 8v84M8 36h84M8 50h84M8 64h84"/><rect class="k" x="20" y="20" width="60" height="60" rx="8"/><rect class="v" x="34" y="34" width="32" height="32" rx="4"/>',
  collect: '<path class="w" d="M8 36 50 10l42 26z"/><path class="v" d="M16 42h12v32H16zM44 42h12v32H44zM72 42h12v32H72z"/><path class="k" d="M8 78h84v12H8zM8 34h84v8H8z"/>',
  learn: '<path class="v" d="M26 46v24q24 16 48 0V46z"/><path class="k" d="M50 18 4 40l46 22 46-22z"/><path class="l" d="M88 42v28"/><circle class="w" cx="88" cy="74" r="6"/>',
  travel: '<path class="l" d="M38 28V14h24v14"/><rect class="v" x="10" y="28" width="80" height="54" rx="8"/><path class="k" d="M24 28h9v54h-9zM67 28h9v54h-9z"/><circle class="w" cx="50" cy="54" r="10"/>',
  animal: '<path class="k" d="M18 12 38 28 20 50zM82 12 62 28l18 22z"/><path class="v" d="M50 24q34 0 34 30 0 32-34 34-34-2-34-34 0-30 34-30z"/><ellipse class="w" cx="50" cy="69" rx="17" ry="13"/><circle class="k" cx="35" cy="50" r="5"/><circle class="k" cx="65" cy="50" r="5"/><path class="k" d="M42 60h16l-8 9z"/>',
  people: '<circle class="v" cx="32" cy="30" r="15"/><path class="v" d="M6 84q0-34 26-34t26 34z"/><circle class="k" cx="68" cy="34" r="14"/><path class="k" d="M44 86q0-32 24-32t26 32z"/>',
};
export const art = (cat, attrs = '') =>
  `<svg class="art" viewBox="0 0 100 100" aria-hidden="true" ${attrs}>${ART[cat]}</svg>`;

// Original 16x16 pixel icons. One letter is one pixel; the palette maps it to a colour.
const PAL = { k:'#000', w:'#fff', g:'#808080', l:'#c0c0c0', y:'#ffd800', o:'#ff9a1f', r:'#e02020', n:'#000080', b:'#3a7bff', t:'#008080', e:'#2f9e44', m:'#7a4a22', d:'#b06a30', p:'#ffb3a0' };
const ART = {
mango:`.........mm.....|........mm.ee...|........meeeee..|.....kkkmeeek...|...kkoookkkk....|..kooooooook....|.koyyooooorrk...|.kyyyoooorrrk...|koyyoooooorrrk..|koyoooooorrrrk..|kooooooorrrrrk..|kooooooorrrrk...|.kooooorrrrrk...|..koooorrrrk....|...kkorrrkk.....|.....kkkk.......`,
bank:`.......kk.......|.....kkwwkk.....|...kkwwwwwwkk...|.kkwwwwyywwwwkk.|kwwwwwwyywwwwwwk|kkkkkkkkkkkkkkkk|.kllk.kllk.kllk.|.kwlk.kwlk.kwlk.|.kwlk.kwlk.kwlk.|.kwlk.kwlk.kwlk.|.kwlk.kwlk.kwlk.|.kwlk.kwlk.kwlk.|kkkkkkkkkkkkkkkk|kwwwwwwwwwwwwwwk|kllllllllllllllk|kkkkkkkkkkkkkkkk`,
chart:`kkkkkkkkkkkkkkkk|knnnnnnnnnnnnnnk|kkkkkkkkkkkkkkkk|kwwwwwwwwwwwwewk|kwwwwwwwwwwweewk|kwwwwwwwwwwewewk|kwwwrwwwwwewwwwk|kwwrwrwwwewwwwwk|kwrwwwrwewwwwwwk|kwwwwwwrwwwwwwwk|kwbbwwwwwwwwwwwk|kwbbwbbwwwwbbwwk|kwbbwbbwbbwbbwwk|kwbbwbbwbbwbbwwk|kwwwwwwwwwwwwwwk|kkkkkkkkkkkkkkkk`,
error:`.....kkkkkk.....|...kkrrrrrrkk...|..krrrrrrrrrrk..|.krrrrrrrrrrrrk.|.krrwwrrrrwwrrk.|krrrwwwrrwwwrrrk|krrrrwwwwwwrrrrk|krrrrrwwwwrrrrrk|krrrrrwwwwrrrrrk|krrrrwwwwwwrrrrk|krrrwwwrrwwwrrrk|.krrwwrrrrwwrrk.|.krrrrrrrrrrrrk.|..krrrrrrrrrrk..|...kkrrrrrrkk...|.....kkkkkk.....`,
doc:`..kkkkkkkkk.....|..kwwwwwwwkk....|..kwwwwwwwkwk...|..kwnnnnwwkwwk..|..kwwwwwwwkkkk..|..kwwwwwwwwwwk..|..kwggggggggwk..|..kwwwwwwwwwwk..|..kwggggggggwk..|..kwwwwwwwwwwk..|..kwgggggggwwk..|..kwwwwwwwwwwk..|..kwggggggggwk..|..kwwwwwwwwwwk..|..kwwwwwwwwwwk..|..kkkkkkkkkkkk..`,
folder:`................|................|..kkkkk.........|.kyyyyyk........|kyyyyyyykkkkkkk.|kywwwwwwwwwwwwyk|kwyyyyyyyyyyyyyk|kwyyyyyyyyyyyyyk|kwyyyyyyyyyyyyyk|kwyyyyyyyyyyyyyk|kwyyyyyyyyyyyyyk|kwyyyyyyyyyyyyyk|kwyyyyyyyyyyyyyk|kyooooooooooooyk|.kkkkkkkkkkkkkk.|................`,
mine:`.......kk.......|.......kk.......|..k..kkkkkk..k..|...kkkkkkkkkk...|...kkkkkkkkkk...|..kkkwwkkkkkkk..|..kkkwwkkkkkkk..|kkkkkkkkkkkkkkkk|kkkkkkkkkkkkkkkk|..kkkkkkkkkkkk..|..kkkkkkkkkkkk..|...kkkkkkkkkk...|...kkkkkkkkkk...|..k..kkkkkk..k..|.......kk.......|.......kk.......`,
code:`kkkkkkkkkkkkkkkk|knnnnnnnnnnnnnnk|kkkkkkkkkkkkkkkk|kkkkkkkkkkkkkkkk|kkekkkkkkkkkkkkk|kkkekkkkkkkkkkkk|kkkkekkkkkkkkkkk|kkkekkkkkkkkkkkk|kkekkkeeeekkkkkk|kkkkkkkkkkkkkkkk|kkeekeeekeekkkkk|kkkkkkkkkkkkkkkk|kkeeeekeekkkkkkk|kkkkkkkkkkkkkkkk|kkkkkkkkkkkkkkkk|kkkkkkkkkkkkkkkk`,
globe:`.....kkkkkk.....|...kkbbeebbkk...|..kbbeeeebbbbk..|.kbbeeeeeebbbbk.|.kbeeeeeebbbebk.|kbbbeeeebbbeeebk|kbbbbeebbbbeeebk|kbbbbbeebbbbeebk|kbbbbbeeeebbbbbk|kbbbbbeeeeebbbbk|kbbbbbbeeeebbbbk|.kbbbbbeeebbbbk.|.kbbbbbeebbbbbk.|..kbbbbebbbbbk..|...kkbbbbbbkk...|.....kkkkkk.....`,
tape:`................|................|kkkkkkkkkkkkkkkk|kggggggggggggggk|kgwwwwwwwwwwwwgk|kgwrrrrrrrrrrwgk|kgwwwwwwwwwwwwgk|kgkkkkkkkkkkkkgk|kgkwwkllllkwwkgk|kgkwwkllllkwwkgk|kgkkkkkkkkkkkkgk|kggggggggggggggk|kgggkkkkkkkkgggk|kkkkkkkkkkkkkkkk|................|................`,
pad:`................|................|................|..kkkk....kkkk..|.kllllkkkkllllk.|kllklllllllrrllk|kllklllllllrrllk|kkkkkkllllyllbbk|kllkllkkllylybbk|kllklllllllelllk|klllllllllleellk|klllllkkkklllllk|klllkk....kklllk|.kkk........kkk.|................|................`,
bull:`.ww..........ww.|.www........www.|..wwwmmmmmmwww..|...mmmmmmmmmm...|.mmmmmmmmmmmmmm.|...mwkmmmmwkm...|...mkkmmmmkkm...|...mmmmmmmmmm...|....mppppppm....|....pkppppkp....|....ppyyyypp....|..mmmpyppypmmm..|.mmmmmyyyymmmmm.|.mmrrmmmmmmrrmm.|.mmrrrrrrrrrrmm.|..mmrrrrrrrrmm..`,
bear:`..ddd......ddd..|.ddpdd....ddpdd.|.ddddddddddddd..|..dddddddddddd..|..dddddddddddd..|..ddkwddddkwdd..|..ddkkddddkkdd..|..ddddwwwwdddd..|..dddwwkkwwddd..|..dddwwkkwwddd..|...ddwkwwkwdd...|..dddddwwddddd..|.ddddddddddddddd|.ddbbddddddbbdd.|.ddbbbbbbbbbbdd.|..ddbbbbbbbbdd..` };
function icon(name, size) {
  let r = '';
  ART[name].split('|').forEach((row, y) => [...row].forEach((c, x) => { if (PAL[c]) r += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${PAL[c]}"/>`; }));
  return `<svg viewBox="0 0 16 16" width="${size}" height="${size}" aria-hidden="true">${r}</svg>`;
}
const paint = () => document.querySelectorAll('i[data-icon]').forEach(el => {
  const size = el.dataset.size || (el.closest('#icons') ? 32 : el.closest('.files') ? 48 : 16);
  el.innerHTML = icon(el.dataset.icon, size);
});

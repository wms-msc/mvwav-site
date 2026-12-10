/* mv.wav site data. Artist profiles and Island Shuffle songs come from the backend. */
window.ARTISTS = []; // approved island artists come from the backend (realseanmcmahon.com /api/mvwav/artists), incl. Seán McMahon
/* Player pool: Seán's public (non-exclusive) tracks (+ songs of approved island artists, merged in by app.js) */
window.TRACKS = []; // Island Shuffle pool: songs of approved island artists from the backend (incl. Seán's)
/* Store sections. Items are filed by `cat`; an empty section shows a "nothing here yet" note with a link to the seller sign-up. */
window.STORE_CATS = ['STRINGS', 'GUITARS', 'KEYBOARDS', 'RECORDING', 'PA & SPEAKERS', 'OTHER'];
/* Island Music 2.0 stock: Seán's real gear. To change a listing, edit it here AND in the private backend,
   which holds the server-side prices (in cents) and stock. The server never trusts the prices shown here.
   - price: a dollar string like '$9.99' = reservable at that price. price: null = no fixed price.
   - offer: true = shows [ MAKE AN OFFER ] instead of a reserve button (used gear; offers are emailed to the seller).
   - qty = how many Seán has. condition = 'NEW' or 'USED'. art = ASCII illustration key (see ART below), never a photo.
   Seller emails are NOT here: they live only on the server. */
window.PRODUCTS = [
  { id: 'g1', name: 'Acoustic guitar strings, 10s (light gauge)', cat: 'STRINGS', condition: 'NEW', qty: 1, price: '$9.99', art: 'strings10',
    desc: 'One new pack of 10s (light gauge) acoustic guitar strings.' },
  { id: 'g2', name: 'Electric guitar strings, 9s', cat: 'STRINGS', condition: 'NEW', qty: 2, price: '$9.99', priceNote: 'PER PACK', art: 'strings9',
    desc: 'New packs of 9s electric guitar strings. Two packs available.' },
  { id: 'g3', name: 'Tascam Model 16 mixer / multitrack recorder', cat: 'RECORDING', condition: 'USED', qty: 1, price: null, offer: true, art: 'mixer',
    desc: 'A 16-channel analog mixer with a built-in multitrack recorder. Used.' },
  { id: 'g4', name: 'Gretsch resonator acoustic guitar', cat: 'GUITARS', condition: 'USED', qty: 1, price: null, offer: true, art: 'resonator',
    desc: 'A Gretsch resonator acoustic guitar. Used. Ask Seán about its condition.' },
  { id: 'g5', name: 'Behringer UMC22 USB audio interface', cat: 'RECORDING', condition: 'USED', qty: 1, price: null, offer: true, art: 'interface',
    desc: 'A compact USB audio interface for recording to a computer. Used.' },
  { id: 'g6', name: 'Reloop Keypad Pro USB-MIDI controller', cat: 'RECORDING', condition: 'USED', qty: 1, price: null, offer: true, art: 'keypad',
    desc: 'A compact USB-MIDI controller for music software (DAW). Used.' },
].map(p => ({ seller: 'Seán', ...p }));
/* Pixel/ASCII illustrations (not photos, so nothing misrepresents the real item's condition). Every line in an art block has the same width. */
(() => {
  const ctr = (t, w) => { const l = Math.floor((w - t.length) / 2); return ' '.repeat(l) + t + ' '.repeat(w - t.length - l); };
  const strings = n => [
    '┌──────────────────┐',
    '│ ╔══════════════╗ │',
    '│ ║ ~~~~~~~~~~~~ ║ │',
    '│ ║ ~~~~~~~~~~~~ ║ │',
    '│ ║' + ctr(n, 14) + '║ │',
    '│ ╚══════════════╝ │',
    '└──────────────────┘'];
  window.ART = {
    strings10: strings('10s STRINGS'),
    strings9: strings('9s STRINGS'),
    mixer: [
      '┌──────────────────┐',
      '│ ○ ○ ○ ○ ○ ○ ○ ○  │',
      '│ ║ ║ ║ ║ ║ ║ ║ ║  │',
      '│ ░ █ ░ ░ █ ░ █ ░  │',
      '│ █ █ █ █ █ █ █ █  │',
      '│ ▄ ▄ ▄ ▄ ▄ ▄ ▄ ▄  │',
      '│ [REC]  ► ■ ◄ ◄   │',
      '└──────────────────┘'],
    resonator: [
      '        ╥          ',
      '        ║          ',
      '        ║          ',
      '      ▄▄█▄▄        ',
      '     ███ ███       ',
      '      ▀█◘█▀        ',
      '    ▄███│███▄      ',
      '   █████│█████     ',
      '   ▀███████████▀   '.slice(0, 19)],
    interface: [
      '┌──────────────────┐',
      '│  ◘◘      ◘◘      │',
      '│ (○)     (○)  ░░░ │',
      '│                  │',
      '│  IN 1    IN 2 USB│',
      '└──────────────────┘'],
    keypad: [
      '┌──────────────────┐',
      '│ [■] [■] [■] [■]  │',
      '│ [■] [■] [■] [■]  │',
      '│ [■] [■] [■] [■]  │',
      '│ [■] [■] [■] [■]  │',
      '│ ▀▀▀▀▀▀  USB-MIDI │',
      '└──────────────────┘'],
  };
})();
// Island Music 2.0 pickup: no fixed spot yet. Seán arranges the details after a reservation. No address is shown.
// When a real spot exists, replace this list with { id, name } entries and mirror them in server/mvwav-store.js (PICKUP_LOCATIONS).
window.PICKUPS = [
  { id: 'mv-arranged', name: "Pickup on Martha's Vineyard, arranged with Seán after you reserve." },
];

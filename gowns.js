// Shared gown data and helpers for index.html and gown.html.
// Cy's 12 runway picks. id = catalogue number. feat = [x%, y%, label] on the cut-out (img/<slug>.webp).
// studio = full photo (img/p-<slug>.webp). Model faces are AI concept edits, pending Jo's OK. back = back-view photo, add when Jo supplies one.
window.PI = (() => {
const G = [
 {"id": 2, "slug": "freya-gown", "name": "Freya", "col": "Navy", "hex": "#cdd3e3", "wc": "#eceff6", "price": 250, "sizes": ["6"], "occ": ["Ball", "Gala", "Formal"], "feat": [[52, 17, "Lace sweetheart corset"], [50, 40, "Ruched satin"], [44, 68, "Thigh-high split"], [60, 96, "Sweep hem"]], "chin": 0.137},
 {"id": 7, "slug": "serena", "name": "Zaure Serena", "col": "Ice", "hex": "#d8e6ef", "wc": "#eef5f9", "price": 600, "sizes": ["6", "8"], "occ": ["Ball", "Gala"], "feat": [[52, 24, "Corset bodice"], [60, 44, "Draped lace"], [40, 72, "Front split"], [72, 95, "Lace train"]], "chin": 0.144},
 {"id": 12, "slug": "tosca", "name": "Tosca", "col": "Blush", "hex": "#f3d9dc", "wc": "#fbeef0", "price": 250, "sizes": ["XS"], "occ": ["Formal", "21st"], "feat": [[50, 22, "Strapless sequin bustier"], [16, 50, "Fur wrap"], [50, 72, "Beaded column skirt"]], "chin": 0.152},
 {"id": 13, "slug": "preslie", "name": "Preslie", "col": "Noir", "hex": "#dcd9dd", "wc": "#f3f1f3", "price": 250, "sizes": ["XS", "S"], "occ": ["Formal", "Gala", "21st"], "feat": [[50, 17, "Sculpted satin cups"], [50, 52, "Crystal-studded mesh"], [50, 94, "Column hem"]], "chin": 0.154},
 {"id": 14, "slug": "halo", "name": "Halo", "col": "Champagne", "hex": "#efe2cf", "wc": "#faf3ea", "price": 495, "sizes": ["XS"], "occ": ["Ball", "Gala"], "feat": [[50, 20, "Plunging neckline"], [50, 50, "All-over sequins"], [50, 92, "Fitted mermaid hem"]], "chin": 0.152},
 {"id": 16, "slug": "golden-couture", "name": "Golden Mirage Couture", "col": "Taupe", "hex": "#e6ddd5", "wc": "#f6f1ed", "price": 500, "sizes": ["XS", "S"], "occ": ["Ball", "Gala"], "feat": [[50, 20, "Plunging halter neck"], [50, 48, "All-over crystal beading"], [50, 95, "Fishtail train"]], "chin": 0.15},
 {"id": 17, "slug": "albina-dyla-crystal-gown", "name": "Albina Dyla Crystal Gown", "col": "Gold", "hex": "#f0e2c6", "wc": "#faf2e3", "price": 500, "sizes": ["10"], "occ": ["Ball", "Gala"], "feat": [[50, 22, "Sweetheart neckline"], [50, 50, "Crystal beading"], [50, 93, "Column silhouette"]], "chin": 0.157},
 {"id": 18, "slug": "miss-circle", "name": "Miss Circle Mint", "col": "Mint", "hex": "#cfeee8", "wc": "#ecf8f5", "price": 250, "sizes": ["XS"], "occ": ["Formal", "21st", "Wedding guest"], "feat": [[50, 22, "Halter plunge"], [50, 40, "Ruched bodice"], [50, 72, "Sequin skirt"]], "chin": 0.151},
 {"id": 19, "slug": "cascade", "name": "Cascade", "col": "Silver", "hex": "#e3e3e4", "wc": "#f4f4f5", "price": 495, "sizes": ["S"], "occ": ["Ball", "Gala"], "feat": [[50, 20, "Plunging halter"], [50, 40, "Crystal waistline"], [50, 72, "Beaded fringe"]], "chin": 0.144},
 {"id": 47, "slug": "phoenix-gown-3", "name": "Phoenix Gown", "col": "Midnight", "hex": "#d0d4e0", "wc": "#eceef4", "price": 250, "sizes": ["10", "12"], "occ": ["Ball", "Gala"], "feat": [[42, 18, "Lace corset bodice"], [40, 44, "Draped satin"], [33, 66, "Thigh-high split"], [82, 95, "Satin train"]], "chin": 0.131},
 {"id": 48, "slug": "calia-leila-gown", "name": "Calia Leila Gown", "col": "Rosé", "hex": "#ecd9d3", "wc": "#f9efec", "price": 165, "sizes": ["8"], "occ": ["Formal", "Wedding guest", "21st"], "feat": [[50, 22, "Cowl halter"], [60, 52, "Sequin drape"], [50, 93, "Floor-length hem"]], "chin": 0.146},
 {"id": 84, "slug": "babyboo-maliya-dress", "name": "BABYBOO Maliyha", "col": "Cocoa", "hex": "#e0cfc8", "wc": "#f5ece8", "price": 85, "sizes": ["8"], "occ": ["Wedding guest", "Formal", "21st"], "feat": [[52, 16, "Scarf neck"], [52, 26, "Strapless bodice"], [55, 70, "Pleated split skirt"]], "chin": 0.147}
];
G.forEach(g => { g.cut = `img/${g.slug}.webp`; g.studio = `img/p-${g.slug}.webp`; });
const OCC = ["Any occasion","Ball","Formal","Gala","Wedding guest","21st"];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad = n => String(n).padStart(2,"0");
const iso = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const fromIso = s => { const [a,b,c] = s.split("-").map(Number); return new Date(a,b-1,c); };
const addDays = (s,n) => { const d = fromIso(s); d.setDate(d.getDate()+n); return iso(d); };
const nice = s => fromIso(s).toLocaleDateString("en-AU",{weekday:"short",day:"numeric",month:"short"});
const hash = s => { let h = 0; for (const c of String(s)) h = (h*31 + c.charCodeAt(0)) >>> 0; return h; };
// SAMPLE availability, the same answer every time. Each gown gets sample hires
// in Thursday-to-Sunday blocks (about 3 weekends in 10) and the odd Thursday-to-Thursday 8-day hire.
function booked(id, d) {
  const date = fromIso(d), off = (date.getDay()+3) % 7; // days since Thursday
  const thu = addDays(d, -off), h = hash(id + "|" + thu) % 10;
  if (h === 0) return true;                 // 8-day hire Thu..next Thu
  if (h < 3 && off <= 3) return true;       // 4-day hire Thu..Sun
  return off === 0 && hash(id + "|" + addDays(thu,-7)) % 10 === 0; // tail of last week's 8-day hire
}
// Default event date: a Saturday about six weeks out.
const defaultDate = () => { const s = new Date(); s.setDate(s.getDate()+42+((6-s.getDay()+7)%7)); return iso(s); };
const params = new URLSearchParams(location.search);
// fallback for hosts that drop the query string: gown id in the hash as #gown-24
const hm = location.hash.match(/^#gown-(\d+)$/);
if (!params.get("id") && hm) params.set("id", hm[1]);
const validDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s || "") && !isNaN(fromIso(s)) && s >= iso(new Date());
return {G, OCC, esc, pad, iso, fromIso, addDays, nice, hash, booked, defaultDate, params, validDate};
})();

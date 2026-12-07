{
'use strict';
const APP_VERSION = '2.6.0';
/* ================= Helfer ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const r2 = n => Math.round(n * 100) / 100;
const eur = n => n.toLocaleString('de-DE', {style:'currency', currency:'EUR', minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2});
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const off = n => ymd(addD(today(), n));
const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const MON = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const fmtD = s => { const d = parse(s); return `${WD[d.getDay()]}, ${pad(d.getDate())}.${pad(d.getMonth() + 1)}.`; };
const nDays = (a, b) => Math.round((parse(b) - parse(a)) / 864e5) + 1;
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;

const I = {
  users:'<path d="M15.5 19v-1.5a3.5 3.5 0 0 0-3.5-3.5H7a3.5 3.5 0 0 0-3.5 3.5V19"/><circle cx="9.5" cy="7.5" r="3.5"/><path d="M20.5 19v-1.5a3.5 3.5 0 0 0-2.6-3.4M15 4.2a3.5 3.5 0 0 1 0 6.6"/>',
  radar:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><path d="M12 12 18 6"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  inbox:'<path d="M3.5 13h4.5l1.5 2.5h5l1.5-2.5h4.5"/><path d="M6 5h12l2.5 8v5a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 18v-5z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  back:'<path d="M15 5l-7 7 7 7"/>', chevR:'<path d="M9 5l7 7-7 7"/>', chevL:'<path d="M15 5l-7 7 7 7"/>', chevD:'<path d="M5 9l7 7 7-7"/>',
  pin:'<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  gps:'<circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="8"/><path d="M12 1.5v2.5M12 20v2.5M1.5 12H4M20 12h2.5"/>',
  cal:'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>', x:'<path d="M6 6l12 12M18 6 6 18"/>',
  trash:'<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13M10 11v5M14 11v5"/>',
  camera:'<path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2.2L9.5 4.5h5L16.3 7h2.2A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="12.8" r="3.3"/>',
  shield:'<path d="M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6z"/>',
  leaf:'<path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15"/><path d="M5 19l7-7"/>',
  bolt:'<path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>',
  info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',
  box:'<path d="M3.5 8 12 4l8.5 4v8L12 20l-8.5-4z"/><path d="M3.5 8 12 12l8.5-4M12 12v8"/>',
  lock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
  tool:'<path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5"/><path d="M14.5 6.5 17 4l3 3-2.5 2.5"/>',
  refresh:'<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4"/>',
  drop:'<path d="M12 3.5s-6 6.6-6 11a6 6 0 0 0 12 0c0-4.4-6-11-6-11z"/>',
  spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'
};
const CATS = ['Alle', 'Elektrowerkzeug', 'Garten', 'Reinigung'];
const catIc = c => c === 'Garten' ? ic('leaf', 16) : c === 'Elektrowerkzeug' ? ic('bolt', 16) : c === 'Reinigung' ? ic('drop', 16) : '';
const ic = (n, s = 20, w = 1.9) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const MARK = (green = true) => `<img class="mark" src="img/mark-${green ? 'green' : 'navy'}.png" alt="" aria-hidden="true">`;
const WORDMARK = `<span class="wm">${MARK()}<span>ToolEx</span></span>`;

/* ================= Daten ================= */
const PLACES = [
  {id:'ulm-mitte', label:'Ulm-Mitte', short:'Ulm-Mitte', lat:48.3984, lng:9.9916},
  {id:'ulm-weststadt', label:'Ulm-Weststadt', short:'Weststadt', lat:48.3985, lng:9.9745},
  {id:'ulm-soeflingen', label:'Ulm-Söflingen', short:'Söflingen', lat:48.3962, lng:9.9530},
  {id:'ulm-eselsberg', label:'Ulm-Eselsberg', short:'Eselsberg', lat:48.4160, lng:9.9560},
  {id:'ulm-boefingen', label:'Ulm-Böfingen', short:'Böfingen', lat:48.4225, lng:10.0170},
  {id:'ulm-wiblingen', label:'Ulm-Wiblingen', short:'Wiblingen', lat:48.3625, lng:9.9880},
  {id:'nu-mitte', label:'Neu-Ulm Zentrum', short:'Neu-Ulm', lat:48.3925, lng:10.0110},
  {id:'nu-offenhausen', label:'Neu-Ulm Offenhausen', short:'Offenhausen', lat:48.3880, lng:10.0290},
  {id:'nu-pfuhl', label:'Neu-Ulm Pfuhl', short:'Pfuhl', lat:48.4045, lng:10.0390},
  {id:'nu-ludwigsfeld', label:'Neu-Ulm Ludwigsfeld', short:'Ludwigsfeld', lat:48.3730, lng:10.0040},
  {id:'nu-burlafingen', label:'Neu-Ulm Burlafingen', short:'Burlafingen', lat:48.4090, lng:10.0715},
  {id:'nu-steinheim', label:'Neu-Ulm Steinheim', short:'Steinheim', lat:48.4150, lng:10.0530},
  {id:'nu-reutti', label:'Neu-Ulm Reutti', short:'Reutti', lat:48.3800, lng:10.0640},
  {id:'nu-finningen', label:'Neu-Ulm Finningen', short:'Finningen', lat:48.3930, lng:10.0760},
  {id:'nersingen', label:'Nersingen', short:'Nersingen', lat:48.4270, lng:10.1200},
  {id:'nersingen-strass', label:'Nersingen Straß', short:'Straß', lat:48.4160, lng:10.1000},
  {id:'nersingen-leibi', label:'Nersingen Leibi', short:'Leibi', lat:48.4050, lng:10.1050},
  {id:'nersingen-unterfahlheim', label:'Nersingen Unterfahlheim', short:'Unterfahlheim', lat:48.4370, lng:10.1330},
  {id:'elchingen', label:'Elchingen', short:'Elchingen', lat:48.4500, lng:10.0850},
  {id:'thalfingen', label:'Thalfingen', short:'Thalfingen', lat:48.4350, lng:10.0300},
  {id:'senden', label:'Senden', short:'Senden', lat:48.3270, lng:10.0450},
  {id:'pfaffenhofen-roth', label:'Pfaffenhofen an der Roth', short:'Pfaffenhofen', lat:48.3560, lng:10.1600},
  {id:'ulm-jungingen', label:'Ulm-Jungingen', short:'Jungingen', lat:48.4370, lng:9.9960},
  {id:'ulm-lehr', label:'Ulm-Lehr', short:'Lehr', lat:48.4420, lng:9.9680},
  {id:'ulm-einsingen', label:'Ulm-Einsingen', short:'Einsingen', lat:48.3620, lng:9.9260},
  {id:'blaustein', label:'Blaustein', short:'Blaustein', lat:48.4170, lng:9.9170},
  {id:'langenau', label:'Langenau', short:'Langenau', lat:48.4970, lng:10.1200},
  {id:'illerkirchberg', label:'Illerkirchberg', short:'Illerkirchberg', lat:48.3200, lng:9.9970}
];
const fold = t => t.toLowerCase().replace(/ß/g, 'ss').replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/[\s-]+/g, ' ');
const place = id => PLACES.find(p => p.id === id) || PLACES[0];

const COLORS = ['#0E5A70', '#1E9E55', '#7A4E0E', '#6B3FA0', '#B23A48', '#2D6A8F', '#9C5B00', '#3F7D5C'];
const colorOf = id => COLORS[[...String(id)].reduce((x, c) => x + c.charCodeAt(0), 0) % COLORS.length];
const sinceOf = ts => { if (!ts) return ''; const d = new Date(ts); return `${MON[d.getMonth()]} ${d.getFullYear()}`; };

/* Modelldatenbank für „Werkzeug einstellen“ (Suche nach Modell oder Bestellnummer), mit Zubehör-Vorschlägen */
const BRANDS = ['Bosch', 'Makita', 'Einhell', 'Stihl', 'Gardena', 'Kärcher'];
const BOSCH = [
  {model:'GSB 18V-55', line:'Professional', order:'06019H5302', type:'Akku-Schlagbohrschrauber', cat:'Elektrowerkzeug', price:6, img:'img/gsb18v55.png?v=3',
   desc:'Bürstenloser Akku-Schlagbohrschrauber mit 55 Nm und zwei Gängen. Bohrt und schraubt in Holz, Metall und Mauerwerk – ideal für Dübellöcher und Möbelmontage.'},
  {model:'UniversalDrill 18V-60', line:'Heim & Garten', order:'06039D7000', type:'Akku-Bohrschrauber', cat:'Elektrowerkzeug', price:4, img:'img/udrill.png?v=3',
   desc:'Kompakter Akku-Bohrschrauber mit bürstenlosem Motor und 13-mm-Schnellspannbohrfutter. Gut für Regale, Möbel und alle Schraubarbeiten rund ums Haus.'},
  {model:'GBH 2-28 F', line:'Professional', order:'0611267600', type:'Bohrhammer mit SDS plus', cat:'Elektrowerkzeug', price:9, img:'img/gbh228f.png?v=3',
   desc:'Kräftiger Bohrhammer mit SDS plus, 880 W und 3,2 J Einzelschlagenergie. Mit Wechselfutter – bohrt und meißelt in Beton und Stein.'},
  {model:'UniversalImpact 18V-60', line:'Heim & Garten', order:'06039D7100', type:'Akku-Schlagbohrschrauber', cat:'Elektrowerkzeug', price:5, img:'img/uimpact.png?v=3',
   desc:'Akku-Schlagbohrschrauber mit bürstenlosem Motor. Schraubt, bohrt und schlagbohrt in Holz, Metall und Mauerwerk.'},
  {model:'Uneo Maxx', line:'Heim & Garten', order:'060395230C', type:'Akku-Bohrhammer', cat:'Elektrowerkzeug', price:6, img:'img/uneomaxx.png?v=3',
   desc:'Handlicher 18-V-Akku-Bohrhammer mit SDS-quick. Mit Schnellspannbohrfutter-Aufsatz auch zum Bohren und Schrauben – perfekt für Wohnungsarbeiten.'},
  {model:'GSR 18V-55', line:'Professional', order:'06019H5202', type:'Akku-Bohrschrauber', cat:'Elektrowerkzeug', price:5, img:'img/gsr18v55.png?v=3',
   desc:'Bürstenloser Akku-Bohrschrauber mit 55 Nm, kurz und leicht. Für Schraubarbeiten im Trockenbau, Möbelbau und alle Bohrungen in Holz und Metall.'},
  {model:'GKS 18V-57-2 L', line:'Professional', order:'06016C1100', type:'Akku-Handkreissäge', cat:'Elektrowerkzeug', price:10, img:'img/gks18v57.png?v=3',
   desc:'Akku-Handkreissäge mit bürstenlosem Motor und bis zu 57 mm Schnitttiefe. Sägt Holz und Holzwerkstoffe sauber – vom Terrassenbrett bis zur Arbeitsplatte.'}
];
const ACC_BOSCH = {
  'Akku-Schlagbohrschrauber':['Akku 18 V 2,0 Ah','Akku 18 V 4,0 Ah','Ladegerät','Bit-Set','Steinbohrer-Set','Zusatzgriff','Koffer / L-BOXX'],
  'Akku-Bohrschrauber':['Akku 18 V 2,0 Ah','Akku 18 V 4,0 Ah','Ladegerät','Bit-Set','Holzbohrer-Set','Gürtelclip','Koffer / L-BOXX'],
  'Bohrhammer mit SDS plus':['SDS-plus-Bohrer-Set','Meißel','Wechselbohrfutter','Zusatzgriff','Tiefenanschlag','Staubabsaugung','Koffer'],
  'Akku-Bohrhammer':['Akku 18 V 2,5 Ah','Ladegerät','SDS-quick-Bohrer','Schnellspannbohrfutter-Aufsatz','Koffer'],
  'Akku-Handkreissäge':['Akku 18 V 5,5 Ah','Ladegerät','Sägeblatt Holz','Parallelanschlag','Führungsschiene','Absaugadapter','L-BOXX']
};
const GARDENA = [
  {model:'PowerMax 32/18V P4A', order:'14632-20', type:'Akku-Rasenmäher', price:8, img:'img/powermax.png?v=3',
   desc:'Leichter Akku-Rasenmäher mit 32 cm Schnittbreite und zentraler Schnitthöhenverstellung. Passt für kleine Rasenflächen und lässt sich platzsparend zusammenklappen.',
   accs:['Akku 18 V P4A','Ladegerät','Grasfangkorb','Mulchkit']},
  {model:'EasyCut 40/18V P4A', order:'14733-20', type:'Akku-Heckenschere', price:5, img:'img/easycut.png?v=3',
   desc:'Leichte Akku-Heckenschere mit 40 cm Messerlänge für kleine bis mittelgroße Hecken. Schneidet Zweige bis etwa 16 mm sauber und leise.',
   accs:['Akku 18 V P4A','Ladegerät','Messerschutz','Schnittgutsammler']},
  {model:'ComfortCut 23/18V P4A', order:'14701-20', type:'Akku-Rasentrimmer', price:4, img:'img/comfortcut23.png?v=1',
   desc:'Akku-Rasentrimmer mit 23 cm Schnittkreis, Teleskopstiel und verstellbarem Zusatzgriff. Für Rasenkanten und Ecken, die der Mäher nicht erreicht.',
   accs:['Akku 18 V P4A','Ladegerät','Ersatzfadenspule','Pflanzenschutzbügel']},
  {model:'PowerJet 18V P4A', order:'14890-20', type:'Akku-Laubbläser', price:4, img:'img/powerjet18.png?v=1',
   desc:'Leichter Akku-Laubbläser mit bis zu 100 km/h Blasgeschwindigkeit. Räumt Laub und Schnittgut von Terrasse, Einfahrt und Gehweg.',
   accs:['Akku 18 V P4A','Ladegerät','Flachdüse']},
  {model:'PowerCut 20/18V P4A', order:'14750-55', type:'Akku-Gras- und Strauchschere', price:3, img:'img/powercut20.png?v=1',
   desc:'Handliche Akku-Schere mit Wechselmessern für Rasenkanten und kleine Sträucher. Ideal für Formschnitt und schwer erreichbare Stellen.',
   accs:['Akku 18 V P4A','Ladegerät','Grasschermesser','Strauchschermesser','Aufbewahrungstasche']}
];
const KAERCHER = [
  {model:'K 5 Power Control Flex', order:'1.324-700.0', type:'Hochdruckreiniger', price:10, img:'img/kae-k5.png?v=1',
   desc:'Kräftiger Hochdruckreiniger für Terrasse, Fassade, Gartenmöbel und Auto. Druck- und Reinigungsmittelstufe am Strahlrohr einstellbar, mit 10-m-Schlauch.',
   accs:['Flächenreiniger T 5','Dreckfräser','Vario-Power-Strahlrohr','Reinigungsmittel','Verlängerungsschlauch','Schlauchtrommel']},
  {model:'K 2 Power Control', order:'1.673-600.0', type:'Hochdruckreiniger', price:6, img:'img/kae-k2.png?v=1',
   desc:'Kompakter, leichter Hochdruckreiniger für gelegentliche Arbeiten wie Fahrräder, Gartenmöbel und kleine Flächen.',
   accs:['Dreckfräser','Vario-Power-Strahlrohr','Reinigungsmittel','Flächenreiniger']},
  {model:'WD 5 S V-25/5/22', order:'1.628-350.0', type:'Nass-/Trockensauger', price:6, img:'img/kae-wd5.png?v=1',
   desc:'Nass-/Trockensauger mit 25-l-Edelstahlbehälter für Werkstatt, Keller und Renovierung. Saugt Staub, Schutt und Wasser.',
   accs:['Flachfaltenfilter','Filterbeutel','Bodendüse','Fugendüse','Adapter für Elektrowerkzeuge']},
  {model:'SE 4', order:'1.081-150.0', type:'Waschsauger', price:8, img:'img/kae-se4.png?v=1',
   desc:'Waschsauger zur Tiefenreinigung von Teppichen, Polstern und Autositzen – auch als normaler Staubsauger nutzbar.',
   accs:['Teppichreiniger RM 519','Polsterdüse','Bodendüse','Fugendüse','Filtertüten']},
  {model:'Puzzi 10/1', order:'1.100-130.0', type:'Sprühextraktionsgerät (Teppichreiniger)', price:12, img:'img/kae-puzzi.png?v=1',
   desc:'Profi-Teppichreiniger für gründliche Reinigung von Teppichböden und Polstern. Sprüht Reinigungslösung ein und saugt den Schmutz sofort wieder ab.',
   accs:['Teppichreiniger RM 760','Polsterdüse','Bodendüse','Handdüse']},
  {model:'SC 3 EasyFix', order:'1.513-650.0', type:'Dampfreiniger', price:6, img:'img/kae-sc3.png?v=1',
   desc:'Dampfreiniger für Böden, Fliesen, Bad und Küche – reinigt nur mit Wasser und ohne Chemie.',
   accs:['Bodentuch-Set','Punktstrahldüse','Rundbürsten-Set','Handdüse','Verlängerungsrohre','Entkalkungskartusche']},
  {model:'WV 6 Plus', order:'1.633-510.0', type:'Akku-Fenstersauger', price:3, img:'img/kae-wv6.png?v=1',
   desc:'Akku-Fenstersauger für streifenfreie Fenster, Spiegel und Duschwände ohne Tropfen.',
   accs:['Sprühflasche mit Wischbezug','Mikrofaser-Wischbezug','Schmale Saugdüse','Reinigungskonzentrat','Ladegerät']},
  {model:'S 4 Twin', order:'1.766-360.0', type:'Handkehrmaschine', price:4, img:'img/kae-s4twin.png?v=1',
   desc:'Handkehrmaschine mit zwei Seitenbesen für Hof, Einfahrt und Gehweg. Kehrt schneller als ein Besen und ohne Staubwolke.',
   accs:['Ersatz-Seitenbesen','Kehrgutbehälter']}
];
const EINHELL = [
  {model:'TE-CD 18/40 Li BL', order:'4513997', type:'Akku-Bohrschrauber', cat:'Elektrowerkzeug', price:4, img:'img/ein-cd1840.png?v=1',
   desc:'Kompakter, bürstenloser Akku-Bohrschrauber mit 40 Nm, 2 Gängen und 20+1 Drehmomentstufen. Für Möbelmontage, Schrauben und Bohren in Holz und Metall.',
   accs:['Akku 18 V Power X-Change','Ladegerät','Bit-Set','Bohrer-Set','Koffer']},
  {model:'TE-CD 18/48 Li-i', order:'4513926', type:'Akku-Schlagbohrschrauber', cat:'Elektrowerkzeug', price:5, img:'img/ein-cd1848.png?v=1',
   desc:'Akku-Schlagbohrschrauber mit 48 Nm, Schlagbohrfunktion und 13-mm-Metallbohrfutter. Bohrt auch Dübellöcher in Mauerwerk.',
   accs:['Akku 18 V Power X-Change','Ladegerät','Steinbohrer-Set','Bit-Set','Zusatzgriff','Koffer']},
  {model:'TE-HD 18 Li', order:'4513812', type:'Akku-Bohrhammer', cat:'Elektrowerkzeug', price:7, img:'img/ein-hd18.png?v=1',
   desc:'Akku-Bohrhammer mit SDS-plus-Aufnahme und 1,2 J Schlagenergie. Bohrt bis 12 mm in Beton – ideal für Dübellöcher in harten Wänden.',
   accs:['Akku 18 V Power X-Change','Ladegerät','SDS-plus-Bohrer-Set','Tiefenanschlag','Koffer']},
  {model:'TE-CI 18/1 Li', order:'4510034', type:'Akku-Schlagschrauber', cat:'Elektrowerkzeug', price:4, img:'img/ein-ci18.png?v=1',
   desc:'Akku-Schlagschrauber mit 140 Nm und Innensechskant-Aufnahme. Dreht lange Holzschrauben mühelos ein, mit LED-Licht und Gürtelclip.',
   accs:['Akku 18 V Power X-Change','Ladegerät','Bit-Set','Steckschlüssel-Adapter']},
  {model:'TE-AG 18/115 Li', order:'4431110', type:'Akku-Winkelschleifer', cat:'Elektrowerkzeug', price:5, img:'img/ein-ag18.png?v=1',
   desc:'Akku-Winkelschleifer für Scheiben mit 115 mm Durchmesser und Sanftanlauf. Zum Trennen und Schleifen von Metall und Stein.',
   accs:['Akku 18 V Power X-Change','Ladegerät','Trennscheiben','Schruppscheibe','Fächerschleifscheibe','Zusatzgriff','Schutzhaube']},
  {model:'TE-JS 18/80 Li', order:'4321200', type:'Akku-Stichsäge', cat:'Elektrowerkzeug', price:5, img:'img/ein-js18.png?v=1',
   desc:'Akku-Stichsäge mit Pendelhub, bis 80 mm Schnitttiefe in Holz und LED-Licht. Für gerade und geschwungene Schnitte.',
   accs:['Akku 18 V Power X-Change','Ladegerät','Stichsägeblätter Holz','Stichsägeblätter Metall','Parallelanschlag']},
  {model:'TE-CS 18/165-1 Li', order:'4331207', type:'Akku-Handkreissäge', cat:'Elektrowerkzeug', price:7, img:'img/ein-cs18.png?v=1',
   desc:'Akku-Handkreissäge mit 165-mm-Sägeblatt und 54 mm Schnitttiefe, werkzeuglos einstellbar. Für Platten, Bretter und Kanthölzer.',
   accs:['Akku 18 V Power X-Change','Ladegerät','Ersatz-Sägeblatt','Parallelanschlag','Führungsschiene']},
  {model:'TE-OS 18/150-2 Li', order:'4460790', type:'Akku-Multischleifer', cat:'Elektrowerkzeug', price:4, img:'img/ein-os18.png?v=1',
   desc:'Akku-Multischleifer mit Deltaspitze und Staubfangbox. Schleift Flächen, Ecken und Kanten – etwa an Möbeln oder Fensterrahmen.',
   accs:['Akku 18 V Power X-Change','Ladegerät','Schleifpapier-Set','Staubfangbox']},
  {model:'TE-MG 18/1 Li', order:'4465195', type:'Akku-Multifunktionswerkzeug', cat:'Elektrowerkzeug', price:4, img:'img/ein-mg18.png?v=1',
   desc:'Akku-Multitool zum Sägen, Schleifen und Schaben mit magnetischer Werkzeugaufnahme. Ideal für Ausschnitte und schwer erreichbare Stellen.',
   accs:['Akku 18 V Power X-Change','Ladegerät','Tauchsägeblatt','Segmentsägeblatt','Schleifpapier','Schaber']},
  {model:'GE-CT 18/30 Li', order:'3411250', type:'Akku-Rasentrimmer', cat:'Garten', price:4, img:'img/ein-ct18.png?v=1',
   desc:'Leichter Akku-Rasentrimmer mit 30 cm Schnittbreite und dreh- und neigbarem Motorkopf. Für Rasenkanten und Ecken.',
   accs:['Akku 18 V Power X-Change','Ladegerät','Ersatz-Fadenspule','Kantenführung']},
  {model:'GE-CH 18/60 Li', order:'3410930', type:'Akku-Heckenschere', cat:'Garten', price:5, img:'img/ein-ch18.png?v=1',
   desc:'Akku-Heckenschere mit 60 cm Schnittlänge, drehbarem Handgriff und Schnittgutsammler.',
   accs:['Akku 18 V Power X-Change','Ladegerät','Messerschutz','Schnittgutsammler']},
  {model:'GE-CM 18/30-1 Li BL', order:'3413360', type:'Akku-Rasenmäher', cat:'Garten', price:7, img:'img/ein-cm18.png?v=1',
   desc:'Bürstenloser Akku-Rasenmäher mit 30 cm Schnittbreite und 27-l-Fangkorb für Rasenflächen bis etwa 175 m².',
   accs:['Akku 18 V Power X-Change','Ladegerät','Grasfangkorb','Ersatzmesser']},
  {model:'TE-VC 18/10 Li', order:'2347160', type:'Akku-Nass-/Trockensauger', cat:'Reinigung', price:4, img:'img/ein-vc18.png?v=1',
   desc:'Kompakter Akku-Nass-/Trockensauger mit 10-l-Behälter. Praktisch für Auto, Werkstatt und Baustelle ohne Steckdose.',
   accs:['Akku 18 V Power X-Change','Ladegerät','Filter','Fugendüse','Bürstendüse','Polsterdüse']}
];
const STIHL = [
  {model:'MS 182', order:'MS 182', type:'Benzin-Motorsäge', cat:'Garten', price:12, img:'img/sti-ms182.png?v=1',
   desc:'Kompakte, kraftvolle Benzin-Motorsäge für Brennholz, Baumpflege und Grundstückspflege. Nur mit Schnittschutz benutzen.',
   accs:['Ersatzkette','Kettenschutz','Sägekettenhaftöl','Kombikanister','Feilen-Set','Schnittschutzhose']},
  {model:'MSA 70 C-B', order:'MSA 70 C-B', type:'Akku-Motorsäge', cat:'Garten', price:10, img:'img/sti-msa70.png?v=1',
   desc:'Leise, leichte Akku-Motorsäge mit stufenlos regelbarer Drehzahl. Für Brennholz und Baumschnitt rund ums Haus.',
   accs:['Akku AK-System','Ladegerät','Ersatzkette','Kettenschutz','Sägekettenhaftöl']},
  {model:'GTA 40', order:'GTA 40', type:'Akku-Gehölzschneider', cat:'Garten', price:6, img:'img/sti-gta40.png?v=1',
   desc:'Handlicher Akku-Gehölzschneider für Äste, Sträucher und Obstbäume – schneller als eine Astsäge.',
   accs:['Akku AS-System','Ladegerät','Ersatzkette','Kettenschutz','Haftöl']},
  {model:'HSA 50', order:'HSA 50', type:'Akku-Heckenschere', cat:'Garten', price:5, img:'img/sti-hsa50.png?v=1',
   desc:'Akku-Heckenschere mit diamantgeschliffenen Messern für saubere Schnitte an Hecken und Sträuchern.',
   accs:['Akku AK-System','Ladegerät','Messerschutz','Schnittgutsammler']},
  {model:'HLA 56', order:'HLA 56', type:'Akku-Heckenschneider (Teleskop)', cat:'Garten', price:7, img:'img/sti-hla56.png?v=1',
   desc:'Heckenschneider mit 2,1 m Gesamtlänge für hohe Hecken und Sträucher – ohne Leiter.',
   accs:['Akku AK-System','Ladegerät','Messerschutz','Tragegurt']},
  {model:'FSA 70 R', order:'FSA 70 R', type:'Akku-Motorsense', cat:'Garten', price:6, img:'img/sti-fsa70.png?v=1',
   desc:'Akku-Motorsense mit Rundumgriff für Mäh- und Ausputzarbeiten an Wegen, Zäunen und Böschungen.',
   accs:['Akku AK-System','Ladegerät','Ersatz-Mähfaden','Mähkopf','Schutzbrille']},
  {model:'RMA 239', order:'RMA 239', type:'Akku-Rasenmäher', cat:'Garten', price:8, img:'img/sti-rma239.png?v=1',
   desc:'Leiser Akku-Rasenmäher für kleine bis mittelgroße Rasenflächen, mit Grasfangbox.',
   accs:['Akku AK-System','Ladegerät','Grasfangbox','Mulchkit','Ersatzmesser']},
  {model:'BGA 60', order:'BGA 60', type:'Akku-Laubbläser', cat:'Garten', price:4, img:'img/sti-bga60.png?v=1',
   desc:'Akku-Laubbläser mit effizientem EC-Motor und längenverstellbarem Blasrohr für Laub, Hof und Einfahrt.',
   accs:['Akku AK-System','Ladegerät','Flachdüse','Gehörschutz']},
  {model:'RE 110 PLUS', order:'RE 110 PLUS', type:'Hochdruckreiniger', cat:'Reinigung', price:9, img:'img/sti-re110.png?v=1',
   desc:'Elektro-Hochdruckreiniger mit bis zu 150 bar und integrierter Schlauchtrommel für Terrasse, Auto und Fassade.',
   accs:['Flächenreiniger','Rotordüse','Reinigungsmittel','Verlängerungsschlauch']},
  {model:'SEA 60 L', order:'SEA 60 L', type:'Akku-Nass-/Trockensauger', cat:'Reinigung', price:6, img:'img/sti-sea60.png?v=1',
   desc:'Akku-Nass-/Trockensauger mit hoher Saugleistung für Werkstatt, Garage, Auto und Baustelle.',
   accs:['Akku AK-System','Ladegerät','Filter','Filtersack','Bodendüse','Fugendüse']}
];
const MAKITA = [
  {model:'DDF485Z', order:'DDF485Z', type:'Akku-Bohrschrauber', cat:'Elektrowerkzeug', price:5, img:'img/mak-ddf485z.png?v=1',
   desc:'Handlicher, bürstenloser 18-V-Bohrschrauber mit 2-Gang-Vollmetallgetriebe und 21 Drehmomentstufen. Für Montage, Schrauben und Bohren.',
   accs:['Akku 18 V LXT','Ladegerät','Bit-Set','Bohrer-Set','Makpac-Koffer']},
  {model:'DHP485Z', order:'DHP485Z', type:'Akku-Schlagbohrschrauber', cat:'Elektrowerkzeug', price:6, img:'img/mak-dhp485z.png?v=1',
   desc:'Akku-Schlagbohrschrauber mit 60 Nm und abschaltbarem Schlagwerk. Bohrt bis 13 mm in Beton und schraubt in Holz und Metall.',
   accs:['Akku 18 V LXT','Ladegerät','Steinbohrer-Set','Bit-Set','Makpac-Koffer']},
  {model:'DTD153Z', order:'DTD153Z', type:'Akku-Schlagschrauber', cat:'Elektrowerkzeug', price:5, img:'img/mak-dtd153z.png?v=1',
   desc:'Kompakter, bürstenloser Schlagschrauber mit 1/4"-Aufnahme. Dreht lange Schrauben und Schlüsselschrauben mühelos ein.',
   accs:['Akku 18 V LXT','Ladegerät','Bit-Set','Steckschlüssel-Adapter','Makpac-Koffer']},
  {model:'DHR243Z', order:'DHR243Z', type:'Akku-Kombihammer', cat:'Elektrowerkzeug', price:9, img:'img/mak-dhr243z.png?v=1',
   desc:'Kraftvoller Akku-Kombihammer mit SDS-plus, 2,0 J Schlagstärke und Meißelfunktion. Bohrt bis 24 mm in Beton.',
   accs:['Akku 18 V LXT','Ladegerät','SDS-plus-Bohrer-Set','Spitzmeißel','Flachmeißel','Tiefenanschlag']},
  {model:'DGA504Z', order:'DGA504Z', type:'Akku-Winkelschleifer', cat:'Elektrowerkzeug', price:6, img:'img/mak-dga504z.png?v=1',
   desc:'Akku-Winkelschleifer für 125-mm-Scheiben mit Wiederanlaufschutz und Rückschlagabschaltung. Trennt und schleift Metall und Stein.',
   accs:['Akku 18 V LXT','Ladegerät','Trennscheiben','Schruppscheibe','Fächerschleifscheibe','Zusatzgriff']},
  {model:'DHS680Z', order:'DHS680Z', type:'Akku-Handkreissäge', cat:'Elektrowerkzeug', price:8, img:'img/mak-dhs680z.png?v=1',
   desc:'Akku-Handkreissäge für 165-mm-Sägeblätter mit bis 57 mm Schnitttiefe und Blasvorrichtung für freie Sicht auf die Schnittlinie.',
   accs:['Akku 18 V LXT','Ladegerät','Ersatz-Sägeblatt','Parallelanschlag','Führungsschiene']},
  {model:'DJV182Z', order:'DJV182Z', type:'Akku-Pendelhubstichsäge', cat:'Elektrowerkzeug', price:6, img:'img/mak-djv182z.png?v=1',
   desc:'Stichsäge mit dreistufigem Pendelhub und werkzeuglosem Blattwechsel. Schneidet bis 135 mm Holz und 10 mm Stahl.',
   accs:['Akku 18 V LXT','Ladegerät','Stichsägeblätter Holz','Stichsägeblätter Metall','Spanreißschutz']},
  {model:'DBO180Z', order:'DBO180Z', type:'Akku-Exzenterschleifer', cat:'Elektrowerkzeug', price:5, img:'img/mak-dbo180z.png?v=1',
   desc:'Handlicher Akku-Exzenterschleifer mit 125-mm-Schleifteller und Staubabsaugung. Für glatte Flächen an Holz, Lack und Spachtel.',
   accs:['Akku 18 V LXT','Ladegerät','Schleifpapier-Set','Staubbeutel','Absaugadapter']},
  {model:'DUR193Z', order:'DUR193Z', type:'Akku-Rasentrimmer', cat:'Garten', price:4, img:'img/mak-dur193z.png?v=1',
   desc:'Kompakter Akku-Rasentrimmer mit 26 cm Schnittbreite und Teleskopstange für Rasenkanten und Ecken.',
   accs:['Akku 18 V LXT','Ladegerät','Ersatz-Fadenspule','Kunststoffmesser']},
  {model:'DUH507Z', order:'DUH507Z', type:'Akku-Heckenschere', cat:'Garten', price:5, img:'img/mak-duh507z.png?v=1',
   desc:'Leise, vibrationsarme Akku-Heckenschere für Zweige bis 15 mm Durchmesser.',
   accs:['Akku 18 V LXT','Ladegerät','Messerschutz','Schnittgutsammler']},
  {model:'DLM382Z', order:'DLM382Z', type:'Akku-Rasenmäher', cat:'Garten', price:9, img:'img/mak-dlm382z.png?v=1',
   desc:'Leiser Akku-Rasenmäher (2 × 18 V) mit 38 cm Schnittbreite, Schnitthöhe 20–75 mm und 40-l-Fangkorb mit Füllstandsanzeige.',
   accs:['2 Akkus 18 V LXT','Doppel-Ladegerät','Grasfangkorb','Mulchkeil','Ersatzmesser']},
  {model:'DUB185Z', order:'DUB185Z', type:'Akku-Gebläse', cat:'Garten', price:3, img:'img/mak-dub185z.png?v=1',
   desc:'Kompaktes Akku-Gebläse mit drei Stufen für Laub, Schmutz und Sägespäne – optional auch als Sauger nutzbar.',
   accs:['Akku 18 V LXT','Ladegerät','Düsenset','Staubsack']}
];
const MODELS = BOSCH.map(b => Object.assign({brand:'Bosch', accs:ACC_BOSCH[b.type] || []}, b))
  .concat(GARDENA.map(g => Object.assign({brand:'Gardena', line:'', cat:'Garten'}, g)))
  .concat(KAERCHER.map(k => Object.assign({brand:'Kärcher', line:'', cat:'Reinigung'}, k)))
  .concat(EINHELL.map(e => Object.assign({brand:'Einhell', line:''}, e)))
  .concat(MAKITA.map(m => Object.assign({brand:'Makita', line:''}, m)))
  .concat(STIHL.map(m => Object.assign({brand:'Stihl', line:''}, m)));
const ACC_GENERIC = {Elektrowerkzeug:['Akku','Ladegerät','Koffer','Bit-Set','Bohrer-Set','Zusatzgriff'], Garten:['Akku','Ladegerät','Fangkorb','Messerschutz','Ersatzfaden'], Reinigung:['Düsen-Set','Reinigungsmittel','Filter','Verlängerungsschlauch'], Handwerkzeug:['Koffer','Ersatzteile'], Sonstiges:['Koffer','Anleitung']};


/* Beispiel-Werkzeuge: werden beim Anlegen einer Gruppe auf Wunsch deinem Konto zugeordnet */
const SEED = [
  {bosch:'GSB 18V-55', cond:'Sehr gut', acc:['1 × Akku 18 V 4,0 Ah','Schnellladegerät','Bit-Set 10-tlg.','L-BOXX']},
  {bosch:'UniversalDrill 18V-60', cond:'Neuwertig', acc:['1 × Akku 18 V 2,0 Ah','Ladegerät','Doppelbit','Koffer']},
  {bosch:'GBH 2-28 F', cond:'Gut', acc:['Wechselbohrfutter 13 mm','Zusatzgriff','Tiefenanschlag','SDS-plus-Bohrer 6/8/10 mm','Koffer']},
  {bosch:'UniversalImpact 18V-60', cond:'Sehr gut', acc:['1 × Akku 18 V 2,0 Ah','Ladegerät','Steinbohrer-Set']},
  {bosch:'Uneo Maxx', cond:'Gut', acc:['1 × Akku 18 V 2,5 Ah','Ladegerät','Schnellspannbohrfutter-Aufsatz','Koffer']},
  {bosch:'GSR 18V-55', cond:'Sehr gut', acc:['2 × Akku 18 V 2,0 Ah','Ladegerät','Gürtelclip','L-BOXX']},
  {bosch:'GKS 18V-57-2 L', cond:'Sehr gut', acc:['Kreissägeblatt Holz 165 mm','Parallelanschlag','1 × Akku 18 V 5,5 Ah','Ladegerät']},
  {model:'PowerMax 32/18V P4A', brand:'Gardena', type:'Akku-Rasenmäher', cat:'Garten', price:8, img:'img/powermax.png?v=3', cond:'Sehr gut',
   acc:['Grasfangkorb','1 × Akku 18 V 4,0 Ah (POWER FOR ALL)','Ladegerät'],
   desc:'Leichter Akku-Rasenmäher mit 32 cm Schnittbreite und zentraler Schnitthöhenverstellung. Passt für kleine Rasenflächen und lässt sich platzsparend zusammenklappen.'},
  {model:'EasyCut 40/18V P4A', brand:'Gardena', type:'Akku-Heckenschere', cat:'Garten', price:5, img:'img/easycut.png?v=3', cond:'Neuwertig',
   acc:['Messerschutz','1 × Akku 18 V 2,0 Ah (POWER FOR ALL)','Ladegerät'],
   desc:'Leichte Akku-Heckenschere mit 40 cm Messerlänge für kleine bis mittelgroße Hecken. Schneidet Zweige bis etwa 16 mm sauber und leise.'}
];
function seedRows(gid) {
  const pl = place(D.profile?.place);
  return SEED.map(s => {
    const b = MODELS.find(x => x.model === (s.bosch || s.model));
    return {group_id:gid, owner:D.uid, brand:b?.brand || s.brand || 'Bosch', line:b?.line || null, model:b?.model || s.model, order_no:b?.order || null,
      type:b?.type || s.type, cat:b?.cat || s.cat, price:b?.price || s.price, cond:s.cond, descr:b?.desc || s.desc, acc:s.acc, img:b?.img || s.img,
      place:pl.id, lat:pl.lat + (Math.random() - .5) * 0.004, lng:pl.lng + (Math.random() - .5) * 0.006, vis:'group'};
  });
}

/* ================= Lokale Einstellungen (nur auf diesem Gerät) ================= */
const KEY = 'toolex.prefs.v2', GKEY = 'toolex.group';
let S;
function loadPrefs() {
  const d = {start:{src:'manual', id:'ulm-mitte', label:'Ulm-Mitte', lat:48.3984, lng:9.9916}, radius:5, rcat:'Alle', meet:'', hideDone:true, solo:false};
  try {
    const p = JSON.parse(localStorage.getItem(KEY));
    if (p) return Object.assign(d, p);
    const old = JSON.parse(localStorage.getItem('toolex.state.v1'));   // Übernahme aus Version 1
    if (old) return Object.assign(d, {start:old.start || d.start, radius:old.radius || 5, rcat:old.rcat || 'Alle', meet:old.me?.meet || ''});
  } catch (e) {}
  return d;
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify({start:S.start, radius:S.radius, rcat:S.rcat, meet:S.meet, hideDone:S.hideDone, solo:S.solo})); } catch (e) {}
  return true;
}

/* ================= Server (Supabase) ================= */
const CFG = window.TOOLEX || {};
const sb = CFG.url && CFG.key && window.supabase ? window.supabase.createClient(CFG.url, CFG.key, {auth:{persistSession:true, autoRefreshToken:true, detectSessionInUrl:true, flowType:'implicit', storageKey:'toolex.auth'}}) : null;
const D = {ready:false, err:null, uid:null, email:'', profile:null, groups:[], gid:null, members:[], profiles:{}, listings:[], pub:[], mine:[], requests:[], busy:[]};
const auth = {step:'email', email:''};
const q = async p => { const {data, error} = await p; if (error) throw error; return data; };
const grp = () => D.groups.find(g => g.id === D.gid);
const membersOf = gid => D.members.filter(m => m.group_id === gid);

const mapL = x => ({id:x.id, gid:x.group_id, ownerId:x.owner, owner:x.owner === D.uid ? 'me' : x.owner, brand:x.brand, line:x.line, model:x.model, order:x.order_no,
  type:x.type, cat:x.cat, price:+x.price, cond:x.cond, desc:x.descr, acc:x.acc || [], img:x.img, photo:x.photo, place:x.place, lat:x.lat, lng:x.lng, vis:x.vis, pub:!!x.pub, pricePub:x.price_pub != null ? +x.price_pub : null, created:Date.parse(x.created_at)});
const mapR = x => {
  const out = x.renter === D.uid;
  return {id:x.id, gid:x.group_id, listingId:x.listing_id, dir:out ? 'out' : 'in', from:out ? 'me' : x.renter, start:x.start_date, end:x.end_date,
    days:x.days, rent:+x.rent, fee:+x.fee, insAmt:+x.ins_amt, total:+x.total, status:x.status, handover:x.handover, ret:x.ret, created:Date.parse(x.created_at),
    extEnd:x.ext_end || null, act:x.act_days ? {days:x.act_days, rent:+x.act_rent, fee:+x.act_fee, ins:+x.act_ins, total:+x.act_total} : null,
    snap:Object.assign({}, x.snap || {}, {owner:x.owner === D.uid ? 'me' : x.owner, price:+x.price, meet:x.meet || ''})};
};

async function reload() {
  const [groups, members, profiles, mine, bookings] = await Promise.all([
    q(sb.from('groups').select('*').order('created_at')),
    q(sb.from('group_members').select('*').order('joined_at')),
    q(sb.from('profiles').select('*')),
    q(sb.from('listings').select('*').eq('owner', D.uid).order('created_at', {ascending:false})),
    q(sb.from('bookings').select('*').order('created_at', {ascending:false}))
  ]);
  D.groups = groups; D.members = members;
  D.profiles = Object.fromEntries(profiles.map(p => [p.id, p]));
  if (D.profiles[D.uid]) D.profile = D.profiles[D.uid];
  let gid = localStorage.getItem(GKEY);
  if (!groups.some(g => g.id === gid)) gid = groups[0]?.id || null;
  D.gid = gid; if (gid) localStorage.setItem(GKEY, gid);
  D.mine = mine.map(mapL); D.requests = bookings.map(mapR);
  if (gid) {
    const [ls, busy] = await Promise.all([
      q(sb.from('listings').select('*').eq('group_id', gid).order('created_at', {ascending:false})),
      q(sb.rpc('group_busy', {gid}))
    ]);
    D.listings = ls.map(mapL); D.busy = busy;
  } else { D.listings = []; D.busy = []; }
  /* Öffentliche Angebote aus Gruppen, in denen ich nicht Mitglied bin */
  try {
    const [pl, pb] = await Promise.all([
      q(sb.from('listings').select('*').eq('pub', true).eq('vis', 'group').neq('owner', D.uid).order('created_at', {ascending:false}).limit(300)),
      q(sb.rpc('public_busy'))
    ]);
    D.pub = pl.filter(x => !groups.some(g => g.id === x.group_id)).map(l => Object.assign(mapL(l), {ext:true}));
    D.busy = D.busy.concat(pb.filter(b => D.pub.some(l => l.id === b.listing_id)));
  } catch (e) { D.pub = []; }
}
async function ensureProfile() {
  let p = await q(sb.from('profiles').select('*').eq('id', D.uid).maybeSingle());
  if (!p) p = await q(sb.from('profiles').insert({id:D.uid}).select().single());
  D.profile = p;
}
function errText(e) {
  const m = String(e?.message || e || '').toLowerCase();
  if (e?.code === '23P01') return 'Der Zeitraum ist inzwischen belegt';
  if (m.includes('rate limit') || m.includes('security purposes')) return 'Zu viele Versuche – bitte in ein paar Minuten erneut';
  if (m.includes('expired') || m.includes('invalid') && m.includes('token')) return 'Code ist falsch oder abgelaufen';
  if (m.includes('invalid code')) return 'Einladungscode nicht gefunden';
  if (m.includes('fetch') || m.includes('network')) return 'Keine Verbindung – bitte erneut versuchen';
  return 'Das hat nicht geklappt – bitte erneut versuchen';
}
/* Führt eine Server-Aktion aus, sperrt dabei den Button und zeigt Fehler an */
async function run(btn, fn) {
  if (btn?.disabled) return;
  const html = btn?.innerHTML;
  if (btn) { btn.disabled = true; btn.innerHTML = '<span class="spin"></span>'; }
  try { return await fn(); }
  catch (e) { console.error(e); toast(errText(e), 'info'); }
  finally { if (btn && btn.isConnected) { btn.disabled = false; btn.innerHTML = html; } }
}

const listings = () => D.listings;
const visible = () => D.listings.filter(l => l.owner !== 'me' || l.vis === 'group').concat(D.pub);
const getL = id => D.listings.find(l => l.id === id) || D.mine.find(l => l.id === id) || D.pub.find(l => l.id === id);
/* Mitglieder der Gruppe zahlen den Gruppenpreis, alle anderen den Preis für alle */
const isMember = gid => D.groups.some(g => g.id === gid);
const priceOf = l => isMember(l.gid) ? l.price : (l.pricePub ?? l.price);
const pubTag = l => l.ext ? `<span class="pubt">${ic('globe', 12, 2.2)}Öffentlich</span>` : '';
function person(id) {
  if (id === 'me' || id === D.uid) return {id:'me', name:D.profile?.name || 'Du', place:D.profile?.place || 'ulm-mitte', color:'#071F2C', since:sinceOf(D.profile?.created_at)};
  const p = D.profiles[id];
  return {id, name:p?.name || 'Mitglied', place:p?.place || 'ulm-mitte', color:colorOf(id), since:sinceOf(p?.created_at)};
}
const initials = n => n === 'Du' ? 'DU' : n.split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase();
const shortName = n => { const p = n.split(/\s+/); return p.length > 1 ? `${p[0]} ${p[1][0]}.` : n; };
const firstName = n => n.split(/\s+/)[0];
const avatar = (p, cls = '') => `<span class="av ${cls}" style="background:${p.color}">${esc(initials(p.name))}</span>`;

/* Distanz – Luftlinie vom Ausgangspunkt zum Abholgebiet */
function km(a, b) {
  const R = 6371, t = x => x * Math.PI / 180;
  const dLa = t(b.lat - a.lat), dLo = t(b.lng - a.lng);
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(t(a.lat)) * Math.cos(t(b.lat)) * Math.sin(dLo / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
const dist = l => km(S.start, l);
const fmtKm = d => d < 1 ? `ca. ${Math.max(100, Math.round(d * 10) * 100)} m` : `ca. ${d < 10 ? d.toFixed(1).replace('.', ',') : Math.round(d)} km`;

/* Verfügbarkeit */
const ACTIVE = ['angefragt', 'bestaetigt', 'aktiv'];
function bookedSet(id) {
  const set = new Set(), add = (a, b) => { for (let d = parse(a); d <= parse(b); d = addD(d, 1)) set.add(ymd(d)); };
  D.busy.filter(b => b.listing_id === id).forEach(b => add(b.start_date, b.end_date));
  D.requests.filter(r => r.listingId === id && ACTIVE.includes(r.status)).forEach(r => add(r.start, r.end));
  return set;
}
function nextFree(id) {
  const b = bookedSet(id);
  for (let i = 0; i < 90; i++) if (!b.has(off(i))) return i;
  return -1;
}
function availHtml(id) {
  const n = nextFree(id);
  if (n === 0) return '<span class="avl">Heute frei</span>';
  if (n === 1) return '<span class="avl later">Ab morgen frei</span>';
  if (n < 0) return '<span class="avl later">Ausgebucht</span>';
  return `<span class="avl later">Frei ab ${fmtD(off(n)).slice(4)}</span>`;
}
const availText = id => { const n = nextFree(id); return n === 0 ? 'Heute frei' : n === 1 ? 'Ab morgen' : n < 0 ? 'Ausgebucht' : 'Ab ' + fmtD(off(n)); };

/* ================= Navigation ================= */
const TABS = ['home', 'radius', 'requests', 'me'];
let tab = 'home';
const stacks = {home:[], radius:[], requests:[], me:[]};
const ui = {q:'', cat:'Alle', reqSeg:'out'};
const top = () => stacks[tab][stacks[tab].length - 1];
function go(name, id) { stacks[tab].push({name, id}); render(true); }
function back() { stacks[tab].pop(); render(true); }
function switchTab(t) {
  if (t === tab) { stacks[t] = []; } tab = t; render(true);
}

function render(scrollTop) {
  const v = $('#view'), t = top();
  let html = '';
  $('#bookbar').hidden = true;
  v.classList.remove('has-bar');
  dirty = false;
  const gate = gateView();
  v.classList.toggle('gate', !!gate); $('#tabbar').hidden = !!gate;
  if (gate) { v.innerHTML = gate; if (scrollTop) window.scrollTo(0, 0); setTimeout(() => $('#view [autofocus]')?.focus(), 60); return; }
  if (t) html = t.name === 'listing' ? viewListing(t.id) : t.name === 'profile' ? viewProfile(t.id) : t.name === 'request' ? viewRequest(t.id) : '';
  else html = tab === 'home' ? viewHome() : tab === 'radius' ? viewRadius() : tab === 'requests' ? viewRequests() : viewMe();
  v.innerHTML = html;
  renderTabbar();
  if (t?.name === 'listing') mountListing(t.id);
  if (!t && tab === 'radius') mountRadius();
  if (!t && tab === 'home') homeGrid();
  if (scrollTop) window.scrollTo(0, 0);
}
function renderTabbar() {
  const inc = D.requests.filter(r => r.dir === 'in' && r.status === 'angefragt').length;
  const b = (id, icon, label, badge) => `<button class="tab ${tab === id ? 'on' : ''}" data-tab="${id}" aria-label="${label}" ${tab === id ? 'aria-current="page"' : ''}>${ic(icon, 22)}<span>${label}</span>${badge ? `<span class="bd">${badge}</span>` : ''}</button>`;
  $('#tabbar').innerHTML = b('home', 'users', 'Gruppen') + b('radius', 'radar', 'Umkreis')
    + `<button class="fab" data-act="newListing" aria-label="Werkzeug einstellen">${MARK(false)}</button>`
    + b('requests', 'inbox', 'Anfragen', inc) + b('me', 'user', 'Meine');
}

/* ================= Bausteine ================= */
function photoBox(l, cls = '') {
  const src = l.photo || l.img;
  return src ? `<img src="${esc(src)}" alt="${esc(l.brand + ' ' + l.model)}" loading="lazy" class="${cls}">` : `<span class="ph-i">${ic(l.cat === 'Garten' ? 'leaf' : l.cat === 'Reinigung' ? 'drop' : 'tool', 44, 1.5)}</span>`;
}
function card(l) {
  const p = person(l.owner);
  return `<article class="card" data-open="listing:${esc(l.id)}" role="button" tabindex="0" aria-label="${esc(l.model)} ansehen">
    <div class="ph">${photoBox(l)}${l.owner === 'me' ? '<span class="mine">Dein Angebot</span>' : `<span class="dist">${ic('pin', 12, 2.2)}${fmtKm(dist(l))}</span>`}</div>
    <div class="cb"><h3>${esc(l.model)}</h3><p class="ty">${esc(l.brand)} · ${esc(l.type)}</p>
      <div class="prow"><span class="price">${eur(priceOf(l))}<span> /Tag</span></span>${pubTag(l)}</div>${l.owner === 'me' && l.pub ? `<p class="ty" style="margin-top:2px">Für alle: ${eur(l.pricePub)}/Tag</p>` : ''}
      ${availHtml(l.id)}
      <button class="owner" data-open="profile:${p.id}" aria-label="Profil von ${esc(p.name)}">${avatar(p)}<span><b>${esc(shortName(p.name))}</b><small>${esc(place(p.place).short)}</small></span></button>
    </div></article>`;
}
const thumb = (snap) => { const s = snap.photo || snap.img; return s ? `<img src="${esc(s)}" alt="">` : ic('tool', 26, 1.6); };
const STATUS = {angefragt:'Angefragt', bestaetigt:'Bestätigt', aktiv:'Läuft', abgeschlossen:'Abgeschlossen', abgelehnt:'Abgelehnt', storniert:'Zurückgezogen'};
const DONE = ['abgeschlossen', 'abgelehnt', 'storniert'];
/* Tatsächliche Mietdauer: ab Übergabe bis heute (läuft) bzw. bis zur Rückgabe */
const runDays = r => r.handover?.at ? Math.max(1, nDays(r.handover.at, r.ret?.at || ymd(today()))) : 0;
const overdue = r => r.status === 'aktiv' && !r.ret && ymd(today()) > r.end ? Math.round((today() - parse(r.end)) / 864e5) : 0;
/* Rückgabe erfasst, wartet auf Bestätigung: 'me' = ich muss bestätigen, 'other' = die andere Seite */
const retWait = r => r.status === 'aktiv' && r.ret ? (r.ret.by === D.uid ? 'other' : 'me') : '';
const amount = r => {
  if (r.act) return r.dir === 'out' ? r.act.total : r.act.rent;
  const n = r.status === 'aktiv' ? runDays(r) : 0;
  if (n && (n > r.days || r.ret)) { const rent = r2(n * r.snap.price); return r.dir === 'out' ? r2(rent + r2(rent * 0.1) + (r.insAmt > 0 ? n * 2 : 0)) : rent; }
  return r.dir === 'out' ? r.total : r.rent;
};

/* ================= Startseite (Gruppen) ================= */
function viewHome() {
  const rents = D.requests.filter(r => r.status === 'aktiv' || (r.status === 'bestaetigt')).sort((a, b) => a.end.localeCompare(b.end));
  const feat = visible().filter(l => l.owner !== 'me' && (l.img || l.photo)).sort((a, b) => b.created - a.created)[0];
  return `<div class="top">
    <button class="pill" data-act="group"><span class="gi">${ic('users', 18)}</span><span class="gn">${esc(grp()?.name || 'Keine Gruppe')}</span>${ic('chevD', 16)}</button>
    <button class="loc" data-act="location" aria-label="Ausgangspunkt ändern">${ic(S.start.src === 'gps' ? 'gps' : 'pin', 16)}<span>${esc(S.start.label)}</span></button>
  </div>
  <h1 class="hero-t">Leihen.<br><em>Loslegen.</em></h1>
  <label class="search">${ic('search', 20)}<input id="q" type="search" placeholder="Werkzeug oder Modell suchen" value="${esc(ui.q)}" autocomplete="off" enterkeyhint="search"><span class="sr">Suche</span></label>
  <div class="chips" id="cats">${CATS.map(c => `<button class="chip ${ui.cat === c ? 'on' : ''}" data-cat="${c}">${catIc(c)}${c}</button>`).join('')}</div>
  <div id="homeTop" ${ui.q ? 'hidden' : ''}>
    ${feat ? `<button class="feat" data-open="listing:${esc(feat.id)}">
      <div class="ft"><span class="tag">${ic('spark', 14)}${feat.ext ? 'Neu in der Nähe' : 'Neu in der Gruppe'}</span><h3>${esc(feat.model)}</h3><p>${esc(feat.brand)} · ${eur(priceOf(feat))}/Tag · von ${esc(firstName(person(feat.owner).name))}</p><span class="go">Ansehen ${ic('chevR', 16, 2.4)}</span></div>
      <div class="fi"><img src="${esc(feat.photo || feat.img)}" alt="${esc(feat.model)}"></div>
    </button>` : !D.gid ? `<div class="empty"><b>Noch keine öffentlichen Angebote</b>Gründe eine Gruppe und lade Freunde ein – dann teilt ihr euer Werkzeug.<br><button class="btn n s" style="margin-top:12px" data-act="group">${ic('users', 18)}Gruppe gründen</button></div>` : `<div class="empty"><b>Noch keine Angebote von anderen</b>Lade Freunde in „${esc(grp()?.name || 'deine Gruppe')}“ ein – tippe oben auf den Gruppennamen.<br><button class="btn n s" style="margin-top:12px" data-act="group">${ic('users', 18)}Freunde einladen</button></div>`}
    <h2 class="h2">Laufende Mieten <small>${rents.length ? plural(rents.length, 'Miete', 'Mieten') : ''}</small></h2>
    ${rents.length ? `<div class="rents">${rents.map(r => {
      const left = Math.round((parse(r.end) - today()) / 864e5);
      const p = person(r.dir === 'out' ? r.snap.owner : r.from);
      const due = r.status === 'bestaetigt' ? `<span class="due">${ic('cal', 14)}Abholung ${fmtD(r.start)}</span>`
        : retWait(r) === 'me' ? `<span class="due warn">${ic('check', 14)}Rückgabe bestätigen</span>`
        : retWait(r) === 'other' ? `<span class="due">${ic('clock', 14)}Bestätigung offen</span>`
        : left < 0 ? `<span class="due warn">${ic('clock', 14)}Überfällig seit ${plural(-left, 'Tag', 'Tagen')}</span>`
        : `<span class="due ${left <= 1 ? 'warn' : ''}">${ic('clock', 14)}Rückgabe ${left === 0 ? 'heute' : left === 1 ? 'morgen' : fmtD(r.end)}</span>`;
      return `<button class="rent" data-open="request:${r.id}"><span class="th">${thumb(r.snap)}</span><span><b>${esc(r.snap.model)}</b><small>${r.dir === 'out' ? 'von' : 'an'} ${esc(shortName(p.name))}</small>${due}</span></button>`;
    }).join('')}</div>` : `<div class="empty"><b>Gerade nichts ausgeliehen</b>${D.gid ? 'Such dir ein Werkzeug aus der Gruppe aus.' : 'Such dir ein öffentliches Gerät aus.'}</div>`}
  </div>
  <h2 class="h2" id="gridTitle"></h2>
  <div class="grid" id="grid"></div>
  <div class="foot">${WORDMARK}<span>Werkzeug teilen im Freundeskreis</span></div>`;
}
function homeGrid() {
  const q = ui.q.trim().toLowerCase().replace(/\s+/g, ' ');
  const items = visible().filter(l => (ui.cat === 'Alle' || l.cat === ui.cat) &&
    (!q || `${l.brand} ${l.model} ${l.type} ${l.cat} ${person(l.owner).name}`.toLowerCase().includes(q))).sort((a, b) => dist(a) - dist(b));
  $('#gridTitle').innerHTML = `${q ? 'Suchergebnisse' : !D.gid ? 'Öffentliche Angebote' : D.pub.length ? 'Angebote in der Gruppe und öffentlich' : 'Angebote in der Gruppe'} <small>${plural(items.length, 'Angebot', 'Angebote')}</small>`;
  $('#grid').innerHTML = items.length ? items.map(card).join('') : `<div class="empty" style="grid-column:1/-1"><b>Nichts gefunden</b>Versuch es mit einem anderen Begriff oder einer anderen Kategorie.</div>`;
  const ht = $('#homeTop'); if (ht) ht.hidden = !!q;
}

/* ================= Umkreissuche ================= */
function viewRadius() {
  return `<h1 class="ptitle">Was ist in der Nähe?</h1><p class="psub">Entfernungen als ungefähre Luftlinie vom Ausgangspunkt zum Abholgebiet.</p>
  <div class="startc"><div class="sl"><span class="gi">${ic(S.start.src === 'gps' ? 'gps' : 'pin', 20)}</span><span><small>Ausgangspunkt${S.start.src === 'gps' ? ' · GPS' : ' · manuell gewählt'}</small><b>${esc(S.start.label)}</b></span></div>
    <div class="row2"><button class="btn g" data-act="gps">${ic('gps', 18)}GPS nutzen</button><button class="btn o" data-act="location">${ic('pin', 18)}Ort wählen</button></div></div>
  <div class="range"><div class="rl"><span>Suchradius</span><b id="rv">${S.radius} km</b></div>
    <input type="range" id="rad" min="1" max="30" step="1" value="${S.radius}" aria-label="Suchradius in Kilometern">
    <div class="ticks"><span>1 km</span><span>10</span><span>20</span><span>30 km</span></div></div>
  <div class="chips" id="rcats">${CATS.map(c => `<button class="chip ${S.rcat === c ? 'on' : ''}" data-rcat="${c}">${catIc(c)}${c}</button>`).join('')}</div>
  <div class="radar" id="radar"></div>
  <h2 class="h2" id="rTitle"></h2>
  <div class="grid" id="rgrid"></div>`;
}
function mountRadius() {
  const rad = $('#rad');
  const upd = () => {
    S.radius = +rad.value; rad.style.setProperty('--p', ((S.radius - 1) / 29 * 100) + '%');
    $('#rv').textContent = S.radius + ' km'; save(); radiusResults();
  };
  rad.addEventListener('input', upd); upd();
}
function radiusResults() {
  const all = visible().filter(l => S.rcat === 'Alle' || l.cat === S.rcat).map(l => ({l, d:dist(l)})).sort((a, b) => a.d - b.d);
  const inR = all.filter(x => x.d <= S.radius);
  $('#rTitle').innerHTML = `${plural(inR.length, 'Angebot', 'Angebote')} im Umkreis <small>bis ${S.radius} km</small>`;
  $('#rgrid').innerHTML = inR.length ? inR.map(x => card(x.l)).join('') :
    `<div class="empty" style="grid-column:1/-1"><b>Nichts im Umkreis</b>Vergrößere den Radius oder wähle einen anderen Ausgangspunkt.<br><button class="btn n s" style="margin-top:12px" data-act="radPlus">Radius auf ${Math.min(30, S.radius + 5)} km</button></div>`;
  // Radar
  const W = 320, C = 160, ring = 112, view = S.radius * 1.35, s = ring / S.radius;
  const dots = all.map(({l, d}) => {
    const dx = (l.lng - S.start.lng) * Math.cos(S.start.lat * Math.PI / 180) * 111.32, dy = (l.lat - S.start.lat) * 110.57;
    let x = dx * s, y = -dy * s; const len = Math.hypot(x, y), max = 148;
    if (len > max) { x = x / len * max; y = y / len * max; }
    const inside = d <= S.radius;
    return `<g data-open="listing:${esc(l.id)}" style="cursor:pointer"><circle cx="${C + x}" cy="${C + y}" r="${inside ? 11 : 6}" fill="${inside ? (l.cat === 'Garten' ? '#1E9E55' : '#32C572') : '#B7C6BE'}" stroke="#fff" stroke-width="2.5"/>${inside ? `<title>${esc(l.model)} · ${fmtKm(d)}</title>` : ''}</g>`;
  }).join('');
  $('#radar').innerHTML = `<svg viewBox="0 0 ${W} ${W}" role="img" aria-label="Umkreiskarte mit ${inR.length} Angeboten im Radius">
    <defs><radialGradient id="rg"><stop offset="0" stop-color="#32C572" stop-opacity=".22"/><stop offset="1" stop-color="#32C572" stop-opacity=".05"/></radialGradient></defs>
    <rect width="${W}" height="${W}" rx="18" fill="#EEF4F0"/>
    ${[0.33, 0.66].map(f => `<circle cx="${C}" cy="${C}" r="${ring * f}" fill="none" stroke="#D3E1D9" stroke-dasharray="3 5"/>`).join('')}
    <circle cx="${C}" cy="${C}" r="${ring}" fill="url(#rg)" stroke="#32C572" stroke-width="2"/>
    <text x="${C}" y="${C - ring - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="#1E9E55">${S.radius} km</text>
    ${dots}
    <circle cx="${C}" cy="${C}" r="9" fill="#071F2C" stroke="#fff" stroke-width="3"/>
  </svg><div class="legend"><span><i style="background:#071F2C"></i>Ausgangspunkt</span><span><i style="background:#32C572"></i>im Radius</span><span><i style="background:#B7C6BE"></i>außerhalb</span></div>`;
}

/* ================= Produktseite ================= */
function mapSvg(l) {
  const lat0 = S.start.lat, k = Math.cos(lat0 * Math.PI / 180) * 111.32;
  const dx = (l.lng - S.start.lng) * k, dy = (l.lat - lat0) * 110.57, d = km(S.start, l);
  const W = 340, H = 190;
  const sc = Math.min(110 / Math.max(Math.abs(dx), 0.4), 55 / Math.max(Math.abs(dy), 0.4), 140);
  const ax = W / 2 + dx * sc / 2, ay = H / 2 - dy * sc / 2, sx = W / 2 - dx * sc / 2, sy = H / 2 + dy * sc / 2;
  const rr = Math.max(18, Math.min(42, 0.5 * sc));
  let seed = [...l.id].reduce((a, c) => a + c.charCodeAt(0), 7);
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  let streets = '';
  for (let i = 0; i < 7; i++) { const y = rnd() * H, y2 = y + (rnd() - .5) * 80; streets += `<path d="M-10 ${y.toFixed(0)} L${W + 10} ${y2.toFixed(0)}" stroke="#fff" stroke-width="${i % 3 ? 4 : 7}"/>`; }
  for (let i = 0; i < 6; i++) { const x = rnd() * W, x2 = x + (rnd() - .5) * 90; streets += `<path d="M${x.toFixed(0)} -10 L${x2.toFixed(0)} ${H + 10}" stroke="#fff" stroke-width="${i % 2 ? 4 : 6}"/>`; }
  const pk = `<rect x="${(rnd() * 240).toFixed(0)}" y="${(rnd() * 120).toFixed(0)}" width="70" height="44" rx="10" fill="#CFE6D6"/>`;
  const lab = (x, y, t, dark) => { const w = t.length * 6.6 + 16, X = Math.max(4, Math.min(W - w - 4, x - w / 2)), Y = Math.max(4, Math.min(H - 26, y)); return `<rect x="${X}" y="${Y}" width="${w}" height="22" rx="11" fill="${dark ? '#071F2C' : '#fff'}"/><text x="${X + w / 2}" y="${Y + 15}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${dark ? '#fff' : '#071F2C'}">${esc(t)}</text>`; };
  const same = d < 0.25;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Ungefähre Lage des Abholgebiets, ${fmtKm(d)} Luftlinie">
    <rect width="${W}" height="${H}" fill="#E4EDE7"/>${pk}<path d="M${W * .72} -10 C ${W * .62} ${H * .3}, ${W * .9} ${H * .6}, ${W * .78} ${H + 10}" stroke="#BFDCEB" stroke-width="22" fill="none"/>${streets}
    ${same ? '' : `<path d="M${sx} ${sy} L${ax} ${ay}" stroke="#071F2C" stroke-width="2" stroke-dasharray="5 5"/>`}
    <circle cx="${ax}" cy="${ay}" r="${rr}" fill="rgba(50,197,114,.28)" stroke="#1E9E55" stroke-width="2"/>
    ${same ? '' : `<circle cx="${sx}" cy="${sy}" r="7" fill="#071F2C" stroke="#fff" stroke-width="3"/>`}
    ${lab(ax, ay + rr + 4 > H - 26 ? ay - rr - 26 : ay + rr + 4, 'Abholgebiet ' + place(l.place).short, false)}
    ${same ? '' : lab(sx, sy + 12 > H - 26 ? sy - 34 : sy + 12, 'Ausgangspunkt', true)}
  </svg>`;
}
function viewListing(id) {
  const l = getL(id);
  if (!l) return `<div class="dbar" style="margin-bottom:20px"><button class="rb" data-act="back" aria-label="Zurück">${ic('back', 20)}</button></div><div class="empty"><b>Angebot nicht mehr verfügbar</b>Es wurde entfernt.</div>`;
  const p = person(l.owner), mine = l.owner === 'me';
  const more = visible().filter(x => x.owner === l.owner && x.id !== l.id);
  return `<div class="dhead"><div class="dbar"><button class="rb" data-act="back" aria-label="Zurück">${ic('back', 20)}</button>${mine ? `<button class="rb" data-act="delListing" data-id="${esc(l.id)}" aria-label="Angebot löschen" style="color:var(--red)">${ic('trash', 20)}</button>` : ''}</div>
    <div class="dimg">${photoBox(l)}</div></div>
  <div class="dbody">
    <p class="brand">${esc(l.brand)}${l.line ? ' ' + esc(l.line) : ''} · ${esc(l.cat)}</p>
    <h1 class="dtitle">${esc(l.model)}</h1>
    <p class="dsub">${esc(l.type)}${l.order ? ` · ${l.brand === 'Bosch' ? 'Best.-Nr.' : 'Art.-Nr.'} ${esc(l.order)}` : ''}</p>
    <div class="facts"><div class="fact"><small>Zustand</small><b>${esc(l.cond)}</b></div><div class="fact"><small>Verfügbar</small><b>${availText(l.id)}</b></div><div class="fact"><small>Entfernung</small><b>${fmtKm(dist(l)).replace('ca. ', '')}</b></div></div>
    <button class="ownrow" data-open="profile:${p.id}">${avatar(p, 'm')}<span><small>Verliehen von</small><b>${esc(mine ? 'Dir' : p.name)}</b><small>${esc(place(l.place).label)}</small></span>${ic('chevR', 20)}</button>
    ${l.acc?.length ? `<div class="box"><h3>${ic('box', 18)}Zubehör</h3><div class="acc">${l.acc.map(a => `<span>${esc(a)}</span>`).join('')}</div></div>` : ''}
    ${l.desc ? `<div class="box"><h3>Beschreibung</h3><p>${esc(l.desc)}</p></div>` : ''}
    <div class="box"><h3>${ic('pin', 18)}Ungefähre Lage</h3><div class="map">${mapSvg(l)}</div>
      <p class="mapnote">${ic('info', 18)}<span><b>${fmtKm(dist(l))} Luftlinie</b> von ${esc(S.start.label)} zum Abholgebiet ${esc(place(l.place).short)}. Der genaue Treffpunkt erscheint nach der Bestätigung.</span></p></div>
    ${more.length ? `<h2 class="h2">Mehr von ${esc(mine ? 'dir' : p.name.split(' ')[0])}</h2><div class="hs">${more.map(card).join('')}</div>` : ''}
  </div>`;
}
function mountListing(id) {
  const l = getL(id); if (!l) return;
  const bb = $('#bookbar'), mine = l.owner === 'me';
  bb.innerHTML = mine
    ? `<div class="bp"><b>${eur(l.price)}</b><span> /Tag</span><small>${l.vis !== 'group' ? 'Nur für dich sichtbar' : l.pub ? `Für alle: ${eur(l.pricePub)}/Tag` : 'Sichtbar für ' + esc(D.groups.find(g => g.id === l.gid)?.name || 'die Gruppe')}</small></div><button class="btn o" data-act="editPrices" data-id="${esc(l.id)}">${ic('edit', 18)}Preise ändern</button>`
    : `<div class="bp"><b>${eur(priceOf(l))}</b><span> /Tag</span><small>${l.ext ? 'Preis für Nicht-Mitglieder · ' : ''}+ 10 % Gebühr</small></div><button class="btn g" data-act="book" data-id="${esc(l.id)}">${ic('cal', 18)}Zeitraum wählen</button>`;
  bb.hidden = false; $('#view').classList.add('has-bar');
}

/* ================= Profil ================= */
function viewProfile(pid) {
  const p = person(pid), items = (pid === 'me' ? D.mine : visible().filter(l => l.owner === pid));
  const shared = D.requests.filter(r => pid === 'me' ? r.status === 'abgeschlossen' : (r.snap.owner === pid || r.from === pid)).length;
  return `<div class="dbar" style="margin-bottom:16px"><button class="rb" data-act="back" aria-label="Zurück">${ic('back', 20)}</button></div>
  <div class="prof">${avatar(p, 'l')}<span><b>${esc(p.name)}</b><small>${esc(place(p.place).label)}${p.since ? ' · dabei seit ' + esc(p.since) : ''}</small></span></div>
  <div class="stats"><div><b>${items.length}</b><small>Angebote</small></div><div><b>${shared}</b><small>${pid === 'me' ? 'Abgeschlossen' : 'Mieten mit dir'}</small></div><div><b>${fmtKm(km(S.start, {lat:place(p.place).lat, lng:place(p.place).lng})).replace('ca. ', '')}</b><small>entfernt</small></div></div>
  <h2 class="h2">Angebote von ${esc(pid === 'me' ? 'dir' : firstName(p.name))}</h2>
  ${items.length ? `<div class="grid">${items.map(card).join('')}</div>` : '<div class="empty"><b>Noch keine Angebote</b></div>'}`;
}

/* ================= Anfragen ================= */
function viewRequests() {
  const out = D.requests.filter(r => r.dir === 'out'), inc = D.requests.filter(r => r.dir === 'in');
  const openIn = inc.filter(r => r.status === 'angefragt').length;
  const all = (ui.reqSeg === 'out' ? out : inc), nDone = all.filter(r => DONE.includes(r.status)).length;
  const list = all.filter(r => !S.hideDone || !DONE.includes(r.status)).sort((a, b) => order(a) - order(b) || b.created - a.created);
  const extIn = inc.filter(r => r.extEnd || retWait(r) === 'me').length, outWait = out.filter(r => retWait(r) === 'me').length;
  return `<h1 class="ptitle">Anfragen</h1><p class="psub">Deine Mieten und Anfragen an deine Werkzeuge.</p>
  <div class="seg" role="tablist"><button class="${ui.reqSeg === 'out' ? 'on' : ''}" data-seg="out" role="tab">Ich leihe${outWait ? `<span class="n">${outWait}</span>` : ` (${out.length})`}</button><button class="${ui.reqSeg === 'in' ? 'on' : ''}" data-seg="in" role="tab">Ich verleihe${openIn + extIn ? `<span class="n">${openIn + extIn}</span>` : ` (${inc.length})`}</button></div>
  ${nDone ? `<button class="donet" data-act="toggleDone">${ic(S.hideDone ? 'chevD' : 'x', 16)}${S.hideDone ? `${plural(nDone, 'erledigter Auftrag', 'erledigte Aufträge')} ausgeblendet – einblenden` : 'Erledigte ausblenden'}</button>` : ''}
  ${list.length ? list.map(reqCard).join('') : all.length ? `<div class="empty"><b>Keine offenen Aufträge</b>Alles erledigt.</div>` : `<div class="empty"><b>${ui.reqSeg === 'out' ? 'Noch keine Anfragen' : 'Noch keine Anfragen an dich'}</b>${ui.reqSeg === 'out' ? 'Wähle ein Werkzeug und einen Zeitraum.' : 'Stell ein Werkzeug ein – Anfragen deiner Gruppe landen hier.'}<br><button class="btn n s" style="margin-top:12px" data-act="${ui.reqSeg === 'out' ? 'toHome' : 'newListing'}">${ui.reqSeg === 'out' ? 'Katalog öffnen' : 'Werkzeug einstellen'}</button></div>`}`;
}
const order = r => ({angefragt:0, bestaetigt:1, aktiv:2, abgeschlossen:3, abgelehnt:4, storniert:4}[r.status]);
function reqCard(r) {
  const p = person(r.dir === 'out' ? r.snap.owner : r.from);
  return `<button class="req" data-open="request:${r.id}"><span class="th">${thumb(r.snap)}</span><span><b>${esc(r.snap.model)}</b><small>${r.dir === 'out' ? 'von' : 'für'} ${esc(p.name)} · ${fmtD(r.start)}${r.start !== r.end ? ' – ' + fmtD(r.end) : ''}</small>
    <span class="rr"><span class="st ${r.status}">${STATUS[r.status]}</span>${retWait(r) === 'me' ? `<span class="st ext">Rückgabe bestätigen</span>` : retWait(r) === 'other' ? `<span class="st ext">Bestätigung offen</span>` : ''}${r.extEnd ? `<span class="st ext">Verlängerung?</span>` : ''}${overdue(r) ? `<span class="st late">Überfällig</span>` : ''}<b style="font-size:15px">${eur(amount(r))}</b></span></span></button>`;
}
function viewRequest(id) {
  const r = D.requests.find(x => x.id === id);
  if (!r) return `<div class="dbar"><button class="rb" data-act="back" aria-label="Zurück">${ic('back', 20)}</button></div>`;
  const out = r.dir === 'out', p = person(out ? r.snap.owner : r.from);
  const stepIdx = {angefragt:0, bestaetigt:1, aktiv:2, abgeschlossen:3}[r.status] ?? -1;
  const steps = ['Angefragt', 'Bestätigt', 'Übergeben', 'Zurück'].map((s, i) => `<div class="${i <= stepIdx ? 'd' : ''}">${s}</div>`).join('');
  const confirmed = ['bestaetigt', 'aktiv', 'abgeschlossen'].includes(r.status);
  const proto = (t, x) => x ? `<div class="proto"><span><small>${t} · ${fmtD(x.at)}</small><span class="cond ${esc(x.cond)}">${esc(x.cond)}</span>${x.note ? `<small style="color:var(--ink);margin-top:4px">${esc(x.note)}</small>` : ''}</span>${x.photo ? `<img src="${x.photo}" alt="Foto ${t}">` : ''}</div>` : '';
  let acts = '';
  if (r.status === 'angefragt' && !out) acts = `<div class="row2"><button class="btn r" data-act="decline" data-id="${r.id}">${ic('x', 18)}Ablehnen</button><button class="btn g" data-act="confirm" data-id="${r.id}">${ic('check', 18)}Bestätigen</button></div>`;
  if (r.status === 'angefragt' && out) acts = `<p class="hint">${ic('clock', 16)}<span>${esc(p.name.split(' ')[0])} wurde benachrichtigt und bestätigt in der Regel schnell.</span></p><button class="btn o w" data-act="withdraw" data-id="${r.id}">Anfrage zurückziehen</button>`;
  if (r.status === 'bestaetigt') acts = `<button class="btn n w" data-act="proto" data-kind="handover" data-id="${r.id}">${ic('camera', 18)}Übergabe erfassen</button>`;
  const rw = retWait(r);
  if (r.status === 'aktiv' && !rw) acts = `<button class="btn g w" data-act="proto" data-kind="ret" data-id="${r.id}">${ic('check', 18)}Rückgabe erfassen</button><p class="hint">${ic('info', 16)}<span>Danach bestätigt ${esc(firstName(p.name))} die Rückgabe – erst dann ist die Miete abgeschlossen.</span></p>`;
  if (rw === 'other') acts = `<p class="hint warn">${ic('clock', 16)}<span>Du hast die Rückgabe am ${fmtD(r.ret.at)} erfasst. ${esc(firstName(p.name))} muss sie noch bestätigen.</span></p><button class="btn o w" style="margin-top:10px" data-act="retUndo" data-id="${r.id}">Erfassung zurücknehmen</button>`;
  if (rw === 'me') acts = `<div class="box ext" style="margin:0"><h3>${ic('check', 18)}Rückgabe bestätigen</h3><p class="psub" style="margin:0 0 10px">${esc(firstName(p.name))} hat die Rückgabe am <b>${fmtD(r.ret.at)}</b> erfasst – Zustand: <b>${esc(r.ret.cond || '–')}</b>. Stimmt das?</p><button class="btn g w" data-act="retOk" data-id="${r.id}">${ic('check', 18)}Rückgabe bestätigen</button><p class="hint">${ic('info', 16)}<span>Stimmt etwas nicht? Klärt es direkt miteinander, bevor du bestätigst.</span></p></div>`;
  /* Verlängerung */
  let ext = '';
  if (['bestaetigt', 'aktiv'].includes(r.status) && !r.ret) {
    const xd = r.extEnd ? nDays(r.start, r.extEnd) - r.days : 0, xr = r2(xd * r.snap.price);
    if (r.extEnd && out) ext = `<div class="box ext"><h3>${ic('clock', 18)}Verlängerung angefragt</h3><p class="hint" style="margin:0 0 10px">${ic('info', 16)}<span>Bis ${fmtD(r.extEnd)} (+ ${plural(xd, 'Tag', 'Tage')}). ${esc(firstName(p.name))} muss noch zustimmen.</span></p><button class="btn o w" data-act="extCancel" data-id="${r.id}">Verlängerung zurückziehen</button></div>`;
    else if (r.extEnd) ext = `<div class="box ext"><h3>${ic('clock', 18)}Verlängerung angefragt</h3><p class="psub" style="margin:0 0 10px">${esc(firstName(p.name))} möchte bis <b>${fmtD(r.extEnd)}</b> verlängern – ${plural(xd, 'Tag', 'Tage')} mehr, du erhältst ${eur(xr)} zusätzlich.</p><div class="row2"><button class="btn r" data-act="extDecline" data-id="${r.id}">${ic('x', 18)}Ablehnen</button><button class="btn g" data-act="extAccept" data-id="${r.id}">${ic('check', 18)}Annehmen</button></div></div>`;
    else if (out) acts += `<button class="btn o w" style="margin-top:10px" data-act="extend" data-id="${r.id}">${ic('cal', 18)}Mietdauer verlängern</button>`;
  }
  const late = overdue(r), rd = r.status === 'aktiv' ? runDays(r) : 0;
  const period = `<div class="kv"><span>Abholung geplant</span><b>${fmtD(r.start)}</b></div><div class="kv"><span>Rückgabe geplant</span><b>${fmtD(r.end)}</b></div><div class="kv"><span>Gebucht</span><b>${plural(r.days, 'Tag', 'Tage')}</b></div>`
    + (r.handover?.at ? `<div class="kv"><span>Übergeben am</span><b>${fmtD(r.handover.at)}</b></div>` : '')
    + (r.ret?.at ? `<div class="kv"><span>Zurückgegeben am</span><b>${fmtD(r.ret.at)}</b></div>` : '')
    + (r.ret && r.status === 'abgeschlossen' && r.ret.ok_by ? `<div class="kv"><span>Bestätigt von</span><b>${esc(firstName(person(r.ret.ok_by).name))}</b></div>` : '')
    + (r.act ? `<div class="kv tot"><span>Tatsächliche Mietdauer</span><b>${plural(r.act.days, 'Tag', 'Tage')}</b></div>` : '')
    + (rd ? `<div class="kv tot"><span>${r.ret ? 'Mietdauer' : 'Bisherige Mietdauer'}</span><b>${plural(rd, 'Tag', 'Tage')}</b></div>` : '')
    + (late ? `<p class="hint warn">${ic('clock', 16)}<span>Rückgabe ist seit ${plural(late, 'Tag', 'Tagen')} überfällig. Abgerechnet wird nach tatsächlicher Dauer${out ? ' – oder frag eine Verlängerung an' : ''}.</span></p>` : '');
  const ins = r.insAmt > 0;
  const costs = r.act
    ? `<p class="psub" style="margin:0 0 6px">Abgerechnet nach tatsächlicher Dauer${r.act.days !== r.days ? ` (gebucht waren ${plural(r.days, 'Tag', 'Tage')}: ${eur(out ? r.total : r.rent)})` : ''}.</p>${bill(r.act.days, r.snap.price, ins, !out)}`
    : rd && (rd > r.days || r.ret) ? `<p class="psub" style="margin:0 0 6px">${r.ret ? `Abrechnung bis zur Rückgabe am ${fmtD(r.ret.at)}` : 'Stand heute'} nach ${plural(rd, 'Tag', 'Tagen')} – gebucht waren ${plural(r.days, 'Tag', 'Tage')}.</p>${bill(rd, r.snap.price, ins, !out)}`
    : bill(r.days, r.snap.price, ins, !out) + (r.status === 'aktiv' ? `<p class="hint">${ic('info', 16)}<span>Abgerechnet wird nach der tatsächlichen Dauer von der Übergabe bis zur Rückgabe.</span></p>` : '');
  return `<div class="dbar" style="margin-bottom:14px"><button class="rb" data-act="back" aria-label="Zurück">${ic('back', 20)}</button><span class="st ${r.status}">${STATUS[r.status]}</span></div>
  <button class="req" data-open="listing:${esc(r.listingId)}" style="box-shadow:none"><span class="th">${thumb(r.snap)}</span><span><b style="font-size:18px">${esc(r.snap.model)}</b><small>${esc(r.snap.brand)} · ${eur(r.snap.price)}/Tag</small><small>${out ? 'Verleiher' : 'Mieter'}: <b style="display:inline;font-size:12.5px">${esc(p.name)}</b></small></span></button>
  ${stepIdx >= 0 ? `<div class="box"><div class="steps">${steps}</div></div>` : ''}
  ${ext}
  <div class="box"><h3>${ic('cal', 18)}Zeitraum</h3>${period}</div>
  <div class="box"><h3>Kosten</h3>${costs}</div>
  <div class="box"><h3>${ic('pin', 18)}Treffpunkt</h3>${confirmed
    ? `<div class="meet open">${ic('pin', 22)}<span><b>${esc(r.snap.meet || 'Wird noch abgestimmt')}</b>${esc(place(out ? getL(r.listingId)?.place || p.place : getL(r.listingId)?.place || person('me').place).label)}</span></div>`
    : `<div class="meet lock">${ic('lock', 22)}<span><b>Wird nach Bestätigung angezeigt</b>${r.status !== 'angefragt' ? 'Diese Anfrage ist nicht aktiv.' : out ? 'Bis dahin siehst du nur das ungefähre Abholgebiet.' : 'Du legst ihn beim Bestätigen fest.'}</span></div>`}</div>
  ${r.handover || r.ret ? `<div class="box"><h3>${ic('camera', 18)}Protokoll</h3>${proto('Übergabe', r.handover)}${proto('Rückgabe', r.ret)}</div>` : ''}
  <div class="actions">${acts}</div>`;
}
function bill(days, price, ins, lender) {
  const rent = r2(days * price), fee = r2(rent * 0.1), ia = ins ? days * 2 : 0;
  if (lender) return `<div class="kv"><span>Miete (${plural(days, 'Tag', 'Tage')} × ${eur(price)})</span><b>${eur(rent)}</b></div><div class="kv tot"><span>Du erhältst</span><b>${eur(rent)}</b></div><p class="hint">${ic('info', 16)}<span>Die 10 % ToolEx-Gebühr trägt der Mieter. Es wird keine Zahlung ausgeführt.</span></p>`;
  return `<div class="kv"><span>Miete (${plural(days, 'Tag', 'Tage')} × ${eur(price)})</span><b>${eur(rent)}</b></div>
    <div class="kv"><span>ToolEx-Gebühr (10 %)</span><b>${eur(fee)}</b></div>
    <div class="kv"><span>Versicherungsvormerkung</span><b>${ins ? eur(ia) : '–'}</b></div>
    <div class="kv tot"><span>Gesamt</span><b>${eur(r2(rent + fee + ia))}</b></div>`;
}

/* ================= Meine ================= */
function viewMe() {
  const me = person('me'), multi = D.groups.length > 1;
  const lent = D.requests.filter(r => r.dir === 'out').length;
  const gname = gid => D.groups.find(g => g.id === gid)?.name || '';
  return `<h1 class="ptitle">Meine</h1><p class="psub">Profil, eigene Angebote und Einstellungen.</p>
  <div class="prof">${avatar(me, 'l')}<span><b>${esc(me.name)}</b><small>${esc(place(me.place).short)} · ${plural(D.groups.length, 'Gruppe', 'Gruppen')}</small></span><button class="btn o s" data-act="editName" style="background:transparent;color:#fff;border-color:#2E5263">${ic('edit', 16)}Ändern</button></div>
  <div class="stats"><div><b>${D.mine.length}</b><small>Angebote</small></div><div><b>${lent}</b><small>Ausgeliehen</small></div><div><b>${D.requests.filter(r => r.dir === 'in').length}</b><small>Anfragen</small></div></div>
  <h2 class="h2">Meine Angebote <small>${D.mine.length ? plural(D.mine.length, 'Angebot', 'Angebote') : ''}</small></h2>
  ${D.mine.length ? D.mine.map(l => `<div class="li"><span class="th">${photoBox(l)}</span><button class="tx" data-open="listing:${esc(l.id)}"><b>${esc(l.model)}</b><small>${eur(l.price)}/Tag${l.pub && l.vis === 'group' ? ` · für alle ${eur(l.pricePub)}` : ''} · ${l.vis === 'group' ? (multi ? esc(gname(l.gid)) : 'sichtbar') : 'nur für dich'} · ${esc(l.cond)}</small></button><button class="ib m" data-open="listing:${esc(l.id)}" aria-label="${esc(l.model)} öffnen">${ic('chevR', 20)}</button><button class="ib r" data-act="delListing" data-id="${esc(l.id)}" aria-label="${esc(l.model)} löschen">${ic('trash', 20)}</button></div>`).join('')
    : `<div class="empty"><b>Du verleihst noch nichts</b>Tipp auf den grünen Button und stell dein erstes Werkzeug ein.<br><button class="btn g s" style="margin-top:12px" data-act="newListing">${ic('plus', 18)}Werkzeug einstellen</button></div>`}
  <h2 class="h2">Einstellungen</h2>
  <button class="setrow" data-act="group">${ic('users', 22)}<span class="tx"><b>Gruppen</b><small>${esc(D.groups.map(g => g.name).join(', '))} – wechseln, einladen, beitreten</small></span>${ic('chevR', 18)}</button>
  <button class="setrow" data-act="location">${ic(S.start.src === 'gps' ? 'gps' : 'pin', 22)}<span class="tx"><b>Ausgangspunkt</b><small>${esc(S.start.label)} – für Entfernungen und Umkreissuche</small></span>${ic('chevR', 18)}</button>
  <button class="setrow" data-act="logout">${ic('lock', 22)}<span class="tx"><b>Abmelden</b><small>Angemeldet als ${esc(D.email)}</small></span>${ic('chevR', 18)}</button>
  <div class="foot">${WORDMARK}<span>Daten werden mit deiner Gruppe synchronisiert</span><span>Version ${APP_VERSION}</span><button class="link" data-act="checkUpdate">${ic('refresh', 16)}Nach Update suchen</button></div>`;
}

/* ================= Overlays ================= */
let stackLayers = [];
function sheet(title, body, foot = '', full = false) {
  const ov = document.createElement('div'); ov.className = 'ov';
  const sh = document.createElement('section'); sh.className = 'sheet' + (full ? ' full' : '');
  sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true'); sh.setAttribute('aria-label', title);
  sh.innerHTML = `<div class="sh-h"><h2>${esc(title)}</h2><button class="x" data-close aria-label="Schließen">${ic('x', 20)}</button></div><div class="sh-b">${body}</div>${foot ? `<div class="sh-f">${foot}</div>` : ''}`;
  $('#layer').append(ov, sh);
  const close = () => { ov.classList.remove('show'); sh.classList.remove('show'); setTimeout(() => { ov.remove(); sh.remove(); }, 280); stackLayers = stackLayers.filter(x => x !== api); document.body.style.overflow = stackLayers.length ? 'hidden' : ''; if (dirty && !stackLayers.length) setTimeout(() => { if (dirty && !stackLayers.length) render(); }, 300); };
  const api = {el:sh, close};
  ov.addEventListener('click', close);
  sh.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); });
  stackLayers.push(api); document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => { ov.classList.add('show'); sh.classList.add('show'); });
  return api;
}
function ask(title, text, okLabel, danger, onOk, single) {
  const ov = document.createElement('div'); ov.className = 'ov';
  const d = document.createElement('div'); d.className = 'dlg'; d.setAttribute('role', 'alertdialog'); d.setAttribute('aria-modal', 'true');
  d.innerHTML = `<h2>${esc(title)}</h2><p>${esc(text)}</p><div class="${single ? 'actions' : 'row2'}">${single ? '' : '<button class="btn o" data-no>Abbrechen</button>'}<button class="btn ${danger ? 'r' : 'g'}" data-ok>${esc(okLabel)}</button></div>`;
  $('#layer').append(ov, d);
  const close = () => { ov.classList.remove('show'); d.classList.remove('show'); setTimeout(() => { ov.remove(); d.remove(); }, 220); };
  ov.onclick = close; const no = d.querySelector('[data-no]'); if (no) no.onclick = close;
  d.querySelector('[data-ok]').onclick = () => { close(); onOk(); };
  requestAnimationFrame(() => { ov.classList.add('show'); d.classList.add('show'); });
  d.querySelector('[data-ok]').focus();
}
let toastT;
function toast(msg, icon = 'check') {
  const t = $('#toast'); t.innerHTML = ic(icon, 18) + `<span>${esc(msg)}</span>`;
  t.classList.toggle('up', !$('#bookbar').hidden);
  t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 3200);
}

/* Gruppen: wechseln, einladen, neu anlegen, beitreten, verlassen */
const inviteLink = g => `${location.origin}${location.pathname}?join=${g.invite_code}`;
function needGroup(text) {
  const s = sheet('Gruppe gründen oder beitreten', `<p class="psub" style="margin:0 0 12px">${esc(text)}</p>
    <div class="row2"><button class="btn g s" data-gact="new">${ic('plus', 18)}Gruppe gründen</button><button class="btn o s" data-gact="join">${ic('inbox', 18)}Per Code beitreten</button></div>`);
  s.el.addEventListener('click', e => {
    const a = e.target.closest('[data-gact]')?.dataset.gact;
    if (a === 'new') { s.close(); openCreateGroup(); }
    if (a === 'join') { s.close(); openJoinGroup(); }
  });
}
function openGroup() {
  const g = grp(); if (!g) return needGroup('Du bist noch in keiner Gruppe. Du siehst öffentliche Geräte von allen. Mit einer Gruppe teilst du Werkzeug im Freundeskreis – zum Gruppenpreis.');
  const mem = membersOf(g.id).map(m => m.user_id);
  const others = mem.filter(id => id !== D.uid);
  const s = sheet('Gruppen', `
    ${D.groups.length > 1 ? `<span class="fl" style="margin-top:0">Deine Gruppen</span><div class="gsw">${D.groups.map(x => `<button data-g="${x.id}" class="${x.id === g.id ? 'on' : ''}"><span class="gi">${ic('users', 18)}</span><span class="tx"><b>${esc(x.name)}</b><small>${plural(membersOf(x.id).length, 'Mitglied', 'Mitglieder')}</small></span>${x.id === g.id ? ic('check', 20) : ''}</button>`).join('')}</div>` : ''}
    <div class="invite"><small>Freunde zu „${esc(g.name)}“ einladen</small><b class="code">${esc(g.invite_code)}</b>
      <div class="row2"><button class="btn g s" data-gact="share">${ic('users', 18)}Link teilen</button><button class="btn o s" data-gact="copy">Code kopieren</button></div></div>
    <span class="fl">Mitglieder (${mem.length})</span>
    ${others.map(id => { const p = person(id), n = visible().filter(l => l.owner === id).length; return `<button class="setrow" data-open="profile:${id}">${avatar(p, 'm')}<span class="tx"><b>${esc(p.name)}</b><small>${esc(place(p.place).label)} · ${plural(n, 'Angebot', 'Angebote')}</small></span>${ic('chevR', 18)}</button>`; }).join('')}
    <div class="setrow">${avatar(person('me'), 'm')}<span class="tx"><b>${esc(person('me').name)} (du)</b><small>${esc(place(person('me').place).label)} · ${plural(D.listings.filter(l => l.owner === 'me').length, 'Angebot', 'Angebote')}</small></span></div>
    ${others.length ? '' : '<p class="hint">' + ic('info', 16) + '<span>Noch allein hier – teile den Link, dann sehen deine Freunde deine Werkzeuge und du ihre.</span></p>'}
    <div class="row2" style="margin-top:16px"><button class="btn o s" data-gact="new">${ic('plus', 18)}Neue Gruppe</button><button class="btn o s" data-gact="join">${ic('inbox', 18)}Per Code beitreten</button></div>
    <button class="link danger" data-gact="leave">Gruppe „${esc(g.name)}“ verlassen</button>`);
  s.el.addEventListener('click', async e => {
    if (e.target.closest('[data-open]')) return s.close();
    const sw = e.target.closest('[data-g]');
    if (sw) { s.close(); if (sw.dataset.g !== D.gid) await switchGroup(sw.dataset.g); return; }
    const a = e.target.closest('[data-gact]')?.dataset.gact;
    if (a === 'share') {
      const url = inviteLink(g), text = `Komm in meine ToolEx-Gruppe „${g.name}“ und leih dir Werkzeug von mir: ${url}`;
      if (navigator.share) { try { await navigator.share({title:'ToolEx', text, url}); } catch (er) {} }
      else copy(url, 'Einladungslink kopiert');
    }
    if (a === 'copy') copy(g.invite_code, 'Code kopiert');
    if (a === 'new') { s.close(); openCreateGroup(); }
    if (a === 'join') { s.close(); openJoinGroup(); }
    if (a === 'leave') leaveGroup(g, s);
  });
}
function copy(t, msg) {
  (navigator.clipboard?.writeText(t) || Promise.reject()).then(() => toast(msg), () => toast(t, 'info'));
}
async function switchGroup(gid) {
  localStorage.setItem(GKEY, gid);
  for (const k in stacks) stacks[k] = [];
  await run(null, async () => { await reload(); render(true); toast('Gruppe: ' + (grp()?.name || ''), 'users'); });
}
function groupForm(kind) {
  return kind === 'new'
    ? `<label class="fl" for="gname">Name der Gruppe</label><input class="in" id="gname" maxlength="40" value="${D.groups.length ? '' : 'Werkstattfreunde'}" placeholder="z. B. Nachbarn Söflingen" autocomplete="off">
       ${D.mine.length ? '' : `<label class="ins"><input type="checkbox" id="gseed" checked><span><b>9 Beispiel-Werkzeuge hinzufügen</b><small>7 Bosch-Geräte und 2 von Gardena, eingestellt unter deinem Namen. Du kannst sie jederzeit unter „Meine“ löschen.</small></span></label>`}`
    : `<label class="fl" for="gcode">Einladungscode</label><input class="in codein" id="gcode" maxlength="8" placeholder="z. B. 4F7A2C9B" autocomplete="off" autocapitalize="characters" spellcheck="false">`;
}
async function createGroup(root, btn) {
  const name = $('#gname', root).value.trim(), seed = $('#gseed', root)?.checked;
  if (name.length < 2) { toast('Bitte gib einen Gruppennamen ein', 'info'); $('#gname', root).focus(); return false; }
  return run(btn, async () => {
    const g = await q(sb.rpc('create_group', {gname:name}));
    if (seed) await q(sb.from('listings').insert(seedRows(g.id)));
    localStorage.setItem(GKEY, g.id); for (const k in stacks) stacks[k] = []; tab = 'home';
    await reload(); render(true); toast(`Gruppe „${g.name}“ erstellt`, 'users');
    return true;
  });
}
async function joinGroup(code, btn) {
  code = code.trim().toUpperCase();
  if (code.length < 6) { toast('Bitte gib den Einladungscode ein', 'info'); return false; }
  return run(btn, async () => {
    const g = await q(sb.rpc('join_group', {code}));
    localStorage.setItem(GKEY, g.id); for (const k in stacks) stacks[k] = []; tab = 'home';
    await reload(); render(true); toast(`Willkommen in „${g.name}“`, 'users');
    return true;
  });
}
function openCreateGroup() {
  const s = sheet('Neue Gruppe', groupForm('new'), `<button class="btn g w" id="gOk">${ic('check', 18)}Gruppe erstellen</button>`);
  setTimeout(() => $('#gname', s.el).focus(), 300);
  $('#gOk', s.el).addEventListener('click', async e => { if (await createGroup(s.el, e.currentTarget)) s.close(); });
}
function openJoinGroup() {
  const s = sheet('Gruppe beitreten', groupForm('join') + `<p class="hint">${ic('info', 16)}<span>Den Code bekommst du von jemandem aus der Gruppe – oder du öffnest einfach den Einladungslink.</span></p>`, `<button class="btn g w" id="jOk">${ic('check', 18)}Beitreten</button>`);
  setTimeout(() => $('#gcode', s.el).focus(), 300);
  $('#jOk', s.el).addEventListener('click', async e => { if (await joinGroup($('#gcode', s.el).value, e.currentTarget)) s.close(); });
}
function leaveGroup(g, s) {
  if (D.requests.some(r => r.gid === g.id && ['bestaetigt', 'aktiv'].includes(r.status)))
    return ask('Gerade nicht möglich', `In „${g.name}“ läuft noch eine bestätigte Miete. Verlassen ist nach der Rückgabe möglich.`, 'Verstanden', false, () => {}, true);
  ask(`„${g.name}“ verlassen?`, 'Deine Angebote in dieser Gruppe werden gelöscht und offene Anfragen abgelehnt. Mit dem Einladungscode kannst du später wieder beitreten.', 'Verlassen', true, () => run(null, async () => {
    const mineHere = D.mine.filter(l => l.gid === g.id).map(l => l.id);
    if (mineHere.length) {
      await q(sb.from('bookings').update({status:'abgelehnt'}).in('listing_id', mineHere).eq('status', 'angefragt'));
      await q(sb.from('listings').delete().in('id', mineHere));
    }
    await q(sb.from('bookings').update({status:'storniert'}).eq('group_id', g.id).eq('renter', D.uid).eq('status', 'angefragt'));
    await q(sb.from('group_members').delete().eq('group_id', g.id).eq('user_id', D.uid));
    localStorage.removeItem(GKEY); for (const k in stacks) stacks[k] = []; tab = 'home';
    s.close(); await reload(); render(true); toast(`„${g.name}“ verlassen`, 'users');
  }));
}

/* Ausgangspunkt: GPS nach Freigabe oder manuelle Ortswahl */
function openLocation(gpsFirst) {
  const body = `<div class="gpsbox"><b>${ic('gps', 18)} Aktuellen Standort verwenden</b><p>ToolEx fragt deinen Standort nur nach deiner Freigabe ab und speichert ihn ausschließlich auf diesem Gerät. Angebote zeigen nur ungefähre Abholgebiete.</p><button class="btn g w" data-gps>${ic('gps', 18)}Standort freigeben</button><p id="gpsMsg" style="margin:10px 0 0" hidden></p></div>
    <label class="fl" for="ps">Oder Ort manuell wählen</label><input class="in" id="ps" placeholder="Stadtteil suchen" autocomplete="off">
    <div class="placelist" id="pl" style="margin-top:8px"></div>`;
  const s = sheet('Ausgangspunkt', body);
  const draw = () => {
    const q = $('#ps', s.el).value.trim().toLowerCase();
    $('#pl', s.el).innerHTML = PLACES.filter(p => !q || fold(p.label).includes(fold(q))).map(p =>
      `<button data-place="${p.id}" class="${S.start.src === 'manual' && S.start.id === p.id ? 'on' : ''}">${ic('pin', 20)}${esc(p.label)}${S.start.src === 'manual' && S.start.id === p.id ? `<small>gewählt</small>` : ''}</button>`).join('') || '<p class="psub">Kein Ort gefunden.</p>';
  };
  draw();
  $('#ps', s.el).addEventListener('input', draw);
  s.el.addEventListener('click', e => {
    const b = e.target.closest('[data-place]');
    if (b) { const p = place(b.dataset.place); S.start = {src:'manual', id:p.id, label:p.label, lat:p.lat, lng:p.lng}; save(); s.close(); render(); toast('Ausgangspunkt: ' + p.label, 'pin'); }
    if (e.target.closest('[data-gps]')) requestGps(s);
  });
  if (gpsFirst) setTimeout(() => $('[data-gps]', s.el)?.focus(), 300);
}
function requestGps(s) {
  const msg = $('#gpsMsg', s.el), btn = $('[data-gps]', s.el);
  const fail = t => { msg.hidden = false; msg.style.color = '#FFD3CB'; msg.textContent = t + ' Wähle deinen Ort stattdessen unten manuell.'; btn.disabled = false; btn.innerHTML = ic('gps', 18) + 'Erneut versuchen'; };
  if (!('geolocation' in navigator)) return fail('Dieses Gerät stellt keinen Standort bereit.');
  btn.disabled = true; btn.textContent = 'Standort wird ermittelt …';
  try {
    navigator.geolocation.getCurrentPosition(pos => {
      S.start = {src:'gps', id:'gps', label:'Aktueller Standort', lat:pos.coords.latitude, lng:pos.coords.longitude};
      save(); s.close(); render(); toast('GPS-Standort übernommen', 'gps');
    }, err => fail(err.code === 1 ? 'Standortfreigabe wurde nicht erteilt.' : 'Standort konnte nicht ermittelt werden.'), {enableHighAccuracy:false, timeout:10000, maximumAge:300000});
  } catch (e) { fail('Standort ist hier nicht verfügbar.'); }
}

/* Buchung: Kalender + Kostenaufstellung */
function openBooking(id) {
  const l = getL(id), booked = bookedSet(id), t0 = today();
  let m = new Date(t0.getFullYear(), t0.getMonth(), 1), a = null, b = null, ins = false;
  const s = sheet('Zeitraum wählen', `<p class="psub" style="margin:0 0 4px">${esc(l.brand)} ${esc(l.model)} · ${eur(priceOf(l))}/Tag${l.ext ? ' (Preis für alle)' : ''}</p><div id="calw"></div>
    <div class="calleg"><span><i style="background:var(--navy)"></i>Gewählt</span><span><i style="background:repeating-linear-gradient(135deg,#FBE3DE 0 3px,#fff 3px 6px);border:1px solid #F3C4BA"></i>Belegt</span><span><i style="background:#fff;border:1px solid var(--line)"></i>Frei</span></div>
    <div class="bill" id="bill"></div>
    <label class="ins"><input type="checkbox" id="ins"><span><b>Versicherungsvormerkung (+ 2 € pro Tag)</b><small>Beispielaufschlag. Das ist nur eine Vormerkung – dadurch entsteht <strong>kein Versicherungsschutz</strong>.</small></span></label>
    <p class="hint">${ic('info', 16)}<span>Es wird keine Zahlung ausgeführt. Ihr rechnet bei der Übergabe untereinander ab.</span></p>`,
    `<button class="btn g w" id="saveReq" disabled>Anfrage speichern</button>`);
  const el = s.el;
  const drawCal = () => {
    const y = m.getFullYear(), mo = m.getMonth(), first = (new Date(y, mo, 1).getDay() + 6) % 7, dim = new Date(y, mo + 1, 0).getDate();
    const end = b || a;
    let cells = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map(w => `<div class="wd">${w}</div>`).join('') + '<div></div>'.repeat(first);
    for (let d = 1; d <= dim; d++) {
      const ds = ymd(new Date(y, mo, d)), past = parse(ds) < t0, bk = booked.has(ds);
      const sel = a && (ds === a || ds === end), inr = a && end && ds > a && ds < end;
      cells += `<button data-d="${ds}" class="${bk ? 'bk' : ''} ${sel ? 'sel' : ''} ${inr ? 'mid' : ''} ${ds === ymd(t0) ? 'td' : ''}" ${past || bk ? 'disabled' : ''} aria-label="${d}. ${MON[mo]}${bk ? ', belegt' : ''}">${d}</button>`;
    }
    const canPrev = m > new Date(t0.getFullYear(), t0.getMonth(), 1), canNext = m < new Date(t0.getFullYear(), t0.getMonth() + 5, 1);
    $('#calw', el).innerHTML = `<div class="calh"><button data-m="-1" ${canPrev ? '' : 'disabled'} aria-label="Voriger Monat">${ic('chevL', 20)}</button><b>${MON[mo]} ${y}</b><button data-m="1" ${canNext ? '' : 'disabled'} aria-label="Nächster Monat">${ic('chevR', 20)}</button></div><div class="cal">${cells}</div>`;
    const days = a ? nDays(a, end) : 0;
    $('#bill', el).innerHTML = a ? `<div class="kv"><span>Zeitraum</span><b>${fmtD(a)}${end !== a ? ' – ' + fmtD(end) : ''}</b></div>${bill(days, priceOf(l), ins)}`
      : `<p class="hint" style="margin:6px 0">${ic('cal', 16)}<span>Tippe auf den ersten und den letzten Miettag. Ein einzelner Tipp wählt einen Tag.</span></p>`;
    const btn = $('#saveReq', el); btn.disabled = !a; btn.textContent = a ? `Anfrage speichern · ${eur(r2(days * priceOf(l) * 1.1 + (ins ? days * 2 : 0)))}` : 'Anfrage speichern';
  };
  const freeBetween = (x, y) => { for (let d = parse(x); d <= parse(y); d = addD(d, 1)) if (booked.has(ymd(d))) return false; return true; };
  el.addEventListener('click', e => {
    const mb = e.target.closest('[data-m]'); if (mb && !mb.disabled) { m = new Date(m.getFullYear(), m.getMonth() + +mb.dataset.m, 1); drawCal(); return; }
    const db = e.target.closest('[data-d]'); if (!db || db.disabled) return;
    const ds = db.dataset.d;
    if (!a || b) { a = ds; b = null; }
    else if (ds < a) { a = ds; }
    else if (ds === a) { /* ein Tag */ }
    else if (freeBetween(a, ds)) { b = ds; }
    else { a = ds; b = null; toast('Dazwischen ist das Werkzeug belegt', 'info'); }
    drawCal();
  });
  $('#ins', el).addEventListener('change', e => { ins = e.target.checked; drawCal(); });
  $('#saveReq', s.el).addEventListener('click', e => {
    if (!a) return;
    const end = b || a, days = nDays(a, end), rent = r2(days * priceOf(l)), fee = r2(rent * 0.1), insAmt = ins ? days * 2 : 0;
    run(e.currentTarget, async () => {
      const row = await q(sb.from('bookings').insert({group_id:l.gid, listing_id:id, renter:D.uid, owner:l.ownerId, start_date:a, end_date:end,
        days, price:priceOf(l), rent, fee, ins_amt:insAmt, total:r2(rent + fee + insAmt), snap:{model:l.model, brand:l.brand, img:l.img || null, photo:l.photo || null}}).select().single());
      s.close(); await reload();
      toast(`Anfrage an ${firstName(person(l.owner).name)} gesendet`);
      tab = 'requests'; ui.reqSeg = 'out'; stacks.requests = [{name:'request', id:row.id}]; render(true);
    });
  });
  drawCal();
}

/* Übergabe / Rückgabe erfassen */
function openProto(id, kind) {
  const r = D.requests.find(x => x.id === id); if (!r) return;
  const label = kind === 'handover' ? 'Übergabe' : 'Rückgabe';
  let cond = '', photo = null;
  const s = sheet(label + ' erfassen', `<p class="psub" style="margin:0 0 6px">${esc(r.snap.model)} · ${kind === 'handover' ? 'Zustand bei Abholung' : 'Zustand bei Rückgabe'}</p>
    <span class="fl">Zustand</span><div class="opts three" id="conds">${['Einwandfrei', 'Gebrauchsspuren', 'Beschädigt'].map(c => `<button class="opt" data-c="${c}">${c}</button>`).join('')}</div>
    <p class="errm" id="cErr" hidden>Bitte wähle den Zustand.</p>
    <span class="fl">Foto (optional)</span>
    <div class="photo"><span id="pv"></span><label class="btn o s upl">${ic('camera', 18)}<span id="pl">Foto aufnehmen</span><input type="file" accept="image/*" capture="environment" id="pf"></label><button class="btn o s" id="prm" hidden>Entfernen</button></div>
    <label class="fl" for="nt">Beschreibung <span id="req" hidden>(erforderlich)</span></label>
    <textarea class="in" id="nt" maxlength="300" placeholder="z. B. Kratzer am Akku, Bohrfutter klemmt"></textarea>
    <p class="errm" id="nErr" hidden>Bei „Beschädigt“ ist eine kurze Beschreibung erforderlich.</p>`,
    `<button class="btn g w" id="pSave">${label} speichern</button>`);
  const el = s.el;
  el.addEventListener('click', e => {
    const c = e.target.closest('[data-c]'); if (!c) return;
    cond = c.dataset.c; $$('[data-c]', el).forEach(b => b.classList.toggle('on', b === c)); c.classList.toggle('bad', cond === 'Beschädigt');
    $('#req', el).hidden = cond !== 'Beschädigt'; $('#cErr', el).hidden = true;
    if (cond !== 'Beschädigt') { $('#nErr', el).hidden = true; $('#nt', el).classList.remove('err'); }
  });
  $('#pf', el).addEventListener('change', async e => {
    const f = e.target.files[0]; if (!f) return;
    try { photo = await shrink(f, 720); $('#pv', el).innerHTML = `<img src="${photo}" alt="Vorschau">`; $('#pl', el).textContent = 'Anderes Foto'; $('#prm', el).hidden = false; }
    catch (err) { toast('Foto konnte nicht gelesen werden', 'info'); }
  });
  $('#prm', el).addEventListener('click', () => { photo = null; $('#pv', el).innerHTML = ''; $('#pl', el).textContent = 'Foto aufnehmen'; $('#prm', el).hidden = true; $('#pf', el).value = ''; });
  $('#pSave', el).addEventListener('click', () => {
    const note = $('#nt', el).value.trim();
    if (!cond) { $('#cErr', el).hidden = false; return; }
    if (cond === 'Beschädigt' && note.length < 3) { $('#nErr', el).hidden = false; $('#nt', el).classList.add('err'); $('#nt', el).focus(); return; }
    run($('#pSave', el), async () => {
      await q(sb.from('bookings').update(kind === 'handover' ? {handover:{cond, note, photo, by:D.uid}, status:'aktiv'} : {ret:{cond, note, photo, by:D.uid}}).eq('id', r.id));
      const other = firstName(person(r.dir === 'out' ? r.snap.owner : r.from).name);
      s.close(); await reload(); render(); toast(kind === 'handover' ? 'Übergabe erfasst – viel Spaß beim Werkeln!' : `Rückgabe erfasst – ${other} muss noch bestätigen`);
    });
  });
}
function shrink(file, max) {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onerror = rej;
    fr.onload = () => { const im = new Image(); im.onerror = rej; im.onload = () => {
      const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas');
      c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', 0.72));
    }; im.src = fr.result; };
    fr.readAsDataURL(file);
  });
}

/* Werkzeug einstellen */
const norm = s => s.toLowerCase().replace(/[\s.\-\/]/g, '');
/* Zweiter Preis: Angebot auch für alle außerhalb der Gruppe */
const pubDefault = p => Math.min(99, Math.max(p, Math.round(p * 1.5 * 2) / 2));
function pubBlock(f) {
  return `<label class="pubsw"><input type="checkbox" id="pubOn" ${f.pub ? 'checked' : ''}><span><b>Auch für alle anderen anbieten</b><small>Leute außerhalb deiner Gruppe sehen das Gerät und können es zu einem eigenen Preis anfragen. Den genauen Treffpunkt sehen sie erst, wenn du bestätigst.</small></span></label>
    ${f.pub ? `<span class="fl">Preis für alle anderen</span><div class="stepper"><button data-pp="-0.5" aria-label="Preis für alle senken">${ic('minus', 20)}</button><input id="prp" inputmode="decimal" value="${String(f.pricePub).replace('.', ',')}" aria-label="Tagespreis für alle in Euro"><span>€ /Tag</span><button data-pp="0.5" aria-label="Preis für alle erhöhen">${ic('plus', 20)}</button></div>` : ''}`;
}
function readPub(f, el) {
  const on = $('#pubOn', el); if (on) { if (on.checked && f.pricePub == null) f.pricePub = pubDefault(f.price); f.pub = on.checked; }
  const v = parseFloat(($('#prp', el)?.value || '').replace(',', '.')); if (!isNaN(v)) f.pricePub = Math.max(0.5, Math.min(99, Math.round(v * 2) / 2));
}
function editPrices(id) {
  const l = getL(id); if (!l) return;
  const f = {price:l.price, pub:l.pub, pricePub:l.pricePub};
  const s = sheet('Preise ändern', `<p class="psub" style="margin:0 0 6px">${esc(l.brand)} ${esc(l.model)}</p><div id="pf2"></div>
    <p class="hint">${ic('info', 16)}<span>Neue Preise gelten für neue Anfragen. Bestehende Anfragen behalten ihren Preis.</span></p>`,
    `<button class="btn g w" id="pfOk">${ic('check', 18)}Speichern</button>`);
  const el = s.el, box = $('#pf2', el);
  const read = () => { const v = parseFloat(($('#pr2', el)?.value || '').replace(',', '.')); if (!isNaN(v)) f.price = Math.max(0.5, Math.min(99, Math.round(v * 2) / 2)); readPub(f, el); };
  const draw = () => { box.innerHTML = `<span class="fl">Preis für deine Gruppe</span><div class="stepper"><button data-p="-0.5" aria-label="Preis senken">${ic('minus', 20)}</button><input id="pr2" inputmode="decimal" value="${String(f.price).replace('.', ',')}" aria-label="Tagespreis in Euro"><span>€ /Tag</span><button data-p="0.5" aria-label="Preis erhöhen">${ic('plus', 20)}</button></div>`
    + (l.vis === 'group' ? pubBlock(f) : `<p class="hint">${ic('lock', 16)}<span>Das Angebot ist nur für dich sichtbar.</span></p>`); };
  box.addEventListener('change', e => { read(); if (e.target.id === 'pubOn') draw(); else draw(); });
  box.addEventListener('click', e => {
    const p = e.target.closest('[data-p]'); if (p) { read(); f.price = Math.max(0.5, Math.min(99, f.price + +p.dataset.p)); draw(); }
    const pp = e.target.closest('[data-pp]'); if (pp) { read(); f.pricePub = Math.max(0.5, Math.min(99, f.pricePub + +pp.dataset.pp)); draw(); }
  });
  $('#pfOk', el).addEventListener('click', e => { read(); run(e.currentTarget, async () => {
    await q(sb.from('listings').update({price:f.price, pub:f.pub && l.vis === 'group', price_pub:f.pub ? f.pricePub : l.pricePub}).eq('id', l.id));
    s.close(); await reload(); render(); toast('Preise gespeichert');
  }); });
  draw();
}
function openNew() {
  const f = {pick:null, manual:false, bsel:null, accSel:[], model:'', brand:'', type:'', cat:'Elektrowerkzeug', cond:'Sehr gut', price:5, pub:false, pricePub:null, desc:'', acc:'', photo:null, place:person('me').place, vis:'group'};
  const gn = esc(grp()?.name || 'Gruppe');
  const s = sheet('Werkzeug einstellen', `<div id="nf"></div>`, `<button class="btn g w" id="nSave">${ic('check', 18)}Angebot speichern</button>`, true);
  const el = s.el, nf = $('#nf', el);
  const head = () => {
    if (f.pick) return `<div class="picked"><span class="th"><img src="${f.pick.img}" alt=""></span><span class="tx"><small>${esc(f.pick.brand)}${f.pick.line ? ' ' + esc(f.pick.line) : ''}</small><b>${esc(f.pick.model)}</b><small>${esc(f.pick.type)} · ${esc(f.pick.order)}</small></span><button class="ib m" data-act2="unpick" aria-label="Anderes Modell wählen">${ic('x', 18)}</button></div>`;
    if (f.manual) return `<label class="fl" for="mm" style="margin-top:4px">Modell *</label><input class="in" id="mm" value="${esc(f.model)}" placeholder="z. B. Stichsäge PST 18 LI" autocomplete="off">
      <div class="row2"><div><label class="fl" for="mb">Marke</label><input class="in" id="mb" value="${esc(f.brand)}" autocomplete="off"></div><div><label class="fl" for="mc">Kategorie</label><select class="in" id="mc">${['Elektrowerkzeug', 'Garten', 'Reinigung', 'Handwerkzeug', 'Sonstiges'].map(c => `<option ${f.cat === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div></div>
      <label class="fl" for="mt">Gerätetyp</label><input class="in" id="mt" value="${esc(f.type)}" placeholder="z. B. Akku-Stichsäge" autocomplete="off">
      <p class="errm" id="mErr" hidden>Bitte gib ein Modell ein.</p>
      <button class="link" data-act2="toSearch">${ic('search', 16)}Doch nach Modell suchen</button>`;
    if (!f.bsel) return `<p class="psub" style="margin:0 0 12px">Von welcher Marke ist dein Gerät?</p>
      <div class="brandgrid">${BRANDS.map(b => `<button class="brandt" data-bsel="${b}">${brandLogo(b)}<small>${plural(MODELS.filter(m => m.brand === b).length, 'Modell', 'Modelle')}</small></button>`).join('')}
        <button class="brandt other" data-act2="manual"><span class="blogo">${ic('edit', 24)}</span><b>Nicht dabei</b><small>Manuell eingeben</small></button></div>`;
    return `<div class="bhead">${brandLogo(f.bsel, true)}<button class="link" data-act2="brands">${ic('chevL', 16)}Andere Marke</button></div>
      <label class="search" style="box-shadow:none;border:1.5px solid var(--line)">${ic('search', 20)}<input id="bs" placeholder="${f.bsel}-Modell oder Artikelnummer" autocomplete="off" enterkeyhint="search"><span class="sr">${f.bsel}-Modell suchen</span></label>
      <div class="sugg" id="sg"></div><p class="errm" id="mErr" hidden>Wähle ein Modell oder gib es manuell ein.</p>
      <button class="link" data-act2="manual">${ic('edit', 16)}Modell nicht dabei? Manuell eingeben</button>`;
  };
  const brandLogo = (b, small) => `<span class="blogo ${small ? 'sm' : ''}"><img src="img/logo-${norm(b).replace('ä', 'ae')}.svg" alt="${esc(b)}"></span>`;
  const draw = () => {
    const ready = !!(f.pick || f.manual);
    $('#nSave', el).hidden = !ready;
    nf.innerHTML = head() + (ready ? `
    <span class="fl">Zustand</span><div class="opts">${['Neuwertig', 'Sehr gut', 'Gut', 'Gebrauchsspuren'].map(c => `<button class="opt ${f.cond === c ? 'on' : ''}" data-cond="${c}">${c}</button>`).join('')}</div>
    <span class="fl">Preis für deine Gruppe${f.pick ? ` <span style="color:var(--muted);font-weight:600">· Vorschlag ${eur(f.pick.price)}</span>` : ''}</span>
    <div class="stepper"><button data-p="-0.5" aria-label="Preis senken">${ic('minus', 20)}</button><input id="pr" inputmode="decimal" value="${String(f.price).replace('.', ',')}" aria-label="Tagespreis in Euro"><span>€ /Tag</span><button data-p="0.5" aria-label="Preis erhöhen">${ic('plus', 20)}</button></div>
    ${pubBlock(f)}
    <span class="fl">Zubehör <span style="color:var(--muted);font-weight:600">· tippe an, was dabei ist</span></span>
    <div class="accs">${accList().map(a => { const on = f.accSel.includes(a); return `<button class="accb ${on ? 'on' : ''}" data-acc="${esc(a)}" aria-pressed="${on}">${ic(on ? 'check' : 'plus', 16, 2.4)}${esc(a)}</button>`; }).join('')}</div>
    <input class="in" id="ac" value="${esc(f.acc)}" placeholder="Weiteres Zubehör, mit Komma trennen" autocomplete="off" style="margin-top:8px">
    <h3 class="fl" style="margin-top:22px">Weitere Angaben</h3>
    <details class="ex"><summary>Beschreibung<small>${f.desc ? 'ausgefüllt' : 'optional'}</small>${ic('chevD', 18)}</summary><div class="dx"><textarea class="in" id="ds" maxlength="500" placeholder="Was kann das Gerät, worauf achten?">${esc(f.desc)}</textarea></div></details>
    <details class="ex"><summary>Foto<small>${f.photo ? 'eigenes Foto' : f.pick ? 'Herstellerfoto' : 'optional'}</small>${ic('chevD', 18)}</summary><div class="dx"><div class="photo">${f.photo ? `<img src="${f.photo}" alt="Eigenes Foto">` : ''}<label class="btn o s upl">${ic('camera', 18)}${f.photo ? 'Anderes Foto' : 'Foto hinzufügen'}<input type="file" accept="image/*" id="nph"></label>${f.photo ? `<button class="btn o s" data-act2="rmPhoto">Entfernen</button>` : ''}</div></div></details>
    <details class="ex"><summary>Abholort<small>${esc(place(f.place).label)}</small>${ic('chevD', 18)}</summary><div class="dx"><label class="fl" for="pp">Stadtteil (nur ungefähr sichtbar)</label><select class="in" id="pp">${PLACES.map(p => `<option value="${p.id}" ${f.place === p.id ? 'selected' : ''}>${esc(p.label)}</option>`).join('')}</select></div></details>
    <details class="ex"><summary>Sichtbarkeit<small>${f.vis === 'group' ? gn : 'Nur ich'}</small>${ic('chevD', 18)}</summary><div class="dx">
      <label class="radio"><input type="radio" name="vis" value="group" ${f.vis === 'group' ? 'checked' : ''}><span><b>Gruppe ${gn}</b><small>Alle Mitglieder sehen und mieten das Werkzeug.</small></span></label>
      <label class="radio"><input type="radio" name="vis" value="me" ${f.vis === 'me' ? 'checked' : ''}><span><b>Nur ich</b><small>Gespeichert, aber noch nicht im Katalog.</small></span></label></div></details>` : '');
    if (!ready && f.bsel) sugg('');
  };
  const accList = () => { const base = f.pick ? f.pick.accs : (ACC_GENERIC[f.cat] || []); return base.concat(f.accSel.filter(a => !base.includes(a))); };
  const sugg = q => {
    const n = norm(q), res = MODELS.filter(b => b.brand === f.bsel && (!n || norm(b.model).includes(n) || norm(b.order).includes(n) || norm(b.type).includes(n)));
    $('#sg', el).innerHTML = (n ? '' : `<p class="hint" style="margin:10px 12px">Beliebte ${f.bsel}-Modelle</p>`) + (res.length ? res.map(b => `<button data-pick="${esc(b.model)}"><span class="th"><img src="${b.img}" alt=""></span><span><b>${esc(b.model)}</b><small>${esc(b.type)} · ${esc(b.order)}</small></span></button>`).join('')
      : `<p class="hint" style="margin:12px">Kein ${f.bsel}-Modell gefunden. Probier die andere Marke oder nutze die manuelle Eingabe.</p>`);
  };
  const readInputs = () => {
    const g = id => $('#' + id, el);
    if (g('mm')) { f.model = g('mm').value.trim(); f.brand = g('mb').value.trim() || 'Ohne Marke'; f.cat = g('mc').value; f.type = g('mt').value.trim(); }
    if (g('ds')) f.desc = g('ds').value.trim();
    if (g('ac')) f.acc = g('ac').value.trim();
    if (g('pp')) f.place = g('pp').value;
    const v = $('input[name=vis]:checked', el); if (v) f.vis = v.value;
    const p = parseFloat((g('pr')?.value || '').replace(',', '.')); if (!isNaN(p)) f.price = Math.max(0.5, Math.min(99, Math.round(p * 2) / 2));
    readPub(f, el);
  };
  nf.addEventListener('input', e => { if (e.target.id === 'bs') sugg(e.target.value); });
  nf.addEventListener('change', async e => {
    if (e.target.id === 'nph' && e.target.files[0]) { readInputs(); try { f.photo = await shrink(e.target.files[0], 900); } catch (er) { toast('Foto konnte nicht gelesen werden', 'info'); } keepOpen(draw, 'Foto'); return; }
    if (e.target.id === 'pr') { readInputs(); $('#pr', el).value = String(f.price).replace('.', ','); }
    if (e.target.id === 'mc') { readInputs(); keepOpen(draw); }
    if (e.target.id === 'pubOn') { readInputs(); keepOpen(draw); }
    if (e.target.id === 'prp') { readInputs(); $('#prp', el).value = String(f.pricePub).replace('.', ','); }
  });
  const keepOpen = (fn, which) => { const open = $$('details[open] summary', el).map(x => x.firstChild.textContent); fn(); $$('details', el).forEach(d => { const t = d.querySelector('summary').firstChild.textContent; if (open.includes(t) || t === which) d.open = true; }); };
  nf.addEventListener('click', e => {
    const pk = e.target.closest('[data-pick]');
    if (pk) { readInputs(); const b = MODELS.find(x => x.model === pk.dataset.pick); Object.assign(f, {pick:b, manual:false, accSel:[], model:b.model, brand:b.brand, type:b.type, cat:b.cat, price:b.price, desc:b.desc}); draw(); return; }
    const bs = e.target.closest('[data-bsel]');
    if (bs) { f.bsel = bs.dataset.bsel; draw(); nf.parentElement.scrollTop = 0; setTimeout(() => $('#bs', el)?.focus(), 50); return; }
    const ab = e.target.closest('[data-acc]');
    if (ab) { const a = ab.dataset.acc, on = !f.accSel.includes(a); f.accSel = on ? f.accSel.concat(a) : f.accSel.filter(x => x !== a); ab.classList.toggle('on', on); ab.setAttribute('aria-pressed', on); ab.innerHTML = ic(on ? 'check' : 'plus', 16, 2.4) + esc(a); return; }
    const a2 = e.target.closest('[data-act2]')?.dataset.act2;
    if (a2 === 'unpick') { readInputs(); Object.assign(f, {pick:null, desc:'', accSel:[], cat:'Elektrowerkzeug', type:'', model:''}); draw(); setTimeout(() => $('#bs', el)?.focus(), 50); }
    if (a2 === 'manual') { readInputs(); f.manual = true; f.pick = null; f.brand = f.bsel || ''; draw(); setTimeout(() => $('#mm', el)?.focus(), 50); }
    if (a2 === 'toSearch' || a2 === 'brands') { readInputs(); Object.assign(f, {manual:false, pick:null, bsel:null, model:'', brand:'', type:'', cat:'Elektrowerkzeug', desc:'', accSel:[]}); draw(); }
    if (a2 === 'rmPhoto') { readInputs(); f.photo = null; keepOpen(draw, 'Foto'); }
    const c = e.target.closest('[data-cond]'); if (c) { f.cond = c.dataset.cond; $$('[data-cond]', el).forEach(b => b.classList.toggle('on', b === c)); }
    const p = e.target.closest('[data-p]'); if (p) { readInputs(); f.price = Math.max(0.5, Math.min(99, f.price + +p.dataset.p)); $('#pr', el).value = String(f.price).replace('.', ','); }
    const pp = e.target.closest('[data-pp]'); if (pp) { readInputs(); f.pricePub = Math.max(0.5, Math.min(99, f.pricePub + +pp.dataset.pp)); $('#prp', el).value = String(f.pricePub).replace('.', ','); }
    if (e.target.closest('details.ex summary')) setTimeout(() => { readInputs(); }, 0);
  });
  $('#nSave', el).addEventListener('click', () => {
    readInputs();
    if (!f.pick && !(f.manual && f.model)) { const m = $('#mErr', el); m.hidden = false; ($('#mm', el) || $('#bs', el))?.focus(); m.scrollIntoView({block:'center', behavior:'smooth'}); return; }
    const p = place(f.place);
    run($('#nSave', el), async () => {
      const row = await q(sb.from('listings').insert({group_id:D.gid, owner:D.uid, brand:f.brand || 'Ohne Marke', line:f.pick?.line || null, model:f.model, order_no:f.pick?.order || null,
        type:f.type || (f.cat === 'Garten' ? 'Gartengerät' : 'Werkzeug'), cat:f.cat, price:f.price, cond:f.cond, descr:f.desc, acc:[...new Set(f.accSel.concat(f.acc.split(',').map(x => x.trim()).filter(Boolean)))],
        img:f.pick?.img || null, photo:f.photo, place:f.place, lat:p.lat + (Math.random() - .5) * 0.004, lng:p.lng + (Math.random() - .5) * 0.006, vis:f.vis,
        pub:f.pub && f.vis === 'group', price_pub:f.pub ? f.pricePub : null}).select().single());
      s.close(); await reload();
      stacks[tab].push({name:'listing', id:row.id}); render(true);
      toast(f.vis !== 'group' ? 'Angebot gespeichert (nur für dich)' : f.pub ? 'Angebot ist für deine Gruppe und alle anderen sichtbar' : `Angebot ist jetzt für ${grp()?.name || 'die Gruppe'} sichtbar`);
    });
  });
  draw();
}
/* ================= Ereignisse ================= */
document.addEventListener('click', e => {
  if (e.target.closest('#layer')) return;
  const tb = e.target.closest('[data-tab]'); if (tb) { switchTab(tb.dataset.tab); return; }
  const op = e.target.closest('[data-open]');
  const act = e.target.closest('[data-act]');
  if (act && (!op || op.contains(act))) return doAct(act.dataset.act, act.dataset);
  if (op) { const [n, id] = op.dataset.open.split(':'); const t = top(); if (t && t.name === n && t.id === id) return; go(n, id); return; }
  const c = e.target.closest('[data-cat]'); if (c) { ui.cat = c.dataset.cat; $$('#cats .chip').forEach(x => x.classList.toggle('on', x === c)); homeGrid(); return; }
  const rc = e.target.closest('[data-rcat]'); if (rc) { S.rcat = rc.dataset.rcat; save(); $$('#rcats .chip').forEach(x => x.classList.toggle('on', x === rc)); radiusResults(); return; }
  const sg = e.target.closest('[data-seg]'); if (sg) { ui.reqSeg = sg.dataset.seg; render(); return; }
});
document.addEventListener('click', e => {
  // Klicks in Sheets, die auf Seiten verweisen (z. B. Gruppenmitglieder)
  const op = e.target.closest('#layer [data-open]'); if (!op) return;
  const [n, id] = op.dataset.open.split(':'); go(n, id);
});
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('article.card')) { e.preventDefault(); e.target.click(); }
  if (e.key === 'Escape' && stackLayers.length) stackLayers[stackLayers.length - 1].close();
});
document.addEventListener('input', e => { if (e.target.id === 'q') { ui.q = e.target.value; homeGrid(); } });
document.addEventListener('submit', e => {
  const f = e.target.closest('form[data-form]'); if (!f) return;
  e.preventDefault(); doAct(f.dataset.form, {}, f.querySelector('button[type=submit]'));
});

function doAct(a, d, btn) {
  const r = d.id && D.requests.find(x => x.id === d.id);
  const setStatus = (status, msg, icon) => run(null, async () => { await q(sb.from('bookings').update({status}).eq('id', r.id)); await reload(); render(); toast(msg, icon); });
  switch (a) {
    case 'back': return back();
    case 'newListing': return D.gid ? openNew() : needGroup('Für eigene Angebote brauchst du eine Gruppe. Gründe eine – auch allein – und biete deine Geräte dann der Gruppe oder allen an.');
    case 'solo': S.solo = true; save(); tab = 'home'; return render(true);
    case 'group': return openGroup();
    case 'location': return openLocation(false);
    case 'gps': return openLocation(true);
    case 'book': return openBooking(d.id);
    case 'toHome': return switchTab('home');
    case 'radPlus': S.radius = Math.min(30, S.radius + 5); save(); return render();
    case 'confirm': return openConfirm(r);
    case 'decline': return ask('Anfrage ablehnen?', `${person(r.from).name} bekommt eine Absage für ${r.snap.model}.`, 'Ablehnen', true, () => setStatus('abgelehnt', 'Anfrage abgelehnt', 'x'));
    case 'withdraw': return ask('Anfrage zurückziehen?', 'Der Zeitraum wird wieder freigegeben.', 'Zurückziehen', true, () => setStatus('storniert', 'Anfrage zurückgezogen', 'x'));
    case 'proto': return openProto(d.id, d.kind);
    case 'retOk': return ask('Rückgabe bestätigen?', `Danach ist die Miete abgeschlossen und wird nach ${plural(runDays(r), 'Tag', 'Tagen')} abgerechnet.`, 'Bestätigen', false, () => setStatus('abgeschlossen', 'Rückgabe bestätigt – Miete abgeschlossen'));
    case 'retUndo': return ask('Erfassung zurücknehmen?', 'Die Rückgabe gilt dann als nicht erfasst. Du kannst sie später neu erfassen.', 'Zurücknehmen', true, () => run(null, async () => { await q(sb.from('bookings').update({ret:null}).eq('id', r.id)); await reload(); render(); toast('Erfassung zurückgenommen', 'x'); }));
    case 'toggleDone': S.hideDone = !S.hideDone; save(); return render();
    case 'extend': return openExtend(r);
    case 'extCancel': return ask('Verlängerung zurückziehen?', 'Es bleibt beim bisherigen Rückgabedatum.', 'Zurückziehen', true, () => setExt(r, {ext_end:null}, 'Verlängerung zurückgezogen', 'x'));
    case 'extDecline': return ask('Verlängerung ablehnen?', `${person(r.from).name} muss das Werkzeug wie geplant am ${fmtD(r.end)} zurückgeben.`, 'Ablehnen', true, () => setExt(r, {ext_end:null}, 'Verlängerung abgelehnt', 'x'));
    case 'extAccept': return setExt(r, {end_date:r.extEnd}, 'Verlängerung angenommen');
    case 'delListing': return delListing(d.id);
    case 'editPrices': return editPrices(d.id);
    case 'editName': return editName();
    case 'checkUpdate': return checkUpdate(true);
    case 'doUpdate': return doUpdate(d.v);
    case 'logout': return ask('Abmelden?', 'Deine Angebote und Anfragen bleiben gespeichert. Zum Anmelden bekommst du wieder einen Code per E-Mail.', 'Abmelden', true, () => run(null, () => sb.auth.signOut()));
    /* Anmeldung und Einrichtung */
    case 'sendCode': return sendCode(btn);
    case 'verifyCode': return verifyCode(btn);
    case 'resend': return sendCode(btn, true);
    case 'otherMail': auth.step = 'email'; return render(true);
    case 'saveProfile': return saveProfile(btn);
    case 'onCreate': return createGroup($('#view'), btn);
    case 'onJoin': return joinGroup($('#gcode').value, btn);
    case 'retry': location.reload(); return;
  }
}
function setExt(r, patch, msg, icon) {
  return run(null, async () => {
    try { await q(sb.from('bookings').update(patch).eq('id', r.id)); }
    catch (e) { if (e.code === '23P01') { toast('Der Zeitraum ist inzwischen belegt', 'info'); return; } throw e; }
    await reload(); render(); toast(msg, icon);
  });
}
/* Verlängerung: neues Rückgabedatum wählen (nur freie Tage direkt im Anschluss) */
function openExtend(r) {
  const own = new Set(); for (let d = parse(r.start); d <= parse(r.end); d = addD(d, 1)) own.add(ymd(d));
  const booked = new Set([...bookedSet(r.listingId)].filter(x => !own.has(x)));
  let limit = r.end; for (let i = 1; i <= 90; i++) { const ds = ymd(addD(parse(r.end), i)); if (booked.has(ds)) break; limit = ds; }
  if (limit === r.end) return ask('Keine Verlängerung möglich', 'Direkt nach deinem Rückgabetermin ist das Werkzeug schon belegt.', 'OK', false, () => {}, true);
  let pick = null, m = new Date(parse(r.end).getFullYear(), parse(r.end).getMonth(), 1);
  const s = sheet('Mietdauer verlängern', `<p class="psub" style="margin:0 0 4px">${esc(r.snap.model)} · bisher bis ${fmtD(r.end)}</p><div id="calw"></div><div class="bill" id="bill"></div>
    <p class="hint">${ic('info', 16)}<span>${esc(firstName(person(r.snap.owner).name))} muss der Verlängerung zustimmen. Bis dahin gilt das bisherige Rückgabedatum.</span></p>`,
    `<button class="btn g w" id="xOk" disabled>Verlängerung anfragen</button>`);
  const el = s.el;
  const draw = () => {
    const y = m.getFullYear(), mo = m.getMonth(), first = (new Date(y, mo, 1).getDay() + 6) % 7, dim = new Date(y, mo + 1, 0).getDate();
    let cells = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map(w => `<div class="wd">${w}</div>`).join('') + '<div></div>'.repeat(first);
    for (let d = 1; d <= dim; d++) {
      const ds = ymd(new Date(y, mo, d)), mine = own.has(ds), ok = ds > r.end && ds <= limit, bk = booked.has(ds);
      const inr = pick && ds > r.end && ds < pick;
      cells += `<button data-d="${ds}" class="${bk ? 'bk' : ''} ${mine ? 'mid' : ''} ${ds === pick ? 'sel' : ''} ${inr ? 'mid' : ''}" ${ok ? '' : 'disabled'} aria-label="${d}. ${MON[mo]}">${d}</button>`;
    }
    const first0 = new Date(parse(r.end).getFullYear(), parse(r.end).getMonth(), 1), last0 = new Date(parse(limit).getFullYear(), parse(limit).getMonth(), 1);
    $('#calw', el).innerHTML = `<div class="calh"><button data-m="-1" ${m > first0 ? '' : 'disabled'} aria-label="Voriger Monat">${ic('chevL', 20)}</button><b>${MON[mo]} ${y}</b><button data-m="1" ${m < last0 ? '' : 'disabled'} aria-label="Nächster Monat">${ic('chevR', 20)}</button></div><div class="cal">${cells}</div>`;
    const xd = pick ? nDays(r.end, pick) - 1 : 0, nd = r.days + xd;
    $('#bill', el).innerHTML = pick ? `<div class="kv"><span>Neue Rückgabe</span><b>${fmtD(pick)}</b></div><div class="kv"><span>Zusätzlich</span><b>${plural(xd, 'Tag', 'Tage')}</b></div>${bill(nd, r.snap.price, r.insAmt > 0)}`
      : `<p class="hint" style="margin:6px 0">${ic('cal', 16)}<span>Tippe auf den neuen letzten Miettag. Möglich bis ${fmtD(limit)}.</span></p>`;
    $('#xOk', el).disabled = !pick;
  };
  el.addEventListener('click', e => {
    const mb = e.target.closest('[data-m]'); if (mb && !mb.disabled) { m = new Date(m.getFullYear(), m.getMonth() + +mb.dataset.m, 1); draw(); return; }
    const db = e.target.closest('[data-d]'); if (!db || db.disabled) return;
    pick = db.dataset.d; draw();
  });
  $('#xOk', el).addEventListener('click', e => run(e.currentTarget, async () => {
    await q(sb.from('bookings').update({ext_end:pick}).eq('id', r.id));
    s.close(); await reload(); render(); toast(`Verlängerung bis ${fmtD(pick)} angefragt`);
  }));
  draw();
}
function openConfirm(r) {
  const s = sheet('Anfrage bestätigen', `<p class="psub" style="margin:0 0 10px">${esc(person(r.from).name)} möchte <b>${esc(r.snap.model)}</b> von ${fmtD(r.start)} bis ${fmtD(r.end)} leihen.</p>
    <label class="fl" for="mp">Genauer Treffpunkt *</label><input class="in" id="mp" value="${esc(S.meet)}" placeholder="z. B. Straße, Hausnummer, Hinterhof" autocomplete="off">
    <p class="hint">${ic('lock', 16)}<span>Der Treffpunkt wird erst nach deiner Bestätigung für ${esc(firstName(person(r.from).name))} sichtbar.</span></p><p class="errm" id="mpErr" hidden>Bitte gib einen Treffpunkt an.</p>`,
    `<button class="btn g w" id="cOk">${ic('check', 18)}Bestätigen</button>`);
  $('#cOk', s.el).addEventListener('click', e => {
    const v = $('#mp', s.el).value.trim();
    if (v.length < 3) { $('#mpErr', s.el).hidden = false; $('#mp', s.el).classList.add('err'); return; }
    run(e.currentTarget, async () => {
      await q(sb.from('bookings').update({status:'bestaetigt', meet:v}).eq('id', r.id));
      S.meet = v; save(); s.close(); await reload(); render(); toast('Anfrage bestätigt – Treffpunkt geteilt');
    });
  });
}
function delListing(id) {
  const l = getL(id); if (!l) return;
  if (D.requests.some(r => r.listingId === id && ['bestaetigt', 'aktiv'].includes(r.status)))
    return ask('Gerade verliehen', `„${l.model}“ hat eine bestätigte oder laufende Miete. Löschen ist nach der Rückgabe möglich.`, 'Verstanden', false, () => {}, true);
  ask('Angebot löschen?', `„${l.model}“ wird aus deinem Profil und dem Katalog entfernt. Offene Anfragen dazu werden abgelehnt.`, 'Löschen', true, () => run(null, async () => {
    await q(sb.from('bookings').update({status:'abgelehnt'}).eq('listing_id', id).eq('status', 'angefragt'));
    await q(sb.from('listings').delete().eq('id', id));
    for (const k in stacks) stacks[k] = stacks[k].filter(v => !(v.name === 'listing' && v.id === id));
    await reload(); render(); toast('Angebot gelöscht', 'trash');
  }));
}
function editName() {
  const me = person('me');
  const s = sheet('Dein Profil', `<label class="fl" for="nm" style="margin-top:0">So sehen dich deine Freunde</label><input class="in" id="nm" value="${esc(D.profile?.name || '')}" placeholder="Vor- und Nachname" maxlength="40" autocomplete="name">
    <label class="fl" for="npl">Dein Stadtteil</label><select class="in" id="npl">${PLACES.map(p => `<option value="${p.id}" ${me.place === p.id ? 'selected' : ''}>${esc(p.label)}</option>`).join('')}</select>`, `<button class="btn g w" id="nmOk">Speichern</button>`);
  $('#nmOk', s.el).addEventListener('click', e => {
    const name = $('#nm', s.el).value.trim();
    if (name.length < 2) { toast('Bitte gib deinen Namen ein', 'info'); return; }
    run(e.currentTarget, async () => {
      D.profile = await q(sb.from('profiles').update({name, place:$('#npl', s.el).value}).eq('id', D.uid).select().single());
      s.close(); await reload(); render();
    });
  });
}

/* ================= Anmeldung & Einrichtung ================= */
const gateLogo = `<div class="glogo">${MARK()}<b>ToolEx</b><span>Werkzeug teilen im Freundeskreis</span></div>`;
function gateView() {
  if (!sb) return `<div class="gw">${gateLogo}<div class="gcard"><h2>Server nicht verbunden</h2><p>Die Verbindungsdaten fehlen in <code>config.js</code>.</p></div></div>`;
  if (!D.ready) return `<div class="gw">${gateLogo}<div class="spin big"></div></div>`;
  if (D.err) return `<div class="gw">${gateLogo}<div class="gcard"><h2>Keine Verbindung</h2><p>${esc(D.err)}</p><button class="btn g w" data-act="retry">${ic('refresh', 18)}Erneut versuchen</button></div></div>`;
  if (!D.uid) return auth.step === 'code' ? `<div class="gw">${gateLogo}
    <form class="gcard" data-form="verifyCode"><h2>Code eingeben</h2><p>Wir haben dir einen Code an <b>${esc(auth.email)}</b> geschickt. Schau auch im Spam-Ordner nach.</p>
      <label class="fl" for="otp">Code aus der E-Mail</label><input class="in codein" id="otp" inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="123456" autofocus>
      <button class="btn g w" type="submit" style="margin-top:14px">${ic('check', 18)}Anmelden</button>
      <div class="glinks"><button class="link" type="button" data-act="resend">Code erneut senden</button><button class="link" type="button" data-act="otherMail">Andere E-Mail</button></div></form></div>`
    : `<div class="gw">${gateLogo}
    <form class="gcard" data-form="sendCode"><h2>Anmelden</h2><p>Gib deine E-Mail-Adresse ein. Du bekommst einen 6-stelligen Code – ganz ohne Passwort.</p>
      <label class="fl" for="mail">E-Mail</label><input class="in" id="mail" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" value="${esc(auth.email)}" placeholder="name@beispiel.de" autofocus>
      <button class="btn g w" type="submit" style="margin-top:14px">Code senden</button></form>
    <p class="hint" style="justify-content:center">${ic('lock', 16)}<span>Neu hier? Bei der ersten Anmeldung wird dein Konto angelegt.</span></p></div>`;
  if (!D.profile?.name) return `<div class="gw">${gateLogo}
    <form class="gcard" data-form="saveProfile"><h2>Wie heißt du?</h2><p>So sehen dich deine Freunde in der Gruppe.</p>
      <label class="fl" for="pname">Vor- und Nachname</label><input class="in" id="pname" maxlength="40" autocomplete="name" placeholder="z. B. Alex Schmidt" autofocus>
      <label class="fl" for="pplace">Dein Stadtteil</label><select class="in" id="pplace">${PLACES.map(p => `<option value="${p.id}" ${S.start.id === p.id ? 'selected' : ''}>${esc(p.label)}</option>`).join('')}</select>
      <p class="hint">${ic('pin', 16)}<span>Andere sehen nur den Stadtteil, nie deine Adresse.</span></p>
      <button class="btn g w" type="submit" style="margin-top:14px">Weiter</button></form></div>`;
  if (!D.groups.length && !S.solo) return `<div class="gw">${gateLogo}
    <form class="gcard" data-form="onJoin"><h2>Einer Gruppe beitreten</h2><p>Du hast einen Einladungscode von Freunden?</p>${groupForm('join')}
      <button class="btn n w" type="submit" style="margin-top:14px">Beitreten</button></form>
    <form class="gcard" data-form="onCreate"><h2>Eigene Gruppe gründen</h2><p>Danach lädst du deine Freunde per Link ein.</p>${groupForm('new')}
      <button class="btn g w" type="submit" style="margin-top:14px">${ic('plus', 18)}Gruppe erstellen</button></form>
    <div class="gcard"><h2>Erst mal ohne Gruppe</h2><p>Sieh dir öffentliche Geräte in deiner Nähe an und leih sie aus. Eine Gruppe kannst du später jederzeit gründen.</p>
      <button class="btn o w" type="button" data-act="solo" style="margin-top:6px">${ic('globe', 18)}Öffentliche Geräte ansehen</button></div></div>`;
  return '';
}
async function sendCode(btn, resend) {
  const el = $('#mail'); if (el) auth.email = el.value.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(auth.email)) { toast('Bitte gib eine gültige E-Mail ein', 'info'); el?.focus(); return; }
  await run(btn, async () => {
    await q(sb.auth.signInWithOtp({email:auth.email, options:{shouldCreateUser:true, emailRedirectTo:location.origin + location.pathname}}));
    auth.step = 'code'; render(true); toast(resend ? 'Neuer Code ist unterwegs' : 'Code ist unterwegs', 'inbox');
  });
}
async function verifyCode(btn) {
  const token = $('#otp').value.replace(/\D/g, '');
  if (token.length < 6) { toast('Bitte gib den Code aus der E-Mail ein', 'info'); return; }
  await run(btn, async () => {
    const {session} = await q(sb.auth.verifyOtp({email:auth.email, token, type:'email'}));
    await afterLogin(session.user);
  });
}
async function saveProfile(btn) {
  const name = $('#pname').value.trim();
  if (name.length < 2) { toast('Bitte gib deinen Namen ein', 'info'); $('#pname').focus(); return; }
  const pl = place($('#pplace').value);
  await run(btn, async () => {
    D.profile = await q(sb.from('profiles').update({name, place:pl.id}).eq('id', D.uid).select().single());
    if (S.start.src === 'manual') { S.start = {src:'manual', id:pl.id, label:pl.label, lat:pl.lat, lng:pl.lng}; save(); }
    await reload(); render(true);
  });
}
async function afterLogin(user) {
  D.uid = user.id; D.email = user.email || '';
  try {
    await ensureProfile();
    const code = sessionStorage.getItem('toolex.join');
    if (code) {
      sessionStorage.removeItem('toolex.join');
      try { const g = await q(sb.rpc('join_group', {code})); localStorage.setItem(GKEY, g.id); toast(`Willkommen in „${g.name}“`, 'users'); }
      catch (e) { toast('Einladungscode nicht gefunden', 'info'); }
    }
    await reload(); D.err = null;
    subscribe();
  } catch (e) { console.error(e); D.err = errText(e); }
  D.ready = true; render(true);
}
function signedOut() {
  if (chan) { sb.removeChannel(chan); chan = null; }
  Object.assign(D, {uid:null, email:'', profile:null, groups:[], gid:null, members:[], profiles:{}, listings:[], mine:[], requests:[], busy:[]});
  auth.step = 'email'; for (const k in stacks) stacks[k] = []; tab = 'home';
  render(true);
}

/* ================= Live-Aktualisierung ================= */
let chan = null, soonT = null, dirty = false;
function subscribe() {
  if (chan) sb.removeChannel(chan);
  chan = sb.channel('toolex-' + D.uid)
    .on('postgres_changes', {event:'*', schema:'public', table:'bookings'}, onBooking)
    .on('postgres_changes', {event:'*', schema:'public', table:'listings'}, () => soon())
    .subscribe();
}
function onBooking(p) {
  const n = p.new || {}, old = D.requests.find(r => r.id === n.id);
  if (p.eventType === 'INSERT' && n.owner === D.uid) toast(`Neue Anfrage von ${firstName(person(n.renter).name)} für ${n.snap?.model || 'dein Werkzeug'}`, 'inbox');
  if (p.eventType === 'UPDATE' && old && old.status !== n.status) {
    const who = firstName(person(n.renter === D.uid ? n.owner : n.renter).name);
    const msg = {bestaetigt:`${who} hat bestätigt – Treffpunkt freigeschaltet`, abgelehnt:`${who} hat die Anfrage abgelehnt`, storniert:`${who} hat die Anfrage zurückgezogen`,
      aktiv:`Übergabe von ${n.snap?.model || 'Werkzeug'} erfasst`, abgeschlossen:`${who} hat die Rückgabe bestätigt – Miete abgeschlossen`}[n.status];
    const by = {bestaetigt:n.owner, abgelehnt:n.owner, storniert:n.renter, aktiv:n.handover?.by, abgeschlossen:n.ret?.ok_by}[n.status];
    if (msg && by && by !== D.uid) toast(msg, n.status === 'abgelehnt' || n.status === 'storniert' ? 'x' : 'check');
  }
  if (p.eventType === 'UPDATE' && old && old.status === n.status) {
    const model = n.snap?.model || 'Werkzeug';
    if (n.ret && !old.ret && n.ret.by !== D.uid) toast(`${firstName(person(n.ret.by).name)} hat die Rückgabe von ${model} erfasst – bitte bestätigen`, 'inbox');
    if (n.ext_end && !old.extEnd && n.owner === D.uid) toast(`${firstName(person(n.renter).name)} möchte ${model} bis ${fmtD(n.ext_end)} verlängern`, 'inbox');
    if (old.extEnd && n.end_date !== old.end && n.renter === D.uid) toast(`Verlängerung bis ${fmtD(n.end_date)} angenommen`, 'check');
    if (old.extEnd && !n.ext_end && n.end_date === old.end && n.renter === D.uid) toast(`Verlängerung für ${model} wurde abgelehnt`, 'x');
  }
  soon();
}
/* Daten neu laden; die Ansicht nur neu zeichnen, wenn der Nutzer gerade nichts eingibt */
function soon() {
  clearTimeout(soonT);
  soonT = setTimeout(async () => {
    if (!D.uid) return;
    try { await reload(); } catch (e) { return; }
    const typing = document.activeElement?.matches?.('#view input, #view textarea');
    if (stackLayers.length || typing) { dirty = true; renderTabbar(); }
    else render();
  }, 350);
}

/* ================= Start ================= */
S = loadPrefs();
{
  const known = id => PLACES.some(p => p.id === id), d = PLACES[0];
  if (S.start.src === 'manual' && !known(S.start.id)) S.start = {src:'manual', id:d.id, label:d.label, lat:d.lat, lng:d.lng};
  save();
}
async function boot() {
  const join = new URLSearchParams(location.search).get('join');
  if (join) {
    sessionStorage.setItem('toolex.join', join.toUpperCase());
    const u = new URL(location.href); u.searchParams.delete('join'); history.replaceState(null, '', u);
  }
  const hp = new URLSearchParams(location.hash.slice(1));
  const linkErr = hp.get('error_description');
  render(true);
  if (!sb) return;
  if (linkErr) toast(/expired|invalid/i.test(linkErr) ? 'Der Anmelde-Link ist abgelaufen – fordere einen neuen an' : 'Anmeldung fehlgeschlagen – bitte erneut versuchen', 'info');
  sb.auth.onAuthStateChange(ev => { if (ev === 'SIGNED_OUT') setTimeout(signedOut, 0); });
  try {
    const {session} = await q(sb.auth.getSession());
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    if (session) return afterLogin(session.user);
  } catch (e) {}
  D.ready = true; render(true);
}
boot();
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && D.uid) soon(); });

/* Update-Prüfung: vergleicht die laufende Version mit version.json auf dem Server */
let updBanner = null;
async function checkUpdate(manual) {
  try {
    const r = await fetch('version.json?t=' + Date.now(), {cache:'no-store'});
    if (!r.ok) throw new Error();
    const v = String((await r.json()).version || '');
    if (v && v !== APP_VERSION) showUpdate(v);
    else if (manual) toast('Du hast die neueste Version (' + APP_VERSION + ')');
  } catch (e) { if (manual) toast('Keine Verbindung – später erneut versuchen', 'info'); }
}
function showUpdate(v) {
  if (updBanner) return;
  updBanner = document.createElement('div');
  updBanner.className = 'upd';
  updBanner.innerHTML = `<span>${ic('refresh', 18)}<b>Neue Version ${esc(v)}</b></span><button class="btn g s" data-act="doUpdate" data-v="${esc(v)}">Aktualisieren</button>`;
  document.body.append(updBanner);
}
function doUpdate(v) {
  const u = new URL(location.href); u.searchParams.set('v', v); u.hash = '';
  location.replace(u.toString());
}
checkUpdate(false);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkUpdate(false); });
}

"use strict";
var $ = function (i) { return document.getElementById(i); };
function e(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
/* Przystanki: n nazwa, u adres, p położenie, h opowieść Minutka, q zagadka, o odpowiedzi (d = numer dobrej, od zera), w wyjaśnienie, s zadanie dodatkowe */
var T = [
  { n: "Pomnik królowej Jadwigi", u: "Plac 3 Maja", p: [51.06719, 19.44438],
    h: ["Cześć! Jestem Minutek. Mam zegar i bardzo dobry węch.", "To Jadwiga, patronka Radomska. Była tak ważna, że nazywano ją królem Polski, a nie królową!"],
    q: "Popatrz na pomnik. Co Jadwiga trzyma w dłoniach?", o: ["Miecz i tarczę", "Berło i jabłko", "Księgę i pióro"], d: 1, w: "Berło i jabłko to znaki władzy króla. Tego jabłka się nie je!", s: "Stań prosto jak królowa i ukłoń się komuś z rodziny." },
  { n: "Dawny ratusz, dziś muzeum", u: "ul. Narutowicza 1", p: [51.06816, 19.44462],
    h: ["Kiedyś rządziło się stąd całym miastem. Teraz mieszkają tu stare skarby, bo to Muzeum Regionalne.", "W herbie Radomska jest brama z trzema wieżami, a w niej rycerz z mieczem."],
    q: "Ile wież w narożnikach ma ten budynek?", o: ["Jedną", "Dwie", "Pięć"], d: 1, w: "Dwie! W herbie miasta są trzy, więc łatwo się pomylić.", s: "Poszukaj na ścianie tablicy z królową Jadwigą." },
  { n: "Kolegiata św. Lamberta", u: "ul. Narutowicza 2", p: [51.0687, 19.4452],
    h: ["Ale wysoko! Nawet ja bym tam nie wskoczył.", "Ten kościół zaczęto budować w 1869 roku, a skończono w 1876."],
    q: "Policz: ile lat go budowano?", o: ["3 lata", "7 lat", "20 lat"], d: 1, w: "Siedem lat, bo 1876 − 1869 = 7. Brawo za liczenie!", s: "Zadrzyj głowę i znajdź najwyższy punkt." },
  { n: "Biblioteka", u: "ul. Narutowicza 4", p: [51.06964, 19.44532],
    h: ["Tu trzeba chodzić cicho jak kot. To Miejska Biblioteka Publiczna w starej willi.", "Mam dla ciebie prawdziwą zagadkę."],
    q: "Nie ma buzi, a opowiada. Ma grzbiet, a nie jest zwierzęciem. Co to?", o: ["Książka", "Fontanna", "Ławka"], d: 0, w: "Książka! Ma grzbiet i mnóstwo historii w środku.", s: "Powiedz, jaka jest twoja ulubiona książka." },
  { n: "Pomnik Władysława Reymonta", u: "ul. Narutowicza, przy ul. Mickiewicza", p: [51.07023, 19.44558],
    h: ["Ten pan pisał książki. Za powieść „Chłopi” dostał Nagrodę Nobla, najważniejszą na świecie.", "„Chłopi” mają cztery części."],
    q: "Każda część „Chłopów” nazywa się jak…", o: ["…dzień tygodnia", "…pora roku", "…kolor tęczy"], d: 1, w: "Jesień, Zima, Wiosna i Lato!", s: "Jaka pora roku jest teraz? Znajdź jeden jej ślad." },
  { n: "Klasztor Franciszkanów", u: "ul. Narutowicza 3", p: [51.07004, 19.44474],
    h: ["Pst! To jedno z najstarszych miejsc w mieście.", "W 1382 i 1384 roku zjechali się tu rycerze z całej Polski, żeby naradzić się, kto będzie rządził krajem."],
    q: "Kogo wtedy wybrano? Podpowiedź: już ją dziś spotkaliśmy!", o: ["Królową Bonę", "Smoka Wawelskiego", "Jadwigę"], d: 2, w: "Jadwigę! To dlatego jest patronką Radomska.", s: "Na murze jest tablica o tym zjeździe. Kto pierwszy ją znajdzie?" },
  { n: "Mural z Różewiczem", u: "ul. Reymonta 11", p: [51.06746, 19.44194],
    h: ["Ściana, na której można czytać! Są tu słowa Tadeusza Różewicza.", "Różewicz urodził się w Radomsku i jest znany w wielu krajach."],
    q: "Kim był Tadeusz Różewicz?", o: ["Piłkarzem", "Kosmonautą", "Poetą"], d: 2, w: "Poetą! Pisał wiersze i sztuki do teatru.", s: "Ułóż rym do słowa „kotek”." },
  { n: "Park Świętojański", u: "ul. Krakowska 30", p: [51.06385, 19.44055],
    h: ["Uff, moje łapki! Jesteśmy na mecie. W tym parku jest staw.", "Ostatnia zagadka, moja ulubiona."],
    q: "Ma płaski dziób, lubi wodę i chodzi, kołysząc się na boki. Kto to?", o: ["Kaczka", "Jeż", "Wiewiórka"], d: 0, w: "Kaczka! Chlebem jej nie karmimy, bo jej szkodzi.", s: "Przejdź pięć kroków jak kaczka. Teraz odbierz dyplom!" }
];
var S = { l: [], i: 0, im: "" }; try { var z0 = JSON.parse(localStorage.getItem("spacer1")); if (z0 && Array.isArray(z0.l)) S = z0; } catch (x) { }
function zap() { try { localStorage.setItem("spacer1", JSON.stringify(S)); } catch (x) { } }
var LAPA = '<svg viewBox="0 0 100 100" aria-hidden="true" fill="currentColor"><ellipse cx="50" cy="66" rx="25" ry="21"/><ellipse cx="17" cy="42" rx="10" ry="14"/><ellipse cx="38" cy="22" rx="10" ry="15"/><ellipse cx="62" cy="22" rx="10" ry="15"/><ellipse cx="83" cy="42" rx="10" ry="14"/></svg>';
var NOWA = -1, ODL = "", ZLE = {};
function ma(i) { return S.l.indexOf(i) >= 0; }
var IK = {
  idz: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2a10 10 0 0 1 10 10c0 8-10 18-10 18S6 20 6 12A10 10 0 0 1 16 2Z" fill="#ff5c7a"/><circle cx="16" cy="12" r="4.500" fill="#fff"/></svg>',
  nos: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 23 23 3l6 6L9 29Z" fill="#4cc3ff"/><path d="m9 17 3 3M13 13l4 4M17 9l3 3M21 5l4 4" stroke="#22305c" stroke-width="2.500" stroke-linecap="round"/></svg>',
  ucho: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 12h6l8-7v22l-8-7H4Z" fill="#22305c"/><path d="M22 11c3 3 3 7 0 10M26 7c5 5 5 13 0 18" stroke="#22305c" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
  tak: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="m6 17 7 7L26 9" stroke="#fff" stroke-width="5.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  nie: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="m8 8 16 16M24 8 8 24" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>'
};
function droga() { // kręta ścieżka na planszy: jedno pole = 124 jednostki wysokości
  var d = "M18 78"; for (var k = 1; k < T.length; k++) { var x0 = k % 2 ? 18 : 82, y = 78 + 124 * (k - 1); d += " C" + x0 + " " + (y + 70) + " " + (100 - x0) + " " + (y + 54) + " " + (100 - x0) + " " + (y + 124); }
  function p(s, w, r) { return '<path d="' + d + '" fill="none" stroke="' + s + '" stroke-width="' + w + '" stroke-linecap="round" vector-effect="non-scaling-stroke"' + (r || "") + "/>"; }
  return '<svg class="droga" viewBox="0 0 100 ' + (T.length * 124 + 36) + '" preserveAspectRatio="none" aria-hidden="true"><path d="M0 160Q50 120 100 170V420Q50 380 0 430ZM0 690Q50 640 100 700V930Q50 900 0 950Z" fill="#6ac980"/>' + p("#fff3cf", 34) + p("#e9b949", 5, ' stroke-dasharray="2 15"') + "</svg>";
}
function rysuj() {
  var i = S.i, t = T[i], n = S.l.length, probowal = Object.keys(ZLE).some(function (k) { return k.split("-")[0] === String(i); });
  $("graj").textContent = n ? "Gramy dalej!" : "Zaczynamy!";
  $("spacer").innerHTML = '<div class="lapki" role="group" aria-label="Przystanki">' + T.map(function (x, k) { return '<button type="button" data-i="' + k + '" class="' + (ma(k) ? "ma " : "") + (k === i ? "tu " : "") + (k === NOWA ? "nowa" : "") + '" aria-label="Przystanek ' + (k + 1) + ": " + e(x.n) + (ma(k) ? ", łapka zdobyta" : "") + '"' + (k === i ? ' aria-current="step"' : "") + ">" + (ma(k) ? LAPA : k + 1) + "</button>"; }).join("") + "</div>" +
    '<div><div class="plan">' + scena(i) + '<img src="minutek.webp" width="280" height="402" alt="Kotek Minutek"><span class="nr" aria-hidden="true">' + (i + 1) + '</span></div><div class="stoi"><div class="dymek">' + t.h.map(function (x) { return "<p>" + e(x) + "</p>"; }).join("") + "</div>" + ("speechSynthesis" in window ? '<button type="button" class="kup slu" id="czytaj">' + IK.ucho + "Posłuchaj</button>" : "") +
    "<div><h2>" + e(t.n) + '</h2><p class="ad">' + e(t.u) + '</p></div><div class="bil"><a class="kup dr" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&amp;travelmode=walking&amp;destination=' + t.p.join(",") + '">' + IK.idz + 'Prowadź</a><button type="button" class="kup dr" id="daleko">' + IK.nos + 'Jak daleko?</button></div><p id="odl" role="status">' + e(ODL) + "</p></div></div>" +
    '<div class="py"><h3>' + e(t.q) + '</h3><div class="odp">' + t.o.map(function (x, k) { var c = ma(i) ? (k === t.d ? "dobrze" : "") : ZLE[i + "-" + k] ? "zle" : ""; return '<button type="button" data-o="' + k + '" class="' + c + '"' + (ma(i) || c ? " disabled" : "") + "><i>" + (c ? IK[c === "zle" ? "nie" : "tak"] : "ABC"[k]) + "</i><span>" + e(x) + "</span></button>"; }).join("") + '</div><p id="wyn" role="status">' + (ma(i) ? e(t.w) : probowal ? "Jeszcze nie. Popatrz uważnie i spróbuj znowu!" : "") + "</p></div>" +
    (ma(i) ? '<div class="brawo" id="brawo">' + LAPA.replace("<svg", '<svg class="duza"') + '<h3>Brawo! Masz łapkę!</h3><p class="zad"><b>Zadanie dodatkowe</b>' + e(t.s) + '</p><button type="button" class="kup ol" id="dalej">' + (n === T.length ? "Odbierz dyplom" : "Idziemy dalej!") + "</button></div>" : "");
  $("trasa").innerHTML = '<p class="postep">' + LAPA + "<span>" + n + " z " + T.length + ' łapek</span></p><ul class="plansza">' + droga() + T.map(function (x, k) { return '<li><button type="button" data-i="' + k + '" class="pole' + (ma(k) ? " ma" : "") + (k === i ? " tu" : "") + '" style="background:' + BR[k][0] + '" aria-label="' + (k + 1) + ". " + e(x.n) + (ma(k) ? ", łapka zdobyta" : "") + '">' + ob(k) + "<b>" + (ma(k) ? LAPA : k + 1) + "</b></button><h3>" + e(x.n) + "</h3>" + (k === i ? '<img class="tuk" src="minutek.webp" width="280" height="402" alt="Tu jest Minutek">' : "") + "</li>"; }).join("") + "</ul>" +
    '<div class="bil"><a class="kup dr" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&amp;travelmode=walking&amp;origin=' + T[0].p.join(",") + "&amp;destination=" + T[7].p.join(",") + "&amp;waypoints=" + T.slice(1, 7).map(function (x) { return x.p.join(","); }).join("%7C") + '">' + IK.idz + "Cała trasa na mapie</a></div>";
  var gotowe = n === T.length; $("dypF").hidden = !gotowe; $("dypT").innerHTML = gotowe ? '<p class="postep">' + LAPA + "<span>Brawo! Wszystkie łapki zebrane. Wpisz imię.</span></p>" : '<div class="karta pusty"><div class="lapy">' + T.map(function (x, k) { return LAPA.replace("<svg", '<svg class="' + (ma(k) ? "ma" : "") + '"'); }).join("") + "</div><h3>Zbierz 8 łapek, a dostaniesz dyplom!</h3><p>Masz " + n + " z " + T.length + '.</p><button type="button" class="kup ol" data-v="spacer">Szukamy łapek!</button></div>';
  if (gotowe) dyplom();
}
function konfetti() { var k = $("konf"), c = ["#ffd23f", "#ff5c7a", "#4cc3ff", "#7b5cff", "#4fbf68", "#ff9a3d"], h = ""; for (var i = 0; i < 44; i++) h += '<i style="left:' + Math.round(Math.random() * 98) + "%;background:" + c[i % 6] + ";animation-delay:" + (Math.random() * .7).toFixed(2) + 's"></i>'; k.innerHTML = h; setTimeout(function () { k.innerHTML = ""; }, 3400); }
function idz(i) { S.i = i; ODL = ""; NOWA = -1; cisza(); zap(); rysuj(); location.hash = "z-spacer"; scrollTo(0, 0); }
function metry(a, b) { var r = Math.PI / 180, x = Math.sin((a[0] - b[0]) * r / 2), y = Math.sin((a[1] - b[1]) * r / 2); return 12742e3 * Math.asin(Math.sqrt(x * x + Math.cos(a[0] * r) * Math.cos(b[0] * r) * y * y)); }
function daleko() {
  if (!navigator.geolocation) { $("odl").textContent = "Ten telefon nie podaje położenia."; return; }
  var i = S.i; $("odl").textContent = "Minutek węszy…";
  navigator.geolocation.getCurrentPosition(function (p) { if (i !== S.i) return; var m = metry([p.coords.latitude, p.coords.longitude], T[i].p); ODL = m < 60 ? "Jesteście na miejscu!" : m < 2000 ? "Jeszcze około " + Math.round(m / 10) * 10 + " m w linii prostej." : "To około " + (m / 1000).toFixed(1).replace(".", ",") + " km stąd."; $("odl").textContent = ODL; },
    function (x) { if ($("odl")) $("odl").textContent = x.code === 1 ? "Brak zgody na położenie. Użyj przycisku „Prowadź”." : "Nie udało się ustalić położenia."; }, { enableHighAccuracy: true, timeout: 15000 });
}
function cisza() { if ("speechSynthesis" in window) speechSynthesis.cancel(); }
function czytaj() { cisza(); var t = T[S.i], u = new SpeechSynthesisUtterance(t.h.join(" ") + " " + t.q + " " + t.o.join(", ") + "?"); u.lang = "pl-PL"; var g = speechSynthesis.getVoices().filter(function (v) { return /^pl/i.test(v.lang); })[0]; if (g) u.voice = g; u.rate = .95; speechSynthesis.speak(u); }
var KOT = new Image(); KOT.onload = function () { if (S.l.length === T.length) dyplom(); }; KOT.src = "minutek.webp";
function dyplom() {
  var c = $("plotno").getContext("2d"), F = "Baloo, sans-serif", I = "#22305c", KOL = ["#ff5c7a", "#ff9a3d", "#ffd23f", "#4fbf68", "#2aa8e8", "#7b5cff", "#ff7aa2", "#2c9145"];
  function kolo(x, y, r, k) { c.fillStyle = k; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  function chm(x, y, s) { [[0, 0, 40], [55, -20, 52], [115, 0, 40], [55, 14, 44]].forEach(function (q) { kolo(x + q[0] * s, y + q[1] * s, q[2] * s, "#fff"); }); }
  function wzg(k, y1, y2, y3) { c.fillStyle = k; c.beginPath(); c.moveTo(0, y1); c.bezierCurveTo(300, y2, 620, y3, 1080, y1 - 30); c.lineTo(1080, 1350); c.lineTo(0, 1350); c.fill(); }
  function napis(t, y, r, k, o) { c.font = "700 " + r + "px " + F; c.lineJoin = "round"; if (o) { c.lineWidth = o; c.strokeStyle = I; c.strokeText(t, 540, y); } c.fillStyle = k; c.fillText(t, 540, y); }
  var g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, "#6fcfff"); g.addColorStop(1, "#dff5ff"); c.fillStyle = g; c.fillRect(0, 0, 1080, 1350);
  kolo(70, 70, 190, "rgba(255,255,255,.3)"); kolo(70, 70, 130, "#ffdf57"); chm(800, 120, 1); chm(60, 560, .8); chm(880, 610, .7); wzg("#7ed491", 960, 860, 1010); wzg("#4fbf68", 1090, 1010, 1130);
  c.textAlign = "center"; napis("DYPLOM", 215, 170, "#ffd23f", 34); napis("Odkrywca Radomska", 305, 66, "#fff", 18);
  c.fillStyle = "#fff"; c.beginPath(); if (c.roundRect) c.roundRect(110, 345, 860, 150, 60); else c.rect(110, 345, 860, 150); c.fill();
  var im = S.im || "Imię", r = 110; do { c.font = "700 " + r + "px " + F; r -= 4; } while (c.measureText(im).width > 780 && r > 30); c.fillStyle = "#5137c9"; c.textBaseline = "middle"; c.fillText(im, 540, 428); c.textBaseline = "alphabetic";
  napis("Cały Spacer z Minutkiem ukończony!", 560, 46, I);
  c.fillStyle = "rgba(34,48,92,.18)"; c.beginPath(); c.ellipse(540, 1092, 190, 24, 0, 0, 7); c.fill();
  if (KOT.complete && KOT.naturalWidth) c.drawImage(KOT, 365, 590, 350, 502);
  for (var k = 0; k < 8; k++) { var x = k < 4 ? 80 + k * 82 : 754 + (k - 4) * 82, y = 1010 + (k % 2 ? 50 : 0) + (k < 4 ? k : 7 - k) * 12; c.fillStyle = KOL[k]; c.strokeStyle = "#fff"; c.lineWidth = 10; [1, 0].forEach(function (o) { [[0, 14, 25, 21], [-32, -13, 10, 14], [-12, -32, 10, 15], [12, -32, 10, 15], [32, -13, 10, 14]].forEach(function (q) { c.beginPath(); c.ellipse(x + q[0], y + q[1], q[2], q[3], 0, 0, 7); if (o) c.stroke(); else c.fill(); }); }); }
  c.fillStyle = "#fff"; c.beginPath(); if (c.roundRect) c.roundRect(150, 1175, 780, 120, 40); else c.rect(150, 1175, 780, 120); c.fill();
  napis(new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Warsaw" }).format(new Date()), 1227, 42, I); napis("spacer.radomskolastminute.pl", 1275, 36, "#5137c9");
}
$("imie").value = S.im || ""; $("imie").addEventListener("input", function () { S.im = this.value.trim(); zap(); dyplom(); });
$("zapisz").addEventListener("click", function () { $("plotno").toBlob(function (b) { var f = new File([b], "dyplom-minutek.png", { type: "image/png" }); if (navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f] }).catch(function () { }); return; } var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = f.name; a.click(); }, "image/png"); });
var PEW = 0; $("odnowa").addEventListener("click", function () { if (!PEW) { PEW = 1; this.textContent = "Na pewno? Łapki znikną. Dotknij jeszcze raz"; var b = this; setTimeout(function () { PEW = 0; b.textContent = "Zacznij spacer od nowa"; }, 5000); return; } PEW = 0; this.textContent = "Zacznij spacer od nowa"; S = { l: [], i: 0, im: S.im }; ZLE = {}; idz(0); });
document.addEventListener("click", function (x) {
  var b = x.target.closest("button"); if (!b) return;
  if (b.dataset.v) { location.hash = "z-" + b.dataset.v; scrollTo(0, 0); }
  else if (b.id === "graj") idz(S.i);
  else if (b.dataset.i !== undefined) idz(+b.dataset.i);
  else if (b.dataset.o !== undefined) { cisza(); if (+b.dataset.o === T[S.i].d) { S.l.push(S.i); NOWA = S.i; zap(); konfetti(); } else ZLE[S.i + "-" + b.dataset.o] = 1; rysuj(); ($("brawo") || $("wyn")).scrollIntoView({ block: "center" }); }
  else if (b.id === "dalej") { if (S.l.length === T.length) { location.hash = "z-dyplom"; scrollTo(0, 0); } else { var k = S.i; do { k = (k + 1) % T.length; } while (ma(k)); idz(k); } }
  else if (b.id === "daleko") daleko(); else if (b.id === "czytaj") czytaj();
});
function pokaz() { var v = location.hash.replace(/^#(z-)?/, ""), z = ["start", "spacer", "trasa", "dyplom", "pomoc"]; if (z.indexOf(v) < 0) v = "start"; z.forEach(function (x) { $(x).hidden = x !== v; }); document.querySelectorAll("nav button").forEach(function (b) { if (b.dataset.v === v) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); }); if (v !== "spacer") cisza(); }
addEventListener("hashchange", pokaz); if (!(S.i >= 0 && S.i < T.length)) S.i = 0; rysuj(); pokaz();
if (document.fonts && document.fonts.load) Promise.all([document.fonts.load("700 40px Baloo", "Łódź"), document.fonts.load("500 40px Baloo", "ąa")]).then(function () { if (S.l.length === T.length) dyplom(); }).catch(function () { });
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js");

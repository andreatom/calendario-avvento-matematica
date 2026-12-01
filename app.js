let challenges = [
  ['Le stelline di Leo', 'Nel laboratorio ci sono 247 stelline dorate e gli elfi ne aggiungono 138. Quante stelline ci sono in tutto?', 385, 'Addizioni e sottrazioni'],
  ['I biscotti di Milla', 'Milla prepara 462 biscotti e ne consegna 178 al villaggio. Quanti biscotti restano?', 284, 'Addizioni e sottrazioni'],
  ['La slitta veloce', 'La slitta percorre 326 metri al mattino e 241 metri al pomeriggio. Quanti metri percorre in tutto?', 567, 'Addizioni e sottrazioni'],
  ['I regali colorati', 'Nel magazzino ci sono 735 regali. Gli elfi ne caricano 289 sulla slitta. Quanti regali restano?', 446, 'Addizioni e sottrazioni'],
  ['Neve da spalare', 'Con le cifre 5, 1 e 9 forma il numero più grande possibile.', 951, 'Problemi logici'],
  ['Il nastro rosso', 'Un nastro è lungo 900 cm. Per i pacchi ne usano 456 cm. Quanti cm restano?', 444, 'Addizioni e sottrazioni'],
  ['Il trenino', 'Il trenino porta 218 pacchi al primo viaggio e 369 al secondo. Quanti pacchi trasporta?', 587, 'Addizioni e sottrazioni'],
  ['La porta del laboratorio', 'Per aprire la porta servono 800 punti luce. Gli elfi ne hanno già accesi 275. Quanti punti mancano?', 525, 'Addizioni e sottrazioni'],
  ['Le renne in fila', 'Ogni renna ha 4 zampe. Quante zampe hanno 7 renne?', 28, 'Tabelline'],
  ['Le campanelle', 'Timo prepara 6 file con 5 campanelle in ogni fila. Quante campanelle prepara?', 30, 'Tabelline'],
  ['Palle di neve', 'Lina costruisce 8 pupazzi con 3 palle di neve ciascuno. Quante palle usa?', 24, 'Tabelline'],
  ['I sacchi degli elfi', 'In ogni sacco ci sono 7 giochi. Quanti giochi ci sono in 8 sacchi?', 56, 'Tabelline'],
  ['Le impronte', 'Una renna lascia 4 impronte a ogni passo. Quante impronte lascia in 9 passi?', 36, 'Tabelline'],
  ['La cioccolata', 'Prepariamo 8 tazze con 3 marshmallow ciascuna. Quanti marshmallow servono?', 24, 'Tabelline'],
  ['Le lucine', 'Sul villaggio ci sono 9 fili con 6 lucine ciascuno. Quante lucine ci sono?', 54, 'Tabelline'],
  ['Gli alberelli', 'Nel cortile ci sono 7 file con 4 alberelli ciascuna. Quanti alberelli ci sono?', 28, 'Tabelline'],
  ['Il numero misterioso', 'Pensa a un numero: è maggiore di 20, minore di 30, è pari e la cifra delle unità è 6. Qual è?', 26, 'Problemi logici'],
  ['Il calendario', 'Tre centinaia, quattro decine e due unità. Qual è il numero?', 342, 'Problemi logici'],
  ['Le carote di Rudolph', 'Rudolph ha 3 mucchietti con lo stesso numero di carote. In tutto sono 18. Quante carote ci sono in ogni mucchietto?', 6, 'Problemi logici'],
  ['I pacchetti', 'Tre pacchetti hanno un fiocco rosso, blu o verde. Il rosso non è sul pacchetto grande; il blu è sul pacchetto piccolo. Di che colore è il fiocco del pacchetto grande?', 'verde', 'Problemi logici'],
  ['Le stelle cadenti', 'Completa la sequenza: 3, 6, 9, 12, __. Quale numero viene dopo?', 15, 'Problemi logici'],
  ['Il percorso', 'Per arrivare alla torre, gli elfi fanno 2 passi avanti, 1 indietro, 2 avanti e 1 indietro. Quanti passi avanti hanno fatto in tutto?', 4, 'Problemi logici'],
  ['La scatola più pesante', 'La scatola rossa pesa più della blu. La blu pesa più della verde. Qual è la scatola più leggera?', 'verde', 'Problemi logici'],
  ['La scintilla finale', 'Quattro elfi accendono una lanterna ciascuno. Poi ogni lanterna illumina 2 stelle. Quante stelle vengono illuminate?', 8, 'Problemi logici']
];

let missionStories = [
  'La prima lanterna del laboratorio è spenta. Leo deve trovare quante stelline servono per riaccenderla.', 'La cucina degli elfi è pronta, ma Milla deve sapere quanti biscotti può portare alla festa.', 'La slitta di prova è bloccata nella neve. Solo il calcolo della distanza può rimetterla in viaggio.', 'Il magazzino dei regali ha bisogno di un inventario preciso prima di aprire le porte.', 'Una nevicata ha coperto il tetto. Aiuta gli elfi a capire quanti kg hanno già spostato.', 'Il nastro rosso è quasi finito. Scopriamo quanto ne resta per decorare l’ultimo pacco.', 'Il trenino trasporta i regali verso il villaggio: quanti pacchi può consegnare?', 'La porta del laboratorio ha bisogno di tutta la sua energia per aprirsi.', 'Le renne si stanno preparando per il grande viaggio: controlliamo insieme le loro zampe.', 'Le campanelle devono suonare all’unisono per chiamare tutti gli aiutanti al lavoro.', 'Lina sta costruendo pupazzi di neve per decorare il laboratorio.', 'I giochi sono pronti, ma gli elfi devono distribuirli nei sacchi senza sbagliare.', 'Rudolph ha lasciato una traccia nel bosco. Conta le impronte e seguila fino al laboratorio.', 'Fa freddo nella sala degli elfi. Prepariamo una cioccolata calda per tutti!', 'Le lucine del villaggio devono brillare tutte: contiamole con attenzione.', 'Gli alberelli decoreranno il cortile del laboratorio. Contiamoli tutti insieme.', 'Una porta segreta si apre solo con il numero misterioso. Prova a trovarlo!', 'Il calendario degli elfi nasconde un piccolo enigma.', 'Rudolph ha bisogno di dividere le carote in mucchietti uguali.', 'Solo il ragionamento può scoprire il colore del fiocco sul pacchetto grande.', 'Le stelle cadenti devono illuminare il cielo seguendo una sequenza precisa.', 'Il sentiero per la torre è pieno di passi avanti e indietro. Ricostruiscilo!', 'Gli elfi devono capire quale scatola è più leggera per caricarla sulla slitta.', 'La Scintilla del Natale è quasi accesa: manca soltanto l’ultimo ragionamento!'
];

let rewards = ['💡', '🍪', '🛷', '🎁', '❄️', '🦌', '🎀', '🔔', '⛄', '🎅', '🔑', '👣', '💡', '☕', '🧝', '🚂', '✨', '📅', '🥕', '📦', '🌟', '🛤️', '🎄', '✨'];
let rewardLabels = ['Lanterna accesa', 'Biscotti pronti', 'Slitta riparata', 'Regali contati', 'Neve spostata', 'Renne pronte', 'Nastro recuperato', 'Campanelle attive', 'Pupazzi costruiti', 'Sacchi riempiti', 'Porta aperta', 'Traccia trovata', 'Luci accese', 'Cioccolata pronta', 'Fili controllati', 'Alberi piantati', 'Numero trovato', 'Enigma risolto', 'Rudolph rifocillato', 'Fiocco scoperto', 'Sequenza completata', 'Percorso trovato', 'Scatola scelta', 'Scintilla riaccesa'];
let animationTypes = ['lantern', 'cookie', 'sled', 'gift', 'snow', 'ribbon', 'bell', 'lights', 'snow', 'gift', 'key', 'footprints', 'lights', 'cookie', 'team', 'sled', 'star', 'calendar', 'cookie', 'gift', 'star', 'footprints', 'gift', 'star'];

// Allineamento narrativo: ogni storia, ricompensa e animazione corrisponde al quesito omonimo.
missionStories = [
  'La prima lanterna del laboratorio \u00e8 spenta. Leo deve trovare quante stelline servono per riaccenderla.',
  'La cucina degli elfi \u00e8 pronta, ma Milla deve contare quanti biscotti restano dopo la consegna.',
  'La slitta di prova \u00e8 bloccata nella neve. Calcoliamo la distanza totale per rimetterla in viaggio.',
  'Nel magazzino serve un inventario preciso: scopriamo quanti regali restano dopo aver caricato la slitta.',
  'Gli elfi stanno creando un codice con le cifre 5, 1 e 9. Aiutali a formare il numero pi\u00f9 grande possibile.',
  'Il nastro rosso \u00e8 quasi finito. Scopriamo quanti centimetri restano per decorare i pacchi.',
  'Il trenino fa due viaggi verso il villaggio. Calcoliamo quanti pacchi trasporta in tutto.',
  'La porta del laboratorio si apre solo quando raggiunge 800 punti luce. Scopriamo quanti ne mancano.',
  'Le renne si stanno preparando per il grande viaggio: contiamo le loro zampe.',
  'Le campanelle devono suonare all\'unisono: calcoliamo quante ne prepara Timo.',
  'Lina sta costruendo pupazzi di neve per decorare il laboratorio. Contiamo tutte le palle di neve che le servono.',
  'I giochi sono pronti: calcoliamo quanti giochi vengono distribuiti negli otto sacchi.',
  'Rudolph ha lasciato una traccia nel bosco. Conta le impronte e seguila fino al laboratorio.',
  'Fa freddo nella sala degli elfi. Prepariamo una cioccolata calda con i marshmallow necessari.',
  'Le lucine del villaggio devono brillare tutte: contiamole con attenzione.',
  'Gli alberelli decoreranno il cortile del laboratorio. Contiamoli tutti insieme.',
  'Una porta segreta si apre solo con il numero misterioso. Usa gli indizi per trovarlo.',
  'Il calendario degli elfi nasconde un numero scritto con centinaia, decine e unit\u00e0.',
  'Rudolph deve dividere 18 carote in tre mucchietti uguali. Scopriamo quante carote vanno in ciascuno.',
  'Tre pacchetti hanno fiocchi rosso, blu e verde. Usa gli indizi per scoprire il fiocco del pacchetto grande.',
  'Le stelle cadenti devono illuminare il cielo seguendo una sequenza precisa. Trova il numero successivo.',
  'Il sentiero per la torre \u00e8 pieno di passi avanti e indietro. Ricostruisci quanti passi avanti sono stati fatti.',
  'Gli elfi devono capire quale scatola \u00e8 pi\u00f9 leggera per caricarla sulla slitta.',
  'La Scintilla del Natale \u00e8 quasi accesa: calcoliamo quante stelle illuminano le quattro lanterne.'
];
rewards = ['\ud83d\udca1', '\ud83c\udf6a', '\ud83d\udef7\ufe0f', '\ud83c\udf81', '\ud83d\udd22', '\ud83c\udf80', '\ud83d\ude82', '\ud83d\udd11', '\ud83e\udd8c', '\ud83d\udd14', '\u2744\ufe0f', '\ud83d\udce6', '\ud83d\udc63', '\u2615', '\ud83d\udca1', '\ud83c\udf32', '\ud83d\udd22', '\ud83d\udcc5', '\ud83e\udd55', '\ud83c\udf80', '\ud83c\udf1f', '\ud83d\udc63', '\ud83d\udce6', '\u2728'];
rewardLabels = ['Lanterna accesa', 'Biscotti rimasti', 'Slitta in viaggio', 'Regali contati', 'Numero pi\u00f9 grande', 'Nastro recuperato', 'Pacchi trasportati', 'Porta aperta', 'Renne pronte', 'Campanelle preparate', 'Pupazzi decorati', 'Sacchi riempiti', 'Traccia trovata', 'Cioccolata pronta', 'Lucine contate', 'Alberelli piantati', 'Numero trovato', 'Calendario decifrato', 'Carote divise', 'Fiocco scoperto', 'Sequenza completata', 'Percorso trovato', 'Scatola scelta', 'Stelle illuminate'];
animationTypes = ['lantern', 'cookie', 'sled', 'gift', 'star', 'ribbon', 'sled', 'key', 'snow', 'bell', 'snow', 'gift', 'footprints', 'cookie', 'lights', 'tree', 'star', 'calendar', 'cookie', 'gift', 'star', 'footprints', 'gift', 'star'];

// Ripristina gli accenti eventualmente salvati come testo UTF-8 interpretato due volte.
const repairText = (text) => text
  .replaceAll('\u00c3\u00a8', '\u00e8')
  .replaceAll('\u00c3\u00a9', '\u00e9')
  .replaceAll('\u00c3\u00b9', '\u00f9')
  .replaceAll('\u00c3\u00b2', '\u00f2')
  .replaceAll('\u00c3\u00a0', '\u00e0')
  .replaceAll('\u00c3\u00ac', '\u00ec')
  .replaceAll('\u00c3\u00b9', '\u00f9')
  .replaceAll('\u00c2\u00a0', ' ');
challenges = challenges.map(([title, question, answer, category]) => [repairText(title), repairText(question), answer, category]);

// Le tre tipologie si alternano nel calendario: operazioni, tabelline, logica.
const mixedOrder = [0, 8, 16, 1, 9, 17, 2, 10, 18, 3, 11, 19, 4, 12, 20, 5, 13, 21, 6, 14, 22, 7, 15, 23];
challenges = mixedOrder.map((index) => challenges[index]);
missionStories = mixedOrder.map((index) => missionStories[index]);
rewards = mixedOrder.map((index) => rewards[index]);
rewardLabels = mixedOrder.map((index) => rewardLabels[index]);
animationTypes = mixedOrder.map((index) => animationTypes[index]);

const grid = document.querySelector('#calendarGrid');
const dialog = document.querySelector('#challengeDialog');
// Nuova memoria per l'utilizzo in classe: il calendario riparte da zero.
const progressStorageKey = 'avvento-matematica-classe-2026';
const completed = new Set(JSON.parse(localStorage.getItem(progressStorageKey) || '[]'));
let activeDay = 0;

function renderCalendar() {
  grid.innerHTML = challenges.map((challenge, index) => {
    const isDone = completed.has(index);
    return `<button class="day-card ${isDone ? 'completed' : ''}" data-day="${index}" aria-label="Apri la missione del giorno ${index + 1}"><span class="day-number">${index + 1}</span>${isDone ? `<span class="completed-reward" aria-hidden="true">${rewards[index]}</span><span class="mission-label">${rewardLabels[index]}</span>` : `<span class="day-label">${challenge[3]}</span>`}</button>`;
  }).join('');
  document.querySelector('#progressText').textContent = `${completed.size} / 24`;
  document.querySelector('#progressBar').style.width = `${completed.size / 24 * 100}%`;
}

function showCelebration(day) {
  const overlay = document.querySelector('#celebrationOverlay');
  overlay.className = `celebration-overlay visible type-${animationTypes[day]}`;
  overlay.setAttribute('aria-hidden', 'false');
  document.querySelector('#celebrationIcon').textContent = rewards[day];
  document.querySelector('#celebrationTitle').textContent = rewardLabels[day] + '!';
  document.querySelector('#celebrationText').textContent = 'Hai aiutato gli elfi: un’altra parte del laboratorio è pronta per il Natale.';
}

function hideCelebration() {
  const overlay = document.querySelector('#celebrationOverlay');
  overlay.className = 'celebration-overlay';
  overlay.setAttribute('aria-hidden', 'true');
}

function openChallenge(day) {
  activeDay = day;
  const [title, question, , category] = challenges[day];
  document.querySelector('#dialogDay').textContent = `Giorno ${day + 1} · ${category}`;
  document.querySelector('#dialogTitle').textContent = title;
  document.querySelector('#dialogStory').textContent = missionStories[day];
  document.querySelector('#dialogQuestion').textContent = question;
  document.querySelector('#answerInput').value = '';
  document.querySelector('#feedback').textContent = '';
  document.querySelector('#feedback').className = 'feedback';
  document.querySelector('#checkAnswer').hidden = false;
  
  dialog.showModal();
  setTimeout(() => document.querySelector('#answerInput').focus(), 80);
}

grid.addEventListener('click', (event) => { const card = event.target.closest('.day-card'); if (card) openChallenge(Number(card.dataset.day)); });
document.querySelector('#closeDialog').addEventListener('click', () => dialog.close());
document.querySelector('#checkAnswer').addEventListener('click', () => {
  const typedAnswer = document.querySelector('#answerInput').value.trim().toLowerCase();
  const expectedAnswer = String(challenges[activeDay][2]).toLowerCase();
  const feedback = document.querySelector('#feedback');
  if (typedAnswer === expectedAnswer) {
    completed.add(activeDay);
    localStorage.setItem(progressStorageKey, JSON.stringify([...completed]));
    feedback.textContent = 'Missione compiuta! Il laboratorio è più vicino al Natale.';
    feedback.className = 'feedback success';
    document.querySelector('#checkAnswer').hidden = true;
    dialog.close();
    showCelebration(activeDay);
    renderCalendar();
  } else {
    feedback.textContent = 'La missione non è ancora completa. Rileggi il quesito e riprova.';
    feedback.className = 'feedback error';
  }
});
document.querySelector('#answerInput').addEventListener('keydown', (event) => { if (event.key === 'Enter') document.querySelector('#checkAnswer').click(); });
document.querySelector('#celebrationClose').addEventListener('click', () => {
  hideCelebration();
});
renderCalendar();

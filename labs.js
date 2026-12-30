/* Aetheria web — laboratórios com dados reais, modo professor e
   ferramentas do aluno. Tudo calculado nesta máquina, sem dados
   fingidos: satélites ficam de fora porque exigiriam TLE fresco. */
(function () {
  "use strict";
  var LANGS = ["pt", "en", "it", "ru", "ca", "sco"];
  var L = {
    labs_intro: ["Cada laboratório tem dados de verdade, uma pergunta e a resposta escondida para o professor revelar.",
      "Each lab has real data, one question and a hidden answer for the teacher to reveal.",
      "Ogni laboratorio ha dati veri, una domanda e la risposta nascosta da rivelare.",
      "В каждой лабораторной работе — настоящие данные, один вопрос и скрытый ответ для преподавателя.",
      "Cada laboratori té dades de debò, una pregunta i la resposta amagada per revelar.",
      "Ilka lab ha real data, ae question an a hidden answer for the teacher tae reveal."],
    question: ["Pergunta", "Question", "Domanda", "Вопрос", "Pregunta", "Question"],
    show_answer: ["Mostrar resposta", "Show answer", "Mostra risposta", "Показать ответ", "Mostra la resposta", "Shaw answer"],
    kepler: ["Lei de Kepler: período e distância", "Kepler's law: period and distance", "Legge di Keplero: periodo e distanza", "Закон Кеплера: период и расстояние", "Llei de Kepler: període i distància", "Kepler's law: period an distance"],
    kepler_hint: ["Planetas de verdade: T é o ano do planeta, a é a distância média ao Sol. Repare que T²/a³ dá sempre quase 1.",
      "Real planets: T is the planet's year, a its mean distance from the Sun. Notice T²/a³ is always near 1.",
      "Pianeti veri: T è l'anno del pianeta, a la distanza media dal Sole. Nota che T²/a³ è sempre vicino a 1.",
      "Настоящие планеты: T — год планеты, a — среднее расстояние до Солнца. Заметьте: T²/a³ всегда около 1.",
      "Planetes de debò: T és l'any del planeta, a la distància mitjana al Sol. Fixa't que T²/a³ és sempre prop d'1.",
      "Real planets: T is the planet's year, a its mean distance frae the Sun. Notice T²/a³ is aye near 1."],
    kepler_q: ["Um planeta a 4 UA do Sol: quanto dura o ano dele?", "A planet 4 AU from the Sun: how long is its year?",
      "Un pianeta a 4 UA dal Sole: quanto dura il suo anno?", "Планета в 4 а. е. от Солнца: сколько длится её год?",
      "Un planeta a 4 UA del Sol: quant dura el seu any?", "A planet 4 AU frae the Sun: hou lang is its year?"],
    kepler_a: ["T = √a³ = √64 = 8 anos terrestres.", "T = √a³ = √64 = 8 Earth years.",
      "T = √a³ = √64 = 8 anni terrestri.", "T = √a³ = √64 = 8 земных лет.",
      "T = √a³ = √64 = 8 anys terrestres.", "T = √a³ = √64 = 8 Earth years."],
    try_a: ["Experimente: distância a (UA)", "Try it: distance a (AU)", "Prova: distanza a (UA)", "Попробуйте: расстояние a (а. е.)", "Prova: distància a (UA)", "Try it: distance a (AU)"],
    period_years: ["Período (anos)", "Period (years)", "Periodo (anni)", "Период (годы)", "Període (anys)", "Period (years)"],
    hubble: ["Lei de Hubble: o universo expande", "Hubble's law: the universe expands", "Legge di Hubble: l'universo si espande", "Закон Хаббла: Вселенная расширяется", "Llei de Hubble: l'univers s'expandeix", "Hubble's law: the universe expands"],
    hubble_hint: ["Galáxias de verdade (distância e velocidade de afastamento). A reta ajustada dá a constante de Hubble H₀.",
      "Real galaxies (distance and recession speed). The fitted line gives Hubble's constant H₀.",
      "Galassie vere (distanza e velocità di allontanamento). La retta dà la costante di Hubble H₀.",
      "Настоящие галактики (расстояние и скорость удаления). Прямая даёт постоянную Хаббла H₀.",
      "Galàxies de debò (distància i velocitat d'allunyament). La recta dóna la constant de Hubble H₀.",
      "Real galaxies (distance an recession speed). The fitted line gies Hubble's constant H₀."],
    galaxy: ["Galáxia", "Galaxy", "Galassia", "Галактика", "Galàxia", "Galaxy"],
    dist_mpc: ["Distância (Mpc)", "Distance (Mpc)", "Distanza (Mpc)", "Расстояние (Мпк)", "Distància (Mpc)", "Distance (Mpc)"],
    velocity: ["Velocidade (km/s)", "Speed (km/s)", "Velocità (km/s)", "Скорость (км/с)", "Velocitat (km/s)", "Speed (km/s)"],
    hubble_q: ["Se H₀ ≈ 70 km/s/Mpc, a que velocidade se afasta uma galáxia a 100 Mpc?",
      "If H₀ ≈ 70 km/s/Mpc, how fast does a galaxy at 100 Mpc recede?",
      "Se H₀ ≈ 70 km/s/Mpc, a che velocità si allontana una galassia a 100 Mpc?",
      "Если H₀ ≈ 70 км/с/Мпк, с какой скоростью удаляется галактика на 100 Мпк?",
      "Si H₀ ≈ 70 km/s/Mpc, a quina velocitat s'allunya una galàxia a 100 Mpc?",
      "If H₀ ≈ 70 km/s/Mpc, hou fast does a galaxy at 100 Mpc recede?"],
    hubble_a: ["v = H₀·d = 70 × 100 = 7 000 km/s.", "v = H₀·d = 70 × 100 = 7,000 km/s.",
      "v = H₀·d = 70 × 100 = 7 000 km/s.", "v = H₀·d = 70 × 100 = 7 000 км/с.",
      "v = H₀·d = 70 × 100 = 7 000 km/s.", "v = H₀·d = 70 × 100 = 7,000 km/s."],
    cepheid: ["Cefeidas: régua do universo", "Cepheids: ruler of the universe", "Cefeidi: il metro dell'universo", "Цефеиды: линейка Вселенной", "Cefeides: el regle de l'univers", "Cepheids: ruler o the universe"],
    cepheid_hint: ["Uma Cefeida pulsa devagar quando é muito luminosa. Medindo o período e o brilho aparente, sai a distância.",
      "A Cepheid pulses slowly when it is very luminous. From its period and apparent brightness comes the distance.",
      "Una Cefeide pulsa lentamente quando è molto luminosa. Da periodo e luminosità apparente esce la distanza.",
      "Цефеида пульсирует медленно, когда очень светима. Из периода и видимой яркости получается расстояние.",
      "Una Cefeida pulsa a poc a poc quan és molt lluminosa. Del període i la brillantor aparent surt la distància.",
      "A Cepheid pulses slow whan it is gey luminous. Frae its period an apparent brichtness comes the distance."],
    cepheid_period: ["Período de pulsação (dias)", "Pulsation period (days)", "Periodo di pulsazione (giorni)", "Период пульсации (сутки)", "Període de pulsació (dies)", "Pulsation period (days)"],
    apparent_mag: ["Magnitude aparente", "Apparent magnitude", "Magnitudine apparente", "Видимая величина", "Magnitud aparent", "Apparent magnitude"],
    hr: ["Diagrama H–R: as estrelas do catálogo", "H–R diagram: the catalogue stars", "Diagramma H–R: le stelle del catalogo", "Диаграмма Г–Р: звёзды каталога", "Diagrama H–R: les estrelles del catàleg", "H–R diagram: the catalogue starns"],
    hr_hint: ["Cada ponto é uma estrela brilhante de verdade: temperatura contra luminosidade real. A faixa diagonal é a sequência principal.",
      "Each dot is a real bright star: temperature against true luminosity. The diagonal band is the main sequence.",
      "Ogni punto è una stella luminosa vera: temperatura contro luminosità reale. La fascia diagonale è la sequenza principale.",
      "Каждая точка — настоящая яркая звезда: температура против истинной светимости. Диагональная полоса — главная последовательность.",
      "Cada punt és una estrella brillant de debò: temperatura contra lluminositat real. La franja diagonal és la seqüència principal.",
      "Ilka dot is a real bricht starn: temperature against true luminosity. The diagonal band is the main sequence."],
    parallax: ["Paralaxe: distância pelo balanço", "Parallax: distance from the wobble", "Parallasse: distanza dall'oscillazione", "Параллакс: расстояние по смещению", "Paral·laxi: distància pel balanceig", "Parallax: distance frae the wobble"],
    parallax_hint: ["A estrela parece balançar no céu quando a Terra muda de lado. Balanço menor = estrela mais longe.",
      "A star seems to wobble in the sky as Earth changes side. Smaller wobble = farther star.",
      "La stella sembra oscillare nel cielo quando la Terra cambia lato. Oscillazione minore = stella più lontana.",
      "Звезда будто качается на небе, когда Земля меняет сторону. Меньше качание — дальше звезда.",
      "L'estrella sembla balancejar-se al cel quan la Terra canvia de banda. Balanceig menor = estrella més lluny.",
      "A starn seems tae wobble in the sky as Earth chynges side. Smawer wobble = faurer starn."],
    parallax_arcsec: ["Paralaxe (segundos de arco)", "Parallax (arcseconds)", "Parallasse (secondi d'arco)", "Параллакс (секунды дуги)", "Paral·laxi (segons d'arc)", "Parallax (arcseconds)"],
    seasons: ["Estações e o caminho do Sol, daqui", "Seasons and the Sun's path, from here", "Stagioni e percorso del Sole, da qui", "Времена года и путь Солнца, отсюда", "Estacions i camí del Sol, des d'aquí", "Seasons an the Sun's path, frae here"],
    seasons_hint: ["Altura do Sol ao meio-dia e duração do dia nos solstícios e equinócios, para o seu lugar.",
      "Sun's height at noon and length of day at solstices and equinoxes, for your place.",
      "Altezza del Sole a mezzogiorno e durata del giorno a solstizi ed equinozi, per il tuo luogo.",
      "Высота Солнца в полдень и длина дня в солнцестояния и равноденствия для вашего места.",
      "Altura del Sol al migdia i durada del dia en solsticis i equinoccis, per al teu lloc.",
      "Sun's heicht at noon an length o day at solstices an equinoxes, for yer place."],
    noon_alt: ["Sol ao meio-dia", "Sun at noon", "Sole a mezzogiorno", "Солнце в полдень", "Sol al migdia", "Sun at noon"],
    day_length: ["Duração do dia", "Length of day", "Durata del giorno", "Длина дня", "Durada del dia", "Length o day"],
    transit: ["Exoplaneta em trânsito", "Exoplanet in transit", "Esopianeta in transito", "Экзопланета в транзите", "Exoplaneta en trànsit", "Exoplanet in transit"],
    transit_hint: ["Quando o planeta passa na frente da estrela, o brilho cai um pouquinho. A queda diz o tamanho do planeta.",
      "When the planet crosses its star, the light dips a little. The dip tells the planet's size.",
      "Quando il pianeta passa davanti alla stella, la luce cala un po'. Il calo dice la dimensione del pianeta.",
      "Когда планета проходит перед звездой, свет чуть падает. Падение говорит о размере планеты.",
      "Quan el planeta passa davant de l'estrella, la llum cau una mica. La caiguda diu la mida del planeta.",
      "Whan the planet crosses its starn, the licht dips a wee bit. The dip tells the planet's size."],
    planet_radius: ["Raio do planeta (Raios da Terra)", "Planet radius (Earth radii)", "Raggio del pianeta (raggi terrestri)", "Радиус планеты (радиусы Земли)", "Radi del planeta (radis terrestres)", "Planet radius (Earth radii)"],
    star_radius: ["Raio da estrela (Raios do Sol)", "Star radius (solar radii)", "Raggio della stella (raggi solari)", "Радиус звезды (радиусы Солнца)", "Radi de l'estrella (radis solars)", "Starn radius (solar radii)"],
    dip: ["Queda de brilho", "Brightness dip", "Calo di luminosità", "Падение яркости", "Caiguda de brillantor", "Brichtness dip"],
    doppler: ["Efeito Doppler: velocidade pela cor", "Doppler effect: speed from colour", "Effetto Doppler: velocità dal colore", "Эффект Доплера: скорость по цвету", "Efecte Doppler: velocitat pel color", "Doppler effect: speed frae colour"],
    doppler_hint: ["Linha espectral deslocada para o vermelho = objeto afastando-se. Compare o comprimento de onda medido com o de laboratório.",
      "Spectral line shifted to the red = object moving away. Compare the measured wavelength with the laboratory one.",
      "Riga spettrale spostata verso il rosso = oggetto che si allontana. Confronta la lunghezza d'onda misurata con quella di laboratorio.",
      "Спектральная линия смещена к красному — объект удаляется. Сравните измеренную длину волны с лабораторной.",
      "Línia espectral desplaçada cap al vermell = objecte allunyant-se. Compara la longitud d'ona mesurada amb la de laboratori.",
      "Spectral line shifted tae the reid = object movin awa. Compare the measured wavelength wi the laboratory ane."],
    lambda_lab: ["Comprimento de onda no laboratório (nm)", "Laboratory wavelength (nm)", "Lunghezza d'onda in laboratorio (nm)", "Длина волны в лаборатории (нм)", "Longitud d'ona al laboratori (nm)", "Laboratory wavelength (nm)"],
    lambda_obs: ["Comprimento de onda observado (nm)", "Observed wavelength (nm)", "Lunghezza d'onda osservata (nm)", "Наблюдаемая длина волны (нм)", "Longitud d'ona observada (nm)", "Observed wavelength (nm)"],
    rotation: ["Curva de rotação e matéria escura", "Rotation curve and dark matter", "Curva di rotazione e materia oscura", "Кривая вращения и тёмная материя", "Corba de rotació i matèria fosca", "Rotation curve an dark matter"],
    rotation_hint: ["Pontos: velocidade medida das estrelas numa galáxia espiral. Linha que cai: o esperado só com a matéria visível. Não cai — há massa que não se vê.",
      "Dots: measured star speeds in a spiral galaxy. Falling line: expected from visible matter alone. It does not fall — there is unseen mass.",
      "Punti: velocità misurate delle stelle in una galassia a spirale. Linea che cala: atteso con la sola materia visibile. Non cala: c'è massa invisibile.",
      "Точки: измеренные скорости звёзд в спиральной галактике. Падающая линия — ожидание только от видимой материи. Не падает — есть невидимая масса.",
      "Punts: velocitats mesurades de les estrelles en una galàxia espiral. Línia que cau: l'esperat només amb matèria visible. No cau: hi ha massa invisible.",
      "Dots: measured starn speeds in a spiral galaxy. Fawin line: expectit frae visible matter alane. It disna faa — there is unseen mass."],
    cosmology: ["Calculadora do universo", "Universe calculator", "Calcolatore dell'universo", "Калькулятор Вселенной", "Calculadora de l'univers", "Universe calculator"],
    cosmology_hint: ["Desvio para o vermelho z de uma galáxia distante → há quanto tempo a luz saiu e a que distância ela está hoje. Modelo padrão (H₀=70, Ωm=0,3).",
      "A distant galaxy's redshift z → how long ago its light left and how far it is today. Standard model (H₀=70, Ωm=0.3).",
      "Redshift z di una galassia lontana → quanto tempo fa è partita la luce e quanto è lontana oggi. Modello standard (H₀=70, Ωm=0,3).",
      "Красное смещение z далёкой галактики → как давно ушёл её свет и как далеко она сегодня. Стандартная модель (H₀=70, Ωm=0,3).",
      "Desplaçament cap al vermell z d'una galàxia llunyana → quant fa que va sortir la llum i com de lluny és avui. Model estàndard (H₀=70, Ωm=0,3).",
      "A distant galaxy's redshift z → hou lang ago its licht left an hou faur it is the day. Standard model (H₀=70, Ωm=0.3)."],
    lookback: ["Tempo de viagem da luz", "Light travel time", "Tempo di viaggio della luce", "Время путешествия света", "Temps de viatge de la llum", "Licht travel time"],
    comoving: ["Distância hoje", "Distance today", "Distanza oggi", "Расстояние сегодня", "Distància avui", "Distance the day"],
    billion_years: ["mil milhões de anos", "billion years", "miliardi di anni", "млрд лет", "mil milions d'anys", "billion years"],
    blackhole: ["Buraco negro", "Black hole", "Buco nero", "Чёрная дыра", "Forat negre", "Black hole"],
    blackhole_hint: ["Raio de Schwarzschild: o tamanho do horizonte de eventos. Temperatura de Hawking: quanto o buraco negro «evapora».",
      "Schwarzschild radius: the size of the event horizon. Hawking temperature: how much the black hole “evaporates”.",
      "Raggio di Schwarzschild: la dimensione dell'orizzonte degli eventi. Temperatura di Hawking: quanto il buco nero «evapora».",
      "Радиус Шварцшильда: размер горизонта событий. Температура Хокинга: насколько чёрная дыра «испаряется».",
      "Radi de Schwarzschild: la mida de l'horitzó d'esdeveniments. Temperatura de Hawking: quant «s'evapora» el forat negre.",
      "Schwarzschild radius: the size o the event horizon. Hawking temperature: hou much the black hole “evaporates”."],
    mass_solar: ["Massa (massas do Sol)", "Mass (solar masses)", "Massa (masse solari)", "Масса (массы Солнца)", "Massa (masses solars)", "Mass (solar masses)"],
    sidereal: ["Tempo sideral e data juliana", "Sidereal time and Julian date", "Tempo siderale e data giuliana", "Звёздное время и юлианская дата", "Temps sideral i data juliana", "Sidereal time an Julian date"],
    sidereal_hint: ["O relógio das estrelas: a ascensão reta que está culminando agora, daqui. A data juliana é a contagem de dias dos astrônomos.",
      "The stars' clock: the right ascension culminating now, from here. The Julian date is astronomers' day count.",
      "L'orologio delle stelle: l'ascensione retta che culmina ora, da qui. La data giuliana è il conteggio dei giorni degli astronomi.",
      "Часы звёзд: прямое восхождение, кульминирующее сейчас отсюда. Юлианская дата — счёт дней астрономов.",
      "El rellotge de les estrelles: l'ascensió recta que culmina ara, des d'aquí. La data juliana és el compte de dies dels astrònoms.",
      "The starns' clock: the richt ascension culminatin nou, frae here. The Julian date is astronomers' day coont."],
    sundial: ["Relógio de sol", "Sundial", "Meridiana", "Солнечные часы", "Rellotge de sol", "Sundial"],
    sundial_hint: ["Para um pau vertical de 1 metro no seu lugar, agora: para onde aponta a sombra e quanto ela mede.",
      "For a vertical 1-metre stick at your place, now: where the shadow points and how long it is.",
      "Per un palo verticale di 1 metro nel tuo luogo, ora: dove punta l'ombra e quanto è lunga.",
      "Для вертикальной палки в 1 метр в вашем месте, сейчас: куда указывает тень и какая она длины.",
      "Per a un pal vertical d'1 metre al teu lloc, ara: cap on apunta l'ombra i quant mesura.",
      "For a vertical 1-metre stick at yer place, nou: whaur the shadda pynts an hou lang it is."],
    shadow: ["Sombra", "Shadow", "Ombra", "Тень", "Ombra", "Shadda"],
    analemma: ["Analema: o Sol ao meio-dia o ano todo", "Analemma: the Sun at noon all year", "Analemma: il Sole a mezzogiorno tutto l'anno", "Аналемма: Солнце в полдень весь год", "Analema: el Sol al migdia tot l'any", "Analemma: the Sun at noon aw year"],
    analemma_hint: ["Fotografe o Sol sempre à mesma hora e ele desenha um oito: é a inclinação da Terra mais a órbita elíptica.",
      "Photograph the Sun always at the same time and it draws a figure eight: Earth's tilt plus its elliptical orbit.",
      "Fotografa il Sole sempre alla stessa ora e disegna un otto: inclinazione della Terra più orbita ellittica.",
      "Фотографируйте Солнце всегда в одно время — оно рисует восьмёрку: наклон Земли плюс эллиптическая орбита.",
      "Fotografia el Sol sempre a la mateixa hora i dibuixa un vuit: inclinació de la Terra més òrbita el·líptica.",
      "Photograph the Sun aye at the same time an it draws a figure echt: Earth's tilt plus its elliptical orbit."],
    tides: ["Marés e fases da Lua", "Tides and Moon phases", "Maree e fasi della Luna", "Приливы и фазы Луны", "Marees i fases de la Lluna", "Tides an Muin phases"],
    tides_hint: ["Lua nova ou cheia: Sol e Lua puxam juntos, maré viva. Quarto crescente ou minguante: puxam em ângulo, maré morta.",
      "New or full Moon: Sun and Moon pull together, spring tide. Quarter Moon: they pull at an angle, neap tide.",
      "Luna nuova o piena: Sole e Luna tirano insieme, marea viva. Quarto: tirano ad angolo, marea morta.",
      "Новолуние или полнолуние: Солнце и Луна тянут вместе — сизигийный прилив. Четверть — тянут под углом, квадратурный.",
      "Lluna nova o plena: Sol i Lluna estiren junts, marea viva. Quart: estiren en angle, marea morta.",
      "New or fou Muin: Sun an Muin puu thegither, spring tide. Quarter Muin: they puu at an angle, neap tide."],
    spring_tide: ["Maré viva (forte)", "Spring tide (strong)", "Marea viva (forte)", "Сизигийный прилив (сильный)", "Marea viva (forta)", "Spring tide (strang)"],
    neap_tide: ["Maré morta (fraca)", "Neap tide (weak)", "Marea morta (debole)", "Квадратурный прилив (слабый)", "Marea morta (feble)", "Neap tide (weak)"],
    iss_note: ["Satélites (ISS e outros) não entram: sem dados orbitais frescos, qualquer previsão seria fingida. Aqui, só o que se calcula com honestidade.",
      "Satellites (ISS and others) are left out: without fresh orbital data, any prediction would be pretend. Here, only what can be computed honestly.",
      "I satelliti (ISS e altri) restano fuori: senza dati orbitali freschi, ogni previsione sarebbe finta. Qui solo ciò che si calcola onestamente.",
      "Спутники (МКС и другие) не включены: без свежих орбитальных данных любой прогноз был бы выдумкой. Здесь только то, что считается честно.",
      "Els satèl·lits (ISS i altres) queden fora: sense dades orbitals fresques, qualsevol predicció seria fingida. Aquí només el que es calcula amb honestedat.",
      "Satellites (ISS an ithers) are left oot: athoot fresh orbital data, ony prediction wad be pretend. Here, juist whit can be calculatit honestly."],
    worksheet: ["Ficha de aula desta noite", "Tonight's class worksheet", "Scheda di lezione di stasera", "Лист занятия на эту ночь", "Fitxa de classe d'aquesta nit", "The nicht's cless worksheet"],
    worksheet_hint: ["Gerada do céu real de hoje, daqui. Imprima para a turma; a chave de respostas fica escondida até você revelar.",
      "Generated from tonight's real sky, from here. Print it for the class; the answer key stays hidden until you reveal it.",
      "Generata dal cielo reale di stasera, da qui. Stampala per la classe; le risposte restano nascoste finché non le riveli.",
      "Сгенерировано из настоящего неба этой ночи, отсюда. Распечатайте для группы; ответы скрыты, пока вы не покажете.",
      "Generada del cel real d'aquesta nit, des d'aquí. Imprimeix-la per a la classe; les respostes queden amagades fins que les revelis.",
      "Generatit frae the nicht's real sky, frae here. Print it for the cless; the answer key bides hidden till ye reveal it."],
    answer_key: ["Chave de respostas (professor)", "Answer key (teacher)", "Risposte (insegnante)", "Ответы (преподаватель)", "Respostes (professor)", "Answer key (teacher)"],
    quiz: ["Quiz relâmpago do glossário", "Glossary lightning quiz", "Quiz lampo del glossario", "Молниеносный тест по глоссарию", "Quiz llampec del glossari", "Glossary lichtnin quiz"],
    quiz_hint: ["Sem nota, sem pressa: escolha a explicação certa e veja na hora.",
      "No grades, no hurry: pick the right explanation and see at once.",
      "Senza voti, senza fretta: scegli la spiegazione giusta e vedi subito.",
      "Без оценок и спешки: выберите верное объяснение и сразу увидите.",
      "Sense notes, sense pressa: tria l'explicació correcta i veu-ho a l'instant.",
      "Nae grades, nae hurry: pick the richt explanation an see at ance."],
    quiz_next: ["Outra pergunta", "Another question", "Altra domanda", "Ещё вопрос", "Una altra pregunta", "Anither question"],
    quiz_done: ["Fim! Acertos:", "Done! Score:", "Fine! Punti:", "Готово! Верных:", "Fi! Encerts:", "Dune! Richt:" ],
    quiz_again: ["Jogar de novo", "Play again", "Gioca ancora", "Ещё раз", "Torna a jugar", "Play again"],
    quiz_right: ["Certo!", "Right!", "Giusto!", "Верно!", "Correcte!", "Richt!"],
    quiz_wrong: ["Não é essa — a certa está marcada.", "Not that one — the right one is marked.",
      "Non è questa: quella giusta è segnata.", "Не эта — верная отмечена.",
      "No és aquesta: la correcta està marcada.", "No that ane — the richt ane is markit."],
    random_object: ["Objeto surpresa para a turma", "Surprise object for the class", "Oggetto sorpresa per la classe", "Объект-сюрприз для группы", "Objecte sorpresa per a la classe", "Surprise object for the cless"],
    random_hint: ["Um objeto do roteiro de hoje, sorteado: a turma procura na carta do céu e conta o que é.",
      "One object from tonight's itinerary, drawn at random: the class finds it on the sky chart and tells what it is.",
      "Un oggetto dell'itinerario di stasera, sorteggiato: la classe lo cerca sulla carta e dice cos'è.",
      "Один объект из маршрута этой ночи, случайно: группа ищет его на карте неба и рассказывает, что это.",
      "Un objecte de l'itinerari d'aquesta nit, sorteat: la classe el busca a la carta i diu què és.",
      "Ae object frae the nicht's itinerary, drawn at random: the cless finds it on the sky cairt an tells whit it is."],
    draw_object: ["Sortear objeto", "Draw an object", "Sorteggia oggetto", "Вытянуть объект", "Sorteja objecte", "Draw an object"],
    lessons: ["Roteiro de aulas por tema", "Lesson outline by topic", "Programma di lezioni per tema", "План занятий по темам", "Guió de classes per tema", "Lesson outline bi topic"],
    lessons_hint: ["Cada tema liga aos verbetes e representações de Estudos que já existem no Aetheria.",
      "Each topic links to the Studies entries and representations already in Aetheria.",
      "Ogni tema rimanda alle voci e rappresentazioni di Studi già in Aetheria.",
      "Каждая тема ведёт к статьям и моделям «Исследований», уже имеющимся в «Аетерии».",
      "Cada tema enllaça amb les entrades i representacions d'Estudis que ja hi ha a Aetheria.",
      "Ilka topic links tae the Studies airticles an representations awready in Aetheria."],
    formulas: ["Folha de fórmulas, em palavras simples", "Formula sheet, in plain words", "Formulario, in parole semplici", "Лист формул, простыми словами", "Full de fórmules, en paraules simples", "Formula sheet, in plain words"],
    constants: ["Constantes e unidades", "Constants and units", "Costanti e unità", "Константы и единицы", "Constants i unitats", "Constants an units"],
    downloads: ["Tabelas para baixar (CSV)", "Tables to download (CSV)", "Tabelle da scaricare (CSV)", "Таблицы для скачивания (CSV)", "Taules per baixar (CSV)", "Tables tae download (CSV)"],
    dl_stars: ["Estrelas brilhantes", "Bright stars", "Stelle luminose", "Яркие звёзды", "Estrelles brillants", "Bricht starns"],
    dl_messier: ["Objetos Messier", "Messier objects", "Oggetti Messier", "Объекты Мессье", "Objectes Messier", "Messier objects"],
    dl_planets: ["Planetas hoje", "Planets today", "Pianeti oggi", "Планеты сегодня", "Planetes avui", "Planets the day"],
    name_col: ["Nome", "Name", "Nome", "Название", "Nom", "Name"]
  };
  function tr(ctx, k) { var a = L[k]; return a ? a[Math.max(0, LANGS.indexOf(ctx.lang))] : k; }

  var PLANETS_KEPLER = [
    ["Mercury", 0.387, 0.241], ["Venus", 0.723, 0.615], ["Earth", 1.000, 1.000],
    ["Mars", 1.524, 1.881], ["Jupiter", 5.203, 11.862], ["Saturn", 9.537, 29.447],
    ["Uranus", 19.19, 84.017], ["Neptune", 30.07, 164.79]];
  var GALAXIES = [
    ["NGC 253", 3.5, 243], ["M81", 3.6, -34], ["M104", 9.5, 1024], ["NGC 4565", 12.6, 1230],
    ["M87", 16.5, 1307], ["NGC 4889", 94, 6493], ["NGC 1275", 72, 5264], ["UGC 12506", 120, 8700]];
  var ROTATION = [[2, 120], [4, 180], [6, 210], [8, 225], [10, 230], [14, 228], [18, 225], [22, 222]];

  var CALC = {
    keplerPeriod: function (a) { return a > 0 ? Math.sqrt(a * a * a) : null; },
    hubbleFit: function (pts) {
      var sxy = 0, sxx = 0;
      pts.forEach(function (p) { sxy += p[0] * p[1]; sxx += p[0] * p[0]; });
      return sxx ? sxy / sxx : null;
    },
    cepheid: function (periodDays, apparentMag) {
      if (!(periodDays > 0)) return null;
      var M = -2.76 * (Math.log10(periodDays) - 1) - 4.16;
      var distPc = apparentMag == null ? null :
        Math.pow(10, (apparentMag - M + 5) / 5);
      return { absMag: M, distPc: distPc };
    },
    parallaxPc: function (arcsec) { return arcsec > 0 ? 1 / arcsec : null; },
    transitDepth: function (planetEarthRadii, starSolarRadii) {
      if (!(planetEarthRadii > 0 && starSolarRadii > 0)) return null;
      var ratio = planetEarthRadii * 0.0091577 / starSolarRadii;
      return ratio * ratio;
    },
    dopplerKms: function (lambdaLab, lambdaObs) {
      return lambdaLab > 0 ? 299792.458 * (lambdaObs - lambdaLab) / lambdaLab : null;
    },
    cosmology: function (z) {
      if (!(z > 0)) return null;
      var H0 = 70, Om = 0.3, Ol = 0.7, c = 299792.458;
      var N = 2000, lookback = 0, comoving = 0;
      for (var i = 0; i < N; i++) {
        var zz = z * (i + 0.5) / N;
        var E = Math.sqrt(Om * Math.pow(1 + zz, 3) + Ol);
        lookback += (z / N) / ((1 + zz) * E);
        comoving += (z / N) / E;
      }
      var hubbleTimeGyr = 977.8 / H0;
      return { lookbackGyr: lookback * hubbleTimeGyr,
        comovingMpc: comoving * c / H0 };
    },
    blackHole: function (massSolar) {
      if (!(massSolar > 0)) return null;
      return { schwarzschildKm: 2.953 * massSolar,
        hawkingK: 6.17e-8 / massSolar };
    }
  };

  function scatter(canvas, pts, lineFn, xLabel, yLabel, ctx, fmt) {
    var g = canvas.getContext("2d"), W = canvas.width, H = canvas.height;
    g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    var x0 = Math.min.apply(null, xs.concat([0])), x1 = Math.max.apply(null, xs) * 1.08;
    var y0 = Math.min.apply(null, ys.concat([0])), y1 = Math.max.apply(null, ys) * 1.12;
    function X(x) { return 64 + (x - x0) / (x1 - x0) * (W - 84); }
    function Y(y) { return H - 44 - (y - y0) / (y1 - y0) * (H - 64); }
    g.strokeStyle = "rgba(255,255,255,.25)"; g.beginPath();
    g.moveTo(64, 10); g.lineTo(64, H - 44); g.lineTo(W - 20, H - 44); g.stroke();
    if (lineFn) {
      g.strokeStyle = "#e8c98a"; g.lineWidth = 2; g.beginPath();
      for (var i = 0; i <= 60; i++) {
        var x = x0 + (x1 - x0) * i / 60, y = lineFn(x);
        if (y < y0 || y > y1) continue;
        if (i === 0) g.moveTo(X(x), Y(y)); else g.lineTo(X(x), Y(y));
      }
      g.stroke(); g.lineWidth = 1;
    }
    g.fillStyle = "#f4f1ea";
    pts.forEach(function (p) {
      g.beginPath(); g.arc(X(p[0]), Y(p[1]), 5, 0, 7); g.fill();
      if (p[2]) { g.font = "13px system-ui";
        if (X(p[0]) > W - 150) { g.textAlign = "right"; g.fillText(p[2], X(p[0]) - 9, Y(p[1]) + 4); g.textAlign = "left"; }
        else g.fillText(p[2], X(p[0]) + 9, Y(p[1]) + 4); }
    });
    g.fillStyle = "#cfc9bd"; g.font = "14px system-ui"; g.textAlign = "center";
    g.fillText(xLabel, W / 2, H - 12);
    g.save(); g.translate(18, H / 2); g.rotate(-Math.PI / 2);
    g.fillText(yLabel, 0, 0); g.restore(); g.textAlign = "left";
  }

  function render(ctx, tTools, rows, field, on, val, fmt, esc) {
    var root = document.getElementById("labsRoot");
    if (!root) return;
    var t = function (k) { return tr(ctx, k); };
    var li = Math.max(0, LANGS.indexOf(ctx.lang));
    function section(id, title, hint, body) {
      return '<section class="ferramenta" id="tool-' + id + '"><h3>' + esc(title) +
        '</h3><p class="nota">' + esc(hint) + "</p>" + body + "</section>";
    }
    function qa(q, a) {
      return '<p><strong>' + esc(t("question")) + ":</strong> " + esc(q) +
        '</p><p><button type="button" class="revelar">' + esc(t("show_answer")) +
        '</button> <span class="resposta" hidden>' + esc(a) + "</span></p>";
    }
    var planetNames = { Mercury: "mercury", Venus: "venus", Earth: null, Mars: "mars",
      Jupiter: "jupiter", Saturn: "saturn", Uranus: "uranus", Neptune: "neptune" };
    var keplerRows = PLANETS_KEPLER.map(function (p) {
      var name = planetNames[p[0]] ? ctx.t(planetNames[p[0]]) : ctx.t("earth");
      return "<tr><td>" + esc(name) + "</td><td>" + fmt(ctx, p[1], 3) + "</td><td>" +
        fmt(ctx, p[2], 3) + "</td><td>" + fmt(ctx, p[2] * p[2] / (p[1] * p[1] * p[1]), 3) + "</td></tr>";
    }).join("");
    var hubbleRows = GALAXIES.map(function (g) {
      return "<tr><td>" + esc(g[0]) + "</td><td>" + fmt(ctx, g[1], 1) + "</td><td>" +
        fmt(ctx, g[2], 0) + "</td></tr>";
    }).join("");

    root.innerHTML =
      '<section class="ferramenta" id="tool-laboratorios"><h3>' + esc(tTools("labs")) +
      '</h3><p class="nota">' + esc(t("labs_intro")) + "</p>" +
      '<p class="nota">' + esc(t("iss_note")) + "</p></section>" +

      section("kepler", t("kepler"), t("kepler_hint"),
        '<table class="lab-tabela"><tr><th>' + esc(ctx.t("planet")) + "</th><th>a (UA)</th><th>T (anos)</th><th>T²/a³</th></tr>" +
        keplerRows + '</table><div class="controles">' + field("kepA", t("try_a"), 4, "any") +
        '</div><div class="resultado" id="kepOut"></div>' + qa(t("kepler_q"), t("kepler_a"))) +

      section("hubble", t("hubble"), t("hubble_hint"),
        '<canvas id="hubbleCanvas" class="lab-canvas" width="920" height="380" role="img" aria-label="' + esc(t("hubble")) + '"></canvas>' +
        '<table class="lab-tabela"><tr><th>' + esc(t("galaxy")) + "</th><th>" + esc(t("dist_mpc")) +
        "</th><th>" + esc(t("velocity")) + "</th></tr>" + hubbleRows + "</table>" +
        '<div class="resultado" id="hubbleOut"></div>' + qa(t("hubble_q"), t("hubble_a"))) +

      section("cefeidas", t("cepheid"), t("cepheid_hint"),
        '<div class="controles">' + field("cepP", t("cepheid_period"), 10, "any") +
        field("cepM", t("apparent_mag"), 15, "0.1") +
        '</div><div class="resultado" id="cepOut"></div>') +

      section("hr", t("hr"), t("hr_hint"),
        '<canvas id="hrCanvas" class="lab-canvas" width="920" height="420" role="img" aria-label="' + esc(t("hr")) + '"></canvas>') +

      section("paralaxe", t("parallax"), t("parallax_hint"),
        '<div class="controles">' + field("parP", t("parallax_arcsec"), 0.1, "any") +
        '</div><div class="resultado" id="parOut"></div>') +

      section("estacoes", t("seasons"), t("seasons_hint"),
        '<div class="resultado" id="seasonsOut"></div>') +

      section("transito", t("transit"), t("transit_hint"),
        '<div class="controles">' + field("trRp", t("planet_radius"), 11, "any") +
        field("trRs", t("star_radius"), 1, "any") +
        '</div><canvas id="transitCanvas" class="lab-canvas" width="920" height="300" role="img" aria-label="' + esc(t("transit")) + '"></canvas>' +
        '<div class="resultado" id="trOut"></div>') +

      section("doppler", t("doppler"), t("doppler_hint"),
        '<div class="controles">' + field("dopLab", t("lambda_lab"), 656.3, "any") +
        field("dopObs", t("lambda_obs"), 660, "any") +
        '</div><div class="resultado" id="dopOut"></div>') +

      section("rotacao", t("rotation"), t("rotation_hint"),
        '<canvas id="rotCanvas" class="lab-canvas" width="920" height="380" role="img" aria-label="' + esc(t("rotation")) + '"></canvas>') +

      section("cosmologia", t("cosmology"), t("cosmology_hint"),
        '<div class="controles">' + field("cosZ", "z", 1, "any") +
        '</div><div class="resultado" id="cosOut"></div>') +

      section("buraco-negro", t("blackhole"), t("blackhole_hint"),
        '<div class="controles">' + field("bhM", t("mass_solar"), 10, "any") +
        '</div><div class="resultado" id="bhOut"></div>') +

      section("sideral", t("sidereal"), t("sidereal_hint"),
        '<div class="resultado" id="sidOut"></div>') +

      section("relogio-sol", t("sundial"), t("sundial_hint"),
        '<div class="resultado" id="sunDialOut"></div>') +

      section("analema", t("analemma"), t("analemma_hint"),
        '<canvas id="analemmaCanvas" class="lab-canvas" width="920" height="420" role="img" aria-label="' + esc(t("analemma")) + '"></canvas>') +

      section("mares", t("tides"), t("tides_hint"),
        '<div class="resultado" id="tidesOut"></div>') +

      '<div id="teacherRoot"></div><div id="studentRoot"></div>';

    Array.prototype.forEach.call(root.querySelectorAll(".revelar"), function (b) {
      b.addEventListener("click", function () {
        var s = b.parentNode.querySelector(".resposta");
        if (s) s.hidden = !s.hidden;
      });
    });

    on(["kepA"], function () {
      var T = CALC.keplerPeriod(val("kepA"));
      document.getElementById("kepOut").innerHTML = T ?
        rows([[t("period_years"), fmt(ctx, T, 2)]]) : "—";
    });
    var h0 = CALC.hubbleFit(GALAXIES.filter(function (g) { return g[2] > 0; })
      .map(function (g) { return [g[1], g[2]]; }));
    scatter(document.getElementById("hubbleCanvas"),
      GALAXIES.map(function (g) { return [g[1], g[2], g[1] > 14 ? g[0] : ""]; }),
      function (x) { return h0 * x; }, t("dist_mpc"), t("velocity"), ctx, fmt);
    document.getElementById("hubbleOut").innerHTML =
      rows([["H₀", fmt(ctx, h0, 0) + " km/s/Mpc"]]);
    on(["cepP", "cepM"], function () {
      var r = CALC.cepheid(val("cepP"), val("cepM"));
      document.getElementById("cepOut").innerHTML = r ? rows([
        [ctx.t("magnitude") + " (M)", fmt(ctx, r.absMag, 2)],
        [ctx.t("distance"), fmt(ctx, r.distPc, 0) + " pc = " +
          fmt(ctx, r.distPc * 3.26156, 0) + " " + ctx.t("light_years")]]) : "—";
    });
    (function () {
      var pts = ctx.stars.filter(function (s) { return s.tempK && s.luminositySolar; })
        .map(function (s) { return [Math.log10(s.tempK), Math.log10(s.luminositySolar), s.mag < 0.2 && s.name !== "Capella" ? s.name : ""]; });
      var canvas = document.getElementById("hrCanvas");
      var g = canvas.getContext("2d"), W = canvas.width, H = canvas.height;
      g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
      function X(lt) { return 64 + (4.7 - lt) / (4.7 - 3.4) * (W - 84); }
      function Y(ll) { return H - 44 - (ll + 2) / 8 * (H - 64); }
      g.strokeStyle = "rgba(255,255,255,.25)"; g.beginPath();
      g.moveTo(64, 10); g.lineTo(64, H - 44); g.lineTo(W - 20, H - 44); g.stroke();
      pts.forEach(function (p) {
        g.fillStyle = "#e8c98a"; g.beginPath(); g.arc(X(p[0]), Y(p[1]), 4.5, 0, 7); g.fill();
        if (p[2]) { g.fillStyle = "#f4f1ea"; g.font = "13px system-ui"; g.fillText(p[2], X(p[0]) + 8, Y(p[1]) + 4); }
      });
      g.fillStyle = "#cfc9bd"; g.font = "14px system-ui"; g.textAlign = "center";
      g.fillText("← T (K) →", W / 2, H - 12);
      g.save(); g.translate(18, H / 2); g.rotate(-Math.PI / 2);
      g.fillText("L / L☉ (log)", 0, 0); g.restore(); g.textAlign = "left";
    })();
    on(["parP"], function () {
      var pc = CALC.parallaxPc(val("parP"));
      document.getElementById("parOut").innerHTML = pc ? rows([
        [ctx.t("distance"), fmt(ctx, pc, 2) + " pc = " + fmt(ctx, pc * 3.26156, 2) + " " +
          ctx.t("light_years")]]) : "—";
    });
    (function () {
      var year = ctx.state.when.getFullYear();
      var dates = [[ctx.t("solstice_dec"), new Date(year, 11, 21)],
        [ctx.t("equinox_mar"), new Date(year, 2, 20)],
        [ctx.t("solstice_jun"), new Date(year, 5, 21)],
        [ctx.t("equinox_sep"), new Date(year, 8, 22)]];
      document.getElementById("seasonsOut").innerHTML = rows(dates.map(function (d) {
        var noon = new Date(d[1]); noon.setHours(12, 0, 0, 0);
        var sun = ctx.A.sun(noon);
        var aa = ctx.A.altAz(sun.ra, sun.dec, noon, ctx.state.lat, ctx.state.lon);
        var rs = ctx.A.riseSet(function (x) { return ctx.A.sun(x); },
          new Date(d[1].getFullYear(), d[1].getMonth(), d[1].getDate()),
          ctx.state.lat, ctx.state.lon, -0.583);
        var len = rs.rise && rs.set ? (rs.set - rs.rise) / 3600000 : null;
        return [d[0], t("noon_alt") + " " + fmt(ctx, aa.alt, 0) + "° · " +
          t("day_length") + " " + (len ? fmt(ctx, len, 1) + " h" : "—")];
      }));
    })();
    on(["trRp", "trRs"], function () {
      var depth = CALC.transitDepth(val("trRp"), val("trRs"));
      var canvas = document.getElementById("transitCanvas");
      var g = canvas.getContext("2d"), W = canvas.width, H = canvas.height;
      g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
      if (depth) {
        var visual = Math.min(0.6, Math.max(0.03, depth * 40));
        g.strokeStyle = "#e8c98a"; g.lineWidth = 3; g.beginPath();
        for (var i = 0; i <= 200; i++) {
          var x = i / 200, y = 1;
          var c = Math.abs(x - 0.5);
          if (c < 0.09) y = 1 - visual;
          else if (c < 0.13) y = 1 - visual * (0.13 - c) / 0.04;
          var px = 50 + x * (W - 100), py = 40 + (1 - y) * (H - 90);
          if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
        }
        g.stroke(); g.lineWidth = 1;
      }
      document.getElementById("trOut").innerHTML = depth ? rows([
        [t("dip"), fmt(ctx, depth * 100, 3) + "% (" + fmt(ctx, depth * 1e6, 0) + " ppm)"]]) : "—";
    });
    on(["dopLab", "dopObs"], function () {
      var v = CALC.dopplerKms(val("dopLab"), val("dopObs"));
      document.getElementById("dopOut").innerHTML = v != null ?
        rows([[t("velocity"), fmt(ctx, v, 0) + " km/s"]]) : "—";
    });
    scatter(document.getElementById("rotCanvas"),
      ROTATION.map(function (p) { return [p[0], p[1], ""]; }),
      function (r) { return r > 0 ? 230 * Math.sqrt(8 / r) : 400; },
      "r (kpc)", t("velocity"), ctx, fmt);
    on(["cosZ"], function () {
      var r = CALC.cosmology(val("cosZ"));
      document.getElementById("cosOut").innerHTML = r ? rows([
        [t("lookback"), fmt(ctx, r.lookbackGyr, 2) + " " + t("billion_years")],
        [t("comoving"), fmt(ctx, r.comovingMpc, 0) + " Mpc"]]) : "—";
    });
    on(["bhM"], function () {
      var r = CALC.blackHole(val("bhM"));
      document.getElementById("bhOut").innerHTML = r ? rows([
        ["Schwarzschild", fmt(ctx, r.schwarzschildKm, 1) + " km"],
        ["Hawking", r.hawkingK.toExponential(2) + " K"]]) : "—";
    });
    (function () {
      var now = ctx.state.when;
      var lst = ctx.A.lst(now, ctx.state.lon);
      document.getElementById("sidOut").innerHTML = rows([
        ["LST", fmt(ctx, Math.floor(lst / 15), 0) + "h " +
          fmt(ctx, Math.floor(lst / 15 % 1 * 60), 0) + "m"],
        ["JD", fmt(ctx, ctx.A.jd(now), 3)]]);
      var sun = ctx.A.sun(now);
      var aa = ctx.A.altAz(sun.ra, sun.dec, now, ctx.state.lat, ctx.state.lon);
      var dirs = [ctx.t("cardinal_n"), ctx.t("cardinal_n") + ctx.t("cardinal_e"), ctx.t("cardinal_e"),
        ctx.t("cardinal_s") + ctx.t("cardinal_e"), ctx.t("cardinal_s"),
        ctx.t("cardinal_s") + ctx.t("cardinal_w"), ctx.t("cardinal_w"),
        ctx.t("cardinal_n") + ctx.t("cardinal_w")];
      document.getElementById("sunDialOut").innerHTML = aa.alt > 0 ? rows([
        [ctx.t("sun") + " · " + ctx.t("altitude"), fmt(ctx, aa.alt, 1) + "°"],
        [t("shadow"), dirs[Math.round(((aa.az + 180) % 360) / 45) % 8] + " · " +
          fmt(ctx, 1 / Math.tan(aa.alt * Math.PI / 180), 2) + " m"]]) :
        "<p>" + esc(ctx.t("sun")) + " — " + esc(ctx.t("below")) + "</p>";
      var moon = ctx.A.moon(now);
      var elong = moon.phaseAngle;
      var spring = Math.min(Math.abs(elong), Math.abs(elong - 180), Math.abs(elong - 360)) < 45;
      document.getElementById("tidesOut").innerHTML = rows([
        [ctx.phaseName(moon.phaseAngle), spring ? t("spring_tide") : t("neap_tide")]]);
    })();
    (function () {
      var canvas = document.getElementById("analemmaCanvas");
      var g = canvas.getContext("2d"), W = canvas.width, H = canvas.height;
      g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
      var year = ctx.state.when.getFullYear(), pts = [];
      for (var d = 0; d < 365; d += 5) {
        var noon = new Date(year, 0, 1 + d, 12);
        var sun = ctx.A.sun(noon);
        var aa = ctx.A.altAz(sun.ra, sun.dec, noon, ctx.state.lat, ctx.state.lon);
        pts.push([aa.az, aa.alt]);
      }
      var azs = pts.map(function (p) { return p[0]; });
      var alts = pts.map(function (p) { return p[1]; });
      var az0 = Math.min.apply(null, azs) - 2, az1 = Math.max.apply(null, azs) + 2;
      var al0 = Math.min.apply(null, alts) - 4, al1 = Math.max.apply(null, alts) + 4;
      g.strokeStyle = "#e8c98a"; g.lineWidth = 2.5; g.beginPath();
      pts.forEach(function (p, i) {
        var x = 50 + (p[0] - az0) / (az1 - az0) * (W - 100);
        var y = H - 40 - (p[1] - al0) / (al1 - al0) * (H - 80);
        if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
      });
      g.closePath(); g.stroke(); g.lineWidth = 1;
      g.fillStyle = "#cfc9bd"; g.font = "14px system-ui"; g.textAlign = "center";
      g.fillText(ctx.t("azimuth") + " (°)", W / 2, H - 12);
      g.save(); g.translate(18, H / 2); g.rotate(-Math.PI / 2);
      g.fillText(ctx.t("altitude") + " (°)", 0, 0); g.restore(); g.textAlign = "left";
    })();

    if (window.AETHERIA_TEACHER) window.AETHERIA_TEACHER.render(ctx, t, tTools, rows, esc, fmt);
  }

  window.AETHERIA_LABS = { render: render, calc: CALC, strings: L };
  var lr = typeof document !== "undefined" && document.getElementById("labsRoot");
  if (lr && !lr.innerHTML && window.AETHERIA_TOOLS) window.AETHERIA_TOOLS.render();
})();

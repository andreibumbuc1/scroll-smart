"use strict";

const intrebari = [
    {
        text: "De ce poate fi dificil să te oprești din scroll?",
        variante: [
            "Telefonul se oprește automat",
            "Recomandările continue oferă mereu clipuri noi",
            "Toate videoclipurile sunt identice",
            "Internetul funcționează prea lent"
        ],
        corect: 1,
        timp: 30,
        explicatie: "Recomandările automate pot încuraja consumul continuu."
    },
    {
        text: "Cum pot influența întreruperile dese atenția în timpul temelor?",
        variante: [
            "Pot îngreuna revenirea la sarcina inițială",
            "Garantează o concentrare mai bună",
            "Elimină nevoia de învățare",
            "Nu au niciodată vreun efect"
        ],
        corect: 0,
        timp: 40,
        explicatie: "Schimbarea repetată a atenției poate îngreuna concentrarea."
    },
    {
        text: "Ce poate lipsi dintr-un videoclip foarte scurt?",
        variante: [
            "Orice informație utilă",
            "Întotdeauna sunetul",
            "Contextul și explicațiile detaliate",
            "Toate imaginile"
        ],
        corect: 2,
        timp: 30,
        explicatie: "Subiectele complexe necesită adesea explicații mai ample."
    },
    {
        text: "Ce efect poate avea scroll-ul până târziu în noapte?",
        variante: [
            "Înlocuiește somnul",
            "Îmbunătățește întotdeauna memoria",
            "Elimină oboseala",
            "Poate amâna ora de culcare"
        ],
        corect: 3,
        timp: 30,
        explicatie: "Timpul petrecut online poate reduce timpul disponibil pentru odihnă."
    },
    {
        text: "Ce te poate ajuta să reții o informație nouă?",
        variante: [
            "Trecerea imediată la următorul clip",
            "Reflecția, repetarea și aplicarea informației",
            "Vizionarea simultană a mai multor clipuri",
            "Ignorarea explicațiilor"
        ],
        corect: 1,
        timp: 40,
        explicatie: "Repetarea și aplicarea ideilor pot consolida învățarea."
    },
    {
        text: "Ce faci dacă un clip prezintă o informație surprinzătoare?",
        variante: [
            "O distribui imediat",
            "O crezi dacă are multe aprecieri",
            "Verifici informația din surse de încredere",
            "Citești doar primul comentariu"
        ],
        corect: 2,
        timp: 45,
        explicatie: "Popularitatea unui clip nu dovedește că informația este adevărată."
    },
    {
        text: "Care este o metodă bună de a controla timpul petrecut pe short-form?",
        variante: [
            "Stabilești o limită înainte să începi",
            "Activezi toate notificările",
            "Lași clipurile să ruleze permanent",
            "Renunți la pauze"
        ],
        corect: 0,
        timp: 30,
        explicatie: "O limită planificată te ajută să observi când este timpul să te oprești."
    },
    {
        text: "Există o limită medicală universală de minute de short-form potrivită tuturor copiilor?",
        variante: [
            "Da, exact 15 minute",
            "Da, exact o oră",
            "Da, exact 30 de minute",
            "Nu, contează situația și echilibrul fiecăruia"
        ],
        corect: 3,
        timp: 45,
        explicatie: "Nu există o limită universală dedicată exclusiv short-form."
    },
    {
        text: "Ce se poate întâmpla pe termen lung dacă scroll-ul înlocuiește frecvent somnul, studiul și mișcarea?",
        variante: [
            "Nu poate avea nicio consecință",
            "Pot apărea dificultăți legate de odihnă, învățare și echilibru",
            "Toate abilitățile se îmbunătățesc automat",
            "Nu mai ai nevoie de alte activități"
        ],
        corect: 1,
        timp: 60,
        explicatie: "Efectele se pot acumula atunci când activitățile importante sunt neglijate."
    },
    {
        text: "Ai vrut să urmărești clipuri 15 minute, dar a trecut o oră. Care este cea mai bună alegere?",
        variante: [
            "Continui încă o oră",
            "Renunți la toate activitățile planificate",
            "Închizi aplicația și ajustezi planul pentru data viitoare",
            "Activezi mai multe notificări"
        ],
        corect: 2,
        timp: 60,
        explicatie: "Poți reveni la plan și îți poți îmbunătăți obiceiurile treptat."
    },
    {
        text: "Care este un avantaj al unui documentar bine realizat?",
        variante: [
            "Poate oferi context și explicații detaliate",
            "Este întotdeauna adevărat",
            "Nu necesită atenție",
            "Înlocuiește toate cărțile"
        ],
        corect: 0,
        timp: 40,
        explicatie: "Materialele mai lungi pot prezenta ideile într-o ordine coerentă."
    },
    {
        text: "Cum te poate ajuta un tutorial long-form?",
        variante: [
            "Elimină nevoia de practică",
            "Îți arată doar rezultatul",
            "Te împiedică să pui întrebări",
            "Îți explică etapele unei activități"
        ],
        corect: 3,
        timp: 40,
        explicatie: "Tutorialele complete pot explica pașii necesari pentru dezvoltarea unei abilități."
    },
    {
        text: "Ce abilitate poți exersa urmărind o explicație mai lungă?",
        variante: [
            "Ignorarea informațiilor",
            "Concentrarea asupra unui subiect",
            "Distribuirea automată a clipurilor",
            "Evitarea gândirii"
        ],
        corect: 1,
        timp: 40,
        explicatie: "O explicație coerentă oferă ocazia de a urmări și conecta mai multe idei."
    },
    {
        text: "Ce poți face după vizionarea unui material educativ long-form pentru a învăța mai bine?",
        variante: [
            "Uiți intenționat informațiile",
            "Deschizi imediat zeci de clipuri",
            "Iei notițe și aplici ceea ce ai învățat",
            "Presupui că orice afirmație este corectă"
        ],
        corect: 2,
        timp: 45,
        explicatie: "Notițele, întrebările și practica ajută la consolidarea cunoștințelor."
    },
    {
        text: "Care este cea mai echilibrată alegere între short-form și long-form?",
        variante: [
            "Alegi conținut de calitate, cu intenție, păstrând timp pentru viața offline",
            "Urmărești numai videoclipuri lungi toată ziua",
            "Urmărești numai videoclipuri scurte",
            "Consideri orice videoclip lung superior"
        ],
        corect: 0,
        timp: 60,
        explicatie: "Calitatea, scopul și echilibrul contează mai mult decât durata singură."
    }
];

const element = id => document.getElementById(id);

let pozitie = 0;
let scor = 0;
let secunde = 0;
let cronometru = null;
let raspunsDat = false;
let shortCorecte = 0;
let longCorecte = 0;

function opresteCronometru() {
    clearInterval(cronometru);
    cronometru = null;
}

function actualizeazaTimp() {
    element("timp").textContent = "⏱ " + secunde + "s";

    element("timp").classList.toggle(
        "urgent", secunde <= 5
    );
}

function pornesteQuiz() {
    opresteCronometru();

    pozitie = 0;
    scor = 0;
    shortCorecte = 0;
    longCorecte = 0;

    element("intro").hidden = true;
    element("final").hidden = true;
    element("joc").hidden = false;

    afiseazaIntrebare();

    element("quiz").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function afiseazaIntrebare() {
    opresteCronometru();

    raspunsDat = false;

    const intrebare = intrebari[pozitie];

    element("categorie").textContent =
        pozitie < 10 ? "SHORT-FORM" : "LONG-FORM";

    element("numar").textContent =
        "Întrebarea " + (pozitie + 1) + " / 15";

    element("intrebare").textContent = intrebare.text;
    element("scor").textContent = "Scor: " + scor;
    element("mesaj").textContent = "";
    element("urmatoarea").hidden = true;

    element("bara").style.width =
        (pozitie / intrebari.length * 100) + "%";

    const zona = element("raspunsuri");
    zona.innerHTML = "";

    intrebare.variante.forEach(function (varianta, index) {
        const buton = document.createElement("button");

        buton.type = "button";
        buton.className = "answer";

        buton.textContent =
            String.fromCharCode(65 + index) + ". " + varianta;

        buton.addEventListener("click", function () {
            verifica(index);
        });

        zona.appendChild(buton);
    });

    secunde = intrebare.timp;
    actualizeazaTimp();

    cronometru = setInterval(function () {
        secunde = Math.max(0, secunde - 1);

        actualizeazaTimp();

        if (secunde === 0) {
            verifica(-1);
        }
    }, 1000);
}

function verifica(alegere) {
    if (raspunsDat) {
        return;
    }

    raspunsDat = true;
    opresteCronometru();

    const intrebare = intrebari[pozitie];
    const butoane = document.querySelectorAll(".answer");

    butoane.forEach(function (buton, index) {
        buton.disabled = true;

        if (index === intrebare.corect) {
            buton.classList.add("corect");
        }

        if (index === alegere && alegere !== intrebare.corect) {
            buton.classList.add("gresit");
        }
    });

    let mesaj;

    if (alegere === intrebare.corect) {
        scor += 10;

        if (pozitie < 10) {
            shortCorecte++;
        } else {
            longCorecte++;
        }

        mesaj = "🎉 Corect! +10 puncte. ";
    } else if (alegere === -1) {
        mesaj = "⏳ Timpul a expirat. ";
    } else {
        mesaj = "💡 Nu chiar. Continuă să înveți! ";
    }

    element("mesaj").textContent =
        mesaj + intrebare.explicatie;

    element("scor").textContent = "Scor: " + scor;

    element("bara").style.width =
        ((pozitie + 1) / intrebari.length * 100) + "%";

    element("urmatoarea").textContent =
        pozitie === intrebari.length - 1
        ? "Vezi rezultatul final →"
        : "Următoarea întrebare →";

    element("urmatoarea").hidden = false;
}

function urmatoareaIntrebare() {
    if (!raspunsDat) {
        return;
    }

    pozitie++;

    if (pozitie < intrebari.length) {
        afiseazaIntrebare();
    } else {
        afiseazaRezultat();
    }
}

function afiseazaRezultat() {
    opresteCronometru();

    element("joc").hidden = true;
    element("final").hidden = false;

    element("rezultat").textContent = scor + " / 150";

    let evaluare;

    if (scor >= 130) {
        evaluare = "🌟 Excelent! Ești un explorator digital!";
    } else if (scor >= 100) {
        evaluare = "🚀 Foarte bine! Ai înțeles ideile importante.";
    } else if (scor >= 70) {
        evaluare = "👏 Bun început! Continuă să înveți.";
    } else {
        evaluare = "🌱 Recitește teoria și încearcă din nou.";
    }

    element("evaluare").textContent = evaluare;

    element("categorii").textContent =
        "Short-form: " + shortCorecte + "/10 corecte | " +
        "Long-form: " + longCorecte + "/5 corecte";
}

element("start").addEventListener("click", pornesteQuiz);

element("urmatoarea").addEventListener(
    "click", urmatoareaIntrebare
);

element("restart").addEventListener("click", pornesteQuiz);

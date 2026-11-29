
// VAIHE 1: Haetaan tarvittavat HTML-elementit jQueryllä
const lomake = $("#Ostoslista");
const tuote = $("#tuote");
const lista = $("#ostoslista");
const virhe = $("#virhe");
const ostetut = $("#ostetutTuotteet");

// VAIHE 2: Käyttäjä syöttää tuotteen
lomake.on("submit", function(event) {
    event.preventDefault();

    const tuoteNimi = tuote.val().trim();
    console.log("Tuote: " + tuoteNimi);

    // VAIHE 3: Tarkistetaan tuotteen nimi
if (tuoteNimi.length < 2) {
    virhe.text("Tuotteen nimen on oltava vähintään 2 merkkiä pitkä.");
    tuote.css("border", "2px solid pink");
} else {
    virhe.text("");
    tuote.css("border", "");

      // VAIHE 4: Lisätään tuote ostoslistaan
const uusiTuote = $("<li>").text(tuoteNimi).hide();
lista.append(uusiTuote);
uusiTuote.fadeIn(500);
tuote.val("");

        // VAIHE 5: Luodaan Ostettu-painike
const ostettuPainike = $("<button>").text("Ostettu");
uusiTuote.append(ostettuPainike);

ostettuPainike.on("click", function() {
    ostetut.append(uusiTuote);
    ostettuPainike.remove();

    tallennaLista();
    tallennaOstetut();
});

     // VAIHE 6: Luodaan Poista-painike
const poistaPainike = $("<button>").text("Poista");
uusiTuote.append(poistaPainike);

poistaPainike.on("click", function() {
    uusiTuote.remove();

    tallennaLista();
    tallennaOstetut();
});

        // VAIHE 7: Tallennetaan ostoslista selaimeen
        tallennaLista();
    }
});

// VAIHE 8: Haetaan tallennetut tuotteet selaimesta
const tallennetutTuotteet =
    JSON.parse(localStorage.getItem("ostoslista")) || [];

tallennetutTuotteet.forEach(function(tuoteNimi) {

    const uusiTuote = $("<li>").text(tuoteNimi);
    lista.append(uusiTuote);

    const ostettuPainike = $("<button>").text("Ostettu");
    uusiTuote.append(ostettuPainike);

    ostettuPainike.on("click", function() {
        ostetut.append(uusiTuote);
        ostettuPainike.remove();

        tallennaLista();
        tallennaOstetut();
    });

    const poistaPainike = $("<button>").text("Poista");
    uusiTuote.append(poistaPainike);

    poistaPainike.on("click", function() {
        uusiTuote.remove();

        tallennaLista();
        tallennaOstetut();
    });
});

// VAIHE 9: Tallennetaan ostoslistan muutokset
function tallennaLista() {
    const tuotteet = [];

    lista.find("li").each(function() {
        tuotteet.push($(this).contents().first().text());
    });

    localStorage.setItem("ostoslista", JSON.stringify(tuotteet));
    paivitaLaskurit();
}
// VAIHE 10: Tallennetaan ostetut tuotteet
function tallennaOstetut() {
    const ostetutTuotteet = [];

    ostetut.find("li").each(function() {
        ostetutTuotteet.push($(this).contents().first().text());
    });

    localStorage.setItem("ostetutTuotteet", JSON.stringify(ostetutTuotteet));
    paivitaLaskurit();
}

// VAIHE 11: Haetaan tallennetut ostetut tuotteet
const tallennetutOstetut =
    JSON.parse(localStorage.getItem("ostetutTuotteet")) || [];

tallennetutOstetut.forEach(function(tuoteNimi) {

    const uusiTuote = $("<li>").text(tuoteNimi);
    ostetut.append(uusiTuote);

    const poistaPainike = $("<button>").text("Poista");
    uusiTuote.append(poistaPainike);

    poistaPainike.on("click", function() {
        uusiTuote.remove();
        tallennaOstetut();
    });
});
// VAIHE 12: Haetaan ostosehdotukset AJAXilla
$("#haeTuotteet").on("click", function() {

    $.ajax({
        url: "tuotteet.json",
        dataType: "json",
        method: "GET",

        success: function(data) {

            // Tyhjennetään aikaisemmat ehdotukset
            $("#ehdotukset").empty();

            // Käydään haetut tuotteet läpi
            $.each(data, function(index, tuoteNimi) {

                // Luodaan tuotteelle oma painike
                const ehdotus = $("<button>")
                    .text(tuoteNimi)
                    .addClass("btn btn-primary m-1");

                $("#ehdotukset").append(ehdotus);

                // Lisätään valittu tuote ostoslistalle
                ehdotus.on("click", function() {
                    tuote.val(tuoteNimi);
                    lomake.trigger("submit");
                });
            });
        },

        // Näytetään virheilmoitus, jos haku epäonnistuu
        error: function() {
            $("#ehdotukset").text("Ostosehdotusten hakeminen epäonnistui.");
        }
    });
});

// VAIHE 13: Päivitetään tuotteiden lukumäärät
function paivitaLaskurit() {
    const ostettavia = lista.find("li").length;
    const ostettuja = ostetut.find("li").length;

    $("#ostettaviaMaara").text(ostettavia);
    $("#ostettujaMaara").text(ostettuja);

    // Lasketaan tuotteiden kokonaismäärä
    const yhteensa = ostettavia + ostettuja;

    // Lasketaan ostettujen tuotteiden prosenttiosuus
    let prosentti = 0;

    if (yhteensa > 0) {
        prosentti = Math.round(ostettuja / yhteensa * 100);
    }

    // Päivitetään edistymispalkki jQueryllä
    $("#edistymisPalkki").css("width", prosentti + "%");
    $("#edistymisPalkki").text(prosentti + " %");
    $("#edistymisTeksti").text("Ostoksista tehty " + prosentti + " %");
}

// Päivitetään laskurit sivun avautuessa
paivitaLaskurit();
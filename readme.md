# Kauppalista mukana kun laput hukassa – Projekti 3

**Tekijä:** Nette Koskenniemi

## Projektisuunnitelma

Teen projektin yksilötyönä. Projektissa hyödynnän aikaisemmin tekemääni projektin 1 kauppalistasovellusta ja kehitän sitä eteenpäin ulkoisten JavaScript-kirjastojen avulla.

Tavoitteena on muuttaa aikaisemmin perinteisellä JavaScriptillä toteutettu DOM-skriptaus käyttämään jQuery-kirjastoa. Lisäksi käytän Bootstrap-kirjastoa sovelluksen ulkoasussa ja lisään sovellukseen uusia toimintoja. Pyrin tekemään projektia vaiheittain ja testaamaan toimintoja niiden lisäämisen jälkeen.

### Projektin idea

Kauppalista mukana kun laput hukassa on kodin ostoslistasovellus, jonka tarkoituksena on helpottaa arkea. Käyttäjä voi lisätä tarvitsemiaan tuotteita ostoslistalle ja merkitä ne ostetuiksi kaupassa käydessään.

Halusin kehittää aikaisemmasta projektistani monipuolisemman sovelluksen. Säilytin alkuperäisen pinkin ulkoasun ja leopardikuvioisen taustan, koska halusin pitää sovelluksen omannäköisenä.

Uusina ominaisuuksina sovellukseen lisättiin ostosehdotukset, animaatiot, tuotelaskurit ja edistymispalkki.

### Suunnitellut ja toteutetut toiminnot

- **Toiminto 1 – Tuotteen lisääminen:** Käyttäjä kirjoittaa tuotteen nimen tekstikenttään ja painaa Lisää tuote -painiketta.
- **Toiminto 2 – Tuotteen merkitseminen ostetuksi:** Kun käyttäjä on ostanut tuotteen, hän voi siirtää sen ostettujen tuotteiden listalle.
- **Toiminto 3 – Tuotteen poistaminen:** Tuotteita voi poistaa molemmilta listoilta.
- **Toiminto 4 – Tietojen tallentaminen:** Sovellus tallentaa tuotteet selaimen localStorageen, jolloin tiedot säilyvät sivun päivittämisen jälkeen.
- **Toiminto 5 – Virheilmoitus:** Tuotteen nimen täytyy olla vähintään kaksi merkkiä pitkä.
- **Toiminto 6 – Ostosehdotukset:** Käyttäjä voi hakea valmiita ostosehdotuksia AJAX-kutsulla JSON-tiedostosta.
- **Toiminto 7 – Animaatiot:** Uusi tuote ilmestyy ostoslistalle jQueryn fadeIn-animaation avulla.
- **Toiminto 8 – Tuotelaskurit:** Sovellus näyttää ostettavien ja ostettujen tuotteiden lukumäärät.
- **Toiminto 9 – Edistymispalkki:** Sovellus näyttää prosentteina, kuinka suuri osa ostoksista on tehty.

### Rautalankamalli / luonnos

Hyödynsin projektissa 1 tekemääni alkuperäistä rautalankamallia. Projektissa 3 säilytin sovelluksen perusrakenteen, mutta lisäsin siihen uusia toimintoja.

[Alkuperäinen suunnitelma ja rautalankamalli](https://github.com/Nette1906/projekti_1_DOM_Skriptaus/blob/main/projekti1/B2A3143F-1B35-4E0E-B156-7F3473E81829.png)

## Verkkolinkit

- **Julkaistu sovellus:** [Kauppalista mukana kun laput hukassa](https://nette1906.github.io/projekti_3/)
- **GitHub-repositorio:** [Projekti 3](https://github.com/Nette1906/projekti_3)
- **Projektin videoesittely:** [Katso projektin 3 videoesittely](https://drive.google.com/file/d/1RKTDaEqfynMBkwdHGDbGk6PY3bcGHTF9/view?usp=sharing)

## Tietoja sovelluksesta

Kauppalista mukana kun laput hukassa on verkkosovellus, joka auttaa käyttäjää pitämään kirjaa kodin ostoksista. Sovelluksen avulla käyttäjän ei tarvitse enää pitää mukana paperisia kauppalistoja.

Sovellus on jatkokehitetty aikaisemmasta projektistani. Projektin 3 suurin muutos on ulkoisten JavaScript-kirjastojen käyttäminen.

Ostosehdotusten avulla käyttäjän ei tarvitse kirjoittaa kaikkia tuotteita itse. Tuotelaskurit ja edistymispalkki helpottavat ostosten seuraamista. Sovellus tallentaa tuotteet käyttäjän omaan selaimeen.

## Teknologiat

- **HTML** – Sivun rakenne.
- **CSS** – Sovelluksen ulkoasu, värit ja asettelu.
- **JavaScript** – Sovelluksen toiminnallisuus ja laskutoimitukset.
- **jQuery 3.7.1** – DOM-skriptaus, tapahtumankuuntelijat, AJAX-kutsut ja animaatiot.
- **Bootstrap 5.3.3** – Painikkeet, tekstikentät, tuotelaskurit ja edistymispalkki.
- **AJAX** – Ostosehdotusten hakeminen ilman sivun uudelleenlataamista.
- **JSON** – Valmiiden ostosehdotusten tallentaminen erilliseen tiedostoon.
- **localStorage** – Ostettavien ja ostettujen tuotteiden tallentaminen selaimeen.
- **Visual Studio Code** – Koodin kirjoittaminen ja muokkaaminen.
- **Live Server** – Sovelluksen paikallinen testaaminen.
- **GitHub** – Ohjelmakoodin julkaiseminen.
- **GitHub Pages** – Verkkosovelluksen julkaisupalvelu.

## Ulkoisten kirjastojen käyttäminen

### jQuery

Projektissa käytetään jQuery-kirjastoa perinteisen JavaScriptin DOM-skriptauksen sijaan. jQueryn avulla koodia voidaan kirjoittaa lyhyemmin ja HTML-elementtien käsittely helpottuu.

Projektissa käytettyjä jQuery-komentoja ovat:

- `$()` – HTML-elementtien hakeminen ja luominen.
- `.on()` – Tapahtumankuuntelijoiden tekeminen.
- `.val()` – Tekstikentän arvon hakeminen ja muuttaminen.
- `.text()` – Elementin tekstin hakeminen ja muuttaminen.
- `.append()` – Elementin lisääminen tai siirtäminen.
- `.remove()` – Elementin poistaminen.
- `.css()` – Elementin ulkoasun muuttaminen.
- `.find()` – Elementin sisältämien muiden elementtien hakeminen.
- `.each()` – Elementtien läpikäyminen.
- `.hide()` – Elementin piilottaminen.
- `.fadeIn()` – Elementin näyttäminen animaation avulla.
- `$.ajax()` – Tietojen hakeminen JSON-tiedostosta.

### AJAX ja JSON

Sovelluksessa on Hae ostosehdotuksia -painike, jonka avulla haetaan valmiita tuotteita tuotteet.json-tiedostosta.

AJAX-kutsu toteutetaan jQueryn $.ajax()-toiminnolla. GET-metodilla haetaan tietoa JSON-tiedostosta ilman, että koko verkkosivua tarvitsee ladata uudelleen.

Kun haku onnistuu, sovellus luo tuotteille omat painikkeet. Käyttäjä voi lisätä ehdotetun tuotteen ostoslistalle painamalla tuotteen nimeä.

Jos haku epäonnistuu, sovellus näyttää käyttäjälle virheilmoituksen.

### Bootstrap

Bootstrap-kirjastoa käytetään sovelluksen käyttöliittymän toteuttamiseen. Hyödynsin Bootstrapin valmiita luokkia painikkeissa, tekstikentissä, tuotelaskureissa ja edistymispalkissa.

Oman CSS-tiedoston avulla säilytin sovelluksen alkuperäisen pinkin ulkoasun ja leopardikuvioisen taustan.

### Edistymispalkki

Edistymispalkki laskee, kuinka suuri osa ostoslistan tuotteista on ostettu. Prosenttiosuus lasketaan jakamalla ostettujen tuotteiden määrä kaikkien tuotteiden määrällä ja kertomalla tulos sadalla.

Palkki ja tuotelaskurit päivittyvät automaattisesti, kun käyttäjä lisää, poistaa tai merkitsee tuotteita ostetuiksi.

## Sovelluksen käyttö

1. Avaa kauppalistasovellus selaimessa.
2. Kirjoita ostettavan tuotteen nimi tekstikenttään.
3. Paina Lisää tuote -painiketta, jolloin tuote ilmestyy ostoslistalle.
4. Voit myös painaa Hae ostosehdotuksia -painiketta ja valita valmiin tuotteen.
5. Kun olet ostanut tuotteen, paina Ostettu-painiketta.
6. Tuote siirtyy ostettujen tuotteiden listalle.
7. Tuotelaskurit ja edistymispalkki päivittyvät automaattisesti.
8. Voit poistaa tuotteita molemmilta listoilta painamalla Poista-painiketta.
9. Sivun päivittämisen jälkeen tallennetut tuotteet näkyvät edelleen listalla samassa selaimessa.

## Sovelluksen käynnistäminen paikallisesti

1. Kloonaa tai lataa repositorio omalle tietokoneellesi.
2. Avaa projektikansio Visual Studio Codessa.
3. Asenna Live Server -laajennus, jos sitä ei ole vielä asennettu.
4. Avaa index.html-tiedosto Live Serverillä.
5. Sovellus avautuu selaimeen.

Paikallisessa testauksessa käytetään Live Serveriä, jotta AJAX-haku toimii oikein. Internet-yhteyttä tarvitaan ulkoisten kirjastojen lataamiseen.

## Projektin tiedostot

- **index.html** – Sovelluksen HTML-rakenne.
- **script.js** – JavaScript- ja jQuery-toiminnot.
- **styles.css** – Sovelluksen ulkoasu.
- **tuotteet.json** – Valmiit ostosehdotukset.
- **img/parempikuva.jpeg** – Sovelluksen leopardikuvioinen taustakuva.
- **README.md** – Projektin dokumentaatio ja raportti.

## Sovelluksen esittely

Sovelluksen ulkoasu ja toiminnallisuudet esitellään projektin videoesittelyssä. Videon avulla voi tutustua myös sovelluksen ohjelmakoodiin.

- [Avaa valmis sovellus](https://nette1906.github.io/projekti_3/)
- [Katso projektin videoesittely](https://drive.google.com/file/d/1RKTDaEqfynMBkwdHGDbGk6PY3bcGHTF9/view?usp=sharing)

## Sovelluksen testaaminen

Projektin aikana testasin sovellusta Live Serverin avulla. Testasin uusia toimintoja vaiheittain niiden lisäämisen jälkeen.

Projektin aikana AJAX-haussa ilmeni ongelma, jonka vuoksi ostosehdotukset eivät aluksi näkyneet. Ongelma saatiin korjattua testauksen aikana.

Toisessa vaiheessa tuotteet eivät enää ilmestyneet ostoslistalle. Tämä johtui siitä, että HTML-tiedostosta puuttuivat ostoslistojen ul-elementit. Virhe korjattiin lisäämällä puuttuvat elementit takaisin HTML-tiedostoon.

Testasin myös tuotelaskurien ja edistymispalkin näkymistä sovelluksessa.

## Tunnetut virheet / puutteet

Sovelluksessa ei tällä hetkellä ole toimintoa, jolla ostetun tuotteen voisi siirtää takaisin ostettavien tuotteiden listalle. Tämän toiminnon voisi lisätä tulevaisuudessa.

Ostosehdotukset haetaan paikallisesta JSON-tiedostosta eikä ulkoisesta rajapinnasta.

Sovellus tallentaa tiedot käyttäjän omaan selaimeen, joten ostoslistaa ei voi automaattisesti jakaa muiden käyttäjien tai eri laitteiden välillä.

## Oma arvio ja oppimisen reflektointi

Projektissa 3 pääsin hyödyntämään aikaisemmin oppimiani asioita ja jatkokehittämään jo olemassa olevaa sovellustani. Oli kiinnostavaa huomata, kuinka samoja toimintoja voidaan toteuttaa perinteisellä JavaScriptillä ja jQuery-kirjastolla.

jQueryn avulla monia toimintoja pystyy kirjoittamaan lyhyemmin kuin perinteisellä JavaScriptillä. Esimerkiksi HTML-elementtien hakeminen, painikkeiden luominen ja tapahtumankuuntelijoiden tekeminen onnistuvat jQueryn avulla.

AJAXin avulla sovellukseen saatiin haettua tietoa erillisestä JSON-tiedostosta ilman sivun päivittämistä. Bootstrapin avulla sovellukseen pystyi lisäämään uusia käyttöliittymän ominaisuuksia säilyttäen samalla oman ulkoasun.

Projektin aikana huomasin jälleen, kuinka tärkeää HTML- ja JavaScript-tiedostojen välinen yhteys on. Jo yhden rivin puuttuminen HTML-tiedostosta voi aiheuttaa sen, ettei JavaScript-koodi enää toimi halutulla tavalla.

Haastavaa projektissa oli uusien koodien sijoittaminen oikeisiin kohtiin ja virheiden selvittäminen. Projektia oli helpompi tehdä vaiheittain ja testata toimintoja aina muutosten jälkeen.

Jos jatkaisin sovelluksen kehittämistä, lisäisin mahdollisuuden siirtää ostettu tuote takaisin ostoslistalle. Lisäksi olisi hyödyllistä, jos kauppalistan voisi jakaa esimerkiksi perheenjäsenten kanssa.

## Lähteet ja kiitokset

Projektin pohjana käytetty aikaisempi oma projekti:

- [Projekti 1 – DOM-skriptaus](https://github.com/Nette1906/projekti_1_DOM_Skriptaus)

Käytettyjen teknologioiden dokumentaatio:

- jQuery. [Virallinen dokumentaatio](https://api.jquery.com/)
- jQuery. [AJAX-toiminto](https://api.jquery.com/jQuery.ajax/)
- Bootstrap. [Bootstrap 5.3 -dokumentaatio](https://getbootstrap.com/docs/5.3/)
- Bootstrap. [Edistymispalkki](https://getbootstrap.com/docs/5.3/components/progress/)
- MDN Web Docs. [localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

Kuvalähde:

- VistaCreate. [Leopardikuvioinen taustakuva](https://create.vista.com/fi/unlimited/stock-photos/635957224/stock-photo-watercolor-leopard-pattern-gold-hand-made-animal-skin-seamless/)

## Tekoälyn käyttö

**Käytetty tekoälytyökalu:** ChatGPT (OpenAI)

Hyödynsin projektissa ChatGPT:tä oppimisen ja ohjelmoinnin tukena. Projektin pohjana käytin aikaisemmin itse tekemääni kauppalistasovellusta, jota lähdin kehittämään eteenpäin tehtävänannon mukaisesti.

Käytin tekoälyä erityisesti jQueryn ja Bootstrapin toimintojen ymmärtämiseen sekä JavaScript-koodin muuttamiseen jQuery-muotoon. Sain tekoälyltä ohjeita ja valmiita koodiesimerkkejä AJAX-haun, ostosehdotusten, animaatioiden, tuotelaskurien ja edistymispalkin toteuttamiseen.

Tekoäly auttoi myös virheiden selvittämisessä ja siinä, mihin kohtiin olemassa olevaa koodia uudet toiminnot kannatti sijoittaa. Tein muutoksia vaiheittain Visual Studio Codessa ja testasin sovellusta selaimessa muutosten jälkeen.

Tekoälyn avulla pyrin ymmärtämään paremmin ulkoisten kirjastojen toimintaa ja niiden eroja perinteiseen JavaScriptiin verrattuna. Hyödynsin tekoälyä myös projektin dokumentoinnissa, julkaisemisen ohjeistuksessa ja videoesittelyn suunnittelussa.

*
## Lisenssi

Projektille on valittu MIT-lisenssi.

[Lisätietoa lisenssin lisäämisestä GitHub-projektiin](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-a-license-to-a-repository)
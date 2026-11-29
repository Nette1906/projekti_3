# Kauppalista mukana kun laput hukassa – Projekti 3

**Tekijä:** Nette Koskenniemi

## Projektisuunnitelma

Teen projektin yksilötyönä. Projektissa hyödynnän aikaisemmin tekemääni projektin 1 kauppalistasovellusta ja kehitän sitä eteenpäin ulkoisten JavaScript-kirjastojen avulla.

Tavoitteena on muuttaa aikaisemmin perinteisellä JavaScriptillä toteutettu DOM-skriptaus käyttämään jQuery-kirjastoa. Lisäksi hyödynnän Bootstrap-kirjastoa sovelluksen ulkoasussa ja lisään uusia toimintoja.

Pyrin tekemään projektia vaiheittain ja testaamaan uusia toimintoja niiden lisäämisen jälkeen.

### Projektin idea

Kauppalista mukana kun laput hukassa on kodin ostoslistasovellus, jonka tarkoituksena on helpottaa arkea. Käyttäjä voi lisätä tarvitsemiaan tuotteita ostoslistalle ja merkitä ne ostetuiksi kaupassa käydessään.

Projektissa 3 halusin kehittää aikaisempaa sovellustani monipuolisemmaksi ja käyttäjäystävällisemmäksi. Säilytin alkuperäisen pinkin ulkoasun ja leopardikuvioisen taustan.

Uusina ominaisuuksina sovellukseen lisättiin ostosehdotukset, animaatiot, tuotelaskurit ja edistymispalkki.

### Suunnitellut toiminnot

- **Toiminto 1 – Tuotteen lisääminen:** Käyttäjä kirjoittaa tuotteen nimen tekstikenttään ja painaa Lisää tuote -painiketta.
- **Toiminto 2 – Tuotteen merkitseminen ostetuksi:** Tuote siirtyy ostettujen tuotteiden listalle.
- **Toiminto 3 – Tuotteen poistaminen:** Käyttäjä voi poistaa tuotteita molemmilta listoilta.
- **Toiminto 4 – Tietojen tallentaminen:** Tuotteet tallennetaan selaimen localStorageen.
- **Toiminto 5 – Virheilmoitus:** Tuotteen nimen pitää olla vähintään kaksi merkkiä pitkä.
- **Toiminto 6 – Ostosehdotukset:** Käyttäjä voi hakea valmiita ostosehdotuksia AJAX-kutsulla JSON-tiedostosta.
- **Toiminto 7 – Animaatiot:** Uusi tuote ilmestyy ostoslistalle jQueryn fadeIn-animaation avulla.
- **Toiminto 8 – Tuotelaskurit:** Sovellus näyttää ostettavien ja ostettujen tuotteiden lukumäärät.
- **Toiminto 9 – Edistymispalkki:** Sovellus näyttää prosentteina, kuinka suuri osa ostoksista on tehty.

### Rautalankamalli / luonnos

Hyödynsin projektissa 1 tekemääni alkuperäistä rautalankamallia. Projektissa 3 säilytin sovelluksen perusrakenteen, mutta lisäsin siihen uusia toimintoja.

[Alkuperäinen suunnitelma](https://github.com/Nette1906/projekti_1_DOM_Skriptaus/blob/main/projekti1/B2A3143F-1B35-4E0E-B156-7F3473E81829.png)

## Verkkolinkit

- **Julkaistu sovellus:** [Lisää tähän projektin 3 julkaistun sovelluksen osoite]
- **GitHub-repositorio:** [Projekti 3](https://github.com/Nette1906/projekti_3)
- **Projektin videoesittely:** [Lisää tähän uuden videoesittelyn linkki]

## Tietoja sovelluksesta

Kauppalista mukana kun laput hukassa on verkkosovellus, jonka avulla käyttäjä voi pitää kirjaa kodin ostoksista. Sovelluksen avulla ei tarvitse pitää mukana paperisia kauppalistoja.

Sovellus on jatkokehitetty aikaisemmasta projektistani. Projektin 3 suurin muutos on ulkoisten kirjastojen käyttäminen perinteisen JavaScriptin rinnalla.

Ostosehdotusten avulla käyttäjän ei tarvitse kirjoittaa kaikkia tuotteita itse. Tuotelaskurit ja edistymispalkki helpottavat ostosten seuraamista.

Sovellus tallentaa tuotteet paikallisesti käyttäjän selaimeen.

## Teknologiat

- **HTML** – Sivun rakenne.
- **CSS** – Sovelluksen oma ulkoasu, värit ja taustakuva.
- **JavaScript** – Sovelluksen toiminnallisuus ja laskutoimitukset.
- **jQuery 3.7.1** – DOM-skriptaus, tapahtumankuuntelijat, AJAX-kutsut ja animaatiot.
- **Bootstrap 5.3.3** – Painikkeet, syöttökentät, tuotelaskurit ja edistymispalkki.
- **AJAX** – Ostosehdotusten hakeminen ilman sivun uudelleenlataamista.
- **JSON** – Ostosehdotusten tallentaminen erilliseen tiedostoon.
- **localStorage** – Ostettavien ja ostettujen tuotteiden tallentaminen selaimeen.
- **Visual Studio Code** – Koodin kirjoittaminen.
- **Live Server** – Sovelluksen paikallinen testaaminen.
- **GitHub** – Ohjelmakoodin julkaiseminen ja versionhallinta.

## Ulkoisten kirjastojen käyttäminen

### jQuery

Projektissa käytetään jQuery-kirjastoa perinteisen JavaScriptin DOM-skriptauksen sijaan.

Käyttämiäni jQuery-komentoja ovat esimerkiksi:

- `$()` – HTML-elementtien hakeminen ja luominen.
- `.on()` – Tapahtumankuuntelijoiden tekeminen.
- `.val()` – Syöttökentän arvon hakeminen ja muuttaminen.
- `.text()` – Elementin tekstin muuttaminen.
- `.append()` – Elementin lisääminen tai siirtäminen.
- `.remove()` – Elementin poistaminen.
- `.css()` – Elementin ulkoasun muuttaminen.
- `.each()` – Elementtien läpikäyminen.
- `.fadeIn()` – Elementin tuominen näkyviin animaation avulla.
- `$.ajax()` – Tietojen hakeminen JSON-tiedostosta.

### AJAX

Sovelluksessa on Hae ostosehdotuksia -painike, jonka avulla haetaan tuotteita tuotteet.json-tiedostosta.

AJAX-kutsu toteutetaan jQueryn $.ajax()-toiminnolla. Kun haku onnistuu, sovellus luo tuotteille omat painikkeet. Käyttäjä voi lisätä ehdotetun tuotteen ostoslistalle painamalla tuotteen nimeä.

Jos haku epäonnistuu, sovellus näyttää virheilmoituksen.

### Bootstrap

Bootstrap-kirjastoa käytetään sovelluksen ulkoasun ja käyttöliittymän toteuttamiseen. Hyödynnän Bootstrapin valmiita luokkia painikkeissa, syöttökentissä, tuotelaskureissa ja edistymispalkissa.

Oman CSS-tiedoston avulla säilytin sovelluksen alkuperäisen pinkin ulkoasun.

## Sovelluksen käyttö

1. Avaa kauppalistasovellus selaimessa.
2. Kirjoita ostettavan tuotteen nimi tekstikenttään.
3. Paina Lisää tuote -painiketta.
4. Voit myös painaa Hae ostosehdotuksia -painiketta ja valita valmiin tuotteen.
5. Kun olet ostanut tuotteen, paina Ostettu-painiketta.
6. Tuote siirtyy ostettujen tuotteiden listalle.
7. Tuotelaskurit ja edistymispalkki päivittyvät automaattisesti.
8. Voit poistaa tuotteita painamalla Poista-painiketta.
9. Sivun päivittämisen jälkeen tallennetut tuotteet näkyvät edelleen listalla samassa selaimessa.

## Sovelluksen käynnistäminen paikallisesti

1. Kloonaa tai lataa repositorio omalle koneellesi.
2. Avaa projektikansio Visual Studio Codessa.
3. Asenna Live Server -laajennus, jos sitä ei ole vielä asennettu.
4. Avaa index.html-tiedosto Live Serverillä.
5. Sovellus avautuu selaimeen.

Live Serveriä tarvitaan paikallisessa testauksessa, jotta AJAX-haku toimii oikein. Internet-yhteyttä tarvitaan ulkoisten kirjastojen lataamiseen.

## Projektin tiedostot

- index.html – Sovelluksen HTML-rakenne.
- script.js – JavaScript- ja jQuery-toiminnot.
- styles.css – Sovelluksen ulkoasu.
- tuotteet.json – Valmiit ostosehdotukset.
- img – Sovelluksessa käytettävät kuvat.
- README.md – Projektin dokumentaatio.

## Kuvakaappaukset

[Lisää tähän kuvakaappaus projektin 3 valmiista sovelluksesta.]

## Sovelluksen testaaminen

Projektin aikana testasin sovellusta Live Serverin avulla. Testasin tuotteiden lisäämistä, ostosehdotusten hakemista, tuotelaskureita ja edistymispalkin näkymistä.

Projektin aikana AJAX-haussa ilmeni ongelma, jonka vuoksi ostosehdotukset eivät aluksi näkyneet. Ongelma saatiin korjattua.

Myös HTML-tiedostosta puuttui yhdessä vaiheessa ostoslistojen ul-elementit, minkä vuoksi lisätyt tuotteet eivät näkyneet sovelluksessa. Virhe korjattiin palauttamalla puuttuvat elementit HTML-tiedostoon.

Ennen lopullista palautusta tarkistan vielä kaikkien toimintojen toimivuuden julkaistussa sovelluksessa.

## Tunnetut virheet / puutteet

Sovelluksessa ei tällä hetkellä ole toimintoa, jolla ostetun tuotteen voisi siirtää takaisin ostettavien tuotteiden listalle. Tämän voisi lisätä tulevaisuudessa.

Ostosehdotukset haetaan paikallisesta JSON-tiedostosta eikä ulkoisesta rajapinnasta.

Sovellus tallentaa tiedot käyttäjän omaan selaimeen, joten ostoslistaa ei voi automaattisesti jakaa eri laitteiden tai käyttäjien välillä.

## Oma arvio ja oppimisen reflektointi

Projektissa 3 pääsin hyödyntämään aikaisemmin oppimiani asioita ja kehittämään jo olemassa olevaa sovellustani. Oli kiinnostavaa huomata, kuinka samoja toimintoja voidaan toteuttaa perinteisellä JavaScriptillä ja jQuery-kirjastolla.

Opin, että jQueryn avulla monia DOM-skriptauksen toimintoja voidaan kirjoittaa lyhyemmin. Esimerkiksi HTML-elementtien hakeminen, painikkeiden luominen ja tapahtumankuuntelijoiden tekeminen onnistuvat jQueryn avulla.

AJAX oli uusi ja haastava osa projektia. Sen avulla sovellukseen saatiin haettua tietoa erillisestä JSON-tiedostosta ilman sivun päivittämistä.

Projektin aikana huomasin jälleen, kuinka tärkeää HTML- ja JavaScript-tiedostojen välinen yhteys on. Jos HTML-tiedostosta puuttuu jokin elementti tai sen nimi on väärä, JavaScriptin toiminto ei välttämättä toimi.

Bootstrapin avulla pystyin lisäämään sovellukseen uusia käyttöliittymän ominaisuuksia säilyttäen samalla oman ulkoasuni.

Jos jatkaisin sovelluksen kehittämistä, lisäisin mahdollisuuden siirtää ostettu tuote takaisin ostoslistalle ja jakaa kauppalista muiden käyttäjien kanssa.

## Lähteet ja kiitokset

- [Oma aikaisempi projekti 1 – DOM-skriptaus](https://github.com/Nette1906/projekti_1_DOM_Skriptaus)
- [jQuery – Virallinen dokumentaatio](https://api.jquery.com/)
- [jQuery – AJAX](https://api.jquery.com/jQuery.ajax/)
- [Bootstrap – Virallinen dokumentaatio](https://getbootstrap.com/docs/5.3/)
- [Bootstrap – Edistymispalkki](https://getbootstrap.com/docs/5.3/components/progress/)
- [MDN Web Docs – localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [Taustakuvan lähde – VistaCreate](https://create.vista.com/fi/unlimited/stock-photos/635957224/stock-photo-watercolor-leopard-pattern-gold-hand-made-animal-skin-seamless/)

## Tekoälyn käyttö

**Käytetty tekoälytyökalu:** ChatGPT (OpenAI)

Hyödynsin projektissa tekoälyä aikaisemmin tekemäni kauppalistasovelluksen jatkokehittämisessä.

ChatGPT antoi vaiheittaisia ohjeita ja kopioitavia koodiesimerkkejä seuraaviin toimintoihin:

- Perinteisen JavaScript-koodin muuttaminen jQuery-muotoon.
- Bootstrap-kirjaston lisääminen HTML-tiedostoon.
- AJAX-kutsun ja JSON-tiedoston toteuttaminen.
- Ostosehdotusten lisääminen.
- Animaatioiden toteuttaminen.
- Tuotelaskurien ja edistymispalkin toteuttaminen.
- HTML-, CSS- ja JavaScript-koodin muokkaaminen.
- Virheiden etsiminen ja korjaaminen.
- README-tiedoston laatiminen.

Tekoälyä käytettiin, koska tarvitsin apua uusien kirjastojen toimintojen ymmärtämisessä, koodin sijoittamisessa oikeisiin kohtiin ja virhetilanteiden selvittämisessä.

Projektin pohjana oli aikaisemmin tekemäni oma kauppalistasovellus. Lisäsin tekoälyn ehdottamia koodimuutoksia vaiheittain Visual Studio Codessa ja testasin sovellusta selaimessa.

## Lisenssi

Tämä projekti on lisensoitu MIT-lisenssillä.

[Lisätietoa GitHub-projektin lisensseistä](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-a-license-to-a-repository)
# Spitscarrière — alpha 0.1

Een zelfstandige, offline voetbalcarrièresimulator, met eigen code en graphics. Werknaam; niet verbonden aan New Star Games of de clubs.

## Speel de proefversie
Open `app/src/main/assets/index.html` in een moderne browser met JavaScript ingeschakeld. Als lokaal openen niet werkt, serveer de map via `python -m http.server 8000` en open `http://localhost:8000`. Er zijn geen externe assets of internetrequests. Opgeslagen voortgang gebruikt localStorage; gedrag van file:// kan per browser verschillen.

## APK bouwen
1. Maak een nieuwe, bij voorkeur private GitHub-repository, bijvoorbeeld `SpitsCarriere`.
2. Pak de project-ZIP uit en commit alle bestanden in de projectroot, inclusief `.github/workflows/android.yml`. De map met `settings.gradle` moet de repository-root zijn.
3. Open GitHub Actions → Build Android APK → Run workflow (of push naar main/master).
4. Open de geslaagde run → Artifacts → SpitsCarriere-debug-apk. Pak de artifact-ZIP uit en installeer `app-debug.apk` op Android.

Lokaal: Android Studio/SDK 35, JDK 17 en Gradle 8.9; voer `gradle assembleDebug` uit. Het debugbestand staat dan in `app/build/outputs/apk/debug/`. Een debug-APK is niet bedoeld als productie-release. Een release vereist eigen signing-key en distributiecontrole.

## In deze alpha
- 38 echte clubnamen (Eredivisie en Eerste Divisie 2026/27). Clubratings, salaris en de spelersprofielen zijn fictieve balanswaarden.
- Start op 16 bij een kleinere club, 3 eerste aanbiedingen, concurrentie via een gesimuleerde concurrerende spitsrating, speeltijd en trainervertrouwen.
- Positie ST, weinig highlights afhankelijk van clubsterkte, tegenstander, niveau en minuten. Geen handmatige loopacties. Doelpunten en assists uitsluitend via eigen highlights.
- Sleep de bal achteruit om richting/kracht te kiezen en tik op het contactpunt; bewegend contactdoel voor bepaalde situaties, 2.5D-baltraject, eenvoudige verdedigers- en keepersbotsingen, maximaal één directe rebound.
- Automatische training, leeftijdsontwikkeling, skills 0–100, statistieken, jaarsalaris op basis van gespeelde speelronden, eenvoudige transfers en automatische standen.
- Doorlopende seizoenen, eenvoudige directe promotie/degradatie (2 clubs per divisie, Jong-teams uitgesloten van promotie), vrijwillig pensioen, lokale save.

## Nog niet af / niet geverifieerd
- Geen gecompileerde APK: in de ontwikkelomgeving ontbreekt de Android SDK/Gradle. Workflow en WebView-wrapper zijn voorbereid, maar niet op een echt Android-apparaat getest.
- De tests draaiden in Chromium met een nagebootste localStorage, niet op Android. Getest: naam, eerste contract, 38 clubs, 34/38 ronden, pointerbesturing, matchafronding, serialisatie/terugladen, volledige seizoenstand, leeftijd en 18/20 divisie-indeling na nieuw seizoen.
- Voorzet/kopbal en rebound zijn eenvoudige varianten van dezelfde 2D-mechaniek. De keeper gebruikt een reactieradius, geen volledig geanimeerde AI. xG/xA en overige statistieken zijn benaderingen.
- Geen volledige selecties van NPC-spelers, topscorerslijst van de hele competitie, KNVB-beker, nacompetitie, periodetitels, wintertransfers, interlands, blessures, uitgebreide lifestyle, aandelen of clubbeheer. Geen officiële clublogo's, tenues of muziek.
- Groei, veroudering, schieten en transfers vereisen verdere balans- en gebruikerstests. Geen officiële licentieclaim; controleer rechten op clubnamen voordat je publiek distribueert.

## Bronnen clubnamen
- https://eredivisie.nl/competitie/clubs/
- https://keukenkampioendivisie.nl/teams
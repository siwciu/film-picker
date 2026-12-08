# FilmPicker · GRKit

Lekka aplikacja webowa/PWA pomagająca dobrać jeden z 36 filmlooków GRKit v1.7.3 do tematu zdjęcia, światła, pogody i pożądanego nastroju. Działa bez serwera aplikacyjnego; cały ranking liczy się lokalnie w przeglądarce.

## Wygląd i obsługa

Interfejs wzoruje się na aplikacjach iOS i jest zawsze ciemny, niezależnie od ustawień telefonu. Na dole jest pasek kart:

| Karta | Co zawiera |
|---|---|
| **Dobierz** | Ankieta: cztery pytania jako listy z ikonami. Dotknięcie odpowiedzi od razu przechodzi dalej, „‹ Wstecz” i „Od nowa” są w pasku u góry. |
| **Sceny** | 20 gotowych klimatów — dotknięcie sceny od razu pokazuje wynik. |
| **Katalog** | Wszystkie 36 filmlooków z opisem i małą próbką kolorów. |
| **Więcej** | Język (polski / angielski), sprawdzanie nowych filmlooków, wersja aplikacji i linki do GRKit. |

Wersja aplikacji jest widoczna w nagłówku obok nazwy.

## Nowe filmlooki

Przy otwarciu aplikacja sprawdza dostępność nowych filmlooków (maksymalnie raz na dobę); można też uruchomić sprawdzanie w karcie **Więcej**. Porównywane są stabilne identyfikatory efektów w najnowszym wydaniu GRKit, więc sama zmiana numeru wersji nie jest zgłaszana jako nowość. Sprawdzanie wymaga połączenia z internetem.

## Uruchomienie lokalne

Otwórz folder przez lokalny serwer HTTP, np.:

```powershell
python -m http.server 8000
```

Następnie otwórz `http://localhost:8000`. Service worker i instalacja PWA wymagają bezpiecznego kontekstu: HTTPS albo `localhost`.

## Publikacja na GitHub Pages

1. Wypchnij pliki projektu do repozytorium GitHub.
2. W ustawieniach repozytorium otwórz **Pages** i wybierz publikację z gałęzi oraz katalogu zawierającego `index.html`.
3. Otwórz adres HTTPS na iPhonie w Safari, wybierz **Udostępnij → Do ekranu początkowego**.
4. Uruchom aplikację raz online; potem katalog i ankieta są dostępne także offline.

Wszystkie odwołania do zasobów są względne, więc aplikacja działa również pod ścieżką repozytorium GitHub Pages.
Ikona PWA korzysta z `icon.png`.

## Katalog i rekomendacje

Katalog w `films.js` jest przypięty do GRKit v1.7.3 i zawiera 28 profili kolorowych oraz 8 czarno-białych, każdy z opisem i informacją, do czego najlepiej się nadaje.

Ankieta ma cztery niezależne pytania: kolor czy cz-b, temat kadru, światło (pora dnia i pogoda w jednym pytaniu) oraz oczekiwany efekt (opcje zależą od wyboru kolor / cz-b). Każdy film ma w `films.js` ocenę dopasowania 0–3 dla każdej odpowiedzi; ranking to ich ważona suma, a przy remisie wygrywa film bardziej wyspecjalizowany. Wynik zawsze zawiera trzy propozycje.

Karta **Sceny** zawiera 20 opisanych słownie klimatów (np. „Norweski las we mgle”) — kliknięcie sceny od razu daje trzy filmlooki, a „Doprecyzuj w ankiecie” przenosi jej odpowiedzi do ankiety.

Najlepszy film jest pokazany jako karta z paskiem próbek kolorów (cień, zieleń, skóra, niebo, światło) i paskami „Dlaczego ten film?”, które pokazują, ile punktów dała każda odpowiedź. Dwie alternatywy rozwijają te same szczegóły po dotknięciu. Próbki to wzorcowe kolory przepuszczone przez tablice podglądu GRKit — liczy je `tools/tones.py` (opis użycia w nagłówku skryptu), wynik trafia do pola `tones` w `films.js`.

Zbalansowanie drzewa (czy każdy film da się wylosować i czy żaden nie dominuje) sprawdza `tools/balance.html` — otwórz go przez lokalny serwer po każdej zmianie ocen.

Filmlooki są dopasowaniami symulacji LUT, nie dokładnymi odpowiednikami filmów. Od GRKit v1.7 aparat może dodać ziarno i halację filmu (opcja „Follow Film”) — to ustawienia aparatu, nie część samego filmlooka. [Oficjalne informacje GRKit](https://github.com/ahonn/grkit/blob/v1.7.3/effects/NOTICE.md).

---

## English

FilmPicker is a lightweight web app/PWA that helps you choose one of 36 GRKit v1.7.3 film looks based on your subject, lighting, weather, and desired mood. It runs without an application server; recommendations are ranked locally in your browser.

### Look and navigation

The interface follows iOS app conventions and is always dark, whatever the phone setting. A tab bar sits at the bottom:

| Tab | What it holds |
|---|---|
| **Pick** | The questionnaire: four questions as lists with icons. Tapping an answer moves on at once; “‹ Back” and “Start over” are in the top bar. |
| **Scenes** | 20 ready-made moods — tapping a scene shows the result straight away. |
| **Catalog** | All 36 film looks with a description and a small colour sample. |
| **More** | Language (Polish / English, saved in the browser), the new-look check, the app version and GRKit links. |

The app version is shown in the header next to the name.

### New film looks

On launch, the app checks for new film looks at most once every 24 hours. You can also start a check in the **More** tab. It compares stable effect IDs in the latest GRKit release, so a version-number change alone is not reported as a new look. An internet connection is required.

### Run locally

Serve the project folder over HTTP, for example:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`. The service worker and PWA installation require a secure context: HTTPS or `localhost`.

### Publish on GitHub Pages

1. Push the project files to a GitHub repository.
2. In the repository settings, open **Pages** and select the branch and folder containing `index.html`.
3. Open the HTTPS site in Safari on your iPhone and choose **Share → Add to Home Screen**.
4. Open the app online once; the catalog and questionnaire will then also be available offline.

All asset paths are relative, so the app also works from a GitHub Pages repository path. The PWA icon uses `icon.png`.

### Catalog and recommendations

The catalog in `films.js` is based on GRKit v1.7.3 and contains 28 color profiles and 8 black-and-white profiles, each with a description and what it is best for.

The questionnaire asks four independent questions: color or black and white, subject, light (time of day and weather combined), and the desired look (options depend on the color / B&W choice). Every film has a 0–3 fit score for each answer in `films.js`; the ranking is their weighted sum, and ties go to the more specialized film. The result always contains three suggestions.

The **Scenes** tab holds 20 verbally described moods (e.g. “Norwegian forest in fog”) — tapping a scene gives three film looks at once, and “Refine in the questions” carries its answers over to the questionnaire.

The best match is shown as a card with a strip of colour samples (shadow, foliage, skin, sky, highlight) and “Why this film?” bars showing how many points each answer earned. The two alternatives expand to the same details when tapped. The samples are reference colours run through the GRKit preview tables — `tools/tones.py` computes them (usage in the script header) and the result goes into the `tones` field in `films.js`.

`tools/balance.html` checks the decision tree's balance (every film reachable, none dominating) — open it via the local server after changing the scores.

Film looks are LUT-simulation matches, not exact film equivalents. Since GRKit v1.7 the camera can add the film's grain and halation (the “Follow Film” option) — a camera setting, not part of the film look itself. See the [official GRKit information](https://github.com/ahonn/grkit/blob/v1.7.3/effects/NOTICE.md).

# FilmPicker · GRKit — notatki dla Claude

Źródło: https://github.com/siwciu/film-picker (gałąź `main`). Projekt użytkownika; użytkownik pisze po polsku.

## Co to jest
Statyczna aplikacja webowa / PWA (bez frameworka, bez builda, bez zależności npm), która przez
4-pytaniową ankietę dobiera 3 z **36 filmlooków GRKit v1.7.3** (28 kolorowych + 8 cz-b).
GRKit (ahonn, https://grkit.app/) to projekt efektów/LUT dla aparatów RICOH GR — FilmPicker tylko
podpowiada, który efekt wybrać; nie przetwarza zdjęć. Hostowana na GitHub Pages, instalowana
na iPhonie („Do ekranu początkowego”). Domyślny język UI: polski, z przełącznikiem PL/EN.

## Pliki
| Plik | Rola |
|---|---|
| `index.html` | Szkielet w stylu iOS + cały CSS (inline `<style>`): pasek nawigacji (`#nav-back`, tytuł z `#app-version`, `#nav-trailing`, `#progress`), jeden kontener `#view`, pasek kart `.tabbar` (Dobierz/Sceny/Katalog/Więcej). Ciemne kolory systemowe Apple — **zawsze tryb ciemny** (wymóg użytkownika, od v3.1; bez `prefers-color-scheme`), akcent `#ff9f0a`, max 600px. Ładuje `films.js?v=N` i `app.js?v=N` z `defer`. |
| `films.js` | **Dane i silnik**: `FILMS`, `QUESTIONS`, `WEIGHTS`, funkcje `visibleOptions`, `eligibleFilms`, `scoreFilm`, `filmBreadth`, `rankFilms(answers)` (globalne, czyste — używa ich też `tools/balance.html`). |
| `app.js` | IIFE z UI: i18n, `activeTab` + `render()` (ankieta, sceny, wyniki, katalog, Więcej), wiersze list `makeRow`/`makeGroup`, ikony SVG `OPTION_ICONS`, karta wyniku z `makeToneStrip`/`makeWhyBars`, sprawdzanie nowości GRKit, rejestracja SW. |
| `sw.js` | Service worker: network-first z fallbackiem do cache (`CACHE_NAME = "filmpicker-vN"`). |
| `tools/balance.html` | Test balansu drzewa (nie jest częścią aplikacji ani cache SW). |
| `tools/tones.py` | Liczy `tones` filmów z tablic podglądu GRKit (`effects/gr3-2.21/preview/*.lut` z paczki `GRKit-<wersja>-site.tar.gz`). |
| `manifest.json`, `icon.png`, `README.md` | PWA, ikona, opis PL/EN. |

## Model danych (`films.js`)
Film: `{ id, grkitId, name, kind: "color"|"bw", tones:[5×"#rrggbb"], desc:{pl,en}, bestFor:{pl,en}, fit:{subject, light, look} }`.
`tones` = próbki cień, zieleń, skóra, niebo, światło po efekcie (tablica LUT 33³ z wejściem liniowym i sRGB jako shaperem,
jak `web/src/preview/lut.ts` w GRKit). Same krzywe z `effect.json` nie wystarczą: dla szarości wychodzą prawie neutralne.
Przy nowym filmie przelicz `tools/tones.py`, nie wpisuj ręcznie.
`fit.<oś>.<odpowiedź>` = dopasowanie 0–3 (brak klucza = 0). `grkitId` = stabilne ID efektu w repo GRKit
(z nich powstaje `KNOWN_FILMLOOK_IDS` w `app.js`).

Pytania (`QUESTIONS`, etykiety `{pl,en}`, opcje z `icon`, `label`, `note`):
1. `kind` — color / bw / any → tylko filtruje pulę.
2. `subject` — portrait, street, everyday, landscape, nature, architecture.
3. `light` — sun, golden, overcast, moody (mgła/deszcz), blue (zmierzch), night (miasto nocą), indoor.
   Pogoda + pora dnia + charakter światła połączone celowo, żeby pytania się nie dublowały.
   `indoor` ma `hideIf: { subject: ["landscape"] }`.
4. `look` — opcje zależne od `kind` (pole `kinds`):
   kolor: natural, warm, vivid, cool, soft, cinematic; cz-b: soft, classic, clean, cinematic, dramatic;
   any: natural, warm, vivid, soft, cinematic, dramatic. Filmy kolorowe mają też oceny `dramatic`
   (używane w trybie any), cz-b mają `natural` itd.

`SCENES` (od v2.2, 20 szt.): `{ id, icon, title:{pl,en}, desc:{pl,en}, answers:{kind,subject,light,look} }` — gotowy zestaw
odpowiedzi do `rankFilms` (silnik bez zmian); odpowiedzi muszą być prawidłowymi opcjami `QUESTIONS` (`kinds`, `hideIf`),
waliduje to `tools/balance.html`. UI (od v3.0): karta „Sceny” w pasku kart; kliknięcie sceny → wyniki w tej karcie
(`activeScene`, wstecz „‹ Sceny”), „Doprecyzuj w ankiecie” → karta Dobierz od kroku 1 z zaznaczonymi odpowiedziami sceny.
Przejście do karty Dobierz przy aktywnej scenie czyści odpowiedzi.
`scoreBreakdown(film, answers)` → `[{key,value,points}]` malejąco (bez zer); `makeWhyBars()` rysuje je w karcie wyniku
jako paski „Dlaczego ten film?” (punkty / `WEIGHTS[oś] × 3`).

Ranking: `score = Σ WEIGHTS[oś] × fit[oś][odpowiedź]`, `WEIGHTS = {subject 3, light 3, look 4}`.
Remis → mniejszy `filmBreadth` (suma wszystkich ocen, czyli bardziej wyspecjalizowany film) → kolejność w `FILMS`.
`app.js` `pruneAnswers()` usuwa późniejsze odpowiedzi, które po zmianie wcześniejszej stały się niedostępne.
Podpis „Teraz prowadzą” pod listą odpowiedzi pokazuje tylko filmy z wynikiem > 0; wynik końcowy zawsze top 3
(#1 jako karta z paskiem tonów, #2 i #3 jako rozwijane wiersze).

## Balans — zasady projektu (wymóg użytkownika)
- Każdy film musi być #1 dla co najmniej jednej ścieżki w swoim trybie (color/bw).
- Żaden film nie może trafiać do top 3 w prawie każdej rekomendacji (limit w teście: 2,2× „sprawiedliwego” udziału).
- Pytania nie mogą się dublować (jedna oś = jedna informacja).
- **Po każdej zmianie `fit`/`WEIGHTS`/opcji otwórz `http://localhost:8000/tools/balance.html`**
  (wynik też w `window.balanceResults`; sekcja „Sceny”: walidacja + top 3 każdej sceny + ostrzeżenie, gdy film jest
  w top 3 >50% scen; sekcja „Dane”: klucze `fit` istnieją w `QUESTIONS`, oceny 0–3, unikalne `id`/`grkitId`,
  teksty PL+EN, `tones` = 5×`#rrggbb`, dla cz-b szare). Stan 2026-12-08 (28 kolorowych): brak problemów; kolor 246 ścieżek,
  top3 od 4,5% (Kodachrome) do 15,9% (Vision3 500T); cz-b 205 ścieżek, 31–45%; max udział sceny: Instax 4/20.

## i18n
- Teksty UI: `copy.pl` / `copy.en` w `app.js`, `t(key, ...args)`; dane z `films.js` przez `loc({pl,en})`.
- Etykiety kart w `index.html` ustawia `applyLanguage()`; resztę widoków rysuje JS. Język zmienia się w karcie Więcej.
- Język w `localStorage["film-picker-language"]`. **Każdy nowy tekst w obu językach.**

## Sprawdzanie nowych filmlooków
Przy starcie (max raz/24h, cache w `localStorage`) lub przyciskiem: GitHub API
`repos/ahonn/GRKit/releases/latest` → `git/trees/{tag}?recursive=1` → `effects/<id>/effect.json`,
porównanie z `grkitId` filmów. Nowości = link do https://grkit.app/install/#effects-label.

## Konwencje / przy zmianach
- **Wersja aplikacji** (wymóg użytkownika): widoczna obok nazwy w nagłówku, `<span id="app-version">vX.Y</span>`
  w `index.html`. Przy każdej modyfikacji aplikacji podbij ją: drobna zmiana/poprawka → +0.1
  (2.0 → 2.1), duża przebudowa → nowa wersja główna (→ 3.0). Historia: 2.0 = nowa ankieta (commit 27b6e9a); 2.1 = automatyczne odświeżanie PWA; 2.2 = tryb Sceny + „Dlaczego ten film?”; 2.3 = `fitValue()` — brak osi w `fit` liczony jako 0; 2.4 = 6 filmlooków GRKit v1.7.3 (Portra 160/800/800 +1, Vision3 50D/200T, Verita 200D) + 6 scen; 2.5 = porządki w kodzie (helpery `makeButton`/`makeSection`, liczby filmów z `FILMS`) + walidacja danych w `tools/balance.html`; 2.6 = tłumaczona etykieta rodzaju w katalogu (Kolor/Cz-b, Colour/B&W); 3.0 = wygląd w stylu iOS (pasek kart, listy grupowane, ikony SVG, jasny/ciemny) + karta wyniku z paskiem tonów GRKit i paskami „Dlaczego”; 3.1 = zawsze tryb ciemny (także manifest i pasek statusu).
- Ścieżki względne (`./…`) — wymagane dla GitHub Pages.
- **Po zmianie plików podbij wersję**: `CACHE_NAME` w `sw.js` i `?v=N` przy `films.js` i `app.js`
  w `index.html` **oraz** w `APP_ASSETS` w `sw.js` (`CACHE_NAME` obecnie v16, `films.js?v=12`, `app.js?v=13`).
  To techniczny numer cache, niezależny od wersji aplikacji powyżej. Zmiana `CACHE_NAME` = zmiana
  bajtów `sw.js`, a to wyzwala aktualizację u użytkowników — bez niej zainstalowane PWA nie odświeżą się.
- Aktualizacja PWA (od v2.1): SW pobiera pliki z `cache: "no-cache"` (omija ~10-min HTTP cache
  GitHub Pages). `app.js` przy powrocie do aplikacji (`visibilitychange`/`pageshow`) woła
  `registration.update()`; po `controllerchange` przeładowuje stronę, ale tylko gdy ankieta jest pusta
  albo aplikacja jest w tle (nie gubi odpowiedzi). Pierwsza instalacja nie przeładowuje.
- DOM budowany helperem `make(tag, className, text)` (textContent, bez innerHTML).
- `console.error` po polsku; błędy `localStorage` łapane.
- Brak testów jednostkowych, lintera i builda; Node nie jest zainstalowany (jest Python 3.14).
- `sed -i` w Git Bash na dysku E: nie działa (błąd pliku tymczasowego) — używaj narzędzia Edit.

## Uruchomienie lokalne
```powershell
python -m http.server 8000
```
→ http://localhost:8000 (konfiguracja `film-picker` w `.claude/launch.json`). Serwer zawsze słucha na 8000, nawet gdy
podgląd zgłasza 8001. Przed sprawdzaniem zmian wyrejestruj stary service worker i wyczyść cache w konsoli strony.

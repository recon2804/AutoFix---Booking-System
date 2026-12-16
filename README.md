# AutoFix – Booking System

Tento web je součástí projektu simulujícího IT firmu, která tvoří aplikace, weby a informační systémy. Jedná se o druhý tiket s jednoduchým rezervačním systémem pro fiktivní autoservis **AutoFix**.

## Funkce
- Interaktivní výběr servisních úkonů
- Dynamický výpočet celkové ceny a časové náročnosti
- Dynamická dostupnost časových slotů podle délky vybraných služeb a zvoleného data
- Validace všech polí formuláře v reálném čase i při odeslání
- Rekapitulace objednávky v modálním okně s generováním čísla rezervace
- Responzivní rozložení (breakpoint `768px`)

## Použité technologie
- HTML5
- CSS3
- Vanilla JavaScript (ES6+)

## Jak projekt spustit
1. Naklonujte repozitář:
   ```bash
   git clone https://github.com
   ```
2. Otevřete soubor `index.html` v prohlížeči nebo spusťte přes rozšíření **Live Server** ve VS Code.

## Struktura projektu
```text
├── assets/
│   └── icons/
├── css/
│   └── style.css
├── js/
│   ├── services.js
│   ├── avaiableTimes.js
│   └── formValidation.js
├── index.html
└── README.md
```

## Autor
- **David Kalny** – [GitHub](https://github.com/recon2804/)

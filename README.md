# Appguiden

Bygg en mobilanpassad webbplats på svenska som hjälper föräldrar att välja appar till sina barn. Använd den bifogade appguiden.json som enda datakälla och hitta inte på eget innehåll.

Startsida: ingress, sökfält, filter på färg och kategori samt ett kort per app med namn, kort beskrivning, åldersgräns och betyget "Som installerad". Visa "Kan bli …" när betyget med bästa inställningar har en bättre färg.

Detaljsida per app: båda betygen, poäng och motivering för varje kriterium, den längre beskrivningen, affärsmodell, "Gör så här", "Detta kvarstår", eventuellt alternativ, källor och datum.

Sidan "Så graderar vi": hela regelverket med skalor, nivåer och regler.

Visa alltid färgens namn i text, inte bara färgen. Visa inte attKontrolleraForePublicering för besökare. Märk appar med status utkast som "Preliminärt betyg". Designen ska vara lugn, tydlig och inte skrämmande. Använd inte apparnas logotyper.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://appguiden.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/3dfeba8f-c9bc-4972-8155-510ea7fe4316).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

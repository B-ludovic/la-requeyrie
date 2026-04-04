# 🏡 La Requeyrie

Site vitrine pour **La Requeyrie**, trois appartements indépendants dans un domaine familial à Montignac-Lascaux, au cœur du Périgord Noir.

---

## 🛠 Stack

- **React 19** + **TypeScript**
- **Vite** — bundler
- **react-i18next** — internationalisation (fr, en, it, es, nl)
- **Lucide React** — icônes
- **CSS Modules** — styles scopés par composant

---

## 🚀 Lancer le projet

```bash
npm install
npm run dev
```

> Ouvre [http://localhost:5173](http://localhost:5173)

```bash
npm run build    # build de production
npm run preview  # prévisualiser le build
```

---

## 📁 Structure

```
src/
├── components/       # Nav, Hero, Apartments, Reviews, Location, Around, Legal, Footer
├── hooks/
│   └── useReveal.ts  # animation fade-in au scroll (IntersectionObserver)
├── i18n/
│   └── i18n.ts       # configuration i18next
├── locales/          # fr.json · en.json · it.json · es.json · nl.json
└── styles/           # CSS Modules par composant + global.css

public/
├── images/           # 📷 photos des appartements, alentours et domaine
├── favicon.svg       # médaillon La Requeyrie
├── sitemap.xml
├── robots.txt
└── llms.txt          # contexte pour les crawlers IA
```

---

## ✨ Fonctionnalités

- 🌍 **5 langues** — switcher dans la nav, langue persistée en localStorage et dans l'URL (`?lang=en`)
- 🖼 **Carrousel** par appartement avec navigation par flèches et points
- 🎞 **Animations au scroll** — fade-in sur chaque section
- 📐 **CSS subgrid** — alignement des cards appartements
- 🗺 **Section Alentours** — POIs, restaurants et La Table de La Requeyrie
- 🔗 **Lien actif dans la nav** — indicateur animé de la section visible
- 🍪 **Aucun cookie** — pas de traceur tiers, localStorage fonctionnel uniquement
- 🔍 **SEO complet** — JSON-LD, hreflang, sitemap, robots.txt, llms.txt, og-image

---

## 🛏 Appartements

| Appartement | Photos |
|---|---|
| 🌿 Le Rez-de-Jardin | `rdc-*` |
| 💜 La Glycine | `glyc-*` |
| 🌻 Le Tournesol | `tour-*` |

---

## 🌐 Déploiement

Site déployé sur **Vercel** — [larequeyrie.fr](https://larequeyrie.fr)

## 📬 Email

Adresse `exemple@example.fr` configurée via **ImprovMX** (redirection vers la boîte personnelle des propriétaires).

## 📅 Réservations

Toutes les réservations sont gérées via Booking.com

---

*🖥 Conception & développement — [l'échoppe du code](https://www.lechoppeducode.com)*

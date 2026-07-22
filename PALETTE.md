# Palette graphique — La Requeyrie

---

## Couleurs

### Design tokens (`--c-*`)

| Token           | Valeur                          | Usage                                      |
|-----------------|---------------------------------|--------------------------------------------|
| `--c-bg`        | `#F8F5F0`                       | Fond général (blanc cassé chaud)           |
| `--c-surface`   | `#FFFFFF`                       | Surfaces élevées (cartes, sections blanches) |
| `--c-text`      | `#1A1612`                       | Texte principal (noir chaud)               |
| `--c-muted`     | `#7A7268`                       | Texte secondaire, labels, navigation       |
| `--c-accent`    | `#B85C38`                       | Accent principal (terracotta / brique)     |
| `--c-accent-dk` | `#8C3F22`                       | Accent foncé (hover du CTA)                |
| `--c-border`    | `rgba(26, 22, 18, 0.10)`        | Bordures légères                           |
| `--c-border-md` | `rgba(26, 22, 18, 0.18)`        | Bordures moyennes                          |

### Couleurs contextuelles (inline)

| Valeur                            | Contexte                                                  |
|-----------------------------------|-----------------------------------------------------------|
| `rgba(248, 245, 240, 0.92)`       | Nav — fond frosted glass                                  |
| `rgba(248, 245, 240, 0.82)`       | Hero — overlay sur photo                                  |
| `rgba(248, 245, 240, 0.85)`       | Boutons carousel — fond                                   |
| `rgba(248, 245, 240, 0.45)`       | Footer — tagline (très atténué)                           |
| `rgba(248, 245, 240, 0.55)`       | Footer — crédits                                          |
| `rgba(248, 245, 240, 0.70)`       | Footer — contact                                          |
| `rgba(248, 245, 240, 0.30)`       | Footer — bordure CTA                                      |
| `rgba(0, 0, 0, 0.08–0.78)`        | Around — dégradé de bas de carte photo                    |
| `rgba(0, 0, 0, 0.22)`             | Around — ombre portée hover                               |
| `#FDFAF5`                         | Nav — médaillon hover (fond subtil)                       |

---

## Typographie

### Polices

| Token          | Famille                                    | Usage                              |
|----------------|--------------------------------------------|------------------------------------|
| `--f-display`  | `'DM Serif Display', Georgia, serif`       | Titres, scores, citations          |
| `--f-body`     | `'Instrument Sans', system-ui, sans-serif` | Corps de texte, navigation, labels |
| *(inline)*     | `'Playfair Display', Georgia, serif`       | Brand name + médaillon (Nav)       |

### Échelle typographique

| Rôle               | Taille                           | Poids | Famille       | Remarques                     |
|--------------------|----------------------------------|-------|---------------|-------------------------------|
| Hero title         | `clamp(3.5rem, 9vw, 7rem)`       | 400   | Display       | `em` en accent                |
| Section display    | `clamp(2.4rem, 5vw, 4rem)`       | 400   | Display       | `em` en accent                |
| Apt. card title    | `1.6rem`                         | 400   | Display       |                               |
| Brand name (Nav)   | `1.25rem`                        | 600   | Playfair      |                               |
| Review quote       | `1.05rem`                        | 400   | Display       | Italic                        |
| Body               | `1rem` / `0.95rem`               | 400   | Body          | `line-height: 1.6–1.8`        |
| CTA / nav links    | `0.78rem`                        | 500   | Body          | `letter-spacing: 0.12–0.14em` |
| Label / eyebrow    | `0.68rem`                        | 500   | Body          | Uppercase, `letter-spacing: 0.2em`, couleur accent |
| Badges / tags      | `0.65–0.72rem`                   | 500   | Body          |                               |
| Footer credits     | `0.72rem`                        | 600   | Body          |                               |

---

## Espacements & layout

| Token        | Valeur                        | Usage                        |
|--------------|-------------------------------|------------------------------|
| `--nav-h`    | `64px`                        | Hauteur de la navigation     |
| `--max-w`    | `1200px`                      | Largeur max du contenu       |
| `--gutter`   | `clamp(1.25rem, 5vw, 3rem)`   | Marges latérales             |
| Section block | `clamp(4rem, 10vw, 7rem)`    | `padding-block` des sections |

---

## Effets visuels

| Effet                  | Valeur / règle                                                          | Contexte              |
|------------------------|-------------------------------------------------------------------------|-----------------------|
| Glassmorphism Nav      | `backdrop-filter: blur(12px)` + fond `rgba(248,245,240,0.92)`           | Navigation fixe       |
| Hover image zoom       | `transform: scale(1.03–1.07)` + `transition: 0.6–0.7s ease`            | Cards, Location       |
| Reveal on scroll       | `opacity: 0 → 1` + `translateY(20px → 0)` en `0.65s ease`              | Classe `.reveal`      |
| CTA border-radius      | `2px`                                                                   | Boutons principaux    |
| Médaillon double-ring  | `box-shadow: inset 0 0 0 2px #F9F6F0, inset 0 0 0 3px --c-accent`      | Logo Nav              |
| Card border            | `1px solid var(--c-border)`                                             | Appartements, avis    |
| Dégradé photo          | `linear-gradient(to bottom, rgba(0,0,0,0.08) → rgba(0,0,0,0.78))`      | Section Around        |

---

## Sections et leurs fonds

| Section      | Fond              |
|--------------|-------------------|
| Nav          | `--c-bg` + blur   |
| Hero         | `--c-bg` + photo  |
| Apartments   | `--c-surface`     |
| Location     | `--c-surface`     |
| Around       | `--c-bg`          |
| Reviews      | `--c-bg`          |
| Footer       | `--c-text`        |

# Knight & Demon: MiMo Chronicles ⚔️

A comprehensive turn-based RPG game built with pure HTML, CSS, and JavaScript — no frameworks, no dependencies. Created as part of the **Xiaomi MiMo Orbit 100T Creator Incentive Program**.

🎮 **[Play Now (Live Demo)](https://knight-and-demon-nkokhutb.devinapps.com)**

![Knight & Demon Screenshot](https://img.shields.io/badge/Game-Turn_Based_RPG-gold?style=for-the-badge)
![Tech](https://img.shields.io/badge/Tech-HTML%2FCSS%2FJS-blue?style=for-the-badge)
![MiMo](https://img.shields.io/badge/Powered_by-Xiaomi_MiMo_AI-orange?style=for-the-badge)

---

## 🌟 About

**Knight & Demon: MiMo Chronicles** is a feature-rich turn-based RPG set in the fantasy world of Luminos. The MiMo Crystal, the source of all light and knowledge, has been shattered by the Demon Lord Malachar. As a knight chosen by the Crystal's last shard, you must battle through five cursed domains, recover the Crystal fragments, and defeat the Demon Lord.

This project was created to participate in the [Xiaomi MiMo Orbit 100T Creator Incentive Program](https://100t.xiaomimimo.com), integrating the MiMo brand as a core story and gameplay element.

---

## 🎮 Features

### Combat System
- **Turn-based combat** with Attack, Skills, Items, and Defend actions
- **Damage calculation** with ATK/DEF stats, variance, and critical hits
- **Buff/Debuff system** — boost your stats or weaken enemies (poison, slow, ATK/DEF/SPD buffs)
- **Enemy AI** that uses skills, buffs, and adapts to different encounters

### Character Classes
| Class | Strengths | Playstyle |
|-------|-----------|-----------|
| **Holy Knight** | High HP/DEF, healing, light magic | Balanced tank with sustain |
| **Shadow Knight** | High ATK/SPD/CRIT, poison, drain | Glass cannon assassin |
| **Arcane Knight** | High MP/magic damage, elemental spells | Powerful mage, multi-element |

### Skills (5 per class, unlocked via leveling)
- **Holy Knight**: Holy Strike, Divine Shield, Healing Light, Radiant Burst, MiMo Blessing
- **Shadow Knight**: Shadow Slash, Poison Blade, Shadow Step, Nightmare Strike, Soul Drain
- **Arcane Knight**: Arcane Bolt, Fireball, Ice Lance, Thunder Strike, MiMo Meteor

### Progression
- **5 Chapters** with unique story narration and environments
- **15 enemy types** including Forest Imp, Lava Golem, Ice Wraith, Void Walker, Shadow Dragon, and the final boss Demon Lord Malachar
- **Level-up system** with stat growth and new skill unlocks
- **Item system**: Health Potions, Mana Potions, Elixirs, Antidotes, MiMo Shards
- **Gold rewards** from battles with random item drops

### Visual & Audio
- **SVG character sprites** for all 3 knight classes and 15 enemy types
- **CSS animations** for attacks, damage, defending, and screen transitions
- **Damage popups** with critical hit indicators
- **Particle effects** background canvas
- **Sound effects** via Web Audio API (attack, magic, heal, hit, level up, victory, game over)
- **Dark fantasy UI** with responsive design

### Other
- **Save/Load** via localStorage
- **Battle log** tracking all combat actions
- **Responsive layout** — works on desktop and mobile

---

## 🚀 Getting Started

### Play Online
Visit the live demo: **https://knight-and-demon-nkokhutb.devinapps.com**

### Run Locally
No build step or dependencies required. Just open the HTML file:

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/knight-and-demon.git
cd knight-and-demon

# Open in browser
open index.html
# or
xdg-open index.html   # Linux
start index.html       # Windows
```

Or use a local server:
```bash
# Python
python3 -m http.server 8000

# Node.js
npx serve .
```

---

## 📁 Project Structure

```
knight-and-demon/
├── index.html      # Main game HTML (screens, UI layout)
├── styles.css      # All styling (dark fantasy theme, animations, responsive)
├── game.js         # Game engine (combat, skills, items, enemies, AI, audio, save/load)
└── README.md       # This file
```

---

## 🎯 Game Chapters

| Chapter | Name | Enemies | Theme |
|---------|------|---------|-------|
| I | The Awakening | Forest Imp, Shadow Wisp, Goblin Berserker | Shadowed Forest |
| II | The Burning Wastes | Flame Imp, Lava Golem, Inferno Drake | Scorched Lands |
| III | The Frozen Abyss | Ice Wraith, Frost Giant, Crystal Serpent | Frozen Caverns |
| IV | The Void Realm | Void Walker, Dark Sorcerer, Abyssal Knight | Space Between Worlds |
| V | Malachar's Throne | Demon Guard, Shadow Dragon, **Demon Lord Malachar** | Final Boss |

---

## 🔗 Xiaomi MiMo Integration

This project integrates the Xiaomi MiMo brand and API as part of the [100T Creator Incentive Program](https://100t.xiaomimimo.com):

### MiMo API Features (Real-time AI Integration)
- **MiMo AI Battle Advisor** — In-game button that calls the MiMo API in real-time during combat, analyzing player HP/MP, enemy stats, available skills, and buffs to provide AI-powered strategic battle recommendations
- **MiMo AI Story Narration** — Generates unique, atmospheric story narration for each chapter using the MiMo API, making every playthrough unique
- **MiMo API Settings Panel** — Built-in settings screen for users to input their API key, select model (MiMo-Reasoner-o1, MiMo-V2.5-24B, MiMo-V2.5-7B), and configure the API endpoint
- **"Powered by MiMo" Info Page** — Dedicated page explaining how MiMo AI powers the game, with links to MiMo Website, API Platform, MiMo Studio, and 100T program

### MiMo Lore Integration
- **MiMo Crystal** — the central story element and source of the knight's power
- **MiMo-themed skills** — "MiMo Blessing" (Holy Knight) and "MiMo Meteor" (Arcane Knight)
- **MiMo Shard** — the ultimate healing item that fully restores HP & MP
- **Branding** — MiMo orange (#ff6a00) accent color, glowing MiMo icons, "Powered by Xiaomi MiMo AI | 100T Creator Program" badge

Learn more about Xiaomi MiMo:
- [Xiaomi MiMo](https://mimo.xiaomi.com/)
- [MiMo API Platform](https://platform.xiaomimimo.com/)
- [MiMo Studio](https://aistudio.xiaomimimo.com/)
- [100T Creator Incentive Program](https://100t.xiaomimimo.com)

---

## 🛠 Tech Stack

- **HTML5** — semantic markup, screen-based SPA architecture
- **CSS3** — custom properties, animations, gradients, flexbox, responsive design
- **JavaScript (ES6+)** — vanilla JS, IIFE module pattern, Web Audio API, localStorage, Canvas API
- **SVG** — inline vector graphics for all character sprites
- **Zero dependencies** — no frameworks, no build tools, no npm

---

## 📜 License

MIT License — free to use, modify, and distribute.

---

## 🙏 Credits

- Game Design & Development: Built with AI assistance
- Powered by [Xiaomi MiMo AI](https://mimo.xiaomi.com/)
- Created for the [MiMo Orbit 100T Creator Incentive Program](https://100t.xiaomimimo.com)

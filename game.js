// ============================================================
// Knight & Demon: MiMo Chronicles — Full Turn-Based RPG Engine
// ============================================================

(function () {
    "use strict";

    // ========== GAME DATA ==========
    const CLASS_DATA = {
        holy: {
            name: "Holy Knight",
            baseHP: 130, baseMP: 55, baseATK: 28, baseDEF: 24, baseSPD: 14, baseCRIT: 8,
            hpGrowth: 18, mpGrowth: 6, atkGrowth: 4, defGrowth: 4, spdGrowth: 2, critGrowth: 0.5,
            skills: [
                { name: "Holy Strike", cost: 8, dmgMult: 1.6, type: "magic", element: "light", desc: "Light-infused strike", unlockLv: 1 },
                { name: "Divine Shield", cost: 10, type: "buff", effect: "defUp", value: 0.4, turns: 3, desc: "Raise DEF 40% for 3 turns", unlockLv: 2 },
                { name: "Healing Light", cost: 14, type: "heal", healMult: 0.35, desc: "Restore 35% max HP", unlockLv: 3 },
                { name: "Radiant Burst", cost: 20, dmgMult: 2.2, type: "magic", element: "light", desc: "Massive holy explosion", unlockLv: 5 },
                { name: "MiMo Blessing", cost: 28, type: "heal_buff", healMult: 0.5, effect: "atkUp", value: 0.3, turns: 3, desc: "Heal 50% HP & ATK +30%", unlockLv: 7 },
            ],
            color: "#ffd700"
        },
        shadow: {
            name: "Shadow Knight",
            baseHP: 105, baseMP: 65, baseATK: 35, baseDEF: 16, baseSPD: 22, baseCRIT: 15,
            hpGrowth: 14, mpGrowth: 7, atkGrowth: 5, defGrowth: 2, spdGrowth: 3, critGrowth: 1,
            skills: [
                { name: "Shadow Slash", cost: 7, dmgMult: 1.7, type: "magic", element: "dark", desc: "Dark-infused slash", unlockLv: 1 },
                { name: "Poison Blade", cost: 10, dmgMult: 1.2, type: "debuff_atk", effect: "poison", dotDmg: 0.08, turns: 3, desc: "Poison enemy for 3 turns", unlockLv: 2 },
                { name: "Shadow Step", cost: 12, type: "buff", effect: "spdUp", value: 0.5, turns: 3, desc: "SPD +50% for 3 turns", unlockLv: 3 },
                { name: "Nightmare Strike", cost: 18, dmgMult: 2.5, type: "magic", element: "dark", desc: "Devastating dark attack", unlockLv: 5 },
                { name: "Soul Drain", cost: 24, dmgMult: 1.8, type: "drain", drainPct: 0.5, desc: "Deal damage & steal 50% as HP", unlockLv: 7 },
            ],
            color: "#8b00ff"
        },
        arcane: {
            name: "Arcane Knight",
            baseHP: 95, baseMP: 80, baseATK: 32, baseDEF: 14, baseSPD: 18, baseCRIT: 12,
            hpGrowth: 12, mpGrowth: 10, atkGrowth: 5, defGrowth: 2, spdGrowth: 2, critGrowth: 0.8,
            skills: [
                { name: "Arcane Bolt", cost: 6, dmgMult: 1.5, type: "magic", element: "arcane", desc: "Pure arcane energy bolt", unlockLv: 1 },
                { name: "Fireball", cost: 12, dmgMult: 1.9, type: "magic", element: "fire", desc: "Explosive fire damage", unlockLv: 2 },
                { name: "Ice Lance", cost: 10, dmgMult: 1.4, type: "debuff_atk", effect: "slow", value: 0.3, turns: 2, desc: "Slow enemy SPD 30%", unlockLv: 3 },
                { name: "Thunder Strike", cost: 18, dmgMult: 2.3, type: "magic", element: "thunder", desc: "Lightning devastation", unlockLv: 5 },
                { name: "MiMo Meteor", cost: 30, dmgMult: 3.0, type: "magic", element: "arcane", desc: "Ultimate arcane spell", unlockLv: 7 },
            ],
            color: "#00bfff"
        }
    };

    const CHAPTERS = [
        {
            name: "Chapter I: The Awakening",
            storyBefore: "The land of Luminos has fallen into darkness. The MiMo Crystal, once the source of all light and knowledge, has been shattered by the Demon Lord Malachar. Its fragments are scattered across five cursed domains.\n\nYou, a knight trained in the ancient arts, are chosen by the last shard of the Crystal to embark on a quest to restore balance.",
            narrator: "The MiMo Crystal's faint glow guides your first steps into the Shadowed Forest...",
            enemies: [
                { name: "Forest Imp", hp: 70, atk: 12, def: 6, spd: 10, xp: 30, gold: 15, sprite: "imp", skills: ["Scratch", "Dark Spit"] },
                { name: "Shadow Wisp", hp: 55, atk: 15, def: 4, spd: 16, xp: 35, gold: 18, sprite: "wisp", skills: ["Shadow Bolt", "Fade"] },
                { name: "Goblin Berserker", hp: 90, atk: 18, def: 8, spd: 8, xp: 50, gold: 25, sprite: "goblin", skills: ["Rage Strike", "War Cry"] },
            ]
        },
        {
            name: "Chapter II: The Burning Wastes",
            storyBefore: "With the first Crystal shard recovered, you feel its power coursing through your veins. But the path ahead leads through the Burning Wastes — a scorched land where flame demons roam freely.\n\nThe MiMo Crystal whispers warnings of greater dangers ahead...",
            narrator: "Heat shimmers blur the horizon as you enter the domain of fire...",
            enemies: [
                { name: "Flame Imp", hp: 95, atk: 22, def: 10, spd: 14, xp: 55, gold: 30, sprite: "flame_imp", skills: ["Fire Claw", "Ember Burst"] },
                { name: "Lava Golem", hp: 150, atk: 25, def: 18, spd: 6, xp: 70, gold: 40, sprite: "golem", skills: ["Molten Slam", "Harden"] },
                { name: "Inferno Drake", hp: 130, atk: 30, def: 14, spd: 12, xp: 85, gold: 50, sprite: "drake", skills: ["Flame Breath", "Tail Whip", "Fireball"] },
            ]
        },
        {
            name: "Chapter III: The Frozen Abyss",
            storyBefore: "Two shards recovered. The Crystal's light grows stronger, but so does the Demon Lord's awareness of your quest. He sends his frost generals to stop you.\n\nThe Frozen Abyss awaits — an endless cavern of ice where no warmth can survive.",
            narrator: "Your breath crystallizes as an unnatural cold seeps into your bones...",
            enemies: [
                { name: "Ice Wraith", hp: 110, atk: 28, def: 12, spd: 20, xp: 80, gold: 45, sprite: "wraith", skills: ["Frost Touch", "Blizzard"] },
                { name: "Frost Giant", hp: 200, atk: 32, def: 22, spd: 5, xp: 100, gold: 55, sprite: "giant", skills: ["Ice Crush", "Frozen Armor", "Avalanche"] },
                { name: "Crystal Serpent", hp: 160, atk: 35, def: 16, spd: 18, xp: 120, gold: 65, sprite: "serpent", skills: ["Crystal Fang", "Coil", "Shatter"] },
            ]
        },
        {
            name: "Chapter IV: The Void Realm",
            storyBefore: "Three shards pulse with energy. The MiMo Crystal's reconstruction is nearly complete. But the Void Realm — the space between worlds — stands as the final barrier before Malachar's fortress.\n\nReality itself warps and twists in this nightmarish dimension.",
            narrator: "The ground beneath you shifts and dissolves... nothing is certain here...",
            enemies: [
                { name: "Void Walker", hp: 180, atk: 38, def: 18, spd: 22, xp: 140, gold: 75, sprite: "void_walker", skills: ["Void Slash", "Phase Shift", "Entropy"] },
                { name: "Dark Sorcerer", hp: 150, atk: 45, def: 14, spd: 16, xp: 160, gold: 85, sprite: "sorcerer", skills: ["Dark Bolt", "Curse", "Shadow Nova"] },
                { name: "Abyssal Knight", hp: 220, atk: 42, def: 24, spd: 14, xp: 180, gold: 95, sprite: "abyssal", skills: ["Abyssal Slash", "Dark Shield", "Doom Strike"] },
            ]
        },
        {
            name: "Chapter V: Malachar's Throne",
            storyBefore: "Four shards recovered. The MiMo Crystal is nearly whole — only the final piece remains, embedded in the Demon Lord Malachar's crown.\n\nHis fortress looms before you, a tower of obsidian and flame that pierces the crimson sky. This is the final battle.",
            narrator: "The fate of Luminos rests on this moment. The Crystal's light blazes within you...",
            enemies: [
                { name: "Demon Guard", hp: 200, atk: 44, def: 22, spd: 18, xp: 200, gold: 100, sprite: "demon_guard", skills: ["Hell Slash", "Infernal Shield", "Dark Charge"] },
                { name: "Shadow Dragon", hp: 280, atk: 48, def: 26, spd: 16, xp: 250, gold: 120, sprite: "dragon", skills: ["Shadow Breath", "Tail Sweep", "Dark Roar", "Annihilate"] },
                { name: "Demon Lord Malachar", hp: 500, atk: 55, def: 28, spd: 20, xp: 500, gold: 300, sprite: "demon_lord", skills: ["Malachar's Wrath", "Dark Nova", "Soul Rend", "Apocalypse", "Void Consume"] },
            ]
        }
    ];

    const ITEMS_DATA = {
        healthPotion: { name: "Health Potion", desc: "Restore 40% HP", type: "heal", value: 0.4, icon: "&#9829;" },
        manaPotion: { name: "Mana Potion", desc: "Restore 40% MP", type: "mana", value: 0.4, icon: "&#9830;" },
        elixir: { name: "Elixir", desc: "Restore 25% HP & MP", type: "both", value: 0.25, icon: "&#10022;" },
        antidote: { name: "Antidote", desc: "Cure poison", type: "cure", effect: "poison", icon: "&#10010;" },
        mimoShard: { name: "MiMo Shard", desc: "Full HP & MP restore", type: "full", icon: "&#9733;" },
    };

    // ========== ENEMY SPRITES (SVG) ==========
    const ENEMY_SPRITES = {
        imp: `<svg viewBox="0 0 120 160" class="char-svg"><circle cx="60" cy="80" r="50" fill="rgba(139,0,0,0.1)"/><path d="M40,45 L50,25 L55,40 M65,40 L70,25 L80,45" fill="#8b0000" stroke="#ff4444" stroke-width="1"/><ellipse cx="60" cy="60" rx="22" ry="18" fill="#8b0000"/><circle cx="52" cy="56" r="4" fill="#ff0"><circle cx="52" cy="56" r="2" fill="#000"/></circle><circle cx="68" cy="56" r="4" fill="#ff0"><circle cx="68" cy="56" r="2" fill="#000"/></circle><path d="M50,68 Q60,75 70,68" fill="none" stroke="#ff4444" stroke-width="2"/><path d="M38,60 L20,50 L25,65 Z" fill="#8b0000"/><path d="M82,60 L100,50 L95,65 Z" fill="#8b0000"/><ellipse cx="60" cy="95" rx="18" ry="22" fill="#8b0000"/><rect x="48" y="115" width="8" height="20" fill="#6b0000"/><rect x="64" y="115" width="8" height="20" fill="#6b0000"/><path d="M30,100 Q25,110 30,120" fill="none" stroke="#8b0000" stroke-width="4"/></svg>`,
        wisp: `<svg viewBox="0 0 120 160" class="char-svg"><defs><radialGradient id="wg"><stop offset="0%" stop-color="#6a0dad" stop-opacity="0.6"/><stop offset="100%" stop-color="#6a0dad" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="70" r="50" fill="url(#wg)"/><circle cx="60" cy="70" r="25" fill="#4a0080" opacity="0.8"/><circle cx="60" cy="70" r="15" fill="#8b00ff" opacity="0.6"/><circle cx="60" cy="70" r="8" fill="#cc88ff"/><circle cx="52" cy="65" r="3" fill="#fff"/><circle cx="68" cy="65" r="3" fill="#fff"/><path d="M60,95 Q50,120 45,140" fill="none" stroke="#6a0dad" stroke-width="3" opacity="0.4"/><path d="M60,95 Q70,115 75,135" fill="none" stroke="#6a0dad" stroke-width="2" opacity="0.3"/><path d="M60,95 Q55,125 60,150" fill="none" stroke="#6a0dad" stroke-width="2" opacity="0.3"/></svg>`,
        goblin: `<svg viewBox="0 0 120 160" class="char-svg"><ellipse cx="60" cy="50" rx="20" ry="16" fill="#2d5a1e"/><circle cx="50" cy="48" r="4" fill="#ff0"><circle cx="50" cy="48" r="2" fill="#000"/></circle><circle cx="70" cy="48" r="4" fill="#ff0"><circle cx="70" cy="48" r="2" fill="#000"/></circle><path d="M38,42 L42,50" stroke="#2d5a1e" stroke-width="4" stroke-linecap="round"/><path d="M82,42 L78,50" stroke="#2d5a1e" stroke-width="4" stroke-linecap="round"/><path d="M48,58 L52,62 L56,58 L60,62 L64,58 L68,62 L72,58" fill="none" stroke="#fff" stroke-width="2"/><ellipse cx="60" cy="85" rx="22" ry="25" fill="#2d5a1e"/><rect x="42" y="75" width="36" height="8" fill="#8b4513"/><rect x="44" y="108" width="10" height="24" fill="#1a3a0e"/><rect x="66" y="108" width="10" height="24" fill="#1a3a0e"/><path d="M85,55 L105,35 L100,50 L108,40" fill="none" stroke="#888" stroke-width="3"/><rect x="103" y="30" width="3" height="20" fill="#aaa" transform="rotate(-20,105,40)"/></svg>`,
        flame_imp: `<svg viewBox="0 0 120 160" class="char-svg"><defs><radialGradient id="fg"><stop offset="0%" stop-color="#ff4500" stop-opacity="0.3"/><stop offset="100%" stop-color="#ff4500" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="80" r="50" fill="url(#fg)"/><path d="M40,42 L48,20 L52,40 M68,40 L72,20 L80,42" fill="#ff4500"/><ellipse cx="60" cy="58" rx="22" ry="18" fill="#cc3300"/><circle cx="52" cy="54" r="4" fill="#ff0"/><circle cx="68" cy="54" r="4" fill="#ff0"/><path d="M50,66 Q60,73 70,66" fill="none" stroke="#ff6600" stroke-width="2"/><ellipse cx="60" cy="92" rx="20" ry="24" fill="#cc3300"/><path d="M45,45 Q35,30 40,20 Q45,35 50,25 Q48,40 45,45" fill="#ff6600" opacity="0.7"/><path d="M75,45 Q85,30 80,20 Q75,35 70,25 Q72,40 75,45" fill="#ff6600" opacity="0.7"/><rect x="48" y="114" width="8" height="18" fill="#991100"/><rect x="64" y="114" width="8" height="18" fill="#991100"/></svg>`,
        golem: `<svg viewBox="0 0 120 160" class="char-svg"><rect x="38" y="30" width="44" height="35" rx="4" fill="#666" stroke="#888"/><rect x="44" y="42" width="12" height="6" fill="#ff4500"/><rect x="64" y="42" width="12" height="6" fill="#ff4500"/><rect x="30" y="68" width="60" height="55" rx="6" fill="#777" stroke="#888"/><path d="M45,80 L55,80 L55,100 L65,100 L65,80 L75,80" fill="none" stroke="#ff4500" stroke-width="2"/><rect x="15" y="72" width="15" height="40" rx="4" fill="#666"/><rect x="90" y="72" width="15" height="40" rx="4" fill="#666"/><rect x="38" y="123" width="16" height="28" rx="3" fill="#666"/><rect x="66" y="123" width="16" height="28" rx="3" fill="#666"/><circle cx="60" cy="90" r="8" fill="none" stroke="#ff4500" stroke-width="2" opacity="0.5"/></svg>`,
        drake: `<svg viewBox="0 0 120 160" class="char-svg"><defs><radialGradient id="dg"><stop offset="0%" stop-color="#ff2200" stop-opacity="0.2"/><stop offset="100%" stop-color="#ff2200" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="80" r="55" fill="url(#dg)"/><path d="M45,35 L60,15 L75,35 L70,40 L50,40Z" fill="#8b0000"/><ellipse cx="60" cy="50" rx="18" ry="14" fill="#aa0000"/><circle cx="52" cy="47" r="4" fill="#ff0"/><circle cx="68" cy="47" r="4" fill="#ff0"/><path d="M50,58 L55,56 L60,58 L65,56 L70,58" fill="none" stroke="#ff4444" stroke-width="1.5"/><ellipse cx="60" cy="85" rx="25" ry="30" fill="#aa0000"/><path d="M20,50 Q5,35 10,60 Q12,70 30,75" fill="#880000" stroke="#aa0000"/><path d="M100,50 Q115,35 110,60 Q108,70 90,75" fill="#880000" stroke="#aa0000"/><path d="M42,115 L30,145 L50,130" fill="#aa0000"/><path d="M78,115 L90,145 L70,130" fill="#aa0000"/><path d="M58,115 Q55,135 50,150 Q60,145 70,150 Q65,135 62,115" fill="#880000"/></svg>`,
        wraith: `<svg viewBox="0 0 120 160" class="char-svg"><defs><radialGradient id="wrg"><stop offset="0%" stop-color="#88ccff" stop-opacity="0.2"/><stop offset="100%" stop-color="#88ccff" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="70" r="50" fill="url(#wrg)"/><path d="M35,50 L60,30 L85,50 L80,55 L40,55Z" fill="#1a3a5a" opacity="0.8"/><ellipse cx="60" cy="60" rx="22" ry="14" fill="#1a3a5a" opacity="0.7"/><circle cx="50" cy="58" r="4" fill="#88ccff"/><circle cx="70" cy="58" r="4" fill="#88ccff"/><path d="M35,65 Q60,80 85,65 Q85,130 75,145 Q65,130 60,150 Q55,130 45,145 Q35,130 35,65Z" fill="#1a3a5a" opacity="0.6"/><path d="M30,70 Q20,80 25,95" fill="none" stroke="#88ccff" stroke-width="1" opacity="0.3"/><path d="M90,70 Q100,80 95,95" fill="none" stroke="#88ccff" stroke-width="1" opacity="0.3"/></svg>`,
        giant: `<svg viewBox="0 0 120 160" class="char-svg"><rect x="35" y="15" width="50" height="40" rx="6" fill="#5588aa" stroke="#88bbdd"/><rect x="42" y="28" width="14" height="8" fill="#aaddff"/><rect x="64" y="28" width="14" height="8" fill="#aaddff"/><rect x="25" y="58" width="70" height="60" rx="8" fill="#5588aa" stroke="#88bbdd"/><circle cx="60" cy="80" r="12" fill="none" stroke="#aaddff" stroke-width="2"/><rect x="8" y="62" width="18" height="48" rx="5" fill="#4477aa"/><rect x="94" y="62" width="18" height="48" rx="5" fill="#4477aa"/><rect x="35" y="118" width="18" height="32" rx="4" fill="#4477aa"/><rect x="67" y="118" width="18" height="32" rx="4" fill="#4477aa"/></svg>`,
        serpent: `<svg viewBox="0 0 120 160" class="char-svg"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#66aacc"/><stop offset="100%" stop-color="#aaddff"/></linearGradient></defs><ellipse cx="60" cy="35" rx="18" ry="14" fill="#5599bb"/><circle cx="52" cy="32" r="3" fill="#ff0"/><circle cx="68" cy="32" r="3" fill="#ff0"/><path d="M54,40 L60,44 L66,40" fill="none" stroke="#ff4444" stroke-width="1.5"/><path d="M60,48 Q80,60 70,80 Q55,100 75,115 Q90,130 60,145 Q30,130 45,115 Q65,100 50,80 Q40,60 60,48" fill="none" stroke="url(#sg)" stroke-width="12" stroke-linecap="round"/><path d="M60,48 Q80,60 70,80 Q55,100 75,115 Q90,130 60,145" fill="none" stroke="#88ccee" stroke-width="4" stroke-dasharray="2,6" opacity="0.5"/></svg>`,
        void_walker: `<svg viewBox="0 0 120 160" class="char-svg"><defs><radialGradient id="vg"><stop offset="0%" stop-color="#440066" stop-opacity="0.4"/><stop offset="100%" stop-color="#440066" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="80" r="50" fill="url(#vg)"/><path d="M40,45 L60,25 L80,45 L75,50 L45,50Z" fill="#220033"/><ellipse cx="60" cy="55" rx="18" ry="12" fill="#220033"/><circle cx="52" cy="52" r="3" fill="#cc00ff"/><circle cx="68" cy="52" r="3" fill="#cc00ff"/><path d="M35,62 L85,62 L82,120 L75,128 L45,128 L38,120Z" fill="#1a0028" stroke="#6600aa" stroke-width="0.5"/><rect x="14" y="70" width="22" height="4" fill="#330044" transform="rotate(-15,25,72)"/><rect x="84" y="70" width="22" height="4" fill="#330044" transform="rotate(15,95,72)"/><rect x="44" y="128" width="12" height="22" fill="#1a0028"/><rect x="64" y="128" width="12" height="22" fill="#1a0028"/><circle cx="60" cy="90" r="15" fill="none" stroke="#6600aa" stroke-width="1" stroke-dasharray="4,4" opacity="0.4"/></svg>`,
        sorcerer: `<svg viewBox="0 0 120 160" class="char-svg"><path d="M35,52 L60,10 L85,52Z" fill="#0a0020" stroke="#8800cc" stroke-width="1"/><ellipse cx="60" cy="52" rx="26" ry="6" fill="#0a0020" stroke="#8800cc"/><text x="52" y="42" fill="#cc00ff" font-size="14">&#9733;</text><rect x="44" y="52" width="32" height="14" rx="4" fill="#dda0dd"/><circle cx="52" cy="58" r="2" fill="#8800cc"/><circle cx="68" cy="58" r="2" fill="#8800cc"/><path d="M30,68 L90,68 L95,135 L80,148 L40,148 L25,135Z" fill="#0a0020" stroke="#6600aa" stroke-width="0.5"/><path d="M60,72 L60,140" stroke="#6600aa" stroke-width="1" stroke-dasharray="4,4"/><rect x="96" y="30" width="3" height="100" fill="#4a2800" rx="1.5"/><circle cx="97.5" cy="28" r="8" fill="#1a0033" stroke="#cc00ff" stroke-width="1.5"/><circle cx="97.5" cy="28" r="4" fill="#cc00ff" opacity="0.5"/><circle cx="25" cy="95" r="10" fill="none" stroke="#cc00ff" stroke-width="1" stroke-dasharray="3,3" opacity="0.4"/></svg>`,
        abyssal: `<svg viewBox="0 0 120 160" class="char-svg"><path d="M38,42 L60,22 L82,42 L80,52 L40,52Z" fill="#0a0a20" stroke="#4444cc"/><rect x="46" y="47" width="28" height="6" rx="2" fill="#111"/><rect x="50" y="48" width="20" height="3" fill="#4444ff"/><path d="M32,55 L88,55 L92,108 L80,120 L40,120 L28,108Z" fill="#0a0a22" stroke="#3333aa" stroke-width="0.5"/><rect x="55" y="68" width="10" height="28" fill="#4444cc"/><rect x="45" y="76" width="30" height="8" fill="#4444cc"/><ellipse cx="28" cy="60" rx="12" ry="8" fill="#0a0a22" stroke="#3333aa"/><ellipse cx="92" cy="60" rx="12" ry="8" fill="#0a0a22" stroke="#3333aa"/><rect x="97" y="35" width="5" height="55" fill="#222" transform="rotate(12,100,62)"/><rect x="92" y="86" width="15" height="5" rx="2" fill="#444" transform="rotate(12,100,88)"/><path d="M100,32 L95,22 L105,22Z" fill="#4444cc"/><rect x="42" y="120" width="14" height="28" fill="#08081a"/><rect x="64" y="120" width="14" height="28" fill="#08081a"/></svg>`,
        demon_guard: `<svg viewBox="0 0 120 160" class="char-svg"><defs><radialGradient id="dgg"><stop offset="0%" stop-color="#cc0000" stop-opacity="0.2"/><stop offset="100%" stop-color="#cc0000" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="80" r="55" fill="url(#dgg)"/><path d="M35,42 L45,18 L50,38 M70,38 L75,18 L85,42" fill="#660000"/><path d="M38,45 L82,45 L78,60 L42,60Z" fill="#440000" stroke="#880000"/><rect x="46" y="50" width="28" height="6" rx="2" fill="#220000"/><rect x="50" y="51" width="20" height="3" fill="#ff2200"/><path d="M30,62 L90,62 L94,112 L82,125 L38,125 L26,112Z" fill="#440000" stroke="#880000" stroke-width="0.5"/><circle cx="60" cy="88" r="12" fill="none" stroke="#ff2200" stroke-width="2"/><text x="53" y="93" fill="#ff2200" font-size="16">&#9760;</text><ellipse cx="24" cy="66" rx="14" ry="9" fill="#440000" stroke="#880000"/><ellipse cx="96" cy="66" rx="14" ry="9" fill="#440000" stroke="#880000"/><rect x="100" y="38" width="5" height="60" fill="#333"/><rect x="95" y="95" width="15" height="5" rx="2" fill="#555"/><path d="M105,35 L100,25 L110,25Z" fill="#ff2200"/><rect x="40" y="125" width="15" height="28" fill="#330000"/><rect x="65" y="125" width="15" height="28" fill="#330000"/></svg>`,
        dragon: `<svg viewBox="0 0 120 160" class="char-svg"><defs><radialGradient id="drg"><stop offset="0%" stop-color="#440044" stop-opacity="0.3"/><stop offset="100%" stop-color="#440044" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="75" r="55" fill="url(#drg)"/><path d="M42,28 L55,8 L60,22 L65,8 L78,28 L72,32 L48,32Z" fill="#330033"/><ellipse cx="60" cy="40" rx="20" ry="14" fill="#440044"/><circle cx="52" cy="37" r="4" fill="#ff0" opacity="0.9"/><circle cx="68" cy="37" r="4" fill="#ff0" opacity="0.9"/><path d="M50,48 L55,46 L60,48 L65,46 L70,48" fill="none" stroke="#cc00cc" stroke-width="1.5"/><ellipse cx="60" cy="80" rx="30" ry="35" fill="#440044"/><path d="M10,40 Q-5,20 5,50 Q10,65 25,70" fill="#330033" stroke="#550055"/><path d="M110,40 Q125,20 115,50 Q110,65 95,70" fill="#330033" stroke="#550055"/><path d="M35,115 L20,145 L45,130" fill="#440044"/><path d="M85,115 L100,145 L75,130" fill="#440044"/><path d="M55,115 Q50,135 45,155 Q60,148 75,155 Q70,135 65,115" fill="#330033"/><path d="M30,60 L40,65" stroke="#cc00cc" stroke-width="1" opacity="0.3"/><path d="M90,60 L80,65" stroke="#cc00cc" stroke-width="1" opacity="0.3"/></svg>`,
        demon_lord: `<svg viewBox="0 0 120 160" class="char-svg"><defs><radialGradient id="dlg"><stop offset="0%" stop-color="#ff0000" stop-opacity="0.25"/><stop offset="100%" stop-color="#ff0000" stop-opacity="0"/></radialGradient><filter id="dlGlow"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><circle cx="60" cy="80" r="58" fill="url(#dlg)"/><path d="M30,38 L38,5 L48,32 M72,32 L82,5 L90,38" fill="#880000" stroke="#ff0000" stroke-width="0.5"/><path d="M34,40 L86,40 L82,58 L38,58Z" fill="#440000" stroke="#880000"/><rect x="42" y="46" width="36" height="8" rx="3" fill="#220000"/><rect x="46" y="48" width="28" height="4" fill="#ff0000" filter="url(#dlGlow)"/><path d="M28,60 L92,60 L96,118 L84,132 L36,132 L24,118Z" fill="#440000" stroke="#880000" stroke-width="1"/><text x="44" y="98" fill="#ff0000" font-size="24" filter="url(#dlGlow)">&#9760;</text><path d="M36,60 L38,62 L34,64" stroke="#ff0000" stroke-width="1" opacity="0.4"/><ellipse cx="20" cy="65" rx="16" ry="10" fill="#440000" stroke="#880000"/><ellipse cx="100" cy="65" rx="16" ry="10" fill="#440000" stroke="#880000"/><path d="M5,50 Q-5,35 0,55 Q5,70 18,72" fill="#330000" stroke="#660000"/><path d="M115,50 Q125,35 120,55 Q115,70 102,72" fill="#330000" stroke="#660000"/><rect x="38" y="132" width="16" height="22" fill="#330000"/><rect x="66" y="132" width="16" height="22" fill="#330000"/><path d="M38,150 L54,150 L54,156 L36,156Z" fill="#220000"/><path d="M66,150 L82,150 L84,156 L66,156Z" fill="#220000"/><circle cx="60" cy="90" r="18" fill="none" stroke="#ff0000" stroke-width="1" stroke-dasharray="3,3" opacity="0.5" filter="url(#dlGlow)"/></svg>`
    };

    const PLAYER_SPRITES = {
        holy: `<svg viewBox="0 0 120 160" class="char-svg"><defs><radialGradient id="ha"><stop offset="0%" stop-color="#ffd700" stop-opacity="0.3"/><stop offset="100%" stop-color="#ffd700" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="80" r="55" fill="url(#ha)"/><path d="M40,45 L60,25 L80,45 L80,55 L40,55Z" fill="#c0c0c0" stroke="#888"/><rect x="45" y="50" width="30" height="8" rx="2" fill="#4a4a4a"/><rect x="50" y="52" width="20" height="3" fill="#ffd700"/><path d="M35,58 L85,58 L90,100 L80,115 L40,115 L30,100Z" fill="#d4d4d4" stroke="#aaa"/><rect x="55" y="70" width="10" height="30" fill="#ffd700"/><rect x="45" y="78" width="30" height="10" fill="#ffd700"/><ellipse cx="30" cy="62" rx="12" ry="8" fill="#c0c0c0" stroke="#888"/><ellipse cx="90" cy="62" rx="12" ry="8" fill="#c0c0c0" stroke="#888"/><rect x="95" y="40" width="4" height="50" fill="#e0e0e0" transform="rotate(15,97,65)"/><rect x="89" y="85" width="16" height="5" rx="2" fill="#8B4513" transform="rotate(15,97,87)"/><path d="M5,60 L25,55 L25,90 L15,95 L5,90Z" fill="#ffd700" stroke="#daa520"/><rect x="42" y="115" width="14" height="30" fill="#b0b0b0"/><rect x="64" y="115" width="14" height="30" fill="#b0b0b0"/><path d="M40,142 L58,142 L58,152 L38,152Z" fill="#8B4513"/><path d="M62,142 L80,142 L82,152 L62,152Z" fill="#8B4513"/></svg>`,
        shadow: `<svg viewBox="0 0 120 160" class="char-svg"><defs><radialGradient id="sa"><stop offset="0%" stop-color="#8b00ff" stop-opacity="0.3"/><stop offset="100%" stop-color="#8b00ff" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="80" r="55" fill="url(#sa)"/><path d="M35,50 L60,28 L85,50 L80,60 L40,60Z" fill="#2a0a3a" stroke="#5a2d82"/><circle cx="48" cy="52" r="3" fill="#ff00ff"/><circle cx="72" cy="52" r="3" fill="#ff00ff"/><path d="M35,60 L85,60 L88,105 L78,118 L42,118 L32,105Z" fill="#1a0a2e" stroke="#5a2d82"/><circle cx="60" cy="82" r="10" fill="none" stroke="#8b00ff" stroke-width="2"/><circle cx="56" cy="80" r="2" fill="#8b00ff"/><circle cx="64" cy="80" r="2" fill="#8b00ff"/><path d="M55,86 L58,84 L60,86 L62,84 L65,86" fill="none" stroke="#8b00ff"/><path d="M28,55 L18,45 L28,65Z" fill="#2a0a3a" stroke="#8b00ff"/><path d="M92,55 L102,45 L92,65Z" fill="#2a0a3a" stroke="#8b00ff"/><path d="M15,50 L10,35 L12,35 L18,50Z" fill="#c0c0c0"/><path d="M105,50 L110,35 L108,35 L102,50Z" fill="#c0c0c0"/><rect x="44" y="118" width="12" height="28" fill="#1a0a2e"/><rect x="64" y="118" width="12" height="28" fill="#1a0a2e"/><path d="M42,143 L58,143 L58,152 L40,152Z" fill="#0a0014"/><path d="M62,143 L78,143 L80,152 L62,152Z" fill="#0a0014"/></svg>`,
        arcane: `<svg viewBox="0 0 120 160" class="char-svg"><defs><radialGradient id="aa"><stop offset="0%" stop-color="#00bfff" stop-opacity="0.3"/><stop offset="100%" stop-color="#00bfff" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="80" r="55" fill="url(#aa)"/><path d="M35,55 L60,15 L85,55Z" fill="#0a2a5a" stroke="#00bfff"/><ellipse cx="60" cy="55" rx="28" ry="6" fill="#0a2a5a" stroke="#00bfff"/><text x="53" y="47" fill="#00bfff" font-size="14">&#9733;</text><rect x="44" y="55" width="32" height="14" rx="4" fill="#f5deb3"/><circle cx="52" cy="62" r="2" fill="#00bfff"/><circle cx="68" cy="62" r="2" fill="#00bfff"/><path d="M32,68 L88,68 L95,140 L82,148 L38,148 L25,140Z" fill="#0a2a5a" stroke="#00bfff"/><path d="M60,72 L60,140" stroke="#00bfff" stroke-width="1" stroke-dasharray="4,4"/><rect x="38" y="90" width="44" height="6" rx="2" fill="#8B4513"/><circle cx="60" cy="93" r="4" fill="#00bfff"/><rect x="95" y="30" width="4" height="115" fill="#8B4513" rx="2"/><circle cx="97" cy="28" r="10" fill="#001a33" stroke="#00bfff" stroke-width="2"/><circle cx="97" cy="28" r="5" fill="#00bfff" opacity="0.6"/><circle cx="95" cy="26" r="2" fill="#fff" opacity="0.8"/><circle cx="28" cy="95" r="8" fill="none" stroke="#00bfff" stroke-dasharray="3,3"/><path d="M38,145 L55,145 L55,155 L35,155Z" fill="#0a1a3a"/><path d="M65,145 L82,145 L85,155 L65,155Z" fill="#0a1a3a"/></svg>`
    };

    // ========== GAME STATE ==========
    let state = {
        screen: "title",
        playerClass: null,
        player: null,
        chapter: 0,
        battleIndex: 0,
        currentEnemy: null,
        inventory: {},
        gold: 0,
        totalDamageDealt: 0,
        totalBattles: 0,
        isPlayerTurn: true,
        isBattleActive: false,
        buffs: [],
        debuffs: [],
        enemyBuffs: [],
        defending: false,
    };

    // ========== DOM ELEMENTS ==========
    const $ = (s) => document.querySelector(s);
    const $$ = (s) => document.querySelectorAll(s);

    // ========== AUDIO (Web Audio API) ==========
    let audioCtx = null;
    function initAudio() {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    function playSound(type) {
        initAudio();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        const now = audioCtx.currentTime;
        switch (type) {
            case "attack":
                osc.type = "sawtooth"; osc.frequency.setValueAtTime(200, now);
                osc.frequency.exponentialRampToValueAtTime(80, now + 0.15);
                gain.gain.setValueAtTime(0.15, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
                osc.start(now); osc.stop(now + 0.2); break;
            case "magic":
                osc.type = "sine"; osc.frequency.setValueAtTime(400, now);
                osc.frequency.exponentialRampToValueAtTime(800, now + 0.2);
                osc.frequency.exponentialRampToValueAtTime(400, now + 0.4);
                gain.gain.setValueAtTime(0.12, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
                osc.start(now); osc.stop(now + 0.4); break;
            case "heal":
                osc.type = "sine"; osc.frequency.setValueAtTime(500, now);
                osc.frequency.exponentialRampToValueAtTime(1000, now + 0.3);
                gain.gain.setValueAtTime(0.1, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
                osc.start(now); osc.stop(now + 0.4); break;
            case "hit":
                osc.type = "square"; osc.frequency.setValueAtTime(100, now);
                osc.frequency.exponentialRampToValueAtTime(50, now + 0.1);
                gain.gain.setValueAtTime(0.2, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
                osc.start(now); osc.stop(now + 0.15); break;
            case "defend":
                osc.type = "triangle"; osc.frequency.setValueAtTime(300, now);
                osc.frequency.exponentialRampToValueAtTime(600, now + 0.15);
                gain.gain.setValueAtTime(0.08, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
                osc.start(now); osc.stop(now + 0.2); break;
            case "levelup":
                osc.type = "sine";
                osc.frequency.setValueAtTime(400, now);
                osc.frequency.setValueAtTime(500, now + 0.1);
                osc.frequency.setValueAtTime(600, now + 0.2);
                osc.frequency.setValueAtTime(800, now + 0.3);
                gain.gain.setValueAtTime(0.12, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
                osc.start(now); osc.stop(now + 0.5); break;
            case "victory":
                osc.type = "sine";
                osc.frequency.setValueAtTime(523, now);
                osc.frequency.setValueAtTime(659, now + 0.15);
                osc.frequency.setValueAtTime(784, now + 0.3);
                osc.frequency.setValueAtTime(1047, now + 0.45);
                gain.gain.setValueAtTime(0.1, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
                osc.start(now); osc.stop(now + 0.7); break;
            case "gameover":
                osc.type = "sawtooth";
                osc.frequency.setValueAtTime(200, now);
                osc.frequency.exponentialRampToValueAtTime(50, now + 0.8);
                gain.gain.setValueAtTime(0.15, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 1);
                osc.start(now); osc.stop(now + 1); break;
            case "click":
                osc.type = "sine"; osc.frequency.setValueAtTime(600, now);
                gain.gain.setValueAtTime(0.05, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
                osc.start(now); osc.stop(now + 0.05); break;
        }
    }

    // ========== PARTICLES ==========
    const canvas = $("#particles-canvas");
    const ctx = canvas.getContext("2d");
    let particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    function createParticle() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 0.5,
            speedX: (Math.random() - 0.5) * 0.3,
            speedY: (Math.random() - 0.5) * 0.3,
            opacity: Math.random() * 0.3 + 0.1,
            hue: Math.random() * 60 + 30,
        };
    }

    for (let i = 0; i < 60; i++) particles.push(createParticle());

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p) => {
            p.x += p.speedX;
            p.y += p.speedY;
            if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
            if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${p.hue}, 80%, 60%, ${p.opacity})`;
            ctx.fill();
        });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // ========== SCREEN MANAGEMENT ==========
    function showScreen(screenId) {
        const overlay = $("#transition-overlay");
        overlay.classList.add("active");
        setTimeout(() => {
            $$(".screen").forEach((s) => s.classList.remove("active"));
            $(`#${screenId}`).classList.add("active");
            state.screen = screenId;
            setTimeout(() => overlay.classList.remove("active"), 100);
        }, 500);
    }

    // ========== PLAYER CREATION ==========
    function createPlayer(classKey) {
        const cd = CLASS_DATA[classKey];
        state.playerClass = classKey;
        state.player = {
            class: classKey,
            name: cd.name,
            level: 1,
            xp: 0,
            xpToNext: 100,
            hp: cd.baseHP,
            maxHP: cd.baseHP,
            mp: cd.baseMP,
            maxMP: cd.baseMP,
            atk: cd.baseATK,
            def: cd.baseDEF,
            spd: cd.baseSPD,
            crit: cd.baseCRIT,
            color: cd.color,
        };
        state.inventory = {
            healthPotion: 3,
            manaPotion: 2,
            elixir: 1,
            antidote: 1,
            mimoShard: 0,
        };
        state.gold = 0;
        state.chapter = 0;
        state.battleIndex = 0;
        state.totalDamageDealt = 0;
        state.totalBattles = 0;
        state.buffs = [];
        state.debuffs = [];
        state.enemyBuffs = [];
    }

    function getUnlockedSkills() {
        const cd = CLASS_DATA[state.playerClass];
        return cd.skills.filter((s) => s.unlockLv <= state.player.level);
    }

    // ========== LEVEL UP ==========
    function checkLevelUp() {
        const p = state.player;
        if (p.xp < p.xpToNext) return false;

        p.xp -= p.xpToNext;
        p.level++;
        p.xpToNext = Math.floor(100 * Math.pow(1.3, p.level - 1));

        const cd = CLASS_DATA[state.playerClass];
        const oldStats = { hp: p.maxHP, mp: p.maxMP, atk: p.atk, def: p.def, spd: p.spd, crit: p.crit };

        p.maxHP += cd.hpGrowth;
        p.maxMP += cd.mpGrowth;
        p.atk += cd.atkGrowth;
        p.def += cd.defGrowth;
        p.spd += cd.spdGrowth;
        p.crit += cd.critGrowth;
        p.hp = p.maxHP;
        p.mp = p.maxMP;

        // Show level up panel
        playSound("levelup");
        const overlay = $("#levelup-overlay");
        overlay.style.display = "flex";
        $("#levelup-level").textContent = `Level ${p.level}`;

        let statsHtml = "";
        const statNames = { hp: "Max HP", mp: "Max MP", atk: "ATK", def: "DEF", spd: "SPD", crit: "CRIT" };
        const newStats = { hp: p.maxHP, mp: p.maxMP, atk: p.atk, def: p.def, spd: p.spd, crit: Math.round(p.crit * 10) / 10 };
        const oldStatsMap = { hp: oldStats.hp, mp: oldStats.mp, atk: oldStats.atk, def: oldStats.def, spd: oldStats.spd, crit: Math.round(oldStats.crit * 10) / 10 };

        for (const [key, label] of Object.entries(statNames)) {
            const diff = key === "crit" ? Math.round((newStats[key] - oldStatsMap[key]) * 10) / 10 : newStats[key] - oldStatsMap[key];
            if (diff > 0) {
                statsHtml += `<div class="levelup-stat"><span class="levelup-stat-name">${label}</span><span class="levelup-stat-value">${oldStatsMap[key]} → ${newStats[key]} (+${diff})</span></div>`;
            }
        }
        $("#levelup-stats").innerHTML = statsHtml;

        // Check for new skill
        const newSkill = cd.skills.find((s) => s.unlockLv === p.level);
        const skillDiv = $("#levelup-skill");
        if (newSkill) {
            skillDiv.style.display = "block";
            skillDiv.innerHTML = `<h4>New Skill Unlocked: ${newSkill.name}</h4><p>${newSkill.desc} (${newSkill.cost} MP)</p>`;
        } else {
            skillDiv.style.display = "none";
        }

        return true;
    }

    // ========== ENEMY CREATION ==========
    function createEnemy(enemyData) {
        const chapterScale = 1 + state.chapter * 0.15;
        return {
            name: enemyData.name,
            hp: Math.floor(enemyData.hp * chapterScale),
            maxHP: Math.floor(enemyData.hp * chapterScale),
            atk: Math.floor(enemyData.atk * chapterScale),
            def: Math.floor(enemyData.def * chapterScale),
            spd: Math.floor(enemyData.spd * chapterScale),
            xp: enemyData.xp,
            gold: enemyData.gold,
            sprite: enemyData.sprite,
            skills: enemyData.skills,
        };
    }

    // ========== BATTLE UI ==========
    function updateBattleUI() {
        const p = state.player;
        const e = state.currentEnemy;
        if (!p || !e) return;

        // Player
        $("#player-name").textContent = p.name;
        $("#player-level").textContent = `Lv. ${p.level}`;
        $("#player-hp-bar").style.width = `${(p.hp / p.maxHP) * 100}%`;
        $("#player-hp-text").textContent = `${Math.max(0, p.hp)}/${p.maxHP}`;
        $("#player-mp-bar").style.width = `${(p.mp / p.maxMP) * 100}%`;
        $("#player-mp-text").textContent = `${Math.max(0, p.mp)}/${p.maxMP}`;
        $("#player-xp-bar").style.width = `${(p.xp / p.xpToNext) * 100}%`;
        $("#player-xp-text").textContent = `${p.xp}/${p.xpToNext}`;

        // HP color
        const hpPct = p.hp / p.maxHP;
        const hpBar = $("#player-hp-bar");
        if (hpPct < 0.25) hpBar.style.background = "linear-gradient(90deg, #cc0000, #ff4444)";
        else if (hpPct < 0.5) hpBar.style.background = "linear-gradient(90deg, #cc8800, #ffaa00)";
        else hpBar.style.background = "linear-gradient(90deg, #22aa44, #44cc44)";

        // Enemy
        $("#enemy-name").textContent = e.name;
        $("#enemy-level").textContent = `Lv. ${state.chapter * 2 + state.battleIndex + 1}`;
        $("#enemy-hp-bar").style.width = `${Math.max(0, (e.hp / e.maxHP) * 100)}%`;
        $("#enemy-hp-text").textContent = `${Math.max(0, e.hp)}/${e.maxHP}`;

        const eHpPct = e.hp / e.maxHP;
        const eHpBar = $("#enemy-hp-bar");
        if (eHpPct < 0.25) eHpBar.style.background = "linear-gradient(90deg, #cc0000, #ff4444)";
        else if (eHpPct < 0.5) eHpBar.style.background = "linear-gradient(90deg, #cc8800, #ffaa00)";
        else eHpBar.style.background = "linear-gradient(90deg, #22aa44, #44cc44)";

        // Chapter info
        const ch = CHAPTERS[state.chapter];
        $("#chapter-indicator").textContent = ch.name;
        $("#battle-counter").textContent = `Battle ${state.battleIndex + 1}/${ch.enemies.length}`;
    }

    function addLog(text, cls = "") {
        const log = $("#battle-log");
        const entry = document.createElement("div");
        entry.className = `log-entry ${cls}`;
        entry.innerHTML = text;
        log.appendChild(entry);
        log.scrollTop = log.scrollHeight;
    }

    function clearLog() {
        $("#battle-log").innerHTML = "";
    }

    function showDamagePopup(target, text, type) {
        const popupId = target === "enemy" ? "enemy-damage-popup" : "player-damage-popup";
        const popup = $(`#${popupId}`);
        popup.className = `damage-popup ${type} show`;
        popup.textContent = text;
        setTimeout(() => {
            popup.className = "damage-popup";
        }, 1000);
    }

    // ========== DAMAGE CALCULATION ==========
    function calcDamage(attackerAtk, defenderDef, mult = 1.0, critRate = 0) {
        const base = Math.max(1, attackerAtk * mult - defenderDef * 0.5);
        const variance = 0.9 + Math.random() * 0.2;
        let dmg = Math.floor(base * variance);
        let isCrit = false;
        if (Math.random() * 100 < critRate) {
            dmg = Math.floor(dmg * 1.8);
            isCrit = true;
        }
        return { dmg: Math.max(1, dmg), isCrit };
    }

    // ========== BUFF/DEBUFF SYSTEM ==========
    function getPlayerStatWithBuffs(stat) {
        let val = state.player[stat];
        state.buffs.forEach((b) => {
            if (b.stat === stat) val = Math.floor(val * (1 + b.value));
        });
        return val;
    }

    function getEnemyStatWithBuffs(stat) {
        let val = state.currentEnemy[stat];
        state.debuffs.forEach((d) => {
            if (d.stat === stat) val = Math.floor(val * (1 - d.value));
        });
        state.enemyBuffs.forEach((b) => {
            if (b.stat === stat) val = Math.floor(val * (1 + b.value));
        });
        return val;
    }

    function tickBuffs() {
        state.buffs = state.buffs.filter((b) => { b.turns--; return b.turns > 0; });
        state.debuffs = state.debuffs.filter((d) => {
            d.turns--;
            if (d.type === "poison" && d.turns >= 0) {
                const dot = Math.floor(state.currentEnemy.maxHP * d.dotDmg);
                state.currentEnemy.hp -= dot;
                addLog(`<span class="log-enemy">${state.currentEnemy.name}</span> takes <span class="log-damage">${dot}</span> poison damage!`, "log-info");
            }
            return d.turns > 0;
        });
        state.enemyBuffs = state.enemyBuffs.filter((b) => { b.turns--; return b.turns > 0; });
    }

    // ========== PLAYER ACTIONS ==========
    function setActionsEnabled(enabled) {
        $$("#action-menu .btn-action").forEach((b) => (b.disabled = !enabled));
    }

    function playerAttack() {
        if (!state.isBattleActive || !state.isPlayerTurn) return;
        setActionsEnabled(false);
        state.defending = false;
        playSound("attack");

        const playerAtk = getPlayerStatWithBuffs("atk");
        const enemyDef = getEnemyStatWithBuffs("def");
        const { dmg, isCrit } = calcDamage(playerAtk, enemyDef, 1.0, state.player.crit);

        const container = $("#player-sprite-container");
        container.classList.add("player-attacking");
        setTimeout(() => container.classList.remove("player-attacking"), 600);

        setTimeout(() => {
            playSound("hit");
            const ec = $("#enemy-sprite-container");
            ec.classList.add("enemy-hit");
            setTimeout(() => ec.classList.remove("enemy-hit"), 400);

            state.currentEnemy.hp -= dmg;
            state.totalDamageDealt += dmg;
            showDamagePopup("enemy", isCrit ? `${dmg} CRIT!` : `-${dmg}`, isCrit ? "critical" : "damage");
            addLog(`<span class="log-player">${state.player.name}</span> attacks for <span class="log-damage">${dmg}</span>${isCrit ? ' <span class="log-critical">CRITICAL!</span>' : ""}`);
            updateBattleUI();
            checkBattleEnd();
        }, 300);
    }

    function playerSkill(skillIndex) {
        if (!state.isBattleActive || !state.isPlayerTurn) return;
        const skills = getUnlockedSkills();
        const skill = skills[skillIndex];
        if (!skill || state.player.mp < skill.cost) return;

        setActionsEnabled(false);
        hideSubMenus();
        state.defending = false;
        state.player.mp -= skill.cost;
        playSound("magic");

        const container = $("#player-sprite-container");
        container.classList.add("player-attacking");
        setTimeout(() => container.classList.remove("player-attacking"), 600);

        setTimeout(() => {
            if (skill.type === "magic" || skill.type === "debuff_atk" || skill.type === "drain") {
                const playerAtk = getPlayerStatWithBuffs("atk");
                const enemyDef = getEnemyStatWithBuffs("def");
                const mult = skill.dmgMult || 1.0;
                const { dmg, isCrit } = calcDamage(playerAtk, enemyDef, mult, state.player.crit + 5);

                playSound("hit");
                const ec = $("#enemy-sprite-container");
                ec.classList.add("enemy-hit");
                setTimeout(() => ec.classList.remove("enemy-hit"), 400);

                state.currentEnemy.hp -= dmg;
                state.totalDamageDealt += dmg;
                showDamagePopup("enemy", isCrit ? `${dmg} CRIT!` : `-${dmg}`, isCrit ? "critical" : "damage");
                addLog(`<span class="log-player">${state.player.name}</span> uses <span class="log-damage">${skill.name}</span> for <span class="log-damage">${dmg}</span>${isCrit ? ' <span class="log-critical">CRITICAL!</span>' : ""}`);

                if (skill.type === "drain" && skill.drainPct) {
                    const heal = Math.floor(dmg * skill.drainPct);
                    state.player.hp = Math.min(state.player.maxHP, state.player.hp + heal);
                    showDamagePopup("player", `+${heal}`, "heal");
                    addLog(`<span class="log-player">${state.player.name}</span> drains <span class="log-heal">${heal}</span> HP!`);
                }

                if (skill.type === "debuff_atk" && skill.effect) {
                    if (skill.effect === "poison") {
                        state.debuffs.push({ type: "poison", stat: "none", value: 0, dotDmg: skill.dotDmg, turns: skill.turns });
                        addLog(`<span class="log-enemy">${state.currentEnemy.name}</span> is <span class="log-damage">poisoned</span>!`, "log-info");
                    } else if (skill.effect === "slow") {
                        state.debuffs.push({ type: "slow", stat: "spd", value: skill.value, turns: skill.turns });
                        addLog(`<span class="log-enemy">${state.currentEnemy.name}</span> is <span class="log-damage">slowed</span>!`, "log-info");
                    }
                }
            } else if (skill.type === "heal") {
                playSound("heal");
                const heal = Math.floor(state.player.maxHP * skill.healMult);
                state.player.hp = Math.min(state.player.maxHP, state.player.hp + heal);
                showDamagePopup("player", `+${heal}`, "heal");
                addLog(`<span class="log-player">${state.player.name}</span> uses <span class="log-heal">${skill.name}</span> restoring <span class="log-heal">${heal}</span> HP`);
            } else if (skill.type === "buff") {
                playSound("defend");
                const statMap = { defUp: "def", spdUp: "spd", atkUp: "atk" };
                state.buffs.push({ stat: statMap[skill.effect], value: skill.value, turns: skill.turns });
                addLog(`<span class="log-player">${state.player.name}</span> uses <span class="log-heal">${skill.name}</span>! ${skill.effect.replace("Up", "").toUpperCase()} +${Math.round(skill.value * 100)}%`, "log-info");
            } else if (skill.type === "heal_buff") {
                playSound("heal");
                const heal = Math.floor(state.player.maxHP * skill.healMult);
                state.player.hp = Math.min(state.player.maxHP, state.player.hp + heal);
                showDamagePopup("player", `+${heal}`, "heal");
                const statMap = { defUp: "def", spdUp: "spd", atkUp: "atk" };
                state.buffs.push({ stat: statMap[skill.effect], value: skill.value, turns: skill.turns });
                addLog(`<span class="log-player">${state.player.name}</span> uses <span class="log-heal">${skill.name}</span>! Heals <span class="log-heal">${heal}</span> & ATK +${Math.round(skill.value * 100)}%`);
            }

            updateBattleUI();
            checkBattleEnd();
        }, 350);
    }

    function playerDefend() {
        if (!state.isBattleActive || !state.isPlayerTurn) return;
        setActionsEnabled(false);
        state.defending = true;
        playSound("defend");

        const container = $("#player-sprite-container");
        container.classList.add("player-defending");
        setTimeout(() => container.classList.remove("player-defending"), 800);

        // Recover some MP
        const mpRecover = Math.floor(state.player.maxMP * 0.08);
        state.player.mp = Math.min(state.player.maxMP, state.player.mp + mpRecover);

        addLog(`<span class="log-player">${state.player.name}</span> defends! DMG reduced & <span class="log-heal">+${mpRecover}</span> MP`, "log-info");
        updateBattleUI();

        setTimeout(() => enemyTurn(), 800);
    }

    function useItem(itemKey) {
        if (!state.isBattleActive || !state.isPlayerTurn) return;
        if (!state.inventory[itemKey] || state.inventory[itemKey] <= 0) return;

        setActionsEnabled(false);
        hideSubMenus();
        state.defending = false;
        state.inventory[itemKey]--;

        const item = ITEMS_DATA[itemKey];
        playSound("heal");

        if (item.type === "heal") {
            const heal = Math.floor(state.player.maxHP * item.value);
            state.player.hp = Math.min(state.player.maxHP, state.player.hp + heal);
            showDamagePopup("player", `+${heal}`, "heal");
            addLog(`<span class="log-player">${state.player.name}</span> uses ${item.name}! <span class="log-heal">+${heal}</span> HP`);
        } else if (item.type === "mana") {
            const mana = Math.floor(state.player.maxMP * item.value);
            state.player.mp = Math.min(state.player.maxMP, state.player.mp + mana);
            addLog(`<span class="log-player">${state.player.name}</span> uses ${item.name}! <span class="log-heal">+${mana}</span> MP`);
        } else if (item.type === "both") {
            const heal = Math.floor(state.player.maxHP * item.value);
            const mana = Math.floor(state.player.maxMP * item.value);
            state.player.hp = Math.min(state.player.maxHP, state.player.hp + heal);
            state.player.mp = Math.min(state.player.maxMP, state.player.mp + mana);
            showDamagePopup("player", `+${heal}`, "heal");
            addLog(`<span class="log-player">${state.player.name}</span> uses ${item.name}! <span class="log-heal">+${heal}</span> HP, <span class="log-heal">+${mana}</span> MP`);
        } else if (item.type === "cure") {
            state.debuffs = state.debuffs.filter((d) => d.type !== item.effect);
            addLog(`<span class="log-player">${state.player.name}</span> uses ${item.name}! Cured!`, "log-info");
        } else if (item.type === "full") {
            state.player.hp = state.player.maxHP;
            state.player.mp = state.player.maxMP;
            showDamagePopup("player", "FULL!", "heal");
            addLog(`<span class="log-player">${state.player.name}</span> uses ${item.name}! Fully restored!`);
        }

        updateBattleUI();
        setTimeout(() => enemyTurn(), 600);
    }

    // ========== ENEMY AI ==========
    function enemyTurn() {
        if (!state.isBattleActive || state.currentEnemy.hp <= 0) return;
        state.isPlayerTurn = false;

        const enemy = state.currentEnemy;
        const eAtk = getEnemyStatWithBuffs("atk");
        const pDef = getPlayerStatWithBuffs("def");
        const defMod = state.defending ? 2.0 : 1.0;

        // Simple AI: random skill or attack
        const useSkill = enemy.skills.length > 0 && Math.random() < 0.4;
        let skillName = "attacks";
        let dmgMult = 1.0;

        if (useSkill) {
            const chosenSkill = enemy.skills[Math.floor(Math.random() * enemy.skills.length)];
            skillName = `uses ${chosenSkill}`;
            dmgMult = 1.1 + Math.random() * 0.6;

            // Some enemy skills buff themselves
            if (chosenSkill.includes("Shield") || chosenSkill.includes("Armor") || chosenSkill.includes("Harden")) {
                playSound("defend");
                state.enemyBuffs.push({ stat: "def", value: 0.3, turns: 2 });
                addLog(`<span class="log-enemy">${enemy.name}</span> ${skillName}! DEF increased!`, "log-info");
                setTimeout(() => {
                    state.isPlayerTurn = true;
                    setActionsEnabled(true);
                    tickBuffs();
                    updateBattleUI();
                }, 600);
                return;
            }
            if (chosenSkill.includes("Cry") || chosenSkill.includes("Roar")) {
                playSound("defend");
                state.enemyBuffs.push({ stat: "atk", value: 0.25, turns: 2 });
                addLog(`<span class="log-enemy">${enemy.name}</span> ${skillName}! ATK increased!`, "log-info");
                setTimeout(() => {
                    state.isPlayerTurn = true;
                    setActionsEnabled(true);
                    tickBuffs();
                    updateBattleUI();
                }, 600);
                return;
            }
            if (chosenSkill.includes("Fade") || chosenSkill.includes("Phase") || chosenSkill.includes("Coil")) {
                playSound("defend");
                state.enemyBuffs.push({ stat: "spd", value: 0.4, turns: 2 });
                addLog(`<span class="log-enemy">${enemy.name}</span> ${skillName}! SPD increased!`, "log-info");
                setTimeout(() => {
                    state.isPlayerTurn = true;
                    setActionsEnabled(true);
                    tickBuffs();
                    updateBattleUI();
                }, 600);
                return;
            }
        }

        playSound("attack");
        const ec = $("#enemy-sprite-container");
        ec.classList.add("enemy-attacking");
        setTimeout(() => ec.classList.remove("enemy-attacking"), 600);

        setTimeout(() => {
            const { dmg } = calcDamage(eAtk, pDef * defMod, dmgMult, 5);
            playSound("hit");

            const pc = $("#player-sprite-container");
            pc.classList.add("player-hit");
            setTimeout(() => pc.classList.remove("player-hit"), 400);

            state.player.hp -= dmg;
            showDamagePopup("player", state.defending ? `-${dmg} (blocked)` : `-${dmg}`, "damage");
            addLog(`<span class="log-enemy">${enemy.name}</span> ${skillName} for <span class="log-damage">${dmg}</span>${state.defending ? " (reduced)" : ""}`);

            state.defending = false;
            updateBattleUI();

            if (state.player.hp <= 0) {
                state.player.hp = 0;
                updateBattleUI();
                gameOver();
                return;
            }

            setTimeout(() => {
                tickBuffs();
                state.isPlayerTurn = true;
                setActionsEnabled(true);
                updateBattleUI();
            }, 400);
        }, 300);
    }

    // ========== BATTLE FLOW ==========
    function startBattle() {
        const ch = CHAPTERS[state.chapter];
        const enemyData = ch.enemies[state.battleIndex];
        state.currentEnemy = createEnemy(enemyData);
        state.isBattleActive = true;
        state.isPlayerTurn = true;
        state.defending = false;
        state.buffs = [];
        state.debuffs = [];
        state.enemyBuffs = [];

        // Set sprites
        $("#player-sprite").innerHTML = PLAYER_SPRITES[state.playerClass];
        $("#enemy-sprite").innerHTML = ENEMY_SPRITES[state.currentEnemy.sprite] || ENEMY_SPRITES.imp;

        clearLog();
        addLog(`A wild <span class="log-enemy">${state.currentEnemy.name}</span> appears!`, "log-info");
        updateBattleUI();
        showScreen("battle-screen");
        setActionsEnabled(true);

        // Give items between chapters
        if (state.battleIndex === 0 && state.chapter > 0) {
            state.inventory.healthPotion += 2;
            state.inventory.manaPotion += 1;
            if (state.chapter >= 2) state.inventory.elixir += 1;
            if (state.chapter >= 3) state.inventory.mimoShard += 1;
            addLog("Supplies restocked for the new chapter!", "log-info");
        }
    }

    function checkBattleEnd() {
        if (state.currentEnemy.hp <= 0) {
            state.currentEnemy.hp = 0;
            state.isBattleActive = false;
            updateBattleUI();
            setTimeout(() => battleVictory(), 500);
        } else if (state.isPlayerTurn) {
            setTimeout(() => enemyTurn(), 800);
        }
    }

    function battleVictory() {
        playSound("victory");
        state.totalBattles++;
        const enemy = state.currentEnemy;

        // Award XP and gold
        state.player.xp += enemy.xp;
        state.gold += enemy.gold;

        // Heal a little after battle
        state.player.hp = Math.min(state.player.maxHP, state.player.hp + Math.floor(state.player.maxHP * 0.15));
        state.player.mp = Math.min(state.player.maxMP, state.player.mp + Math.floor(state.player.maxMP * 0.1));

        // Show victory overlay
        const overlay = $("#victory-overlay");
        overlay.style.display = "flex";
        let rewardsHtml = `
            <div class="reward-line"><span class="reward-label">XP Gained</span><span class="reward-value">+${enemy.xp}</span></div>
            <div class="reward-line"><span class="reward-label">Gold Gained</span><span class="reward-value">+${enemy.gold}</span></div>
            <div class="reward-line"><span class="reward-label">HP Recovered</span><span class="reward-value">+15%</span></div>
        `;

        // Random item drop
        if (Math.random() < 0.3) {
            const drops = ["healthPotion", "manaPotion", "elixir"];
            const drop = drops[Math.floor(Math.random() * drops.length)];
            state.inventory[drop]++;
            rewardsHtml += `<div class="reward-line"><span class="reward-label">Item Found</span><span class="reward-value">${ITEMS_DATA[drop].name}</span></div>`;
        }

        $("#victory-rewards").innerHTML = rewardsHtml;
    }

    function proceedAfterVictory() {
        $("#victory-overlay").style.display = "none";

        // Check level up
        if (checkLevelUp()) return; // Level up overlay will handle continuation

        advanceBattle();
    }

    function advanceBattle() {
        const ch = CHAPTERS[state.chapter];
        state.battleIndex++;

        if (state.battleIndex >= ch.enemies.length) {
            // Chapter complete
            state.chapter++;
            state.battleIndex = 0;

            if (state.chapter >= CHAPTERS.length) {
                showFinalVictory();
            } else {
                showStory();
            }
        } else {
            startBattle();
        }
    }

    function gameOver() {
        state.isBattleActive = false;
        playSound("gameover");
        setActionsEnabled(false);
        setTimeout(() => {
            $("#gameover-overlay").style.display = "flex";
        }, 500);
    }

    function retryBattle() {
        $("#gameover-overlay").style.display = "none";
        state.player.hp = state.player.maxHP;
        state.player.mp = state.player.maxMP;
        startBattle();
    }

    // ========== STORY ==========
    function showStory() {
        const ch = CHAPTERS[state.chapter];
        $("#story-chapter").textContent = ch.name;
        $("#story-text").textContent = ch.storyBefore;
        $("#story-narrator").textContent = ch.narrator;

        // AI-generated story section
        const aiSection = $("#ai-story-section");
        const aiText = $("#ai-story-text");
        if (isMiMoConnected()) {
            aiSection.style.display = "block";
            aiText.textContent = "MiMo Crystal is weaving a narration...";
            getAIStoryNarration(state.chapter).then((narration) => {
                if (narration) {
                    aiText.textContent = narration;
                } else {
                    aiText.textContent = "The MiMo Crystal hums softly, its light guiding your path forward...";
                }
            });
        } else {
            aiSection.style.display = "none";
        }

        showScreen("story-screen");
    }

    // ========== FINAL VICTORY ==========
    function showFinalVictory() {
        const p = state.player;
        $("#final-story").innerHTML = `
            <p>With a final, devastating blow, the Demon Lord Malachar crumbles to dust. The last shard of the MiMo Crystal floats free from his crown, joining the others in a brilliant cascade of light.</p>
            <p style="margin-top:12px;">The Crystal is whole once more. Its radiance sweeps across Luminos, banishing the darkness and restoring life to the land. Peace returns — thanks to your courage.</p>
            <p style="margin-top:12px;">The MiMo Crystal's power, born of intelligence and light, will continue to protect this world for generations to come.</p>
        `;
        $("#final-stats").innerHTML = `
            <div class="final-stat-line"><span class="final-stat-label">Final Level</span><span class="final-stat-value">${p.level}</span></div>
            <div class="final-stat-line"><span class="final-stat-label">Class</span><span class="final-stat-value">${p.name}</span></div>
            <div class="final-stat-line"><span class="final-stat-label">Total Battles</span><span class="final-stat-value">${state.totalBattles}</span></div>
            <div class="final-stat-line"><span class="final-stat-label">Total Damage Dealt</span><span class="final-stat-value">${state.totalDamageDealt.toLocaleString()}</span></div>
            <div class="final-stat-line"><span class="final-stat-label">Gold Collected</span><span class="final-stat-value">${state.gold.toLocaleString()}</span></div>
        `;
        showScreen("final-victory-screen");
    }

    // ========== SKILLS/ITEMS MENUS ==========
    function showSkillsMenu() {
        playSound("click");
        const skills = getUnlockedSkills();
        const list = $("#skills-list");
        list.innerHTML = "";
        skills.forEach((skill, i) => {
            const btn = document.createElement("button");
            btn.className = "skill-btn";
            btn.disabled = state.player.mp < skill.cost;
            btn.innerHTML = `<span class="skill-name">${skill.name}</span><span class="skill-cost">${skill.cost} MP</span><span class="skill-desc">${skill.desc}</span>`;
            btn.addEventListener("click", () => playerSkill(i));
            list.appendChild(btn);
        });
        $("#skills-menu").style.display = "block";
        $("#action-menu").style.display = "none";
    }

    function showItemsMenu() {
        playSound("click");
        const list = $("#items-list");
        list.innerHTML = "";
        Object.entries(state.inventory).forEach(([key, count]) => {
            const item = ITEMS_DATA[key];
            if (!item) return;
            const btn = document.createElement("button");
            btn.className = "item-btn";
            btn.disabled = count <= 0;
            btn.innerHTML = `<span class="item-name">${item.icon} ${item.name}</span><span class="item-count">x${count}</span>`;
            btn.addEventListener("click", () => useItem(key));
            list.appendChild(btn);
        });
        $("#items-menu").style.display = "block";
        $("#action-menu").style.display = "none";
    }

    function hideSubMenus() {
        $("#skills-menu").style.display = "none";
        $("#items-menu").style.display = "none";
        $("#action-menu").style.display = "block";
    }

    // ========== MIMO API INTEGRATION ==========
    const mimoConfig = {
        apiKey: localStorage.getItem("mimoApiKey") || "",
        model: localStorage.getItem("mimoModel") || "MiMo-Reasoner-o1",
        baseUrl: localStorage.getItem("mimoBaseUrl") || "https://api.xiaomimimo.com/v1",
    };

    function isMiMoConnected() {
        return mimoConfig.apiKey && mimoConfig.apiKey.length > 5;
    }

    async function callMiMoAPI(messages, maxTokens = 300) {
        if (!isMiMoConnected()) return null;
        try {
            const resp = await fetch(`${mimoConfig.baseUrl}/chat/completions`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${mimoConfig.apiKey}`,
                },
                body: JSON.stringify({
                    model: mimoConfig.model,
                    messages: messages,
                    max_tokens: maxTokens,
                    temperature: 0.8,
                }),
            });
            if (!resp.ok) throw new Error(`API error: ${resp.status}`);
            const data = await resp.json();
            return data.choices?.[0]?.message?.content || null;
        } catch (e) {
            console.warn("MiMo API call failed:", e.message);
            return null;
        }
    }

    async function getAIBattleAdvice() {
        const p = state.player;
        const e = state.currentEnemy;
        const skills = getUnlockedSkills();
        const ch = CHAPTERS[state.chapter];

        const prompt = `You are the MiMo Crystal AI advisor in a turn-based RPG game "Knight & Demon: MiMo Chronicles". Give a brief, tactical combat tip (2-3 sentences max).

Current battle state:
- Player: ${p.name} (Lv.${p.level}), HP: ${p.hp}/${p.maxHP}, MP: ${p.mp}/${p.maxMP}, ATK: ${p.atk}, DEF: ${p.def}
- Enemy: ${e.name} (HP: ${e.hp}/${e.maxHP}, ATK: ${e.atk}, DEF: ${e.def})
- Chapter: ${ch.name}, Battle ${state.battleIndex + 1}/${ch.enemies.length}
- Available skills: ${skills.map(s => `${s.name} (${s.cost}MP, ${s.desc})`).join(", ")}
- Inventory: ${Object.entries(state.inventory).filter(([,c]) => c > 0).map(([k,c]) => `${ITEMS_DATA[k].name} x${c}`).join(", ") || "empty"}
- Active buffs: ${state.buffs.length > 0 ? state.buffs.map(b => `${b.stat}+${Math.round(b.value*100)}% (${b.turns}t)`).join(", ") : "none"}
- Defending: ${state.defending ? "yes" : "no"}

Give a concrete, strategic recommendation. Be in-character as the MiMo Crystal guiding the knight.`;

        return await callMiMoAPI([
            { role: "system", content: "You are the MiMo Crystal, an AI advisor in a fantasy RPG. Speak briefly and strategically, like a wise magical artifact. Reference MiMo power naturally." },
            { role: "user", content: prompt }
        ], 150);
    }

    async function getAIStoryNarration(chapterIndex) {
        const ch = CHAPTERS[chapterIndex];
        const playerClass = state.player ? state.player.name : "Knight";

        const prompt = `Generate a short, atmospheric narration (2-3 sentences) for this RPG chapter transition. You are the MiMo Crystal narrator.

Chapter: ${ch.name}
Original story: ${ch.storyBefore}
Player class: ${playerClass}

Write a unique, atmospheric addition that references the MiMo Crystal's power guiding the ${playerClass}. Keep it brief and evocative.`;

        return await callMiMoAPI([
            { role: "system", content: "You are the narrator for 'Knight & Demon: MiMo Chronicles'. Write atmospheric, brief RPG narration. Reference the MiMo Crystal as the source of power." },
            { role: "user", content: prompt }
        ], 100);
    }

    function saveMiMoSettings() {
        mimoConfig.apiKey = $("#mimo-api-key").value.trim();
        mimoConfig.model = $("#mimo-model-select").value;
        mimoConfig.baseUrl = $("#mimo-base-url").value.trim() || "https://api.xiaomimimo.com/v1";
        localStorage.setItem("mimoApiKey", mimoConfig.apiKey);
        localStorage.setItem("mimoModel", mimoConfig.model);
        localStorage.setItem("mimoBaseUrl", mimoConfig.baseUrl);
        showApiStatus("Settings saved!", "success");
    }

    async function testMiMoConnection() {
        showApiStatus("Testing connection...", "loading");
        try {
            const result = await callMiMoAPI([
                { role: "user", content: "Say 'MiMo Crystal online' in exactly 3 words." }
            ], 10);
            if (result) {
                showApiStatus("Connected! MiMo AI is ready. Response: " + result, "success");
            } else {
                showApiStatus("No API key configured. Enter your key above.", "error");
            }
        } catch (e) {
            showApiStatus("Connection failed: " + e.message, "error");
        }
    }

    function showApiStatus(msg, type) {
        const el = $("#api-status");
        el.className = "api-status " + type;
        el.textContent = msg;
    }

    // ========== SAVE/LOAD ==========
    function saveGame() {
        try {
            const data = { ...state, timestamp: Date.now() };
            localStorage.setItem("knightDemonSave", JSON.stringify(data));
        } catch (e) { /* ignore */ }
    }

    function loadGame() {
        try {
            const data = JSON.parse(localStorage.getItem("knightDemonSave"));
            if (data && data.player) {
                Object.assign(state, data);
                return true;
            }
        } catch (e) { /* ignore */ }
        return false;
    }

    // ========== EVENT LISTENERS ==========
    function init() {
        // Title buttons
        $("#btn-new-game").addEventListener("click", () => {
            playSound("click");
            showScreen("character-select-screen");
        });

        $("#btn-how-to-play").addEventListener("click", () => {
            playSound("click");
            showScreen("how-to-play-screen");
        });

        $("#btn-back-title").addEventListener("click", () => {
            playSound("click");
            showScreen("title-screen");
        });

        // MiMo Settings button
        $("#btn-settings").addEventListener("click", () => {
            playSound("click");
            // Load saved values into form
            $("#mimo-api-key").value = mimoConfig.apiKey;
            $("#mimo-model-select").value = mimoConfig.model;
            $("#mimo-base-url").value = mimoConfig.baseUrl;
            showScreen("settings-screen");
        });

        $("#btn-back-settings").addEventListener("click", () => {
            playSound("click");
            showScreen("title-screen");
        });

        $("#btn-save-settings").addEventListener("click", () => {
            playSound("click");
            saveMiMoSettings();
        });

        $("#btn-test-api").addEventListener("click", () => {
            playSound("click");
            saveMiMoSettings();
            testMiMoConnection();
        });

        // Powered by MiMo page
        $("#btn-mimo-info").addEventListener("click", () => {
            playSound("click");
            showScreen("mimo-info-screen");
        });

        $("#btn-back-mimo-info").addEventListener("click", () => {
            playSound("click");
            showScreen("title-screen");
        });

        // AI Advisor
        $("#btn-advisor").addEventListener("click", async () => {
            playSound("click");
            const panel = $("#ai-advisor-panel");
            const response = $("#advisor-response");
            if (panel.style.display === "block") {
                panel.style.display = "none";
                return;
            }
            panel.style.display = "block";
            if (!isMiMoConnected()) {
                response.innerHTML = '<p class="advisor-placeholder">Connect your MiMo API key in Settings to get AI-powered battle strategy tips!</p>';
                return;
            }
            response.innerHTML = '<p class="advisor-loading">The MiMo Crystal is analyzing the battle...</p>';
            const advice = await getAIBattleAdvice();
            if (advice) {
                response.innerHTML = `<p class="advisor-tip"><strong>MiMo Crystal:</strong> ${advice}</p>`;
            } else {
                response.innerHTML = '<p class="advisor-placeholder">The MiMo Crystal could not connect. Check your API settings.</p>';
            }
        });

        $("#btn-close-advisor").addEventListener("click", () => {
            playSound("click");
            $("#ai-advisor-panel").style.display = "none";
        });

        // Check for saved game
        if (loadGame() && state.player) {
            const btn = $("#btn-continue");
            btn.style.display = "block";
            btn.addEventListener("click", () => {
                playSound("click");
                if (state.chapter < CHAPTERS.length) {
                    startBattle();
                }
            });
        }

        // Character select
        $$(".btn-select").forEach((btn) => {
            btn.addEventListener("click", () => {
                playSound("click");
                const cls = btn.dataset.class;
                createPlayer(cls);
                showStory();
            });
        });

        // Story continue
        $("#btn-story-continue").addEventListener("click", () => {
            playSound("click");
            startBattle();
        });

        // Battle actions
        $("#btn-attack").addEventListener("click", () => playerAttack());
        $("#btn-skills").addEventListener("click", () => showSkillsMenu());
        $("#btn-items").addEventListener("click", () => showItemsMenu());
        $("#btn-defend").addEventListener("click", () => playerDefend());

        // Sub-menu back buttons
        $("#btn-back-skills").addEventListener("click", () => { playSound("click"); hideSubMenus(); });
        $("#btn-back-items").addEventListener("click", () => { playSound("click"); hideSubMenus(); });

        // Level up
        $("#btn-levelup-ok").addEventListener("click", () => {
            playSound("click");
            $("#levelup-overlay").style.display = "none";
            // Check for another level up (if enough XP)
            if (checkLevelUp()) return;
            advanceBattle();
        });

        // Victory
        $("#btn-victory-continue").addEventListener("click", () => {
            playSound("click");
            saveGame();
            proceedAfterVictory();
        });

        // Game Over
        $("#btn-retry").addEventListener("click", () => {
            playSound("click");
            retryBattle();
        });
        $("#btn-gameover-title").addEventListener("click", () => {
            playSound("click");
            $("#gameover-overlay").style.display = "none";
            showScreen("title-screen");
        });

        // Final victory
        $("#btn-play-again").addEventListener("click", () => {
            playSound("click");
            localStorage.removeItem("knightDemonSave");
            location.reload();
        });

        // Auto-save on chapter change
        const origShowStory = showStory;
    }

    // Start game
    init();
})();

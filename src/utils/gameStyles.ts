// Game visual identity — emoji fallback + brand colour + real app icon URL where available.
// Logo URLs sourced from APKMirror CDN (official Google Play icons).
export interface GameStyle {
  emoji: string;
  bg:    string;
  abbr:  string;
  logo?: string; // direct image URL; components fall back to emoji avatar on error
}

export const GAME_STYLE: Record<string, GameStyle> = {
  'Mobile Legends: Bang Bang': {
    emoji: '⚔️', bg: '#1d4ed8', abbr: 'ML',
    logo: 'https://downloadr2.apkmirror.com/wp-content/uploads/2025/12/31/693e2ffc634a8_com.mobile.legends.png',
  },
  'Garena Free Fire': {
    emoji: '🔥', bg: '#c2410c', abbr: 'FF',
    logo: 'https://downloadr2.apkmirror.com/wp-content/uploads/2026/03/99/69d5da7625670_com.dts.freefireth.png',
  },
  'Honor of Kings': {
    emoji: '👑', bg: '#92400e', abbr: 'HoK',
    logo: 'https://downloadr2.apkmirror.com/wp-content/uploads/2024/09/86/66f350ae57680_com.levelinfinite.sgameGlobal.png',
  },
  'Genshin Impact': {
    emoji: '🌸', bg: '#0e7490', abbr: 'GI',
    logo: 'https://downloadr2.apkmirror.com/wp-content/uploads/2025/10/88/68f807fcb68ec_com.miHoYo.GenshinImpact.png',
  },
  'Arena of Valor (Liên Quân Mobile / RoV)': {
    emoji: '🛡️', bg: '#6d28d9', abbr: 'AoV',
    logo: 'https://downloadr2.apkmirror.com/wp-content/uploads/2026/01/56/69797fc7c7bf9_com.garena.game.kgid.png',
  },
  'Roblox': {
    emoji: '🧱', bg: '#b91c1c', abbr: 'Rb',
    // No reliable public CDN URL found — uses emoji fallback
  },
  'PUBG Mobile': {
    emoji: '🎯', bg: '#78350f', abbr: 'PB',
    logo: 'https://downloadr2.apkmirror.com/wp-content/uploads/2025/01/42/677f50864ca22_com.tencent.ig.png',
  },
  'EA Sports FC Mobile': {
    emoji: '⚽', bg: '#166534', abbr: 'EA',
    logo: 'https://downloadr2.apkmirror.com/wp-content/uploads/2026/06/18/6a27b8a00e2e5_com.ea.gp.fifamobile.png',
  },
  'eFootball': {
    emoji: '⚽', bg: '#1e3a8a', abbr: 'eF',
    logo: 'https://downloadr2.apkmirror.com/wp-content/uploads/2026/06/33/6a21019f0c17f_jp.konami.pesam.png',
  },
  'Honkai: Star Rail': {
    emoji: '⭐', bg: '#581c87', abbr: 'HSR',
    logo: 'https://downloadr2.apkmirror.com/wp-content/uploads/2026/02/58/698e56c356463_com.HoYoverse.hkrpgoversea.png',
  },
};

import type { Species } from './species';

// 树麻雀 Eurasian tree sparrow (Passer montanus).
// Same rig, same code path as the mountain-gem — a Species object IS the bird.
// Space: root-local, 1 unit ≈ 10 cm, +Z forward, +Y up, +X the bird's left.
//
// Key difference from the hummingbird: a sparrow has essentially NO structural
// colour. Its look is pigment + pattern (chestnut crown, white cheek with a
// black ear patch, black bib, white collar, streaked brown back, grey belly).
// So every `iriStrength` is ~0 and the gorget/crown channels are rewired as
// plain pigmented feathers instead of flashing platelets.
//
// Body length ~14 cm (vs the gem's ~9 cm): sections span ~1.2 units and the
// body is rounder/wider. Bill is short and conical (seed-eater), not a long
// nectar probe. perchRadius MUST stay 0.0405 — env/branch.ts builds the twig
// to MOUNTAIN_GEM's foot size, and a mismatch leaves the toes floating.

const matte = {
  iri: 0x000000,
  iriGraze: 0x000000,
  iriStrength: 0,
  iriPower: 2,
  iriAlign: 0,
  jitter: 0.25,
  sparkle: 0,
};

export const SPARROW: Species = {
  name: 'Passer montanus',
  seed: 1402,
  //        y      z      a    w      rd     rv
  sections: [
    { y: -0.10, z: -0.42, a: 55, w: 0.05, rd: 0.05, rv: 0.05 },  // 0 vent / tail root
    { y: 0.05, z: -0.32, a: 58, w: 0.20, rd: 0.15, rv: 0.17 },   // 1 rump
    { y: 0.22, z: -0.20, a: 62, w: 0.255, rd: 0.19, rv: 0.225 },   // 2 hips
    { y: 0.42, z: -0.10, a: 68, w: 0.285, rd: 0.21, rv: 0.265 },   // 3 belly
    { y: 0.62, z: -0.04, a: 76, w: 0.275, rd: 0.21, rv: 0.26 },   // 4 chest
    { y: 0.80, z: 0.00, a: 84, w: 0.25, rd: 0.20, rv: 0.23 },    // 5 shoulders
    { y: 0.94, z: 0.01, a: 80, w: 0.24, rd: 0.22, rv: 0.23 },    // 6 neck
    { y: 1.08, z: 0.06, a: 62, w: 0.19, rd: 0.20, rv: 0.20 },    // 7 head
    { y: 1.15, z: 0.13, a: 40, w: 0.15, rd: 0.17, rv: 0.16 },    // 8 crown / chin
    { y: 1.15, z: 0.22, a: 20, w: 0.09, rd: 0.11, rv: 0.09 },    // 9 forehead / face
    { y: 1.12, z: 0.27, a: 10, w: 0.05, rd: 0.055, rv: 0.05 },   // 10 bill base
  ],
  throat: [4.6, 7.2],
  spine: { tail: 0.4, hips: 2.0, spine: 3.0, chest: 4.1, neck1: 5.4, neck2: 6.0, head: 6.7 },
  eye: { s: 8.3, phi: 0.55, radius: 0.036, inset: 0.84 },
  bill: { length: 0.15, radius: 0.042, droop: 0.12, color: 0x1a1512 },
  skin: 0x2a2018,
  shading: { flank: 0.55, under: 0.52, patch: 0.35, gold: 0x000000, goldAmount: 0 },

  looks: {
    // --- soft contour feathers -------------------------------------------------
    body: { width: 0.034, aspect: 2.2, rowStep: 0.30, tilt: 12, lift: 1, cup: 0.3, round: 0.7, loose: 0.5, fuzz: 0.25,
      base: 0x503a26, tip: 0x7a5c3c, ...matte },
    belly: { width: 0.036, aspect: 2.4, rowStep: 0.26, tilt: 11, lift: 1.15, cup: 0.25, round: 0.7, loose: 0.7,
      base: 0xa89f8e, tip: 0xd4ccbc, ...matte },
    flank: { width: 0.038, aspect: 2.7, rowStep: 0.25, tilt: 12, lift: 1.2, cup: 0.2, round: 0.6, loose: 0.8,
      base: 0x8b7a63, tip: 0xb3a48a, ...matte },
    down: { width: 0.042, aspect: 2.5, rowStep: 0.25, tilt: 24, lift: 1.35, cup: 0.15, round: 0.5, loose: 1,
      base: 0x6a5f50, tip: 0x928672, ...matte },
    back: { width: 0.034, aspect: 2.1, rowStep: 0.30, tilt: 11, lift: 0.9, cup: 0.35, round: 0.72, loose: 0.45, fuzz: 0.25,
      base: 0x3c2c1c, tip: 0x6b4e30, ...matte },
    scapular: { width: 0.046, aspect: 3.0, rowStep: 0.25, tilt: 19, lift: 0.8, cup: 0.3, round: 0.6, loose: 0.55, fuzz: 0.3,
      base: 0x432f1e, tip: 0x745336, ...matte },
    collar: { width: 0.030, aspect: 1.5, rowStep: 0.34, tilt: 11, lift: 0.8, cup: 0.35, round: 0.95, loose: 0.35, spacing: 0.7, fuzz: 0.12,
      base: 0xcfc8b8, tip: 0xece6d8, ...matte },
    head: { width: 0.020, aspect: 1.8, rowStep: 0.32, tilt: 12, lift: 0.5, cup: 0.35, round: 0.88, loose: 0.4, fuzz: 0.2,
      base: 0x5a3018, tip: 0x8a4f28, ...matte },
    mask: { width: 0.014, aspect: 1.7, rowStep: 0.34, tilt: 10, lift: 0.25, cup: 0.3, round: 0.9, loose: 0.35, fuzz: 0.2,
      base: 0xcac3b4, tip: 0xeae4d6, ...matte },
    velvet: { width: 0.016, aspect: 1.6, rowStep: 0.28, tilt: 6, lift: 0.18, cup: 0.2, round: 0.7, loose: 0.75, fuzz: 0.65,
      base: 0x0d0a09, tip: 0x1f1814, ...matte },
    stripe: { width: 0.013, aspect: 2.4, rowStep: 0.24, tilt: 6, lift: 0.2, cup: 0.15, round: 0.55, loose: 0.9, fuzz: 0.95,
      base: 0x100c0a, tip: 0x241a14, ...matte },
    covert: { width: 0.048, aspect: 2.5, rowStep: 0.32, tilt: 9, lift: 0.7, cup: 0.3, round: 0.7, loose: 0.4,
      base: 0x4a3522, tip: 0x775537, ...matte },
    undertail: { width: 0.042, aspect: 2.8, rowStep: 0.27, tilt: 10, lift: 0.8, cup: 0.2, round: 0.62, loose: 0.8,
      base: 0x8e8576, tip: 0xc0b8a8, ...matte },
    wingCovert: { width: 0.032, aspect: 2.3, rowStep: 0.38, tilt: 7, lift: 0, cup: 0.3, round: 0.8, loose: 0.22, fuzz: 0,
      base: 0x3f2e1f, tip: 0x6a4c31, ...matte },
    // --- "show scales" channels reused as plain pigmented patches --------------
    // gorget slot -> the black bib. Low iri, dense small feathers, no flash.
    gorget: { round: 1, cup: 0.5, fine: true, spacing: 0.8, fuzz: 0,
      width: 0.030, aspect: 1.0, rowStep: 0.28, tilt: 8, lift: 0.5, loose: 0.1,
      base: 0x0a0807, tip: 0x191210, ...matte },
    // crown slot -> the chestnut cap. Again no structural colour.
    crown: { round: 1, cup: 0.5, fine: true, spacing: 0.8, fuzz: 0.35,
      width: 0.022, aspect: 1.3, rowStep: 0.32, tilt: 10, lift: 0.4, loose: 0.15,
      base: 0x542c14, tip: 0x8a4c24, ...matte },
  },

  // Later entries win where regions overlap.
  tracts: [
    { name: 'belly', look: 'belly', region: { kind: 'band', s: [0, 3.8], phi: [0, 0.45], soft: 0.6 } },
    { name: 'flank', look: 'flank', region: { kind: 'band', s: [1.2, 4.3], phi: [0.3, 0.52], soft: 0.5 } },
    { name: 'back', look: 'back', region: { kind: 'band', s: [0.9, 6.2], phi: [0.55, 1] } },
    { name: 'scapular', look: 'scapular', region: { kind: 'band', s: [3.8, 5.8], phi: [0.56, 0.86], soft: 0.3 } },
    { name: 'wingPit', look: 'down', region: { kind: 'blob', at: [3.8, 0.44], r: [0.3, 0.035], soft: 0.5 } },
    { name: 'tailCoverts', look: 'covert', region: { kind: 'band', s: [0, 1.2], phi: [0, 1] } },
    { name: 'undertail', look: 'undertail', region: { kind: 'band', s: [0, 1.4], phi: [0, 0.4], soft: 0.3 } },
    { name: 'body', look: 'body', region: { kind: 'band', s: [3.0, 5.6], phi: [0.3, 0.6], soft: 0.6 } },
    { name: 'head', look: 'head', region: { kind: 'band', s: [7.0, 11], phi: [0.2, 1] } },
    // face pattern: white collar, black bib, white cheek, black ear patch, chestnut cap
    { name: 'collar', look: 'collar', region: { kind: 'band', s: [5.9, 6.6], phi: [0, 0.7], soft: 0.4 } },
    { name: 'crown', look: 'crown', region: { kind: 'band', s: [8.2, 11], phi: [0.55, 1] } },
    { name: 'mask', look: 'mask', region: { kind: 'blob', at: [8.7, 0.28], r: [0.85, 0.19], pow: 2.4, soft: 0.4 } },
    { name: 'velvet', look: 'velvet', region: { kind: 'blob', at: [9.5, 0.34], r: [0.7, 0.15], soft: 0.25 } },
    { name: 'gorget', look: 'gorget', region: { kind: 'blob', at: [7.5, 0.06], r: [1.1, 0.27], pow: 3.0 } },
    { name: 'chin', look: 'gorget', region: { kind: 'blob', at: [8.8, 0.04], r: [1.0, 0.15] } },
    { name: 'postocular', look: 'stripe', region: { kind: 'blob', at: [8.7, 0.52], r: [0.34, 0.12], soft: 0.4 } },
  ],

  wing: {
    shoulder: [0.24, 0.80, -0.06],
    upper: 0.14, fore: 0.18, hand: 0.20,
    primaries: 10, secondaries: 9,
    primaryLen: [0.42, 0.95], secondaryLen: [0.34, 0.25],
    primaryWidth: 0.078, secondaryWidth: 0.080,
    rest: { from: [5.2, 93], to: [0.6, 147], width: [0.06, 0.13, 0.05], height: 0.04, cross: [0.8, -0.02] },
    color: 0x4a3624,
    sheen: 0x6b5238,
  },
  tail: { rectrices: 6, length: [0.62, 0.70], width: 0.17, droop: 34, restFan: 0.4, maxFan: 12, color: 0x463323 },
  legs: { spread: 0.09, hip: [0.10, 0.12, -0.05], toe: 0.095, perchRadius: 0.0405, color: 0x6b5540 },
  behaviour: {
    breathHz: [1.7, 2.9],
    holdCalm: [0.5, 2.0],
    holdAlert: [0.22, 0.9],
    saccade: [0.042, 0.0005],
    neckShare: [0.22, 0.3],
    blinkEvery: [2.2, 6.0],
    ruffleEvery: [45, 90],
    tailEvery: [4, 11],
    wingEvery: [10, 26],
    billUp: 6,
  },
};

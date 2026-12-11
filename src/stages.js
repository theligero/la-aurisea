// Datos de los niveles. Todos reutilizan la misma escena y las mismas físicas.
export const STAGES = [
  { name: 'Troya · Las últimas llamas', color: 0x40332b, border: 0xa78a56,
    time: 40, aura: 40, delay: 1800, mode: 'survival' },
  { name: 'La cueva de Polifemo · Nadie', color: 0x33363c, border: 0x8f9ca4,
    time: 0, aura: 0, delay: 3500, mode: 'boss', boss: 'Polifemo', bossHealth: 18 },
  { name: 'Las Sirenas · El canto de la perdición', color: 0x274448, border: 0x72aab2,
    time: 40, aura: 40, delay: 2100, mode: 'survival', ranged: true },
  { name: 'Eea · La isla de Circe', color: 0x343d2c, border: 0x91a56a,
    time: 0, aura: 0, delay: 3000, mode: 'boss', boss: 'Circe', bossHealth: 22, ranged: true },
  { name: 'Escila y Caribdis · Entre dos peligros', color: 0x283751, border: 0x7596bf,
    time: 45, aura: 50, delay: 1400, mode: 'survival', hazard: true },
  { name: 'Ítaca · El salón de los pretendientes', color: 0x534035, border: 0xc3a475,
    time: 0, aura: 0, delay: 1200, mode: 'clear', total: 16, bowOnly: true }
];

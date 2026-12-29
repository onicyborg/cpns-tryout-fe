import { BadgeCheck, BookType, Calculator, Flag, Grid3x3, Handshake, HeartHandshake, Landmark, Laptop, ListTree, Network, NotebookPen, Scale, Shapes, Shield, ShieldCheck, Shuffle, Signature, Sparkle, TrendingUp, UsersRound, type LucideIcon } from 'lucide-react';

/** Kategori baru dari bank soal tetap tampil dengan ikon umum. */
export const CATEGORY_ICONS: Record<string, LucideIcon> = {
  'twk-nasionalisme': Flag,
  'twk-integritas': Signature,
  'twk-bela-negara': Shield,
  'twk-empat-konsensus': Landmark,
  'twk-bahasa-indonesia': BookType,
  'tiu-silogisme': ListTree,
  'tiu-induktif': Sparkle,
  'tiu-analitis': Network,
  'tiu-berhitung': Calculator,
  'tiu-deret': TrendingUp,
  'tiu-perbandingan-kuantitatif': Scale,
  'tiu-soal-cerita': NotebookPen,
  'tiu-figural-serial': Shapes,
  'tiu-figural-analogi': Shuffle,
  'tiu-figural-matriks': Grid3x3,
  'tkp-pelayanan-publik': HeartHandshake,
  'tkp-jejaring-kerja': Handshake,
  'tkp-sosial-budaya': UsersRound,
  'tkp-tik': Laptop,
  'tkp-profesionalisme': BadgeCheck,
  'tkp-anti-radikalisme': ShieldCheck,
};

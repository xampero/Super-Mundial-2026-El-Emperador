// Firebase initialization — PRESERVED EXACTLY from the original game HTML.
// The user explicitly asked NOT to change the Firebase connection.
// Collections:
//   estado/main            → { players, pozo, gM, eM }
//   predicciones/{player}  → { [matchId]: { g1, g2 } }
//   auditoria              → auto-id docs with { ts, tipo, user, ... }

import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  doc,
  collection,
} from 'firebase/firestore';

// ⚠️  INSTRUCCIONES DE SEGURIDAD (del original):
// 1. Restringí esta key en: console.cloud.google.com/apis/credentials
//    → Editar key → Referentes HTTP → agregar tu dominio github.io
// 2. La API key de Firebase es pública por diseño, pero la restricción
//    de dominio evita que alguien la use desde otro sitio.
export const firebaseConfig = {
  apiKey: 'AIzaSyDIh-TVKSA6rDH5xCrpZJWIBfWQvj3UMn8',
  authDomain: 'juego-mundial.firebaseapp.com',
  projectId: 'juego-mundial',
  storageBucket: 'juego-mundial.firebasestorage.app',
  messagingSenderId: '1003743618755',
  appId: '1:1003743618755:web:949e16c6e4bc940e9ca476',
  databaseURL: 'https://juego-mundial-default-rtdb.firebaseio.com',
};

// ══════════════════════════════════════════════════
//  🔐 CREDENCIALES DEL ADMINISTRADOR (El Emperador)
// ══════════════════════════════════════════════════
export const ADMIN_USER = 'admin';
export const ADMIN_PASS = 'Mundial2026!';

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export const MAIN_REF = doc(db, 'estado', 'main');
export const AUDIT_COL = collection(db, 'auditoria');

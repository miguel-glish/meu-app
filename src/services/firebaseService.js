// Funções prontas para salvar dados no Firebase Firestore.
// Só use depois de configurar firebaseConfig.js com os dados reais do projeto.

import { doc, setDoc } from 'firebase/firestore';
import { db } from './firebaseConfig';

export async function salvarDadosUsuario(usuarioId, dados) {
  return setDoc(doc(db, 'usuarios', usuarioId), dados, { merge: true });
}

export async function salvarTreinosUsuario(usuarioId, treinos) {
  return setDoc(doc(db, 'treinos', usuarioId), { treinos, atualizadoEm: new Date().toISOString() }, { merge: true });
}

export async function salvarProgressoUsuario(usuarioId, progresso) {
  return setDoc(doc(db, 'progressos', usuarioId), { progresso, atualizadoEm: new Date().toISOString() }, { merge: true });
}

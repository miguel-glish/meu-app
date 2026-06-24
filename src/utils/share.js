import { Share } from 'react-native';

export async function compartilharApp() {
  await Share.share({ message: 'Estou usando o FitZone para acompanhar meus treinos! 💪' });
}

export async function compartilharTreino(diaNome, quantidade) {
  await Share.share({ message: `Meu treino de ${diaNome} no FitZone tem ${quantidade} exercício(s). Bora treinar! 💪` });
}

export async function compartilharProgresso(progresso) {
  await Share.share({
    message: `Meu progresso no FitZone: ${progresso.treinosRealizados} treino(s), ${progresso.seriesConcluidas} série(s) e ${progresso.exerciciosConcluidos} exercício(s) concluído(s)! 💪`,
  });
}

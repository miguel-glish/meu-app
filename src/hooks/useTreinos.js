import { Audio } from 'expo-av';
import { useEffect, useRef, useState } from 'react';
import { Alert, Vibration } from 'react-native';
import { DIAS, corAleatoria, imagemAleatoria } from '../constants/treinos-data';

const treinosIniciais = {};
DIAS.forEach((d) => { treinosIniciais[d.id] = []; });

const historicoInicial = {};
DIAS.forEach((d) => { historicoInicial[d.id] = 0; });

export function useTreinos() {
  const [tela, setTela] = useState('home');
  const [diaAtivo, setDiaAtivo] = useState(null);

  const [nomeAluno, setNomeAluno] = useState('');
  const [nomeTemp, setNomeTemp] = useState('');
  const [temaEscuro, setTemaEscuro] = useState(true);

  const [treinos, setTreinos] = useState(treinosIniciais);
  const [progresso, setProgresso] = useState({
    treinosRealizados: 0,
    seriesConcluidas: 0,
    exerciciosConcluidos: 0,
    historicoSemanal: historicoInicial,
  });

  const [exercicioAtivo, setExercicioAtivo] = useState(null);
  const [treinoIniciado, setTreinoIniciado] = useState(false);
  const [serieAtual, setSerieAtual] = useState(1);

  const [modoSelecao, setModoSelecao] = useState(false);
  const [selecionados, setSelecionados] = useState([]);

  const [modalVisivel, setModalVisivel] = useState(false);
  const [novoNome, setNovoNome] = useState('');
  const [novoGrupo, setNovoGrupo] = useState('Peito');
  const [novaSeries, setNovaSeries] = useState('3x10');
  const [novoDescanso, setNovoDescanso] = useState(60);
  const [novaDific, setNovaDific] = useState('Médio');
  const [sugestoesFilt, setSugestoesFilt] = useState([]);

  const [timerAtivo, setTimerAtivo] = useState(false);
  const [timerSeg, setTimerSeg] = useState(0);
  const timerRef = useRef(null);
  const soundRef = useRef(null);

  useEffect(() => {
    if (timerAtivo && timerSeg > 0) {
      timerRef.current = setTimeout(() => setTimerSeg((s) => s - 1), 1000);
    } else if (timerAtivo && timerSeg === 0) {
      setTimerAtivo(false);
      tocarSom();
    }
    return () => clearTimeout(timerRef.current);
  }, [timerAtivo, timerSeg]);

  async function tocarSom() {
    try {
      await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
      const { sound } = await Audio.Sound.createAsync(
        { uri: 'https://www.soundjay.com/buttons/sounds/beep-07a.mp3' },
        { shouldPlay: true }
      );
      soundRef.current = sound;
    } catch (_) {}
    Vibration.vibrate([0, 400, 200, 400, 200, 400]);
  }

  function iniciarTimer(seg) {
    clearTimeout(timerRef.current);
    setTimerSeg(seg);
    setTimerAtivo(true);
  }

  function pararTimer() {
    clearTimeout(timerRef.current);
    setTimerAtivo(false);
  }

  function registrarTreinoConcluido(totalSeries) {
    setProgresso((prev) => ({
      treinosRealizados: prev.treinosRealizados + 1,
      seriesConcluidas: prev.seriesConcluidas + totalSeries,
      exerciciosConcluidos: prev.exerciciosConcluidos + 1,
      historicoSemanal: {
        ...prev.historicoSemanal,
        [diaAtivo]: (prev.historicoSemanal[diaAtivo] || 0) + 1,
      },
    }));
  }

  function adicionarExercicio() {
    if (!novoNome.trim()) {
      Alert.alert('Atenção', 'Digite o nome do exercício!');
      return;
    }
    const novo = {
      id: Date.now().toString(),
      nome: novoNome.trim(),
      grupo: novoGrupo,
      series: novaSeries,
      descanso: `${novoDescanso}s`,
      descansoSeg: novoDescanso,
      imagem: imagemAleatoria(),
      descricao: `Execute ${novoNome.trim()} com foco na contração muscular e boa postura durante todo o movimento.`,
      dificuldade: novaDific,
      cor: corAleatoria(),
    };
    setTreinos((prev) => ({ ...prev, [diaAtivo]: [...prev[diaAtivo], novo] }));
    fecharModal();
  }

  function fecharModal() {
    setModalVisivel(false);
    setNovoNome('');
    setNovoGrupo('Peito');
    setNovaSeries('3x10');
    setNovoDescanso(60);
    setNovaDific('Médio');
    setSugestoesFilt([]);
  }

  function filtrarSugestoes(texto, SUGESTOES) {
    setNovoNome(texto);
    setSugestoesFilt(texto.length >= 2 ? SUGESTOES.filter((s) => s.toLowerCase().includes(texto.toLowerCase())).slice(0, 4) : []);
  }

  function toggleSelecao(id) {
    setSelecionados((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  }

  function excluirSelecionados() {
    Alert.alert('Excluir exercícios', `Deseja excluir ${selecionados.length} exercício(s)?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => {
          setTreinos((prev) => ({ ...prev, [diaAtivo]: prev[diaAtivo].filter((e) => !selecionados.includes(e.id)) }));
          setSelecionados([]);
          setModoSelecao(false);
        },
      },
    ]);
  }

  function cancelarSelecao() {
    setSelecionados([]);
    setModoSelecao(false);
  }

  return {
    tela, setTela, diaAtivo, setDiaAtivo,
    nomeAluno, setNomeAluno, nomeTemp, setNomeTemp,
    temaEscuro, setTemaEscuro,
    treinos, setTreinos, progresso, registrarTreinoConcluido,
    exercicioAtivo, setExercicioAtivo, treinoIniciado, setTreinoIniciado, serieAtual, setSerieAtual,
    modoSelecao, setModoSelecao, selecionados, setSelecionados,
    toggleSelecao, excluirSelecionados, cancelarSelecao,
    modalVisivel, setModalVisivel,
    novoNome, setNovoNome, novoGrupo, setNovoGrupo,
    novaSeries, setNovaSeries, novoDescanso, setNovoDescanso,
    novaDific, setNovaDific, sugestoesFilt, setSugestoesFilt,
    adicionarExercicio, fecharModal, filtrarSugestoes,
    timerAtivo, timerSeg, setTimerSeg, iniciarTimer, pararTimer,
  };
}

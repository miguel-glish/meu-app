import { View } from 'react-native';
import { useState } from 'react';
import { MOTIVACIONAIS } from '../constants/treinos-data';
import TelaHome from '../components/telas/TelaHome';
import TelaInicio from '../components/telas/TelaInicio';
import TelaDias from '../components/telas/TelaDias';
import TelaLista from '../components/telas/TelaLista';
import TelaTreino from '../components/telas/TelaTreino';
import TelaProgresso from '../components/telas/TelaProgresso';
import TelaConfiguracoes from '../components/telas/TelaConfiguracoes';
import BottomTabs from '../components/navigation/BottomTabs';
import { useTreinos } from '../hooks/useTreinos';

const DIAS_SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];

export default function App() {
  const t = useTreinos();
  const hojeId = DIAS_SEMANA[new Date().getDay()];
  const [fraseMotivacional] = useState(MOTIVACIONAIS[Math.floor(Math.random() * MOTIVACIONAIS.length)]);

  function renderTela() {
    if (t.tela === 'home') {
      return <TelaHome nomeTemp={t.nomeTemp} setNomeTemp={t.setNomeTemp} setNomeAluno={t.setNomeAluno} setTela={t.setTela} />;
    }

    if (t.tela === 'inicio') {
      return <TelaInicio nomeAluno={t.nomeAluno} fraseMotivacional={fraseMotivacional} setTela={t.setTela} />;
    }

    if (t.tela === 'dias') {
      return (
        <TelaDias
          nomeAluno={t.nomeAluno}
          fraseMotivacional={fraseMotivacional}
          hojeId={hojeId}
          treinos={t.treinos}
          setDiaAtivo={t.setDiaAtivo}
          setModoSelecao={t.setModoSelecao}
          setSelecionados={t.setSelecionados}
          setTela={t.setTela}
        />
      );
    }

    if (t.tela === 'lista') {
      return (
        <TelaLista
          diaAtivo={t.diaAtivo}
          treinos={t.treinos}
          modoSelecao={t.modoSelecao}
          setModoSelecao={t.setModoSelecao}
          selecionados={t.selecionados}
          setSelecionados={t.setSelecionados}
          toggleSelecao={t.toggleSelecao}
          excluirSelecionados={t.excluirSelecionados}
          cancelarSelecao={t.cancelarSelecao}
          setExercicioAtivo={t.setExercicioAtivo}
          setTela={t.setTela}
          setTreinoIniciado={t.setTreinoIniciado}
          setSerieAtual={t.setSerieAtual}
          pararTimer={t.pararTimer}
          modalVisivel={t.modalVisivel}
          setModalVisivel={t.setModalVisivel}
          novoNome={t.novoNome}
          novoGrupo={t.novoGrupo}
          setNovoGrupo={t.setNovoGrupo}
          novaSeries={t.novaSeries}
          setNovaSeries={t.setNovaSeries}
          novoDescanso={t.novoDescanso}
          setNovoDescanso={t.setNovoDescanso}
          novaDific={t.novaDific}
          setNovaDific={t.setNovaDific}
          sugestoesFilt={t.sugestoesFilt}
          setSugestoesFilt={t.setSugestoesFilt}
          filtrarSugestoes={t.filtrarSugestoes}
          fecharModal={t.fecharModal}
          adicionarExercicio={t.adicionarExercicio}
        />
      );
    }

    if (t.tela === 'treino' && t.exercicioAtivo) {
      return (
        <TelaTreino
          exercicioAtivo={t.exercicioAtivo}
          treinoIniciado={t.treinoIniciado}
          setTreinoIniciado={t.setTreinoIniciado}
          serieAtual={t.serieAtual}
          setSerieAtual={t.setSerieAtual}
          timerAtivo={t.timerAtivo}
          timerSeg={t.timerSeg}
          setTimerSeg={t.setTimerSeg}
          iniciarTimer={t.iniciarTimer}
          pararTimer={t.pararTimer}
          setTela={t.setTela}
          registrarTreinoConcluido={t.registrarTreinoConcluido}
        />
      );
    }

    if (t.tela === 'progresso') return <TelaProgresso progresso={t.progresso} />;

    if (t.tela === 'config') {
      return <TelaConfiguracoes nomeAluno={t.nomeAluno} temaEscuro={t.temaEscuro} setTemaEscuro={t.setTemaEscuro} />;
    }

    return <TelaInicio nomeAluno={t.nomeAluno} fraseMotivacional={fraseMotivacional} setTela={t.setTela} />;
  }

  const mostrarTabs = t.tela !== 'home';

  return (
    <View style={{ flex: 1, backgroundColor: '#090A12' }}>
      <View style={{ flex: 1 }}>{renderTela()}</View>
      {mostrarTabs && <BottomTabs telaAtual={t.tela} setTela={t.setTela} />}
    </View>
  );
}

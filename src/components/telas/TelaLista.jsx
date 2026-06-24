import { FlatList, SafeAreaView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { DIAS } from '../../constants/treinos-data';
import { compartilharTreino } from '../../utils/share';
import { sharedStyles as s } from '../../styles/shared-styles';
import ExercicioCard from './ExercicioCard';
import ModalAdicionarExercicio from './ModalAdicionarExercicio';
import { listaStyles as ls } from './TelaLista.styles';

export default function TelaLista({
  diaAtivo,
  treinos,
  modoSelecao, setModoSelecao,
  selecionados, setSelecionados,
  toggleSelecao,
  excluirSelecionados,
  cancelarSelecao,
  setExercicioAtivo,
  setTela,
  setTreinoIniciado,
  setSerieAtual,
  pararTimer,
  modalVisivel, setModalVisivel,
  novoNome, novoGrupo, setNovoGrupo,
  novaSeries, setNovaSeries,
  novoDescanso, setNovoDescanso,
  novaDific, setNovaDific,
  sugestoesFilt, setSugestoesFilt,
  filtrarSugestoes, fecharModal, adicionarExercicio,
}) {
  const diaInfo = DIAS.find((d) => d.id === diaAtivo);
  const lista = treinos[diaAtivo] || [];

  function abrirExercicio(item) {
    if (modoSelecao) {
      toggleSelecao(item.id);
      return;
    }
    setExercicioAtivo(item);
    setTela('treino');
    setTreinoIniciado(false);
    setSerieAtual(1);
    pararTimer();
  }

  function renderItem({ item }) {
    const sel = selecionados.includes(item.id);
    return (
      <ExercicioCard
        item={item}
        selecionado={sel}
        modoSelecao={modoSelecao}
        onPress={() => abrirExercicio(item)}
        onLongPress={() => { setModoSelecao(true); toggleSelecao(item.id); }}
      />
    );
  }

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#090A12" />

      <View style={s.header}>
        <TouchableOpacity onPress={() => { cancelarSelecao(); setTela('dias'); }}>
          <Text style={s.voltar}>← Dias</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={s.headerTitle}>{diaInfo?.emoji} {diaInfo?.nome}</Text>
          <Text style={s.headerSub}>{lista.length} exercício{lista.length !== 1 ? 's' : ''}</Text>
        </View>

        {modoSelecao ? (
          <View style={s.row}>
            <TouchableOpacity style={ls.btnExcluir} onPress={excluirSelecionados} disabled={selecionados.length === 0}>
              <Text style={ls.btnExcluirTxt}>🗑 Excluir ({selecionados.length})</Text>
            </TouchableOpacity>
            <TouchableOpacity style={ls.btnCancelarSel} onPress={cancelarSelecao}>
              <Text style={ls.btnCancelarSelTxt}>✕</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={s.row}>
            <TouchableOpacity style={ls.btnCompartilhar} onPress={() => compartilharTreino(diaInfo?.nome || 'hoje', lista.length)}>
              <Text style={ls.btnAdicionarTxt}>↗</Text>
            </TouchableOpacity>
            <TouchableOpacity style={ls.btnAdicionar} onPress={() => setModalVisivel(true)}>
              <Text style={ls.btnAdicionarTxt}>+ Novo</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {lista.length === 0 ? (
        <View style={ls.vazio}>
          <Text style={ls.vazioEmoji}>🏋️</Text>
          <Text style={ls.vazioTxt}>Nenhum exercício ainda</Text>
          <Text style={ls.vazioSub}>Toque em "+ Novo" para adicionar</Text>
        </View>
      ) : (
        <FlatList
          data={lista}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={ls.listaPad}
          showsVerticalScrollIndicator={false}
        />
      )}

      {modoSelecao && lista.length > 0 && (
        <TouchableOpacity
          style={ls.btnSelecionarTodos}
          onPress={() => setSelecionados(
            selecionados.length === lista.length ? [] : lista.map((e) => e.id)
          )}
        >
          <Text style={ls.btnSelecionarTodosTxt}>
            {selecionados.length === lista.length ? 'Desmarcar todos' : 'Selecionar todos'}
          </Text>
        </TouchableOpacity>
      )}

      <ModalAdicionarExercicio
        visivel={modalVisivel}
        novoNome={novoNome}
        novoGrupo={novoGrupo} setNovoGrupo={setNovoGrupo}
        novaSeries={novaSeries} setNovaSeries={setNovaSeries}
        novoDescanso={novoDescanso} setNovoDescanso={setNovoDescanso}
        novaDific={novaDific} setNovaDific={setNovaDific}
        sugestoesFilt={sugestoesFilt} setSugestoesFilt={setSugestoesFilt}
        filtrarSugestoes={filtrarSugestoes}
        fecharModal={fecharModal}
        adicionarExercicio={adicionarExercicio}
      />
    </SafeAreaView>
  );
}

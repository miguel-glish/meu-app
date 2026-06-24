import { Image, SafeAreaView, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { sharedStyles as s } from '../../styles/shared-styles';
import ProgressoTreino from './ProgressoTreino';
import { treinoStyles as ts } from './TelaTreino.styles';
import TimerDescanso from './TimerDescanso';
import { compartilharTreino } from '../../utils/share';

export default function TelaTreino({
  exercicioAtivo,
  treinoIniciado, setTreinoIniciado,
  serieAtual, setSerieAtual,
  timerAtivo, timerSeg, setTimerSeg,
  iniciarTimer, pararTimer,
  setTela,
  registrarTreinoConcluido,
}) {
  const totalSeries = parseInt(exercicioAtivo.series.split('x')[0], 10) || 3;
  const descansoSeg = exercicioAtivo.descansoSeg || 60;

  function voltarParaLista() {
    setTela('lista');
    pararTimer();
  }

  function completarSerie() {
    setSerieAtual((sv) => sv + 1);
    if (serieAtual < totalSeries) iniciarTimer(descansoSeg);
  }

  function finalizarTreino() {
    registrarTreinoConcluido(totalSeries);
    setTela('progresso');
    setTreinoIniciado(false);
    setSerieAtual(1);
    pararTimer();
  }

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#090A12" />
      <ScrollView contentContainerStyle={ts.treinoContainer}>

        <View style={ts.heroBox}>
          <Image source={{ uri: exercicioAtivo.imagem }} style={ts.heroImg} resizeMode="cover" />
          <View style={ts.heroOverlay} />
          <TouchableOpacity style={ts.voltarHero} onPress={voltarParaLista}>
            <Text style={s.voltar}>← Lista</Text>
          </TouchableOpacity>
          <TouchableOpacity style={ts.compartilharHero} onPress={() => compartilharTreino(exercicioAtivo.nome, 1)}>
            <Text style={s.voltar}>↗ Compartilhar</Text>
          </TouchableOpacity>
          <View style={ts.heroTexto}>
            <View style={[ts.grupoBadge, { backgroundColor: exercicioAtivo.cor }]}>
              <Text style={s.badgeTxt}>{exercicioAtivo.grupo}</Text>
            </View>
            <Text style={ts.heroNome}>{exercicioAtivo.nome}</Text>
          </View>
        </View>

        <View style={ts.infoRow}>
          {[
            { icon: '🔁', label: 'Séries', val: exercicioAtivo.series },
            { icon: '⏱', label: 'Descanso', val: exercicioAtivo.descanso },
            { icon: '📊', label: 'Nível', val: exercicioAtivo.dificuldade },
          ].map((i) => (
            <View key={i.label} style={ts.infoCard}>
              <Text style={ts.infoIcon}>{i.icon}</Text>
              <Text style={ts.infoValue}>{i.val}</Text>
              <Text style={ts.infoLabel}>{i.label}</Text>
            </View>
          ))}
        </View>

        <View style={[s.card, { marginHorizontal: 16 }]}>
          <Text style={s.label}>📋  Como executar</Text>
          <Text style={ts.descricaoTxt}>{exercicioAtivo.descricao}</Text>
        </View>

        <TimerDescanso
          exercicioAtivo={exercicioAtivo}
          timerAtivo={timerAtivo}
          timerSeg={timerSeg}
          setTimerSeg={setTimerSeg}
          descansoSeg={descansoSeg}
          iniciarTimer={iniciarTimer}
          pararTimer={pararTimer}
        />

        {treinoIniciado && <ProgressoTreino totalSeries={totalSeries} serieAtual={serieAtual} />}

        {!treinoIniciado ? (
          <TouchableOpacity style={[s.btnPrimario, { marginHorizontal: 16, marginTop: 16, backgroundColor: exercicioAtivo.cor }]} onPress={() => setTreinoIniciado(true)}>
            <Text style={s.btnTxt}>▶  INICIAR TREINO</Text>
          </TouchableOpacity>
        ) : serieAtual <= totalSeries ? (
          <TouchableOpacity style={[s.btnPrimario, { marginHorizontal: 16, marginTop: 16, backgroundColor: exercicioAtivo.cor }]} onPress={completarSerie}>
            <Text style={s.btnTxt}>✓  COMPLETAR SÉRIE {serieAtual}</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={[s.btnPrimario, { marginHorizontal: 16, marginTop: 16, backgroundColor: '#26C485' }]} onPress={finalizarTreino}>
            <Text style={s.btnTxt}>🎉  FINALIZAR E VER PROGRESSO</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

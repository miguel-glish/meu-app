import { Text, TouchableOpacity, View } from 'react-native';
import { sharedStyles as s } from '../../styles/shared-styles';
import { treinoStyles as ts } from './TelaTreino.styles';

export default function TimerDescanso({
  exercicioAtivo,
  timerAtivo,
  timerSeg, setTimerSeg,
  descansoSeg,
  iniciarTimer,
  pararTimer,
}) {
  const timerPorc = timerSeg / descansoSeg;
  const timerCor =
    timerSeg > descansoSeg * 0.5 ? '#26C485' : timerSeg > descansoSeg * 0.2 ? '#F7B731' : '#E63946';

  return (
    <View style={[s.card, { marginHorizontal: 16, marginTop: 16, alignItems: 'center' }]}>
      <Text style={s.label}>⏳  Timer de Descanso</Text>
      <View style={[ts.timerCirc, { borderColor: timerAtivo ? timerCor : '#333' }]}>
        <Text style={[ts.timerNum, { color: timerAtivo ? timerCor : '#555' }]}>
          {timerAtivo || timerSeg > 0 ? timerSeg : descansoSeg}
        </Text>
        <Text style={ts.timerLabel}>seg</Text>
      </View>
      {timerAtivo && (
        <View style={ts.timerBarFundo}>
          <View style={[ts.timerBarFill, { width: `${Math.max(timerPorc * 100, 0)}%`, backgroundColor: timerCor }]} />
        </View>
      )}
      <View style={[s.row, { gap: 12 }]}>
        <TouchableOpacity
          style={[ts.timerBtn, { backgroundColor: timerAtivo ? '#333' : exercicioAtivo.cor }]}
          onPress={() => (timerAtivo ? pararTimer() : iniciarTimer(timerSeg > 0 ? timerSeg : descansoSeg))}
        >
          <Text style={s.btnTxt}>{timerAtivo ? '⏸ Pausar' : '▶ Iniciar'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[ts.timerBtn, { backgroundColor: '#2A2A2A' }]}
          onPress={() => { pararTimer(); setTimerSeg(descansoSeg); }}
        >
          <Text style={s.btnTxt}>↺ Reset</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

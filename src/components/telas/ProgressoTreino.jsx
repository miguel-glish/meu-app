import { Text, View } from 'react-native';
import { sharedStyles as s } from '../../styles/shared-styles';
import { treinoStyles as ts } from './TelaTreino.styles';

export default function ProgressoTreino({ totalSeries, serieAtual }) {
  return (
    <View style={[s.card, { marginHorizontal: 16, marginTop: 16 }]}>
      <Text style={s.label}>⚡  Progresso do treino</Text>
      <View style={[s.row, { gap: 10, marginBottom: 12, flexWrap: 'wrap' }]}>
        {Array.from({ length: totalSeries }).map((_, i) => (
          <View
            key={i}
            style={[
              ts.serieDot,
              i < serieAtual - 1 && ts.serieDotFeita,
              i === serieAtual - 1 && ts.serieDotAtiva,
            ]}
          >
            <Text style={ts.serieDotTxt}>{i + 1}</Text>
          </View>
        ))}
      </View>
      <Text style={ts.progressoTxt}>
        {serieAtual <= totalSeries ? `Série ${serieAtual} de ${totalSeries}` : '✅  Treino concluído!'}
      </Text>
    </View>
  );
}

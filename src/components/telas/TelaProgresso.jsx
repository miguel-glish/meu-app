import { SafeAreaView, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { sharedStyles as s } from '../../styles/shared-styles';
import { progressoStyles as ps } from './TelaProgresso.styles';
import { DIAS } from '../../constants/treinos-data';
import { compartilharProgresso } from '../../utils/share';

export default function TelaProgresso({ progresso }) {
  const metaSemanal = 7;
  const porcentagem = Math.min((progresso.treinosRealizados / metaSemanal) * 100, 100);

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#090A12" />
      <ScrollView contentContainerStyle={ps.container}>
        <Text style={ps.titulo}>📊 Progresso</Text>
        <Text style={ps.subtitulo}>Acompanhe sua evolução nos treinos</Text>

        <View style={ps.grid}>
          <View style={ps.card}><Text style={ps.numero}>{progresso.treinosRealizados}</Text><Text style={ps.label}>Treinos realizados</Text></View>
          <View style={ps.card}><Text style={ps.numero}>{progresso.seriesConcluidas}</Text><Text style={ps.label}>Séries concluídas</Text></View>
          <View style={ps.card}><Text style={ps.numero}>{progresso.exerciciosConcluidos}</Text><Text style={ps.label}>Exercícios concluídos</Text></View>
        </View>

        <View style={s.card}>
          <Text style={s.label}>🎯 Barra de progresso semanal</Text>
          <View style={ps.barraFundo}><View style={[ps.barraFill, { width: `${porcentagem}%` }]} /></View>
          <Text style={ps.textoBarra}>{Math.round(porcentagem)}% da meta semanal</Text>
        </View>

        <View style={s.card}>
          <Text style={s.label}>📅 Histórico semanal</Text>
          {DIAS.map((dia) => (
            <View key={dia.id} style={ps.historicoItem}>
              <Text style={ps.dia}>{dia.emoji} {dia.nome}</Text>
              <Text style={ps.qtd}>{progresso.historicoSemanal[dia.id] || 0} treino(s)</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={s.btnPrimario} onPress={() => compartilharProgresso(progresso)}>
          <Text style={s.btnTxt}>↗ COMPARTILHAR PROGRESSO</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

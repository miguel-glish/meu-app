import { SafeAreaView, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { DIAS } from '../../constants/treinos-data';
import { sharedStyles as s } from '../../styles/shared-styles';
import { diasStyles as ds } from './TelaDias.styles';

export default function TelaDias({
  nomeAluno,
  fraseMotivacional,
  hojeId,
  treinos,
  setDiaAtivo,
  setModoSelecao,
  setSelecionados,
  setTela,
}) {
  function abrirDia(diaId) {
    setDiaAtivo(diaId);
    setModoSelecao(false);
    setSelecionados([]);
    setTela('lista');
  }

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#090A12" />

      <View style={s.header}>
        <TouchableOpacity onPress={() => setTela('home')}>
          <Text style={s.voltar}>← Voltar</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={s.headerTitle}>Olá, {nomeAluno}! 💪</Text>
          <Text style={s.headerSub}>{fraseMotivacional}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={ds.diasContainer}>
        {DIAS.map((dia) => {
          const gruposDoDia = [...new Set(treinos[dia.id].map((t) => t.grupo))];
          const resumoGrupos = gruposDoDia.length > 0 ? gruposDoDia.join(', ') : 'Nenhum exercício';
          const isHoje = dia.id === hojeId;
          return (
            <TouchableOpacity
              key={dia.id}
              style={[ds.diaCard, isHoje && ds.diaCardHoje]}
              onPress={() => abrirDia(dia.id)}
              activeOpacity={0.85}
            >
              <Text style={ds.diaEmoji}>{dia.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={ds.diaNome}>{dia.nome}</Text>
                <Text style={ds.diaQtd}>{resumoGrupos}</Text>
              </View>
              <Text style={ds.diaSetinha}>›</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

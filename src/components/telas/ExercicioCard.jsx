import { Image, Text, TouchableOpacity, View } from 'react-native';
import { listaStyles as ls } from './TelaLista.styles';

function DifTag({ nivel }) {
  const cores = { Fácil: '#26C485', Médio: '#F7B731', Difícil: '#E63946' };
  return (
    <View style={[ls.difTag, { backgroundColor: cores[nivel] + '30', borderColor: cores[nivel] }]}>
      <Text style={[ls.difTxt, { color: cores[nivel] }]}>{nivel}</Text>
    </View>
  );
}

export default function ExercicioCard({ item, selecionado, modoSelecao, onPress, onLongPress }) {
  return (
    <TouchableOpacity
      style={[ls.exercicioCard, selecionado && ls.exercicioCardSel]}
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.88}
    >
      {modoSelecao && (
        <View style={[ls.checkbox, selecionado && ls.checkboxSel]}>
          {selecionado && <Text style={ls.checkmark}>✓</Text>}
        </View>
      )}
      <Image source={{ uri: item.imagem }} style={ls.exercicioImg} resizeMode="cover" />
      <View style={[ls.exercicioBadge, { backgroundColor: item.cor }]}>
        <Text style={ls.badgeTxt}>{item.grupo}</Text>
      </View>
      <View style={ls.exercicioInfo}>
        <Text style={ls.exercicioNome}>{item.nome}</Text>
        <View style={ls.exercicioMeta}>
          <Text style={ls.metaTxt}>🔁 {item.series}</Text>
          <Text style={ls.metaTxt}>⏱ {item.descanso}</Text>
          <DifTag nivel={item.dificuldade} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

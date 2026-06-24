import { Animated, Text, TouchableOpacity, View } from 'react-native';
import { useEffect, useRef } from 'react';
import { tabStyles as ts } from './BottomTabs.styles';

const ABAS = [
  { id: 'inicio', label: 'Home', icon: '🏠' },
  { id: 'dias', label: 'Treinos', icon: '📅' },
  { id: 'progresso', label: 'Progresso', icon: '📊' },
  { id: 'config', label: 'Config.', icon: '⚙️' },
];

export default function BottomTabs({ telaAtual, setTela }) {
  const escala = useRef(new Animated.Value(1)).current;

  function abrirAba(id) {
    Animated.sequence([
      Animated.timing(escala, { toValue: 0.96, duration: 80, useNativeDriver: true }),
      Animated.timing(escala, { toValue: 1, duration: 120, useNativeDriver: true }),
    ]).start();
    setTela(id);
  }

  function abaAtiva(id) {
    if (id === 'dias') return ['dias', 'lista', 'treino'].includes(telaAtual);
    return telaAtual === id;
  }

  return (
    <Animated.View style={[ts.container, { transform: [{ scale: escala }] }]}>
      {ABAS.map((aba) => {
        const ativa = abaAtiva(aba.id);
        return (
          <TouchableOpacity key={aba.id} style={ts.item} activeOpacity={0.8} onPress={() => abrirAba(aba.id)}>
            <View style={[ts.iconBox, ativa && ts.iconBoxAtivo]}>
              <Text style={ts.icon}>{aba.icon}</Text>
            </View>
            <Text style={[ts.label, ativa && ts.labelAtivo]}>{aba.label}</Text>
            {ativa && <View style={ts.indicador} />}
          </TouchableOpacity>
        );
      })}
    </Animated.View>
  );
}

import { ScrollView, StatusBar, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import { SafeAreaView } from 'react-native';
import { sharedStyles as s } from '../../styles/shared-styles';
import { homeStyles as hs } from './TelaHome.styles';

export default function TelaHome({ nomeTemp, setNomeTemp, setNomeAluno, setTela }) {
  function entrar() {
    if (!nomeTemp.trim()) {
      Alert.alert('Atenção', 'Insira seu nome!');
      return;
    }
    setNomeAluno(nomeTemp.trim());
    setTela('inicio');
  }

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#090A12" />
      <ScrollView contentContainerStyle={hs.homeContainer}>
        <View style={hs.logoBox}>
          <Text style={hs.logoIcon}>💪</Text>
          <Text style={hs.logoTitle}>FIT<Text style={hs.logoAccent}>ZONE</Text></Text>
          <Text style={hs.logoSub}>Seu aplicativo de treino</Text>
        </View>

        <View style={s.card}>
          <Text style={s.label}>👤  Como devemos te chamar?</Text>
          <TextInput
            style={s.input}
            placeholder="Digite seu nome aqui..."
            placeholderTextColor="#555"
            value={nomeTemp}
            onChangeText={setNomeTemp}
            maxLength={30}
          />
        </View>

        <View style={s.card}>
          <Text style={s.label}>🎓  Grupo 2 — Turma de App</Text>
          <View style={s.row}>
            {['Miguel', 'Cauã', 'Pedro'].map((m) => (
              <View key={m} style={hs.membroTag}>
                <Text style={hs.membroText}>{m}</Text>
              </View>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={[s.btnPrimario, !nomeTemp.trim() && s.btnOff]}
          onPress={entrar}
        >
          <Text style={s.btnTxt}>ENTRAR NO APP  →</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

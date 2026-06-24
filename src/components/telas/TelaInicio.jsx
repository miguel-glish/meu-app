import { SafeAreaView, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { sharedStyles as s } from '../../styles/shared-styles';
import { homeStyles as hs } from './TelaHome.styles';
import { compartilharApp } from '../../utils/share';

export default function TelaInicio({ nomeAluno, fraseMotivacional, setTela }) {
  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#090A12" />
      <ScrollView contentContainerStyle={hs.homeContainer}>
        <View style={hs.logoBox}>
          <Text style={hs.logoIcon}>💪</Text>
          <Text style={hs.logoTitle}>FIT<Text style={hs.logoAccent}>ZONE</Text></Text>
          <Text style={hs.logoSub}>Bem-vindo, {nomeAluno || 'aluno'}</Text>
        </View>

        <View style={s.card}>
          <Text style={s.label}>🔥  Motivação do dia</Text>
          <Text style={{ color: '#FFFFFF', fontSize: 17, fontWeight: '800', lineHeight: 25 }}>{fraseMotivacional}</Text>
        </View>

        <TouchableOpacity style={s.btnPrimario} onPress={() => setTela('dias')}>
          <Text style={s.btnTxt}>📅 VER TREINOS</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[s.btnPrimario, { backgroundColor: '#20283A' }]} onPress={compartilharApp}>
          <Text style={s.btnTxt}>↗ COMPARTILHAR APP</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

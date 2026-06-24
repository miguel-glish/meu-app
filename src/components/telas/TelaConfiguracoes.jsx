import { Image, SafeAreaView, ScrollView, StatusBar, Switch, Text, TouchableOpacity, View } from 'react-native';
import { sharedStyles as s } from '../../styles/shared-styles';
import { configStyles as cs } from './TelaConfiguracoes.styles';
import { compartilharApp } from '../../utils/share';

export default function TelaConfiguracoes({ nomeAluno, temaEscuro, setTemaEscuro }) {
  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#090A12" />
      <ScrollView contentContainerStyle={cs.container}>
        <Text style={cs.titulo}>⚙️ Configurações</Text>

        <View style={s.card}>
          <Text style={s.label}>👤 Nome do usuário</Text>
          <Text style={cs.valor}>{nomeAluno || 'Usuário FitZone'}</Text>
        </View>

        <View style={s.card}>
          <View style={cs.linha}>
            <View>
              <Text style={s.label}>🌙 Tema escuro/claro</Text>
              <Text style={cs.sub}>Controle visual preparado para evolução futura</Text>
            </View>
            <Switch value={temaEscuro} onValueChange={setTemaEscuro} />
          </View>
        </View>

        <View style={s.card}>
          <Text style={s.label}>🔥 Firebase</Text>
          <Image
            source={{ uri: 'https://firebase.google.com/static/images/brand-guidelines/logo-standard.png' }}
            style={cs.firebaseLogo}
            resizeMode="contain"
          />
          <Text style={cs.sub}>Integração preparada para salvar usuários, sincronizar exercícios e armazenar progresso.</Text>
        </View>

        <View style={s.card}>
          <Text style={s.label}>ℹ️ Informações do aplicativo</Text>
          <Text style={cs.valor}>FitZone — aplicativo React Native de treinos</Text>
          <Text style={cs.sub}>Projeto escolar desenvolvido para organizar treinos e acompanhar evolução.</Text>
        </View>

        <TouchableOpacity style={s.btnPrimario} onPress={compartilharApp}>
          <Text style={s.btnTxt}>↗ COMPARTILHAR APLICATIVO</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

import { StyleSheet } from 'react-native';

export const configStyles = StyleSheet.create({
  container: { padding: 18, paddingBottom: 36, gap: 16, backgroundColor: '#090A12' },
  titulo: { color: '#FFFFFF', fontSize: 28, fontWeight: '900', marginTop: 8 },
  valor: { color: '#FFFFFF', fontSize: 17, fontWeight: '900' },
  sub: { color: '#8B98AA', fontSize: 13, fontWeight: '700', lineHeight: 20, marginTop: 6 },
  linha: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  firebaseLogo: { width: '100%', height: 70, marginBottom: 12, backgroundColor: '#FFFFFF', borderRadius: 14 },
});

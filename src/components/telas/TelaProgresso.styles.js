import { StyleSheet } from 'react-native';

export const progressoStyles = StyleSheet.create({
  container: { padding: 18, paddingBottom: 36, gap: 16, backgroundColor: '#090A12' },
  titulo: { color: '#FFFFFF', fontSize: 28, fontWeight: '900', marginTop: 8 },
  subtitulo: { color: '#8B98AA', fontSize: 14, fontWeight: '700', marginBottom: 4 },
  grid: { flexDirection: 'row', gap: 10 },
  card: { flex: 1, backgroundColor: '#121826', borderRadius: 18, padding: 14, borderWidth: 1, borderColor: '#263146' },
  numero: { color: '#FF8A55', fontSize: 26, fontWeight: '900', textAlign: 'center' },
  label: { color: '#CBD5E1', fontSize: 11, fontWeight: '800', textAlign: 'center', marginTop: 6 },
  barraFundo: { width: '100%', height: 12, backgroundColor: '#20283A', borderRadius: 999, overflow: 'hidden' },
  barraFill: { height: '100%', backgroundColor: '#FF6B35', borderRadius: 999 },
  textoBarra: { color: '#CBD5E1', fontWeight: '800', marginTop: 10, textAlign: 'center' },
  historicoItem: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: '#20283A' },
  dia: { color: '#FFFFFF', fontWeight: '800' },
  qtd: { color: '#FFB088', fontWeight: '900' },
});

import { StyleSheet } from 'react-native';

export const tabStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#111827',
    borderTopWidth: 1,
    borderTopColor: '#263146',
    paddingTop: 8,
    paddingBottom: 10,
    paddingHorizontal: 6,
  },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3 },
  iconBox: {
    width: 40,
    height: 30,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  iconBoxAtivo: { backgroundColor: '#FF6B3524', borderWidth: 1, borderColor: '#FF8A55' },
  icon: { fontSize: 18 },
  label: { color: '#8B98AA', fontSize: 11, fontWeight: '800' },
  labelAtivo: { color: '#FFB088' },
  indicador: { width: 22, height: 3, borderRadius: 999, backgroundColor: '#FF6B35', marginTop: 2 },
});

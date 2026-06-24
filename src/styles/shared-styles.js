import { StyleSheet } from 'react-native';

// Estilos reutilizados em mais de uma tela (cards, botões, header, chips, etc).
// Estilos específicos de uma única tela ficam no arquivo da própria tela.
export const sharedStyles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#090A12' },

  // COMUNS
  card: {
    backgroundColor: '#121826',
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
    borderColor: '#253044',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.22,
    shadowRadius: 18,
    elevation: 7,
  },
  label: {
    fontSize: 12,
    fontWeight: '900',
    color: '#CBD5E1',
    marginBottom: 12,
    letterSpacing: 0.9,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: '#0B1020',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#2B354A',
    color: '#FFFFFF',
    fontSize: 16,
    paddingHorizontal: 17,
    paddingVertical: 15,
    fontWeight: '600',
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  btnPrimario: {
    backgroundColor: '#FF6B35',
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 6,
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  btnOff: { opacity: 0.42 },
  btnTxt: { color: '#FFFFFF', fontWeight: '900', fontSize: 15, letterSpacing: 1.1 },

  // HEADER
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 16,
    backgroundColor: '#0C111D',
    borderBottomWidth: 1,
    borderBottomColor: '#20283A',
  },
  voltar: { color: '#FF8A55', fontWeight: '900', fontSize: 14 },
  headerTitle: { fontSize: 20, fontWeight: '900', color: '#FFFFFF', letterSpacing: 0.2 },
  headerSub: { fontSize: 14, color: '#B0BCCF', marginTop: 4, fontWeight: '600' },

  badgeTxt: { color: '#FFFFFF', fontWeight: '900', fontSize: 11, letterSpacing: 0.7, textTransform: 'uppercase' },

  // CHIPS (usados no modal de adicionar exercício)
  chip: {
    backgroundColor: '#20283A',
    borderRadius: 999,
    paddingHorizontal: 15,
    paddingVertical: 9,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#334155',
  },
  chipSel: { backgroundColor: '#FF6B3524', borderColor: '#FF8A55' },
  chipTxt: { color: '#CBD5E1', fontWeight: '800', fontSize: 13 },
  chipTxtSel: { color: '#FFB088' },
});

import { Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { DIFICULDADES, GRUPOS, SUGESTOES } from '../../constants/treinos-data';
import { sharedStyles as s } from '../../styles/shared-styles';
import { listaStyles as ls } from './TelaLista.styles';

export default function ModalAdicionarExercicio({
  visivel,
  novoNome,
  novoGrupo, setNovoGrupo,
  novaSeries, setNovaSeries,
  novoDescanso, setNovoDescanso,
  novaDific, setNovaDific,
  sugestoesFilt, setSugestoesFilt,
  filtrarSugestoes,
  fecharModal,
  adicionarExercicio,
}) {
  function onChangeNome(texto) {
    filtrarSugestoes(texto, SUGESTOES);
  }

  return (
    <Modal visible={visivel} animationType="slide" transparent>
      <View style={ls.modalOverlay}>
        <ScrollView>
          <View style={ls.modalBox}>
            <Text style={ls.modalTitulo}>➕  Novo Exercício</Text>

            <Text style={ls.modalLabel}>Nome (máx. 15 caracteres)</Text>
            <TextInput
              style={s.input}
              placeholder="Ex: Supino Reto"
              placeholderTextColor="#555"
              value={novoNome}
              onChangeText={onChangeNome}
              maxLength={15}
            />
            {sugestoesFilt.length > 0 && (
              <View style={ls.sugestoesBox}>
                {sugestoesFilt.map((sg) => (
                  <TouchableOpacity
                    key={sg}
                    style={ls.sugestaoItem}
                    onPress={() => { onChangeNome(sg.slice(0, 15)); setSugestoesFilt([]); }}
                  >
                    <Text style={ls.sugestaoTxt}>{sg}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <Text style={[ls.modalLabel, { marginTop: 12 }]}>Grupo muscular</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
              {GRUPOS.map((g) => (
                <TouchableOpacity key={g} style={[s.chip, novoGrupo === g && s.chipSel]} onPress={() => setNovoGrupo(g)}>
                  <Text style={[s.chipTxt, novoGrupo === g && s.chipTxtSel]}>{g}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={ls.modalLabel}>Séries</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
              {['3x8', '3x10', '3x12', '4x8', '4x10', '4x12', '5x5'].map((sv) => (
                <TouchableOpacity key={sv} style={[s.chip, novaSeries === sv && s.chipSel]} onPress={() => setNovaSeries(sv)}>
                  <Text style={[s.chipTxt, novaSeries === sv && s.chipTxtSel]}>{sv}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={ls.modalLabel}>Descanso entre séries</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
              {[30, 45, 60, 90, 120].map((sg) => (
                <TouchableOpacity key={sg} style={[s.chip, novoDescanso === sg && s.chipSel]} onPress={() => setNovoDescanso(sg)}>
                  <Text style={[s.chipTxt, novoDescanso === sg && s.chipTxtSel]}>{sg}s</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={ls.modalLabel}>Dificuldade</Text>
            <View style={[s.row, { marginBottom: 24, flexWrap: 'wrap', gap: 8 }]}>
              {DIFICULDADES.map((d) => (
                <TouchableOpacity key={d} style={[s.chip, novaDific === d && s.chipSel]} onPress={() => setNovaDific(d)}>
                  <Text style={[s.chipTxt, novaDific === d && s.chipTxtSel]}>{d}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={s.row}>
              <TouchableOpacity style={[ls.modalBtn, ls.modalBtnSecundario]} onPress={fecharModal}>
                <Text style={ls.modalBtnSecundarioTxt}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[ls.modalBtn, ls.modalBtnPrimario]} onPress={adicionarExercicio}>
                <Text style={s.btnTxt}>Salvar ✓</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

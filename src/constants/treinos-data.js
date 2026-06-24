// ── dias da semana ────────────────────────────────────────────────────────────
export const DIAS = [
  { id: 'seg', nome: 'Segunda', emoji: '🟠' },
  { id: 'ter', nome: 'Terça',   emoji: '🟡' },
  { id: 'qua', nome: 'Quarta',  emoji: '🟢' },
  { id: 'qui', nome: 'Quinta',  emoji: '🔵' },
  { id: 'sex', nome: 'Sexta',   emoji: '🟣' },
  { id: 'sab', nome: 'Sábado',  emoji: '🔴' },
  { id: 'dom', nome: 'Domingo', emoji: '⚪' },
];

// ── sugestões ─────────────────────────────────────────────────────────────────
export const SUGESTOES = [
  'Supino Reto','Supino Inclin.','Crucifixo','Crossover',
  'Agachamento','Leg Press','Cadeira Ext.','Cadeira Flex.',
  'Rosca Direta','Rosca Martelo','Rosca Scott','Tríceps Corda',
  'Tríceps Testa','Puxada Alta','Remada Curvada','Remada Unilat.',
  'Desenvolvimento','Elevação Lat.','Elevação Front.','Prancha',
  'Abdominal','Oblíquo','Stiff','Hip Thrust','Afundo','Panturrilha',
];

export const GRUPOS       = ['Peito','Pernas','Bíceps','Costas','Ombros','Abdômen','Tríceps','Glúteos'];
export const DIFICULDADES = ['Fácil','Médio','Difícil'];
export const CORES        = ['#FF6B35','#E63946','#2EC4B6','#9B5DE5','#F7B731','#26C485','#4361EE','#F72585'];
export const IMAGENS      = [
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80',
  'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&q=80',
  'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&q=80',
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80',
  'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80',
  'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80',
];

export const MOTIVACIONAIS = [
  'Seu corpo pode aguentar quase tudo. É a sua mente que você precisa convencer.',
  'A dor que você sente hoje é a força que você terá amanhã.',
  'Transforme o "eu não consigo" em "eu vou tentar".',
  'Não espere por um momento perfeito. Faça do momento a sua oportunidade.',
  'O sucesso começa com a autodisciplina. Sua jornada começa agora!',
  'Cada treino é um passo em direção à sua melhor versão.',
  'Supere seus limites, um dia de cada vez.',
  'A consistência é a chave. Mantenha o foco!',
];

// ── helpers ───────────────────────────────────────────────────────────────────
export const corAleatoria    = () => CORES[Math.floor(Math.random() * CORES.length)];
export const imagemAleatoria = () => IMAGENS[Math.floor(Math.random() * IMAGENS.length)];

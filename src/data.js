export const doctor = {
  name: 'Dra. Nathália Haddad',
  crm: 'CRM-SP 146408',
  phone: '(15) 3211.4924',
  whatsapp: '5515996207686',
  email: 'atendimento@nathaliahaddad.com.br',
  address: 'Av. Antônio Carlos Comitre, 525 · 11º andar · Conj. 117 · Campolim, Sorocaba — SP',
  phone2: '(15) 3211.4927',
  hours: 'Segunda a sexta, das 8h às 18h',
  instagram: 'dranathaliahaddad'
}
// Tratamentos: edite em conteudo/tratamentos.json (guia em conteudo/COMO-EDITAR.md)
import lista from '../conteudo/tratamentos.json'
export const treatments = lista.map(t => ({
  slug: t.slug,
  title: t.titulo,
  category: t.categoria,
  text: t.resumo,
  description: t.descricao || t.resumo,
  foto: t.foto,
  beforeAfter: (t.antesDepois || []).filter(c => c && c.antes && c.depois)
}))
export const reviews = [
  { quote:'Dra. Nathália é muito atenciosa. Atende minuciosamente, sem pressa. Dá real atenção aos problemas relatados. Muito competente!', author:'Edilene Santos' },
  { quote:'Parabéns pelo trabalho maravilhoso! Profissional excelente!', author:'Franciele Kitaoka' },
  { quote:'Fiz depilação a laser e tratamento facial, ficou ótimo o resultado. Recomendo!', author:'Victor Hessel' },
  { quote:'Dra. Nathália maravilhosa, ótima profissional!', author:'Adriana Santos Pinto' }
]

// Página "Como funciona": etapas da jornada de cuidado
export const journey = [
  { title: 'Consulta e escuta', text: 'Tudo começa com uma conversa sem pressa: sua história, sua rotina e o que você espera do cuidado.', shape: 'cloud' },
  { title: 'Diagnóstico da pele', text: 'Avaliação criteriosa das camadas da pele para entender a causa, não só o sintoma.', shape: 'layers' },
  { title: 'Plano individual', text: 'Cada pele é única como uma impressão digital. O plano é desenhado para a sua.', shape: 'print' },
  { title: 'Tratamento', text: 'Tecnologia e técnica aplicadas com precisão médica, no tempo certo para a sua pele.', shape: 'mesh' },
  { title: 'Acompanhamento', text: 'Retornos e ajustes ao longo do caminho, para que o resultado continue sendo você.', shape: 'monogram' }
]

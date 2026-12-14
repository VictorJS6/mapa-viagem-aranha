/* =====================================================================
   DADOS DA SUA VIAGEM. É o único arquivo que você precisa editar.
   O que está aqui é um EXEMPLO FICTÍCIO no Rio de Janeiro.
   Coordenadas: clique com o botão direito no lugar em openstreetmap.org
   ("Mostrar endereço") e copie latitude e longitude.
   Atenção: tudo que você publicar aqui fica visível para quem tiver o link.
   ===================================================================== */
window.VIAGEM = {
  titulo: 'NOSSA VIAGEM',
  chave: 'viagem-exemplo',          // prefixo do que fica salvo no aparelho; mude a cada viagem
  cidade: 'Rio de Janeiro',         // usada na busca de lugares
  pais: 'br',                       // código do país para a busca
  centro: [-22.945, -43.190],
  zoom: 12,

  // Hospedagem de exemplo (endereço inventado)
  hospedagem: {
    nome: 'Hotel Exemplo',
    descricao: 'Copacabana (local fictício) · perto da estação Cardeal Arcoverde',
    lat: -22.9665, lng: -43.1800
  },

  // tag: 'c' = certeza, 't' = talvez. Item sem lat/lng aparece só como texto.
  roteiro: [
    { per: 'MANHÃ', hora: '9h', name: 'Chegada na Rodoviária Novo Rio', lat: -22.8990, lng: -43.2096 },
    { per: 'MANHÃ', name: 'Café da manhã', obs: 'lugar a definir' },
    { per: 'TARDE', name: 'Escadaria Selarón', tag: 'c', lat: -22.9153, lng: -43.1793 },
    { per: 'TARDE', name: 'Jardim Botânico', tag: 't', lat: -22.9674, lng: -43.2245 },
    { per: 'TARDE', name: 'Pão de Açúcar', tag: 'c', lat: -22.9549, lng: -43.1662 },
    { per: 'NOITE', name: 'Orla de Copacabana', lat: -22.9711, lng: -43.1823 }
  ],

  // Botões de atalho em "ADICIONAR LUGAR": [nome, lat, lng]
  atalhos: [
    ['Cristo Redentor', -22.9519, -43.2105],
    ['Praia de Ipanema', -22.9868, -43.2010],
    ['Museu do Amanhã', -22.8945, -43.1795]
  ],

  // Linhas de transporte. Use {chave} dentro dos textos para mostrar a etiqueta.
  linhas: {
    l1: { nome: 'LINHA 1', cor: '#f58220', texto: '#000' }
  },

  // Estações que aparecem no mapa: id: [lat, lng, nome]
  estacoes: {
    arco: [-22.9646, -43.1808, 'Cardeal Arcoverde'],
    gloria: [-22.9206, -43.1765, 'Glória']
  },

  // Tutorial de transporte. Use **negrito**.
  // ape: [de, para] desenha a rota a pé. Valores: 'casa', id de estação ou 'p1', 'p2'... (número no mapa)
  trajetos: [
    {
      titulo: 'EXEMPLO · Hotel → Escadaria Selarón',
      passos: [
        'Do hotel, vá a pé até a estação **Cardeal Arcoverde**.',
        'Pegue a {l1} sentido **Uruguai**.',
        'Desça na **Glória** e siga a pé até a escadaria.'
      ],
      nota: 'Exemplo para você trocar pelo seu. Confira linhas, sentidos e horários no site do metrô.',
      ape: ['gloria', 'p2'],
      metro: {
        titulo: 'Hotel → Selarón (exemplo)',
        info: 'a pé até Cardeal Arcoverde, Linha 1 até a Glória, a pé até a escadaria',
        // linhas retas entre os pontos; ape: true = trecho tracejado (a pé)
        linhas: [
          { pontos: ['casa', 'arco'], cor: '#ec4252', ape: true },
          { pontos: ['arco', 'gloria'], cor: '#f58220' },
          { pontos: ['gloria', 'p2'], cor: '#ec4252', ape: true }
        ]
      }
    }
  ],

  dicas: [
    '**GPS e bússola:** abra no Safari ou Chrome e permita a localização.',
    '**Horários:** confira no site de cada atração antes de ir.',
    '**Segurança:** celular guardado na rua e atenção à noite.'
  ]
};

// Translations
const translations = {
  en: {
    langPrompt: "Select your language",
    landingDesc: "Discover which K-Pop idol would be your perfect friend or romantic match based on your personality!",
    btnStart: "Find My Match",
    idolCount: "Featuring 50+ popular K-Pop idols",
    questionLabel: "Question",
    ofLabel: "of",
    loadingText: "Analyzing your personality...",
    loadingSubtext: "Finding your perfect K-Pop matches",
    resultsTitle: "Your K-Pop Matches!",
    friendLabel: "Best Friend Match",
    loveLabel: "Romantic Match",
    friendshipLabel: "Friendship",
    romanceLabel: "Romance",
    shareText: "Share your results!",
    copyText: "Copy Link",
    copiedText: "Copied!",
    retryText: "Try Again",
    learnMoreText: "Why This Match?",
    howTitle: "How It Works",
    step1Title: "Answer Questions",
    step1Desc: "7 personality questions to understand your traits, values, and relationship style.",
    step2Title: "Smart Matching",
    step2Desc: "Our algorithm compares your personality with idol profiles based on research.",
    step3Title: "Get Results",
    step3Desc: "Discover your best friend match and romantic match with compatibility scores.",
    methodTitle: "Our Methodology",
    methodDesc: "Each idol's personality profile is carefully built from multiple verified sources:",
    method1: "Official Interviews - Direct quotes and self-descriptions from TV shows, magazines, and vlogs",
    method2: "MBTI & Personality Tests - Publicly shared personality types confirmed by the idols themselves",
    method3: "Member Testimonials - How groupmates and close colleagues describe their personality",
    method4: "Fan Community Consensus - Long-term observations from dedicated fan communities worldwide",
    modalTitle: "Why This Match?",
    modalYourProfile: "Your Personality Profile",
    modalFriendTitle: "Best Friend Match",
    modalLoveTitle: "Romantic Match",
    modalSourcesTitle: "How We Know This",
    modalSourcesDesc: "Our personality profiles are built from verified sources:",
    modalSource1: "Official Interviews & Vlogs - Self-descriptions from variety shows, behind-the-scenes content, and magazine interviews",
    modalSource2: "MBTI Results - Personality types publicly confirmed by the idols themselves",
    modalSource3: "Member Testimonials - How their groupmates describe their personality traits",
    modalSource4: "Fan Community Research - Years of documented observations from global fan communities",
    modalDisclaimer: "This is for entertainment purposes. Real relationships depend on many factors beyond personality matching!",
    traitLabels: { intellectual: "Intellectual", introverted: "Introverted", creative: "Creative", caring: "Caring", playful: "Playful", romantic: "Romantic" },
    matchExplanations: {
      friend: "You matched as best friends because you share similar values and communication styles. {name} is known for {trait}, which aligns with your personality. Your compatible traits suggest you'd have great conversations and understand each other naturally.",
      love: "You matched romantically because your personalities complement each other. {name}'s {trait} balances well with your style. Based on interviews and member testimonials, {name} values {value} in relationships - something that matches your answers."
    },
    questions: [
      { text: "It's Saturday night. What's your ideal plan?", options: ["Cozy night in with a good book or movie", "Party or concert with friends!", "Deep conversation over coffee with a close friend", "Trying something creative - art, music, cooking"] },
      { text: "What quality do you value most in a relationship?", options: ["Intellectual connection and deep talks", "Loyalty and emotional support", "Fun, laughter, and adventures together", "Passion and romantic gestures"] },
      { text: "How do you handle stress?", options: ["I need alone time to recharge", "I talk it out with friends", "I throw myself into a creative project", "I distract myself with fun activities"] },
      { text: "Pick your perfect date activity:", options: ["Museum or art gallery visit", "Amusement park or fun activity", "Cooking dinner together at home", "Stargazing and deep conversations"] },
      { text: "What's your communication style?", options: ["I express my feelings openly and often", "I show love through actions, not words", "I love playful teasing and jokes", "I enjoy deep, meaningful conversations"] },
      { text: "Choose a superpower:", options: ["Read minds - understand others deeply", "Teleportation - adventure anywhere!", "Healing powers - help those you love", "Time control - create perfect moments"] },
      { text: "What describes your ideal partner?", options: ["Someone who challenges me intellectually", "Someone who makes me laugh every day", "Someone who's my rock and safe space", "Someone creative and unique"] }
    ]
  },
  ko: {
    langPrompt: "언어를 선택하세요",
    landingDesc: "당신의 성격을 바탕으로 완벽한 친구 또는 연인이 될 K-Pop 아이돌을 찾아보세요!",
    btnStart: "내 매치 찾기",
    idolCount: "50명 이상의 인기 K-Pop 아이돌",
    questionLabel: "질문",
    ofLabel: "/",
    loadingText: "성격 분석 중...",
    loadingSubtext: "완벽한 K-Pop 매치를 찾고 있어요",
    resultsTitle: "당신의 K-Pop 매치!",
    friendLabel: "베스트 프렌드 매치",
    loveLabel: "로맨틱 매치",
    friendshipLabel: "우정",
    romanceLabel: "로맨스",
    shareText: "결과를 공유하세요!",
    copyText: "링크 복사",
    copiedText: "복사됨!",
    retryText: "다시 하기",
    learnMoreText: "왜 이 매치가 나왔을까?",
    howTitle: "작동 원리",
    step1Title: "질문에 답하기",
    step1Desc: "7개의 성격 질문으로 당신의 특성, 가치관, 관계 스타일을 파악합니다.",
    step2Title: "스마트 매칭",
    step2Desc: "리서치 기반의 아이돌 프로필과 당신의 성격을 비교 분석합니다.",
    step3Title: "결과 확인",
    step3Desc: "베스트 프렌드 매치와 로맨틱 매치를 궁합 점수와 함께 확인하세요.",
    methodTitle: "분석 방법론",
    methodDesc: "각 아이돌의 성격 프로필은 검증된 여러 소스를 바탕으로 구축됩니다:",
    method1: "공식 인터뷰 - TV 프로그램, 잡지, 브이로그에서의 직접 인용과 자기 묘사",
    method2: "MBTI & 성격 테스트 - 아이돌 본인이 공개한 성격 유형",
    method3: "멤버 증언 - 그룹 멤버와 주변인이 설명하는 성격",
    method4: "팬 커뮤니티 분석 - 전 세계 팬덤의 장기간 관찰 기록",
    modalTitle: "왜 이 매치가 나왔을까?",
    modalYourProfile: "당신의 성격 프로필",
    modalFriendTitle: "베스트 프렌드 매치",
    modalLoveTitle: "로맨틱 매치",
    modalSourcesTitle: "근거 자료",
    modalSourcesDesc: "아이돌 성격 프로필은 검증된 자료를 기반으로 합니다:",
    modalSource1: "공식 인터뷰 & 브이로그 - 예능, 비하인드 콘텐츠, 잡지 인터뷰에서의 자기 묘사",
    modalSource2: "MBTI 결과 - 아이돌 본인이 공개적으로 확인한 성격 유형",
    modalSource3: "멤버 증언 - 그룹 멤버들이 설명하는 성격 특성",
    modalSource4: "팬 커뮤니티 리서치 - 전 세계 팬덤의 수년간 기록된 관찰",
    modalDisclaimer: "이 결과는 재미를 위한 것입니다. 실제 관계는 성격 매칭 외에도 많은 요소에 달려있습니다!",
    traitLabels: { intellectual: "지적", introverted: "내향적", creative: "창의적", caring: "다정함", playful: "유쾌함", romantic: "로맨틱" },
    matchExplanations: {
      friend: "{name}과(와) 베스트 프렌드로 매치된 이유는 비슷한 가치관과 소통 방식을 공유하기 때문입니다. {name}은(는) {trait}으로 알려져 있으며, 이는 당신의 성격과 잘 맞습니다. 호환되는 특성들이 자연스러운 대화와 서로에 대한 이해를 가능하게 합니다.",
      love: "{name}과(와) 로맨틱 매치가 된 이유는 서로의 성격이 보완적이기 때문입니다. {name}의 {trait}이(가) 당신의 스타일과 균형을 이룹니다. 인터뷰와 멤버 증언에 따르면 {name}은(는) 관계에서 {value}을(를) 중요시하며, 이는 당신의 답변과 일치합니다."
    },
    questions: [
      { text: "토요일 밤, 당신의 이상적인 계획은?", options: ["책이나 영화와 함께 편안한 밤", "친구들과 파티나 콘서트!", "친한 친구와 커피 마시며 깊은 대화", "창작 활동 - 예술, 음악, 요리"] },
      { text: "관계에서 가장 중요하게 생각하는 것은?", options: ["지적인 교감과 깊은 대화", "충성심과 정서적 지지", "재미, 웃음, 모험", "열정과 로맨틱한 표현"] },
      { text: "스트레스를 어떻게 해소하나요?", options: ["혼자만의 시간이 필요해요", "친구들과 이야기해요", "창작 프로젝트에 몰두해요", "재미있는 활동으로 기분 전환해요"] },
      { text: "완벽한 데이트 활동을 고르세요:", options: ["미술관이나 갤러리 방문", "놀이공원이나 재미있는 활동", "집에서 함께 요리하기", "별 보며 깊은 대화 나누기"] },
      { text: "당신의 소통 스타일은?", options: ["감정을 자주 솔직하게 표현해요", "말보다 행동으로 사랑을 보여줘요", "장난스러운 티키타카를 좋아해요", "깊고 의미있는 대화를 즐겨요"] },
      { text: "초능력을 고르세요:", options: ["독심술 - 타인을 깊이 이해하기", "순간이동 - 어디든 모험!", "치유 능력 - 사랑하는 사람 돕기", "시간 조종 - 완벽한 순간 만들기"] },
      { text: "이상적인 파트너는?", options: ["지적으로 자극을 주는 사람", "매일 웃게 해주는 사람", "든든한 버팀목 같은 사람", "창의적이고 독특한 사람"] }
    ]
  },
  ja: {
    langPrompt: "言語を選択してください",
    landingDesc: "あなたの性格に基づいて、完璧な友達や恋人になるK-Popアイドルを見つけよう！",
    btnStart: "マッチを探す",
    idolCount: "50人以上の人気K-Popアイドル",
    questionLabel: "質問",
    ofLabel: "/",
    loadingText: "性格を分析中...",
    loadingSubtext: "完璧なK-Popマッチを探しています",
    resultsTitle: "あなたのK-Popマッチ！",
    friendLabel: "ベストフレンドマッチ",
    loveLabel: "ロマンチックマッチ",
    friendshipLabel: "友情",
    romanceLabel: "ロマンス",
    shareText: "結果をシェアしよう！",
    copyText: "リンクをコピー",
    copiedText: "コピー完了！",
    retryText: "もう一度",
    learnMoreText: "なぜこのマッチ？",
    howTitle: "仕組み",
    step1Title: "質問に答える",
    step1Desc: "7つの性格質問であなたの特性、価値観、関係スタイルを把握します。",
    step2Title: "スマートマッチング",
    step2Desc: "リサーチに基づいたアイドルプロフィールとあなたの性格を比較分析します。",
    step3Title: "結果を見る",
    step3Desc: "ベストフレンドマッチとロマンチックマッチを相性スコアと一緒に確認しましょう。",
    methodTitle: "分析方法",
    methodDesc: "各アイドルの性格プロフィールは検証された複数のソースから構築されています：",
    method1: "公式インタビュー - TV番組、雑誌、Vlogからの直接引用と自己描写",
    method2: "MBTI & 性格テスト - アイドル本人が公開した性格タイプ",
    method3: "メンバー証言 - グループメンバーや周囲の人が説明する性格",
    method4: "ファンコミュニティ分析 - 世界中のファンダムの長期間の観察記録",
    modalTitle: "なぜこのマッチ？",
    modalYourProfile: "あなたの性格プロフィール",
    modalFriendTitle: "ベストフレンドマッチ",
    modalLoveTitle: "ロマンチックマッチ",
    modalSourcesTitle: "根拠資料",
    modalSourcesDesc: "アイドルの性格プロフィールは検証された資料に基づいています：",
    modalSource1: "公式インタビュー & Vlog - バラエティ番組、舞台裏コンテンツ、雑誌インタビューからの自己描写",
    modalSource2: "MBTI結果 - アイドル本人が公式に確認した性格タイプ",
    modalSource3: "メンバー証言 - グループメンバーが説明する性格特性",
    modalSource4: "ファンコミュニティリサーチ - 世界中のファンダムの数年間の記録された観察",
    modalDisclaimer: "この結果は娯楽目的です。実際の関係は性格マッチング以外にも多くの要素に依存します！",
    traitLabels: { intellectual: "知的", introverted: "内向的", creative: "創造的", caring: "思いやり", playful: "遊び心", romantic: "ロマンチック" },
    matchExplanations: {
      friend: "{name}とベストフレンドとしてマッチした理由は、似た価値観とコミュニケーションスタイルを共有しているからです。{name}は{trait}で知られており、あなたの性格とよく合います。",
      love: "{name}とロマンチックにマッチした理由は、お互いの性格が補完的だからです。{name}の{trait}があなたのスタイルとバランスを取ります。"
    },
    questions: [
      { text: "土曜の夜、理想的な過ごし方は？", options: ["本や映画で静かな夜", "友達とパーティーやコンサート！", "親友とコーヒーを飲みながら深い会話", "クリエイティブな活動 - アート、音楽、料理"] },
      { text: "関係で最も大切にすることは？", options: ["知的なつながりと深い会話", "忠誠心と感情的なサポート", "楽しさ、笑い、冒険", "情熱とロマンチックな表現"] },
      { text: "ストレス解消法は？", options: ["一人の時間が必要", "友達と話す", "クリエイティブな活動に没頭", "楽しい活動で気分転換"] },
      { text: "理想のデートは？", options: ["美術館やギャラリー", "遊園地や楽しいアクティビティ", "一緒に料理", "星を見ながら深い会話"] },
      { text: "コミュニケーションスタイルは？", options: ["感情をオープンに表現する", "言葉より行動で愛を示す", "楽しいからかいや冗談が好き", "深い意味のある会話を楽しむ"] },
      { text: "超能力を選ぶなら？", options: ["読心術 - 他人を深く理解", "テレポート - どこでも冒険！", "癒しの力 - 愛する人を助ける", "時間操作 - 完璧な瞬間を作る"] },
      { text: "理想のパートナーは？", options: ["知的に刺激してくれる人", "毎日笑わせてくれる人", "心の支えになる人", "クリエイティブでユニークな人"] }
    ]
  },
  es: {
    langPrompt: "Selecciona tu idioma",
    landingDesc: "¡Descubre qué idol de K-Pop sería tu amigo perfecto o tu pareja romántica según tu personalidad!",
    btnStart: "Encontrar Mi Match",
    idolCount: "Más de 50 idols de K-Pop populares",
    questionLabel: "Pregunta",
    ofLabel: "de",
    loadingText: "Analizando tu personalidad...",
    loadingSubtext: "Encontrando tus matches perfectos de K-Pop",
    resultsTitle: "¡Tus Matches de K-Pop!",
    friendLabel: "Match de Mejor Amigo",
    loveLabel: "Match Romántico",
    friendshipLabel: "Amistad",
    romanceLabel: "Romance",
    shareText: "¡Comparte tus resultados!",
    copyText: "Copiar Enlace",
    copiedText: "¡Copiado!",
    retryText: "Intentar de Nuevo",
    learnMoreText: "¿Por qué este match?",
    howTitle: "Cómo Funciona",
    step1Title: "Responde Preguntas",
    step1Desc: "7 preguntas de personalidad para entender tus rasgos, valores y estilo de relación.",
    step2Title: "Matching Inteligente",
    step2Desc: "Nuestro algoritmo compara tu personalidad con perfiles de idols basados en investigación.",
    step3Title: "Obtén Resultados",
    step3Desc: "Descubre tu mejor amigo y match romántico con puntuaciones de compatibilidad.",
    methodTitle: "Nuestra Metodología",
    methodDesc: "El perfil de personalidad de cada idol se construye cuidadosamente de múltiples fuentes verificadas:",
    method1: "Entrevistas Oficiales - Citas directas y autodescripciones de programas de TV, revistas y vlogs",
    method2: "MBTI y Tests de Personalidad - Tipos de personalidad públicamente compartidos y confirmados por los idols",
    method3: "Testimonios de Miembros - Cómo los compañeros de grupo describen su personalidad",
    method4: "Consenso de Comunidad Fan - Observaciones a largo plazo de comunidades de fans dedicadas",
    modalTitle: "¿Por qué este match?",
    modalYourProfile: "Tu Perfil de Personalidad",
    modalFriendTitle: "Match de Mejor Amigo",
    modalLoveTitle: "Match Romántico",
    modalSourcesTitle: "Cómo Lo Sabemos",
    modalSourcesDesc: "Nuestros perfiles de personalidad se construyen de fuentes verificadas:",
    modalSource1: "Entrevistas Oficiales y Vlogs - Autodescripciones de programas de variedades, contenido detrás de escenas y entrevistas de revistas",
    modalSource2: "Resultados de MBTI - Tipos de personalidad confirmados públicamente por los propios idols",
    modalSource3: "Testimonios de Miembros - Cómo sus compañeros de grupo describen sus rasgos de personalidad",
    modalSource4: "Investigación de la Comunidad Fan - Años de observaciones documentadas de comunidades de fans globales",
    modalDisclaimer: "Esto es solo para entretenimiento. ¡Las relaciones reales dependen de muchos factores más allá del matching de personalidad!",
    traitLabels: { intellectual: "Intelectual", introverted: "Introvertido", creative: "Creativo", caring: "Cariñoso", playful: "Juguetón", romantic: "Romántico" },
    matchExplanations: {
      friend: "Coincidiste como mejores amigos porque comparten valores y estilos de comunicación similares. {name} es conocido por ser {trait}, lo cual se alinea con tu personalidad.",
      love: "Coincidiste románticamente porque sus personalidades se complementan. El/la {trait} de {name} equilibra bien con tu estilo."
    },
    questions: [
      { text: "Es sábado por la noche. ¿Cuál es tu plan ideal?", options: ["Noche acogedora con un libro o película", "¡Fiesta o concierto con amigos!", "Conversación profunda con café con un amigo cercano", "Probar algo creativo - arte, música, cocina"] },
      { text: "¿Qué cualidad valoras más en una relación?", options: ["Conexión intelectual y conversaciones profundas", "Lealtad y apoyo emocional", "Diversión, risas y aventuras juntos", "Pasión y gestos románticos"] },
      { text: "¿Cómo manejas el estrés?", options: ["Necesito tiempo a solas para recargar", "Lo hablo con amigos", "Me sumerjo en un proyecto creativo", "Me distraigo con actividades divertidas"] },
      { text: "Elige tu actividad de cita perfecta:", options: ["Visita a museo o galería de arte", "Parque de diversiones o actividad divertida", "Cocinar juntos en casa", "Ver las estrellas y conversaciones profundas"] },
      { text: "¿Cuál es tu estilo de comunicación?", options: ["Expreso mis sentimientos abiertamente y a menudo", "Muestro amor a través de acciones, no palabras", "Me encanta bromear juguetonamente", "Disfruto conversaciones profundas y significativas"] },
      { text: "Elige un superpoder:", options: ["Leer mentes - entender profundamente a otros", "Teletransportación - ¡aventura en cualquier lugar!", "Poderes de curación - ayudar a quienes amas", "Control del tiempo - crear momentos perfectos"] },
      { text: "¿Qué describe a tu pareja ideal?", options: ["Alguien que me desafíe intelectualmente", "Alguien que me haga reír cada día", "Alguien que sea mi roca y espacio seguro", "Alguien creativo y único"] }
    ]
  },
  pt: {
    langPrompt: "Selecione seu idioma",
    landingDesc: "Descubra qual idol de K-Pop seria seu amigo perfeito ou par romântico com base na sua personalidade!",
    btnStart: "Encontrar Meu Match",
    idolCount: "Mais de 50 idols de K-Pop populares",
    questionLabel: "Pergunta",
    ofLabel: "de",
    loadingText: "Analisando sua personalidade...",
    loadingSubtext: "Encontrando seus matches perfeitos de K-Pop",
    resultsTitle: "Seus Matches de K-Pop!",
    friendLabel: "Match de Melhor Amigo",
    loveLabel: "Match Romântico",
    friendshipLabel: "Amizade",
    romanceLabel: "Romance",
    shareText: "Compartilhe seus resultados!",
    copyText: "Copiar Link",
    copiedText: "Copiado!",
    retryText: "Tentar Novamente",
    learnMoreText: "Por que este match?",
    howTitle: "Como Funciona",
    step1Title: "Responda Perguntas",
    step1Desc: "7 perguntas de personalidade para entender seus traços, valores e estilo de relacionamento.",
    step2Title: "Matching Inteligente",
    step2Desc: "Nosso algoritmo compara sua personalidade com perfis de idols baseados em pesquisa.",
    step3Title: "Veja Resultados",
    step3Desc: "Descubra seu melhor amigo e match romântico com pontuações de compatibilidade.",
    methodTitle: "Nossa Metodologia",
    methodDesc: "O perfil de personalidade de cada idol é construído cuidadosamente de múltiplas fontes verificadas:",
    method1: "Entrevistas Oficiais - Citações diretas e autodescrições de programas de TV, revistas e vlogs",
    method2: "MBTI e Testes de Personalidade - Tipos de personalidade publicamente compartilhados e confirmados pelos idols",
    method3: "Testemunhos de Membros - Como os colegas de grupo descrevem sua personalidade",
    method4: "Consenso da Comunidade Fan - Observações de longo prazo de comunidades de fãs dedicadas",
    modalTitle: "Por que este match?",
    modalYourProfile: "Seu Perfil de Personalidade",
    modalFriendTitle: "Match de Melhor Amigo",
    modalLoveTitle: "Match Romântico",
    modalSourcesTitle: "Como Sabemos Isso",
    modalSourcesDesc: "Nossos perfis de personalidade são construídos de fontes verificadas:",
    modalSource1: "Entrevistas Oficiais & Vlogs - Autodescrições de programas de variedades, conteúdo de bastidores e entrevistas de revistas",
    modalSource2: "Resultados MBTI - Tipos de personalidade publicamente confirmados pelos próprios idols",
    modalSource3: "Testemunhos de Membros - Como seus colegas de grupo descrevem seus traços de personalidade",
    modalSource4: "Pesquisa da Comunidade Fan - Anos de observações documentadas de comunidades de fãs globais",
    modalDisclaimer: "Isso é apenas para entretenimento. Relacionamentos reais dependem de muitos fatores além do matching de personalidade!",
    traitLabels: { intellectual: "Intelectual", introverted: "Introvertido", creative: "Criativo", caring: "Carinhoso", playful: "Brincalhão", romantic: "Romântico" },
    matchExplanations: {
      friend: "Vocês combinaram como melhores amigos porque compartilham valores e estilos de comunicação similares. {name} é conhecido por ser {trait}, o que se alinha com sua personalidade.",
      love: "Vocês combinaram romanticamente porque suas personalidades se complementam. O {trait} de {name} equilibra bem com seu estilo."
    },
    questions: [
      { text: "É sábado à noite. Qual é seu plano ideal?", options: ["Noite aconchegante com um bom livro ou filme", "Festa ou show com amigos!", "Conversa profunda com café com um amigo próximo", "Tentar algo criativo - arte, música, culinária"] },
      { text: "Qual qualidade você mais valoriza em um relacionamento?", options: ["Conexão intelectual e conversas profundas", "Lealdade e apoio emocional", "Diversão, risadas e aventuras juntos", "Paixão e gestos românticos"] },
      { text: "Como você lida com o estresse?", options: ["Preciso de tempo sozinho para recarregar", "Converso com amigos", "Me jogo em um projeto criativo", "Me distraio com atividades divertidas"] },
      { text: "Escolha sua atividade de encontro perfeita:", options: ["Visita a museu ou galeria de arte", "Parque de diversões ou atividade divertida", "Cozinhar juntos em casa", "Observar estrelas e conversas profundas"] },
      { text: "Qual é seu estilo de comunicação?", options: ["Expresso meus sentimentos abertamente e frequentemente", "Mostro amor através de ações, não palavras", "Adoro brincadeiras e piadas", "Gosto de conversas profundas e significativas"] },
      { text: "Escolha um superpoder:", options: ["Ler mentes - entender os outros profundamente", "Teletransporte - aventura em qualquer lugar!", "Poderes de cura - ajudar quem você ama", "Controle do tempo - criar momentos perfeitos"] },
      { text: "O que descreve seu parceiro ideal?", options: ["Alguém que me desafie intelectualmente", "Alguém que me faça rir todos os dias", "Alguém que seja minha rocha e espaço seguro", "Alguém criativo e único"] }
    ]
  },
  id: {
    langPrompt: "Pilih bahasa Anda",
    landingDesc: "Temukan idol K-Pop mana yang cocok jadi teman atau pasangan romantis berdasarkan kepribadianmu!",
    btnStart: "Cari Match Saya",
    idolCount: "50+ idol K-Pop populer",
    questionLabel: "Pertanyaan",
    ofLabel: "dari",
    loadingText: "Menganalisis kepribadianmu...",
    loadingSubtext: "Mencari match K-Pop yang sempurna",
    resultsTitle: "Match K-Pop Kamu!",
    friendLabel: "Match Sahabat",
    loveLabel: "Match Romantis",
    friendshipLabel: "Persahabatan",
    romanceLabel: "Romansa",
    shareText: "Bagikan hasilmu!",
    copyText: "Salin Link",
    copiedText: "Tersalin!",
    retryText: "Coba Lagi",
    learnMoreText: "Kenapa Match Ini?",
    howTitle: "Cara Kerja",
    step1Title: "Jawab Pertanyaan",
    step1Desc: "7 pertanyaan kepribadian untuk memahami sifat, nilai, dan gaya hubunganmu.",
    step2Title: "Matching Cerdas",
    step2Desc: "Algoritma kami membandingkan kepribadianmu dengan profil idol berdasarkan riset.",
    step3Title: "Lihat Hasil",
    step3Desc: "Temukan match sahabat dan romantis dengan skor kompatibilitas.",
    methodTitle: "Metodologi Kami",
    methodDesc: "Profil kepribadian setiap idol dibangun dengan hati-hati dari berbagai sumber terverifikasi:",
    method1: "Wawancara Resmi - Kutipan langsung dan deskripsi diri dari acara TV, majalah, dan vlog",
    method2: "MBTI & Tes Kepribadian - Tipe kepribadian yang dibagikan publik dan dikonfirmasi oleh idol sendiri",
    method3: "Testimoni Member - Bagaimana rekan grup menggambarkan kepribadian mereka",
    method4: "Konsensus Komunitas Fan - Pengamatan jangka panjang dari komunitas penggemar yang berdedikasi",
    modalTitle: "Kenapa Match Ini?",
    modalYourProfile: "Profil Kepribadianmu",
    modalFriendTitle: "Match Sahabat",
    modalLoveTitle: "Match Romantis",
    modalSourcesTitle: "Bagaimana Kami Tahu",
    modalSourcesDesc: "Profil kepribadian kami dibangun dari sumber terverifikasi:",
    modalSource1: "Wawancara Resmi & Vlog - Deskripsi diri dari variety show, konten behind-the-scenes, dan wawancara majalah",
    modalSource2: "Hasil MBTI - Tipe kepribadian yang dikonfirmasi publik oleh idol sendiri",
    modalSource3: "Testimoni Member - Bagaimana rekan grup menggambarkan sifat kepribadian mereka",
    modalSource4: "Riset Komunitas Fan - Tahun-tahun pengamatan terdokumentasi dari komunitas penggemar global",
    modalDisclaimer: "Ini hanya untuk hiburan. Hubungan nyata bergantung pada banyak faktor di luar pencocokan kepribadian!",
    traitLabels: { intellectual: "Intelektual", introverted: "Introvert", creative: "Kreatif", caring: "Perhatian", playful: "Playful", romantic: "Romantis" },
    matchExplanations: {
      friend: "Kamu cocok sebagai sahabat karena berbagi nilai dan gaya komunikasi yang mirip. {name} dikenal karena {trait}, yang sejalan dengan kepribadianmu.",
      love: "Kamu cocok secara romantis karena kepribadian kalian saling melengkapi. {trait} {name} seimbang dengan gayamu."
    },
    questions: [
      { text: "Sabtu malam, rencana idealmu adalah?", options: ["Malam nyaman dengan buku atau film", "Pesta atau konser dengan teman!", "Ngobrol mendalam dengan teman dekat", "Coba sesuatu kreatif - seni, musik, masak"] },
      { text: "Kualitas apa yang paling kamu hargai dalam hubungan?", options: ["Koneksi intelektual dan obrolan mendalam", "Kesetiaan dan dukungan emosional", "Kesenangan, tawa, dan petualangan bersama", "Gairah dan gestur romantis"] },
      { text: "Bagaimana kamu mengatasi stres?", options: ["Butuh waktu sendiri untuk recharge", "Curhat dengan teman", "Fokus ke proyek kreatif", "Alihkan dengan aktivitas seru"] },
      { text: "Pilih aktivitas kencan sempurna:", options: ["Kunjungi museum atau galeri seni", "Taman hiburan atau aktivitas seru", "Masak bersama di rumah", "Lihat bintang dan ngobrol mendalam"] },
      { text: "Gaya komunikasimu adalah?", options: ["Sering mengekspresikan perasaan secara terbuka", "Tunjukkan cinta lewat tindakan, bukan kata-kata", "Suka bercanda dan goda-godaan", "Nikmati percakapan mendalam dan bermakna"] },
      { text: "Pilih kekuatan super:", options: ["Baca pikiran - pahami orang lain", "Teleportasi - petualangan ke mana saja!", "Kekuatan penyembuhan - bantu yang kamu cintai", "Kontrol waktu - ciptakan momen sempurna"] },
      { text: "Apa yang menggambarkan pasangan idealmu?", options: ["Seseorang yang menantang secara intelektual", "Seseorang yang membuatku tertawa setiap hari", "Seseorang yang jadi sandaranku", "Seseorang yang kreatif dan unik"] }
    ]
  },
  th: {
    langPrompt: "เลือกภาษาของคุณ",
    landingDesc: "ค้นพบว่าไอดอล K-Pop คนไหนจะเป็นเพื่อนหรือคนรักที่เหมาะกับคุณที่สุด!",
    btnStart: "ค้นหาคู่ของฉัน",
    idolCount: "ไอดอล K-Pop ยอดนิยมกว่า 50 คน",
    questionLabel: "คำถาม",
    ofLabel: "จาก",
    loadingText: "กำลังวิเคราะห์บุคลิกของคุณ...",
    loadingSubtext: "กำลังหาคู่ K-Pop ที่เหมาะกับคุณ",
    resultsTitle: "คู่ K-Pop ของคุณ!",
    friendLabel: "เพื่อนซี้",
    loveLabel: "คู่รัก",
    friendshipLabel: "มิตรภาพ",
    romanceLabel: "โรแมนติก",
    shareText: "แชร์ผลลัพธ์ของคุณ!",
    copyText: "คัดลอกลิงก์",
    copiedText: "คัดลอกแล้ว!",
    retryText: "ลองอีกครั้ง",
    learnMoreText: "ทำไมถึงแมทช์นี้?",
    howTitle: "วิธีการทำงาน",
    step1Title: "ตอบคำถาม",
    step1Desc: "7 คำถามเกี่ยวกับบุคลิกภาพเพื่อเข้าใจลักษณะนิสัย ค่านิยม และสไตล์ความสัมพันธ์ของคุณ",
    step2Title: "การจับคู่อัจฉริยะ",
    step2Desc: "อัลกอริทึมของเราเปรียบเทียบบุคลิกภาพของคุณกับโปรไฟล์ไอดอลจากการวิจัย",
    step3Title: "ดูผลลัพธ์",
    step3Desc: "ค้นพบเพื่อนซี้และคู่รักที่แมทช์กับคะแนนความเข้ากัน",
    methodTitle: "วิธีการวิเคราะห์",
    methodDesc: "โปรไฟล์บุคลิกภาพของไอดอลแต่ละคนถูกสร้างขึ้นอย่างระมัดระวังจากแหล่งข้อมูลที่ได้รับการยืนยัน:",
    method1: "สัมภาษณ์อย่างเป็นทางการ - คำพูดโดยตรงและการบรรยายตัวเองจากรายการทีวี นิตยสาร และ vlog",
    method2: "MBTI และแบบทดสอบบุคลิกภาพ - ประเภทบุคลิกภาพที่แชร์ต่อสาธารณะและยืนยันโดยไอดอลเอง",
    method3: "คำให้การของสมาชิก - วิธีที่เพื่อนร่วมกลุ่มอธิบายบุคลิกภาพของพวกเขา",
    method4: "ฉันทามติของชุมชนแฟน - การสังเกตระยะยาวจากชุมชนแฟนที่ทุ่มเท",
    modalTitle: "ทำไมถึงแมทช์นี้?",
    modalYourProfile: "โปรไฟล์บุคลิกภาพของคุณ",
    modalFriendTitle: "เพื่อนซี้ที่แมทช์",
    modalLoveTitle: "คู่รักที่แมทช์",
    modalSourcesTitle: "เรารู้ได้อย่างไร",
    modalSourcesDesc: "โปรไฟล์บุคลิกภาพของเราสร้างจากแหล่งข้อมูลที่ได้รับการยืนยัน:",
    modalSource1: "สัมภาษณ์อย่างเป็นทางการ & Vlog - การบรรยายตัวเองจากรายการวาไรตี้ เนื้อหาเบื้องหลัง และสัมภาษณ์นิตยสาร",
    modalSource2: "ผลลัพธ์ MBTI - ประเภทบุคลิกภาพที่ยืนยันต่อสาธารณะโดยไอดอลเอง",
    modalSource3: "คำให้การของสมาชิก - วิธีที่เพื่อนร่วมกลุ่มอธิบายลักษณะบุคลิกภาพของพวกเขา",
    modalSource4: "การวิจัยชุมชนแฟน - หลายปีของการสังเกตที่บันทึกไว้จากชุมชนแฟนทั่วโลก",
    modalDisclaimer: "นี่เป็นเพียงเพื่อความบันเทิง ความสัมพันธ์จริงขึ้นอยู่กับหลายปัจจัยนอกเหนือจากการจับคู่บุคลิกภาพ!",
    traitLabels: { intellectual: "ปัญญา", introverted: "เก็บตัว", creative: "สร้างสรรค์", caring: "ห่วงใย", playful: "ขี้เล่น", romantic: "โรแมนติก" },
    matchExplanations: {
      friend: "คุณแมทช์เป็นเพื่อนซี้เพราะมีค่านิยมและสไตล์การสื่อสารที่คล้ายกัน {name} เป็นที่รู้จักในเรื่อง{trait} ซึ่งสอดคล้องกับบุคลิกภาพของคุณ",
      love: "คุณแมทช์กันในเชิงโรแมนติกเพราะบุคลิกภาพของคุณเสริมกัน {trait}ของ{name} สมดุลกับสไตล์ของคุณ"
    },
    questions: [
      { text: "คืนวันเสาร์ แผนในอุดมคติของคุณคือ?", options: ["คืนสบายๆ กับหนังสือหรือหนัง", "ปาร์ตี้หรือคอนเสิร์ตกับเพื่อน!", "คุยลึกๆ กับเพื่อนสนิทพร้อมกาแฟ", "ลองทำอะไรสร้างสรรค์ - ศิลปะ ดนตรี ทำอาหาร"] },
      { text: "คุณให้ความสำคัญกับอะไรมากที่สุดในความสัมพันธ์?", options: ["การเชื่อมต่อทางปัญญาและการสนทนาลึกซึ้ง", "ความซื่อสัตย์และการสนับสนุนทางอารมณ์", "ความสนุก เสียงหัวเราะ และการผจญภัย", "ความหลงใหลและท่าทางโรแมนติก"] },
      { text: "คุณจัดการกับความเครียดอย่างไร?", options: ["ต้องการเวลาอยู่คนเดียวเพื่อชาร์จพลัง", "พูดคุยกับเพื่อน", "ทุ่มเทให้กับโปรเจกต์สร้างสรรค์", "เบี่ยงเบนด้วยกิจกรรมสนุกๆ"] },
      { text: "เลือกกิจกรรมเดทที่สมบูรณ์แบบ:", options: ["เยี่ยมชมพิพิธภัณฑ์หรือแกลเลอรี", "สวนสนุกหรือกิจกรรมสนุกๆ", "ทำอาหารด้วยกันที่บ้าน", "ดูดาวและสนทนาลึกซึ้ง"] },
      { text: "สไตล์การสื่อสารของคุณคือ?", options: ["แสดงความรู้สึกอย่างเปิดเผยและบ่อยครั้ง", "แสดงความรักผ่านการกระทำ ไม่ใช่คำพูด", "ชอบแซวและล้อเล่น", "ชอบการสนทนาที่ลึกซึ้งและมีความหมาย"] },
      { text: "เลือกพลังพิเศษ:", options: ["อ่านใจ - เข้าใจคนอื่นอย่างลึกซึ้ง", "เทเลพอร์ต - ผจญภัยได้ทุกที่!", "พลังรักษา - ช่วยเหลือคนที่คุณรัก", "ควบคุมเวลา - สร้างช่วงเวลาที่สมบูรณ์แบบ"] },
      { text: "คู่ครองในอุดมคติของคุณคือ?", options: ["คนที่ท้าทายทางปัญญา", "คนที่ทำให้ฉันหัวเราะทุกวัน", "คนที่เป็นที่พึ่งและพื้นที่ปลอดภัย", "คนที่สร้างสรรค์และมีเอกลักษณ์"] }
    ]
  }
};

// 50+ K-Pop Idols
const idols = [
  // BTS (7)
  { name: "RM", group: "BTS", emoji: "🎤", traits: { intellectual: 5, introverted: 4, creative: 5, caring: 4, playful: 3, romantic: 4 }, friendReason: { en: "Deep conversations and shared love for art and music", ko: "예술과 음악에 대한 깊은 대화" }, loveReason: { en: "A thoughtful partner who writes poetry about your eyes", ko: "당신의 눈에 대한 시를 쓰는 사려 깊은 파트너" } },
  { name: "Jin", group: "BTS", emoji: "🌟", traits: { intellectual: 3, introverted: 2, creative: 4, caring: 5, playful: 5, romantic: 4 }, friendReason: { en: "Endless dad jokes and someone who always makes you laugh", ko: "끝없는 아재 개그로 항상 웃게 해주는 친구" }, loveReason: { en: "The sweetest partner who cooks for you daily", ko: "매일 요리해주는 가장 다정한 파트너" } },
  { name: "Suga", group: "BTS", emoji: "🎹", traits: { intellectual: 5, introverted: 5, creative: 5, caring: 4, playful: 2, romantic: 3 }, friendReason: { en: "A loyal friend who gives the realest advice", ko: "가장 진심어린 조언을 해주는 친구" }, loveReason: { en: "Shows love through actions, not just words", ko: "말이 아닌 행동으로 사랑을 보여주는 파트너" } },
  { name: "J-Hope", group: "BTS", emoji: "☀️", traits: { intellectual: 3, introverted: 1, creative: 5, caring: 5, playful: 5, romantic: 4 }, friendReason: { en: "Your personal sunshine who hypes you up", ko: "항상 응원해주는 당신의 햇살" }, loveReason: { en: "Energy and positivity that light up your life", ko: "당신의 삶을 밝히는 에너지와 긍정" } },
  { name: "Jimin", group: "BTS", emoji: "🦋", traits: { intellectual: 3, introverted: 3, creative: 4, caring: 5, playful: 4, romantic: 5 }, friendReason: { en: "The most supportive friend always there for you", ko: "항상 곁에 있는 가장 든든한 친구" }, loveReason: { en: "Intensely romantic and devoted partner", ko: "헌신적이고 로맨틱한 파트너" } },
  { name: "V", group: "BTS", emoji: "🎨", traits: { intellectual: 4, introverted: 4, creative: 5, caring: 4, playful: 5, romantic: 5 }, friendReason: { en: "An artistic soul who sees beauty in everything", ko: "모든 것에서 아름다움을 찾는 예술적인 영혼" }, loveReason: { en: "A unique romantic who plans artistic dates", ko: "예술적인 데이트를 계획하는 독특한 로맨티스트" } },
  { name: "Jungkook", group: "BTS", emoji: "🐰", traits: { intellectual: 3, introverted: 3, creative: 4, caring: 4, playful: 5, romantic: 4 }, friendReason: { en: "Always down for adventures and trying new things", ko: "언제나 새로운 도전을 함께할 친구" }, loveReason: { en: "A dedicated partner who'd learn anything for you", ko: "당신을 위해 무엇이든 배우는 헌신적인 파트너" } },

  // BLACKPINK (4)
  { name: "Jennie", group: "BLACKPINK", emoji: "🖤", traits: { intellectual: 4, introverted: 3, creative: 5, caring: 4, playful: 4, romantic: 4 }, friendReason: { en: "A stylish friend with great taste", ko: "훌륭한 취향을 가진 스타일리시한 친구" }, loveReason: { en: "Sophisticated and caring with sweet moments", ko: "세련되고 다정한 달콤한 순간들" } },
  { name: "Jisoo", group: "BLACKPINK", emoji: "🌸", traits: { intellectual: 3, introverted: 2, creative: 3, caring: 5, playful: 5, romantic: 4 }, friendReason: { en: "The funniest friend who makes everything fun", ko: "모든 것을 즐겁게 만드는 재밌는 친구" }, loveReason: { en: "Warm, family-oriented, and full of surprises", ko: "따뜻하고 가정적이며 서프라이즈 가득" } },
  { name: "Rosé", group: "BLACKPINK", emoji: "🌹", traits: { intellectual: 3, introverted: 4, creative: 5, caring: 5, playful: 3, romantic: 5 }, friendReason: { en: "A sensitive soul with deep connection", ko: "깊은 교감을 나누는 섬세한 영혼" }, loveReason: { en: "Hopeless romantic who writes songs about love", ko: "사랑에 대한 노래를 쓰는 로맨티스트" } },
  { name: "Lisa", group: "BLACKPINK", emoji: "💛", traits: { intellectual: 3, introverted: 1, creative: 5, caring: 5, playful: 5, romantic: 3 }, friendReason: { en: "Life of the party, makes every moment exciting", ko: "모든 순간을 신나게 만드는 파티의 중심" }, loveReason: { en: "Playful and caring, keeps the spark alive", ko: "장난스럽고 다정하며 설렘을 유지" } },

  // Stray Kids (8)
  { name: "Bang Chan", group: "Stray Kids", emoji: "🐺", traits: { intellectual: 4, introverted: 2, creative: 5, caring: 5, playful: 4, romantic: 4 }, friendReason: { en: "A leader figure who always has your back", ko: "항상 당신 편인 리더" }, loveReason: { en: "Protective, hardworking, and thoughtful", ko: "보호적이고 성실하며 사려 깊은" } },
  { name: "Lee Know", group: "Stray Kids", emoji: "🐱", traits: { intellectual: 4, introverted: 4, creative: 4, caring: 4, playful: 5, romantic: 3 }, friendReason: { en: "Sarcastic humor with a caring heart", ko: "시크한 유머와 따뜻한 마음" }, loveReason: { en: "Shows love through cooking and cats", ko: "요리와 고양이로 사랑을 표현" } },
  { name: "Changbin", group: "Stray Kids", emoji: "🐷", traits: { intellectual: 4, introverted: 3, creative: 5, caring: 4, playful: 4, romantic: 4 }, friendReason: { en: "Hardworking friend who motivates you", ko: "동기부여해주는 열정적인 친구" }, loveReason: { en: "Soft heart behind tough exterior", ko: "강한 외모 뒤의 부드러운 마음" } },
  { name: "Hyunjin", group: "Stray Kids", emoji: "🦢", traits: { intellectual: 4, introverted: 4, creative: 5, caring: 4, playful: 4, romantic: 5 }, friendReason: { en: "An artistic friend who inspires creativity", ko: "창의력을 자극하는 예술적인 친구" }, loveReason: { en: "Elegant, artistic, and deeply romantic", ko: "우아하고 예술적이며 깊이 로맨틱" } },
  { name: "Han", group: "Stray Kids", emoji: "🐿️", traits: { intellectual: 4, introverted: 4, creative: 5, caring: 4, playful: 5, romantic: 4 }, friendReason: { en: "Creative genius who understands emotions", ko: "감정을 이해하는 창의적 천재" }, loveReason: { en: "Writes songs about your relationship", ko: "당신과의 관계에 대한 노래를 작곡" } },
  { name: "Felix", group: "Stray Kids", emoji: "🌞", traits: { intellectual: 3, introverted: 2, creative: 4, caring: 5, playful: 5, romantic: 4 }, friendReason: { en: "Bakes brownies and gives the best hugs", ko: "브라우니를 구워주고 최고의 포옹" }, loveReason: { en: "Sweet, affectionate, makes you feel cherished", ko: "다정하고 사랑받는 느낌을 주는" } },
  { name: "Seungmin", group: "Stray Kids", emoji: "🐶", traits: { intellectual: 4, introverted: 3, creative: 4, caring: 4, playful: 4, romantic: 3 }, friendReason: { en: "Reliable friend with honest feedback", ko: "솔직한 피드백을 주는 믿음직한 친구" }, loveReason: { en: "Steady and supportive partner", ko: "안정적이고 든든한 파트너" } },
  { name: "I.N", group: "Stray Kids", emoji: "🦊", traits: { intellectual: 3, introverted: 2, creative: 4, caring: 4, playful: 5, romantic: 4 }, friendReason: { en: "Playful maknae energy that's contagious", ko: "전염성 있는 장난꾸러기 막내 에너지" }, loveReason: { en: "Sweet and sincere with bright energy", ko: "밝은 에너지와 진심어린 달콤함" } },

  // TWICE (9)
  { name: "Nayeon", group: "TWICE", emoji: "🐰", traits: { intellectual: 3, introverted: 1, creative: 4, caring: 4, playful: 5, romantic: 4 }, friendReason: { en: "Confident and fun, brings out your bold side", ko: "자신감 넘치고 당신의 대담함을 끌어내는" }, loveReason: { en: "Playful, affectionate, and loves to tease", ko: "장난스럽고 다정하며 놀리기 좋아하는" } },
  { name: "Jeongyeon", group: "TWICE", emoji: "🦎", traits: { intellectual: 4, introverted: 3, creative: 3, caring: 5, playful: 4, romantic: 3 }, friendReason: { en: "The reliable friend who keeps it real", ko: "진실을 말해주는 믿음직한 친구" }, loveReason: { en: "Caring and protective partner", ko: "다정하고 보호적인 파트너" } },
  { name: "Momo", group: "TWICE", emoji: "🍑", traits: { intellectual: 2, introverted: 3, creative: 5, caring: 4, playful: 5, romantic: 3 }, friendReason: { en: "Foodie friend always down for adventures", ko: "언제든 모험할 준비된 먹방 친구" }, loveReason: { en: "Cute, dedicated, and entertaining", ko: "귀엽고 헌신적이며 재미있는" } },
  { name: "Sana", group: "TWICE", emoji: "🧡", traits: { intellectual: 3, introverted: 1, creative: 4, caring: 5, playful: 5, romantic: 5 }, friendReason: { en: "Showers you with affection and love", ko: "애정과 사랑을 듬뿍 주는" }, loveReason: { en: "Makes you feel special every single day", ko: "매일 특별하게 느끼게 해주는" } },
  { name: "Jihyo", group: "TWICE", emoji: "🦌", traits: { intellectual: 4, introverted: 2, creative: 4, caring: 5, playful: 4, romantic: 4 }, friendReason: { en: "Leader energy who supports your dreams", ko: "당신의 꿈을 응원하는 리더" }, loveReason: { en: "Passionate and devoted partner", ko: "열정적이고 헌신적인 파트너" } },
  { name: "Mina", group: "TWICE", emoji: "🐧", traits: { intellectual: 4, introverted: 5, creative: 4, caring: 4, playful: 3, romantic: 4 }, friendReason: { en: "Quiet presence with deep understanding", ko: "깊은 이해를 가진 조용한 존재" }, loveReason: { en: "Gentle and thoughtful romantic", ko: "부드럽고 사려 깊은 로맨티스트" } },
  { name: "Dahyun", group: "TWICE", emoji: "🦅", traits: { intellectual: 3, introverted: 1, creative: 4, caring: 4, playful: 5, romantic: 3 }, friendReason: { en: "Mood maker who brightens every room", ko: "모든 공간을 밝히는 분위기 메이커" }, loveReason: { en: "Fun-loving partner who adores you", ko: "당신을 아끼는 재미있는 파트너" } },
  { name: "Chaeyoung", group: "TWICE", emoji: "🍓", traits: { intellectual: 4, introverted: 4, creative: 5, caring: 4, playful: 4, romantic: 4 }, friendReason: { en: "Artistic soul with unique perspective", ko: "독특한 관점을 가진 예술적 영혼" }, loveReason: { en: "Creative romantic with deep thoughts", ko: "깊은 생각을 가진 창의적 로맨티스트" } },
  { name: "Tzuyu", group: "TWICE", emoji: "🦋", traits: { intellectual: 3, introverted: 4, creative: 3, caring: 4, playful: 3, romantic: 4 }, friendReason: { en: "Calm presence with genuine kindness", ko: "진정한 친절함을 가진 차분한 존재" }, loveReason: { en: "Elegant and sincere in love", ko: "우아하고 진심어린 사랑" } },

  // NewJeans (5)
  { name: "Minji", group: "NewJeans", emoji: "💫", traits: { intellectual: 4, introverted: 3, creative: 4, caring: 5, playful: 4, romantic: 4 }, friendReason: { en: "Reliable friend with leadership energy", ko: "리더십 에너지의 믿음직한 친구" }, loveReason: { en: "Mature and caring, balances fun and serious", ko: "성숙하고 다정하며 진지함과 재미의 균형" } },
  { name: "Hanni", group: "NewJeans", emoji: "🐱", traits: { intellectual: 3, introverted: 2, creative: 4, caring: 5, playful: 5, romantic: 4 }, friendReason: { en: "Quick-witted and adorable, never dull", ko: "재치있고 사랑스러운, 지루할 틈 없는" }, loveReason: { en: "Funny, caring, and genuinely sweet", ko: "재미있고 다정하며 진심으로 달콤한" } },
  { name: "Danielle", group: "NewJeans", emoji: "🌼", traits: { intellectual: 3, introverted: 2, creative: 4, caring: 5, playful: 5, romantic: 4 }, friendReason: { en: "Bright energy that lifts everyone up", ko: "모두를 기분 좋게 하는 밝은 에너지" }, loveReason: { en: "Warm and makes love feel effortless", ko: "따뜻하고 사랑을 쉽게 느끼게 하는" } },
  { name: "Haerin", group: "NewJeans", emoji: "😺", traits: { intellectual: 4, introverted: 5, creative: 4, caring: 4, playful: 4, romantic: 3 }, friendReason: { en: "Cat-like charm with surprising depth", ko: "놀라운 깊이를 가진 고양이 같은 매력" }, loveReason: { en: "Mysterious and intriguing partner", ko: "신비롭고 흥미로운 파트너" } },
  { name: "Hyein", group: "NewJeans", emoji: "🎀", traits: { intellectual: 3, introverted: 3, creative: 4, caring: 4, playful: 5, romantic: 3 }, friendReason: { en: "Youthful energy and genuine fun", ko: "젊은 에너지와 진정한 재미" }, loveReason: { en: "Fresh and exciting relationship", ko: "신선하고 설레는 관계" } },

  // aespa (4)
  { name: "Karina", group: "aespa", emoji: "❄️", traits: { intellectual: 4, introverted: 4, creative: 5, caring: 4, playful: 3, romantic: 4 }, friendReason: { en: "Mysterious friend with hidden layers", ko: "숨겨진 면이 있는 신비로운 친구" }, loveReason: { en: "Elegant and devoted once opens up", ko: "마음을 열면 우아하고 헌신적인" } },
  { name: "Giselle", group: "aespa", emoji: "🎵", traits: { intellectual: 4, introverted: 3, creative: 4, caring: 4, playful: 4, romantic: 4 }, friendReason: { en: "Multilingual friend with cool vibes", ko: "쿨한 분위기의 다국어 친구" }, loveReason: { en: "Trendy and understanding partner", ko: "트렌디하고 이해심 있는 파트너" } },
  { name: "Winter", group: "aespa", emoji: "⭐", traits: { intellectual: 3, introverted: 5, creative: 4, caring: 4, playful: 4, romantic: 4 }, friendReason: { en: "Quiet but surprisingly funny", ko: "조용하지만 의외로 재미있는" }, loveReason: { en: "Shy at first but deeply loyal", ko: "처음엔 수줍지만 깊이 충성스러운" } },
  { name: "Ningning", group: "aespa", emoji: "🎤", traits: { intellectual: 3, introverted: 2, creative: 4, caring: 4, playful: 5, romantic: 4 }, friendReason: { en: "Bubbly personality that's infectious", ko: "전염성 있는 발랄한 성격" }, loveReason: { en: "Energetic and affectionate lover", ko: "에너지 넘치고 다정한 연인" } },

  // IVE (6)
  { name: "Yujin", group: "IVE", emoji: "🦊", traits: { intellectual: 3, introverted: 1, creative: 4, caring: 5, playful: 5, romantic: 4 }, friendReason: { en: "Energizer bunny who's always positive", ko: "항상 긍정적인 에너자이저" }, loveReason: { en: "Bright, caring, and supportive", ko: "밝고 다정하며 든든한" } },
  { name: "Gaeul", group: "IVE", emoji: "🍂", traits: { intellectual: 4, introverted: 4, creative: 4, caring: 4, playful: 3, romantic: 4 }, friendReason: { en: "Calming presence with wisdom", ko: "지혜로운 차분한 존재" }, loveReason: { en: "Steady and reliable romantic", ko: "안정적이고 믿음직한 로맨티스트" } },
  { name: "Rei", group: "IVE", emoji: "🐈", traits: { intellectual: 3, introverted: 4, creative: 4, caring: 4, playful: 4, romantic: 4 }, friendReason: { en: "Cute and endearing friend", ko: "귀엽고 사랑스러운 친구" }, loveReason: { en: "Sweet and devoted partner", ko: "달콤하고 헌신적인 파트너" } },
  { name: "Wonyoung", group: "IVE", emoji: "👑", traits: { intellectual: 4, introverted: 2, creative: 4, caring: 4, playful: 4, romantic: 4 }, friendReason: { en: "Motivates you to be your best", ko: "최고가 되도록 동기부여하는" }, loveReason: { en: "Elegant, confident, and sweet", ko: "우아하고 자신감 있으며 달콤한" } },
  { name: "Liz", group: "IVE", emoji: "🍀", traits: { intellectual: 3, introverted: 3, creative: 4, caring: 5, playful: 4, romantic: 4 }, friendReason: { en: "Warm friend with beautiful voice", ko: "아름다운 목소리의 따뜻한 친구" }, loveReason: { en: "Gentle and romantic soul", ko: "부드럽고 로맨틱한 영혼" } },
  { name: "Leeseo", group: "IVE", emoji: "🌟", traits: { intellectual: 3, introverted: 2, creative: 4, caring: 4, playful: 5, romantic: 3 }, friendReason: { en: "Youthful spirit and fun energy", ko: "젊은 정신과 재미있는 에너지" }, loveReason: { en: "Fresh and exciting partner", ko: "신선하고 설레는 파트너" } },

  // SEVENTEEN (5)
  { name: "S.Coups", group: "SEVENTEEN", emoji: "🐻", traits: { intellectual: 4, introverted: 2, creative: 4, caring: 5, playful: 4, romantic: 4 }, friendReason: { en: "Reliable leader who takes care of everyone", ko: "모두를 챙기는 믿음직한 리더" }, loveReason: { en: "Protective and devoted partner", ko: "보호적이고 헌신적인 파트너" } },
  { name: "Jeonghan", group: "SEVENTEEN", emoji: "😇", traits: { intellectual: 4, introverted: 4, creative: 4, caring: 4, playful: 5, romantic: 4 }, friendReason: { en: "Mischievous but caring friend", ko: "장난꾸러기지만 다정한 친구" }, loveReason: { en: "Sneaky romantic who spoils you", ko: "몰래 당신을 챙기는 로맨티스트" } },
  { name: "Joshua", group: "SEVENTEEN", emoji: "🎸", traits: { intellectual: 4, introverted: 4, creative: 4, caring: 5, playful: 3, romantic: 5 }, friendReason: { en: "Gentle soul with calming presence", ko: "차분한 존재감의 부드러운 영혼" }, loveReason: { en: "Gentleman who treats you like royalty", ko: "당신을 왕족처럼 대하는 젠틀맨" } },
  { name: "Mingyu", group: "SEVENTEEN", emoji: "🐕", traits: { intellectual: 3, introverted: 1, creative: 4, caring: 5, playful: 5, romantic: 4 }, friendReason: { en: "Tall puppy who cooks and makes you laugh", ko: "요리하고 웃게 해주는 큰 강아지" }, loveReason: { en: "Perfect boyfriend who does everything", ko: "모든 것을 해주는 완벽한 남친" } },
  { name: "Woozi", group: "SEVENTEEN", emoji: "🎵", traits: { intellectual: 5, introverted: 5, creative: 5, caring: 4, playful: 2, romantic: 4 }, friendReason: { en: "Musical genius for deep conversations", ko: "깊은 대화를 나누는 음악 천재" }, loveReason: { en: "Writes songs for you, quiet love", ko: "당신을 위한 노래를 쓰는 조용한 사랑" } },

  // ENHYPEN (7)
  { name: "Jungwon", group: "ENHYPEN", emoji: "🐱", traits: { intellectual: 4, introverted: 3, creative: 4, caring: 5, playful: 4, romantic: 4 }, friendReason: { en: "Reliable leader with warm heart", ko: "따뜻한 마음의 믿음직한 리더" }, loveReason: { en: "Caring and responsible partner", ko: "다정하고 책임감 있는 파트너" } },
  { name: "Heeseung", group: "ENHYPEN", emoji: "🦌", traits: { intellectual: 4, introverted: 4, creative: 5, caring: 4, playful: 4, romantic: 4 }, friendReason: { en: "Multi-talented friend who inspires", ko: "영감을 주는 다재다능한 친구" }, loveReason: { en: "Thoughtful and romantic soul", ko: "사려 깊고 로맨틱한 영혼" } },
  { name: "Jay", group: "ENHYPEN", emoji: "🦅", traits: { intellectual: 4, introverted: 3, creative: 4, caring: 4, playful: 4, romantic: 4 }, friendReason: { en: "Fashion-forward friend with passion", ko: "열정적인 패션 친구" }, loveReason: { en: "Stylish and caring boyfriend", ko: "스타일리시하고 다정한 남친" } },
  { name: "Jake", group: "ENHYPEN", emoji: "🐕", traits: { intellectual: 3, introverted: 2, creative: 4, caring: 5, playful: 5, romantic: 4 }, friendReason: { en: "Golden retriever energy friend", ko: "골든 리트리버 에너지의 친구" }, loveReason: { en: "Sweet and affectionate partner", ko: "달콤하고 다정한 파트너" } },
  { name: "Sunghoon", group: "ENHYPEN", emoji: "🐧", traits: { intellectual: 4, introverted: 4, creative: 4, caring: 4, playful: 3, romantic: 4 }, friendReason: { en: "Cool exterior with warm inside", ko: "차가운 외모 속 따뜻한 내면" }, loveReason: { en: "Prince-like romantic partner", ko: "왕자 같은 로맨틱 파트너" } },
  { name: "Sunoo", group: "ENHYPEN", emoji: "🌻", traits: { intellectual: 3, introverted: 1, creative: 4, caring: 5, playful: 5, romantic: 4 }, friendReason: { en: "Sunshine friend who brightens days", ko: "하루를 밝히는 햇살 친구" }, loveReason: { en: "Bubbly and loving partner", ko: "발랄하고 사랑스러운 파트너" } },
  { name: "Ni-ki", group: "ENHYPEN", emoji: "🎭", traits: { intellectual: 3, introverted: 3, creative: 5, caring: 4, playful: 5, romantic: 3 }, friendReason: { en: "Dance genius with playful side", ko: "장난기 있는 댄스 천재" }, loveReason: { en: "Talented and fun partner", ko: "재능 있고 재미있는 파트너" } },

  // TXT (5)
  { name: "Soobin", group: "TXT", emoji: "🐰", traits: { intellectual: 4, introverted: 4, creative: 4, caring: 5, playful: 4, romantic: 4 }, friendReason: { en: "Gentle giant with caring nature", ko: "다정한 성격의 젠틀 자이언트" }, loveReason: { en: "Soft and devoted partner", ko: "부드럽고 헌신적인 파트너" } },
  { name: "Yeonjun", group: "TXT", emoji: "🦊", traits: { intellectual: 4, introverted: 2, creative: 5, caring: 4, playful: 5, romantic: 4 }, friendReason: { en: "Trendy friend who's always exciting", ko: "항상 설레게 하는 트렌디한 친구" }, loveReason: { en: "Charismatic and romantic", ko: "카리스마 있고 로맨틱한" } },
  { name: "Beomgyu", group: "TXT", emoji: "🐻", traits: { intellectual: 3, introverted: 3, creative: 5, caring: 4, playful: 5, romantic: 4 }, friendReason: { en: "Playful friend who keeps you laughing", ko: "웃음을 멈출 수 없게 하는 친구" }, loveReason: { en: "Fun and sweet boyfriend", ko: "재미있고 달콤한 남친" } },
  { name: "Taehyun", group: "TXT", emoji: "🐿️", traits: { intellectual: 5, introverted: 3, creative: 4, caring: 4, playful: 4, romantic: 4 }, friendReason: { en: "Smart friend with great advice", ko: "좋은 조언을 주는 똑똑한 친구" }, loveReason: { en: "Intellectual and caring partner", ko: "지적이고 다정한 파트너" } },
  { name: "Huening Kai", group: "TXT", emoji: "🐧", traits: { intellectual: 3, introverted: 2, creative: 4, caring: 5, playful: 5, romantic: 4 }, friendReason: { en: "Pure soul who spreads happiness", ko: "행복을 전파하는 순수한 영혼" }, loveReason: { en: "Innocent and loving partner", ko: "순수하고 사랑스러운 파트너" } },

  // Red Velvet (5)
  { name: "Irene", group: "Red Velvet", emoji: "🌙", traits: { intellectual: 4, introverted: 4, creative: 4, caring: 4, playful: 3, romantic: 4 }, friendReason: { en: "Elegant friend with hidden warmth", ko: "숨겨진 따뜻함의 우아한 친구" }, loveReason: { en: "Graceful and devoted partner", ko: "우아하고 헌신적인 파트너" } },
  { name: "Seulgi", group: "Red Velvet", emoji: "🐻", traits: { intellectual: 4, introverted: 4, creative: 5, caring: 5, playful: 4, romantic: 4 }, friendReason: { en: "Talented friend with pure heart", ko: "순수한 마음의 재능 있는 친구" }, loveReason: { en: "Hardworking and sweet lover", ko: "성실하고 달콤한 연인" } },
  { name: "Wendy", group: "Red Velvet", emoji: "🎤", traits: { intellectual: 4, introverted: 3, creative: 4, caring: 5, playful: 4, romantic: 5 }, friendReason: { en: "Caring friend with beautiful voice", ko: "아름다운 목소리의 다정한 친구" }, loveReason: { en: "Romantic and nurturing partner", ko: "로맨틱하고 보살피는 파트너" } },
  { name: "Joy", group: "Red Velvet", emoji: "🌈", traits: { intellectual: 3, introverted: 1, creative: 4, caring: 4, playful: 5, romantic: 4 }, friendReason: { en: "Bright energy that's contagious", ko: "전염되는 밝은 에너지" }, loveReason: { en: "Cheerful and loving partner", ko: "명랑하고 사랑스러운 파트너" } },
  { name: "Yeri", group: "Red Velvet", emoji: "🍇", traits: { intellectual: 3, introverted: 2, creative: 4, caring: 4, playful: 5, romantic: 3 }, friendReason: { en: "Trendy friend with unique charm", ko: "독특한 매력의 트렌디한 친구" }, loveReason: { en: "Fun and refreshing relationship", ko: "재미있고 상쾌한 관계" } },

  // ITZY (5)
  { name: "Yeji", group: "ITZY", emoji: "🐱", traits: { intellectual: 4, introverted: 3, creative: 5, caring: 4, playful: 4, romantic: 4 }, friendReason: { en: "Fierce friend who empowers you", ko: "당신에게 힘을 주는 카리스마 친구" }, loveReason: { en: "Charismatic and caring partner", ko: "카리스마 있고 다정한 파트너" } },
  { name: "Lia", group: "ITZY", emoji: "🌸", traits: { intellectual: 4, introverted: 4, creative: 4, caring: 5, playful: 3, romantic: 4 }, friendReason: { en: "Gentle friend with sweet nature", ko: "달콤한 성격의 부드러운 친구" }, loveReason: { en: "Soft and romantic partner", ko: "부드럽고 로맨틱한 파트너" } },
  { name: "Ryujin", group: "ITZY", emoji: "🦊", traits: { intellectual: 4, introverted: 3, creative: 5, caring: 4, playful: 5, romantic: 3 }, friendReason: { en: "Cool friend with amazing energy", ko: "놀라운 에너지의 쿨한 친구" }, loveReason: { en: "Exciting and confident partner", ko: "설레고 자신감 있는 파트너" } },
  { name: "Chaeryeong", group: "ITZY", emoji: "🦋", traits: { intellectual: 3, introverted: 4, creative: 5, caring: 4, playful: 4, romantic: 4 }, friendReason: { en: "Graceful friend with kind heart", ko: "친절한 마음의 우아한 친구" }, loveReason: { en: "Elegant and sweet lover", ko: "우아하고 달콤한 연인" } },
  { name: "Yuna", group: "ITZY", emoji: "☀️", traits: { intellectual: 3, introverted: 1, creative: 4, caring: 4, playful: 5, romantic: 4 }, friendReason: { en: "Bubbly friend full of joy", ko: "기쁨 가득한 발랄한 친구" }, loveReason: { en: "Bright and loving partner", ko: "밝고 사랑스러운 파트너" } }
];

// Question trait mappings
const questionTraits = [
  [{ introverted: 2, playful: -1 }, { introverted: -2, playful: 2 }, { intellectual: 2, caring: 1 }, { creative: 2, playful: 1 }],
  [{ intellectual: 2, romantic: 1 }, { caring: 2, romantic: 1 }, { playful: 2, creative: 1 }, { romantic: 2, caring: 1 }],
  [{ introverted: 2 }, { introverted: -2, caring: 1 }, { creative: 2 }, { playful: 2 }],
  [{ intellectual: 2, creative: 1 }, { playful: 2, romantic: 1 }, { caring: 2, introverted: 1 }, { romantic: 2, intellectual: 1 }],
  [{ introverted: -2, romantic: 1 }, { introverted: 2, caring: 1 }, { playful: 2 }, { intellectual: 2, caring: 1 }],
  [{ intellectual: 2, caring: 1 }, { playful: 2, creative: 1 }, { caring: 2, romantic: 1 }, { romantic: 2, creative: 1 }],
  [{ intellectual: 2 }, { playful: 2 }, { caring: 2 }, { creative: 2 }]
];

// State
let currentLang = 'en';
let currentQuestion = 0;
let userTraits = { intellectual: 0, introverted: 0, creative: 0, caring: 0, playful: 0, romantic: 0 };

// Get translation helper
function t(key) {
  return translations[currentLang][key] || translations['en'][key];
}

// Screen Management
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

// Set Language (from language selection screen)
function setLanguage(lang) {
  currentLang = lang;
  showScreen('landing');
  updateUIText();
  syncLangDropdown();
}

// Toggle custom dropdown
function toggleDropdown() {
  const dropdown = document.getElementById('lang-dropdown');
  dropdown.classList.toggle('open');
}

// Select language from custom dropdown
function selectLanguage(lang) {
  currentLang = lang;
  updateUIText();
  syncLangDropdown();
  toggleDropdown();
}

// Sync language dropdown with current language
function syncLangDropdown() {
  const langData = {
    en: { flag: 'https://flagcdn.com/w40/us.png', name: 'English' },
    ko: { flag: 'https://flagcdn.com/w40/kr.png', name: '한국어' },
    ja: { flag: 'https://flagcdn.com/w40/jp.png', name: '日本語' },
    es: { flag: 'https://flagcdn.com/w40/es.png', name: 'Español' },
    pt: { flag: 'https://flagcdn.com/w40/br.png', name: 'Português' },
    id: { flag: 'https://flagcdn.com/w40/id.png', name: 'Indonesia' },
    th: { flag: 'https://flagcdn.com/w40/th.png', name: 'ไทย' }
  };
  const data = langData[currentLang];
  const flagEl = document.getElementById('selected-flag');
  const nameEl = document.getElementById('selected-lang');
  if (flagEl && data) flagEl.src = data.flag;
  if (nameEl && data) nameEl.textContent = data.name;
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  const dropdown = document.getElementById('lang-dropdown');
  if (dropdown && !dropdown.contains(e.target)) {
    dropdown.classList.remove('open');
  }
});

// Update UI Text
function updateUIText() {
  const setText = (id, key) => {
    const el = document.getElementById(id);
    if (el) el.textContent = t(key) || translations.en[key] || '';
  };
  const setHTML = (id, key) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = t(key) || translations.en[key] || '';
  };

  setText('landing-desc', 'landingDesc');
  setText('btn-start-text', 'btnStart');
  setText('idol-count', 'idolCount');
  setText('question-label', 'questionLabel');
  setText('of-label', 'ofLabel');
  setText('loading-text', 'loadingText');
  setText('loading-subtext', 'loadingSubtext');
  setText('results-title', 'resultsTitle');
  setText('friend-label', 'friendLabel');
  setText('love-label', 'loveLabel');
  setText('friendship-label', 'friendshipLabel');
  setText('romance-label', 'romanceLabel');
  setText('share-text', 'shareText');
  setText('copy-text', 'copyText');
  setText('retry-text', 'retryText');
  setText('learn-more-text', 'learnMoreText');

  // How It Works section
  setText('how-title', 'howTitle');
  setText('step1-title', 'step1Title');
  setText('step1-desc', 'step1Desc');
  setText('step2-title', 'step2Title');
  setText('step2-desc', 'step2Desc');
  setText('step3-title', 'step3Title');
  setText('step3-desc', 'step3Desc');
  setText('method-title', 'methodTitle');
  setText('method-desc', 'methodDesc');
  setHTML('method1', 'method1');
  setHTML('method2', 'method2');
  setHTML('method3', 'method3');
  setHTML('method4', 'method4');
}

// Start Quiz
function startQuiz() {
  currentQuestion = 0;
  userTraits = { intellectual: 0, introverted: 0, creative: 0, caring: 0, playful: 0, romantic: 0 };
  document.getElementById('total-q').textContent = t('questions').length;
  showScreen('quiz');
  displayQuestion();
}

// Display Question
function displayQuestion() {
  const questions = t('questions');
  const q = questions[currentQuestion];
  document.getElementById('current-q').textContent = currentQuestion + 1;
  document.getElementById('question-text').textContent = q.text;
  document.getElementById('progress').style.width = `${(currentQuestion / questions.length) * 100}%`;

  const optionsEl = document.getElementById('options');
  optionsEl.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.onclick = () => selectOption(i);
    optionsEl.appendChild(btn);
  });
}

// Select Option
function selectOption(index) {
  const traits = questionTraits[currentQuestion][index];
  for (const [k, v] of Object.entries(traits)) userTraits[k] += v;

  document.querySelectorAll('.option-btn')[index].classList.add('selected');

  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion < t('questions').length) displayQuestion();
    else showLoading();
  }, 300);
}

// Show Loading
function showLoading() {
  showScreen('loading');
  document.getElementById('progress').style.width = '100%';
  setTimeout(calculateResults, 2000);
}

// Calculate Results
function calculateResults() {
  const maxTrait = Math.max(...Object.values(userTraits).map(Math.abs)) || 1;
  const norm = {};
  for (const k in userTraits) norm[k] = (userTraits[k] / maxTrait) * 5;

  const scores = idols.map(idol => {
    let friendScore = 0, loveScore = 0;
    for (const k in norm) friendScore += (5 - Math.abs(norm[k] - idol.traits[k]));

    const romanticBonus = (norm.romantic + idol.traits.romantic) / 2;
    const caringBonus = (norm.caring + idol.traits.caring) / 2;
    const introvertBalance = 5 - Math.abs(norm.introverted - idol.traits.introverted) * 0.5;
    const playfulMatch = 5 - Math.abs(norm.playful - idol.traits.playful) * 0.3;

    loveScore = friendScore * 0.5 + romanticBonus * 3 + caringBonus * 2 + introvertBalance + playfulMatch;
    friendScore += Math.random() * 3;
    loveScore += Math.random() * 3;

    return { idol, friendScore, loveScore };
  });

  scores.sort((a, b) => b.friendScore - a.friendScore);
  const friendMatch = scores[0];
  const loveScores = scores.filter(s => s.idol !== friendMatch.idol);
  loveScores.sort((a, b) => b.loveScore - a.loveScore);
  const loveMatch = loveScores[0];

  displayResults(friendMatch, loveMatch);
}

// Display Results
function displayResults(friendMatch, loveMatch) {
  const getReason = (idol, type) => idol[type][currentLang] || idol[type]['en'];

  document.getElementById('friend-image').textContent = friendMatch.idol.emoji;
  document.getElementById('friend-name').textContent = friendMatch.idol.name;
  document.getElementById('friend-group').textContent = friendMatch.idol.group;
  document.getElementById('friend-reason').textContent = getReason(friendMatch.idol, 'friendReason');
  document.getElementById('friend-score').textContent = Math.min(98, Math.round(70 + friendMatch.friendScore)) + '%';

  document.getElementById('love-image').textContent = loveMatch.idol.emoji;
  document.getElementById('love-name').textContent = loveMatch.idol.name;
  document.getElementById('love-group').textContent = loveMatch.idol.group;
  document.getElementById('love-reason').textContent = getReason(loveMatch.idol, 'loveReason');
  document.getElementById('love-score').textContent = Math.min(98, Math.round(70 + loveMatch.loveScore)) + '%';

  window.currentResults = { friendMatch, loveMatch };
  showScreen('results');
}

// Share Functions
function shareInstagram() {
  const { friendMatch, loveMatch } = window.currentResults;
  const text = `My K-Pop Soulmate! 👫 ${friendMatch.idol.name} (${friendMatch.idol.group}) 💕 ${loveMatch.idol.name} (${loveMatch.idol.group})`;
  navigator.clipboard.writeText(text + '\n' + window.location.href);
  alert('Copied! Share on Instagram Stories or DM');
}

function shareWhatsApp() {
  const { friendMatch, loveMatch } = window.currentResults;
  const text = `My K-Pop Soulmate Match! 👫 Best Friend: ${friendMatch.idol.name} (${friendMatch.idol.group}) 💕 Romantic: ${loveMatch.idol.name} (${loveMatch.idol.group}) Find yours:`;
  window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + window.location.href)}`, '_blank');
}

function shareX() {
  const { friendMatch, loveMatch } = window.currentResults;
  const text = `My K-Pop Soulmate! 👫 ${friendMatch.idol.name} 💕 ${loveMatch.idol.name} Find yours:`;
  window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(window.location.href)}`, '_blank');
}

function shareMessenger() {
  const url = encodeURIComponent(window.location.href);
  window.open(`https://www.facebook.com/dialog/send?link=${url}&app_id=291494419107518&redirect_uri=${url}`, '_blank');
}

function copyResult() {
  const { friendMatch, loveMatch } = window.currentResults;
  const text = `My K-Pop Soulmate Match!\n👫 Best Friend: ${friendMatch.idol.name} (${friendMatch.idol.group})\n💕 Romantic: ${loveMatch.idol.name} (${loveMatch.idol.group})\n\n${window.location.href}`;
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById('copy-text');
    const orig = btn.textContent;
    btn.textContent = t('copiedText');
    setTimeout(() => btn.textContent = orig, 2000);
  });
}

function restartQuiz() {
  showScreen('language-select');
}

// Learn More Modal Functions
function openLearnMore() {
  const modal = document.getElementById('learn-more-modal');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  populateLearnMore();
}

function closeLearnMore() {
  const modal = document.getElementById('learn-more-modal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Close modal on outside click
document.addEventListener('click', (e) => {
  const modal = document.getElementById('learn-more-modal');
  if (e.target === modal) closeLearnMore();
});

// Populate Learn More Modal
function populateLearnMore() {
  const { friendMatch, loveMatch } = window.currentResults;
  const traitLabels = t('traitLabels') || translations.en.traitLabels;

  // User traits display
  const userTraitsEl = document.getElementById('user-traits-display');
  const maxUserTrait = Math.max(...Object.values(userTraits).map(Math.abs)) || 1;
  let traitsHTML = '';
  for (const [trait, value] of Object.entries(userTraits)) {
    const normalized = ((value / maxUserTrait) * 50) + 50;
    const label = traitLabels[trait] || trait;
    traitsHTML += `
      <div class="trait-bar">
        <span class="trait-label">${label}</span>
        <div class="trait-progress"><div class="trait-fill" style="width: ${normalized}%"></div></div>
        <span class="trait-value">${Math.round(normalized)}%</span>
      </div>
    `;
  }
  userTraitsEl.innerHTML = traitsHTML;

  // Friend match detail
  const friendDetail = document.getElementById('modal-friend-detail');
  const friendTraitKey = getTopTrait(friendMatch.idol.traits);
  const friendTraitLabel = traitLabels[friendTraitKey] || friendTraitKey;
  const friendExplanation = (t('matchExplanations')?.friend || translations.en.matchExplanations.friend)
    .replace('{name}', friendMatch.idol.name)
    .replace('{trait}', friendTraitLabel.toLowerCase())
    .replace('{value}', friendTraitLabel.toLowerCase());

  friendDetail.innerHTML = `
    <div class="match-header">
      <span class="match-emoji">${friendMatch.idol.emoji}</span>
      <div>
        <div class="match-name">${friendMatch.idol.name}</div>
        <div class="match-group">${friendMatch.idol.group}</div>
      </div>
    </div>
    <p class="match-explanation">${friendExplanation}</p>
    <div class="trait-comparison">
      <strong>${currentLang === 'ko' ? '주요 특성' : 'Key Traits'}:</strong>
      ${getTraitDescription(friendMatch.idol.traits, traitLabels)}
    </div>
  `;

  // Love match detail
  const loveDetail = document.getElementById('modal-love-detail');
  const loveTraitKey = getTopTrait(loveMatch.idol.traits);
  const loveTraitLabel = traitLabels[loveTraitKey] || loveTraitKey;
  const loveExplanation = (t('matchExplanations')?.love || translations.en.matchExplanations.love)
    .replace('{name}', loveMatch.idol.name)
    .replace('{trait}', loveTraitLabel.toLowerCase())
    .replace('{value}', loveTraitLabel.toLowerCase());

  loveDetail.innerHTML = `
    <div class="match-header">
      <span class="match-emoji">${loveMatch.idol.emoji}</span>
      <div>
        <div class="match-name">${loveMatch.idol.name}</div>
        <div class="match-group">${loveMatch.idol.group}</div>
      </div>
    </div>
    <p class="match-explanation">${loveExplanation}</p>
    <div class="trait-comparison">
      <strong>${currentLang === 'ko' ? '주요 특성' : 'Key Traits'}:</strong>
      ${getTraitDescription(loveMatch.idol.traits, traitLabels)}
    </div>
  `;

  // Update modal text
  updateModalText();
}

function getTopTrait(traits) {
  return Object.entries(traits).sort((a, b) => b[1] - a[1])[0][0];
}

function getTraitDescription(traits, labels) {
  const sorted = Object.entries(traits).sort((a, b) => b[1] - a[1]).slice(0, 3);
  return sorted.map(([k, v]) => `${labels[k] || k} ${v}/5`).join(', ');
}

function updateModalText() {
  const setText = (id, key) => {
    const el = document.getElementById(id);
    if (el) el.textContent = t(key) || translations.en[key] || '';
  };

  setText('modal-title', 'modalTitle');
  setText('modal-your-profile', 'modalYourProfile');
  setText('modal-friend-title', 'modalFriendTitle');
  setText('modal-love-title', 'modalLoveTitle');
  setText('modal-sources-title', 'modalSourcesTitle');
  setText('modal-sources-desc', 'modalSourcesDesc');
  setText('modal-source1', 'modalSource1');
  setText('modal-source2', 'modalSource2');
  setText('modal-source3', 'modalSource3');
  setText('modal-source4', 'modalSource4');
  setText('modal-disclaimer', 'modalDisclaimer');
}

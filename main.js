// K-Pop Idol Data with personality traits
const idols = [
  // BTS
  { name: "RM", group: "BTS", emoji: "🎤", traits: { intellectual: 5, introverted: 4, creative: 5, caring: 4, playful: 3, romantic: 4 }, friendReason: "Deep conversations and shared love for art and music", loveReason: "A thoughtful partner who writes poetry about your eyes" },
  { name: "Jin", group: "BTS", emoji: "🌟", traits: { intellectual: 3, introverted: 2, creative: 4, caring: 5, playful: 5, romantic: 4 }, friendReason: "Endless dad jokes and someone who always makes you laugh", loveReason: "The sweetest partner who cooks for you and makes you smile daily" },
  { name: "Suga", group: "BTS", emoji: "🎹", traits: { intellectual: 5, introverted: 5, creative: 5, caring: 4, playful: 2, romantic: 3 }, friendReason: "A loyal friend who gives the realest advice", loveReason: "Someone who shows love through actions, not just words" },
  { name: "J-Hope", group: "BTS", emoji: "☀️", traits: { intellectual: 3, introverted: 1, creative: 5, caring: 5, playful: 5, romantic: 4 }, friendReason: "Your personal sunshine who hypes you up every day", loveReason: "A partner whose energy and positivity light up your life" },
  { name: "Jimin", group: "BTS", emoji: "🦋", traits: { intellectual: 3, introverted: 3, creative: 4, caring: 5, playful: 4, romantic: 5 }, friendReason: "The most supportive friend who's always there for you", loveReason: "Intensely romantic and devoted, treats you like royalty" },
  { name: "V", group: "BTS", emoji: "🎨", traits: { intellectual: 4, introverted: 4, creative: 5, caring: 4, playful: 5, romantic: 5 }, friendReason: "An artistic soul who sees beauty in everything, including you", loveReason: "A unique romantic who plans artistic dates and deep talks" },
  { name: "Jungkook", group: "BTS", emoji: "🐰", traits: { intellectual: 3, introverted: 3, creative: 4, caring: 4, playful: 5, romantic: 4 }, friendReason: "Always down for adventures and trying new things together", loveReason: "A dedicated partner who'd learn anything to impress you" },

  // BLACKPINK
  { name: "Jennie", group: "BLACKPINK", emoji: "🖤", traits: { intellectual: 4, introverted: 3, creative: 5, caring: 4, playful: 4, romantic: 4 }, friendReason: "A stylish friend with great taste who keeps things real", loveReason: "Sophisticated and caring, with unexpected sweet moments" },
  { name: "Jisoo", group: "BLACKPINK", emoji: "🌸", traits: { intellectual: 3, introverted: 2, creative: 3, caring: 5, playful: 5, romantic: 4 }, friendReason: "The funniest friend who makes everything more fun", loveReason: "Warm, family-oriented, and full of surprises" },
  { name: "Rosé", group: "BLACKPINK", emoji: "🌹", traits: { intellectual: 3, introverted: 4, creative: 5, caring: 5, playful: 3, romantic: 5 }, friendReason: "A sensitive soul who connects with you on a deep level", loveReason: "The hopeless romantic who writes songs about love" },
  { name: "Lisa", group: "BLACKPINK", emoji: "💛", traits: { intellectual: 3, introverted: 1, creative: 5, caring: 5, playful: 5, romantic: 3 }, friendReason: "The life of the party who makes every moment exciting", loveReason: "Playful, caring, and always keeps the spark alive" },

  // Stray Kids
  { name: "Bang Chan", group: "Stray Kids", emoji: "🐺", traits: { intellectual: 4, introverted: 2, creative: 5, caring: 5, playful: 4, romantic: 4 }, friendReason: "A leader figure who always has your back", loveReason: "Protective, hardworking, and incredibly thoughtful" },
  { name: "Felix", group: "Stray Kids", emoji: "🌞", traits: { intellectual: 3, introverted: 2, creative: 4, caring: 5, playful: 5, romantic: 4 }, friendReason: "Bakes you brownies and gives the best hugs", loveReason: "Sweet, affectionate, and makes you feel cherished" },
  { name: "Hyunjin", group: "Stray Kids", emoji: "🦢", traits: { intellectual: 4, introverted: 4, creative: 5, caring: 4, playful: 4, romantic: 5 }, friendReason: "An artistic friend who inspires your creative side", loveReason: "Elegant, artistic, and deeply romantic at heart" },

  // TWICE
  { name: "Nayeon", group: "TWICE", emoji: "🐰", traits: { intellectual: 3, introverted: 1, creative: 4, caring: 4, playful: 5, romantic: 4 }, friendReason: "Confident and fun, she brings out your bold side", loveReason: "Playful, affectionate, and loves to tease" },
  { name: "Momo", group: "TWICE", emoji: "🍑", traits: { intellectual: 2, introverted: 3, creative: 5, caring: 4, playful: 5, romantic: 3 }, friendReason: "A foodie friend who's always down for adventures", loveReason: "Cute, dedicated, and endlessly entertaining" },
  { name: "Sana", group: "TWICE", emoji: "🧡", traits: { intellectual: 3, introverted: 1, creative: 4, caring: 5, playful: 5, romantic: 5 }, friendReason: "The most affectionate friend who showers you with love", loveReason: "Incredibly loving and makes you feel special every day" },

  // NewJeans
  { name: "Minji", group: "NewJeans", emoji: "💫", traits: { intellectual: 4, introverted: 3, creative: 4, caring: 5, playful: 4, romantic: 4 }, friendReason: "A reliable friend with great leadership energy", loveReason: "Mature, caring, and knows how to balance fun and serious" },
  { name: "Hanni", group: "NewJeans", emoji: "🐱", traits: { intellectual: 3, introverted: 2, creative: 4, caring: 5, playful: 5, romantic: 4 }, friendReason: "Quick-witted and adorable, never a dull moment", loveReason: "Funny, caring, and genuinely sweet" },
  { name: "Danielle", group: "NewJeans", emoji: "🌼", traits: { intellectual: 3, introverted: 2, creative: 4, caring: 5, playful: 5, romantic: 4 }, friendReason: "Bright and bubbly energy that lifts everyone up", loveReason: "Warm, friendly, and makes love feel effortless" },

  // aespa
  { name: "Karina", group: "aespa", emoji: "❄️", traits: { intellectual: 4, introverted: 4, creative: 5, caring: 4, playful: 3, romantic: 4 }, friendReason: "A mysterious friend with hidden layers to discover", loveReason: "Elegant and devoted once she opens her heart" },
  { name: "Winter", group: "aespa", emoji: "⭐", traits: { intellectual: 3, introverted: 5, creative: 4, caring: 4, playful: 4, romantic: 4 }, friendReason: "Quiet but surprisingly funny, a hidden gem of a friend", loveReason: "Shy at first but deeply loyal and caring" },

  // IVE
  { name: "Wonyoung", group: "IVE", emoji: "👑", traits: { intellectual: 4, introverted: 2, creative: 4, caring: 4, playful: 4, romantic: 4 }, friendReason: "Motivates you to be your best self", loveReason: "Elegant, confident, and surprisingly sweet" },
  { name: "Yujin", group: "IVE", emoji: "🦊", traits: { intellectual: 3, introverted: 1, creative: 4, caring: 5, playful: 5, romantic: 4 }, friendReason: "The energizer bunny friend who's always positive", loveReason: "Bright, caring, and incredibly supportive" },

  // SEVENTEEN
  { name: "Mingyu", group: "SEVENTEEN", emoji: "🐕", traits: { intellectual: 3, introverted: 1, creative: 4, caring: 5, playful: 5, romantic: 4 }, friendReason: "A tall puppy who cooks, cleans, and makes you laugh", loveReason: "The perfect boyfriend who does everything for you" },
  { name: "Jeonghan", group: "SEVENTEEN", emoji: "😇", traits: { intellectual: 4, introverted: 4, creative: 4, caring: 4, playful: 5, romantic: 4 }, friendReason: "Mischievous but caring, keeps life interesting", loveReason: "Sneaky romantic who loves to spoil you" },
  { name: "Woozi", group: "SEVENTEEN", emoji: "🎵", traits: { intellectual: 5, introverted: 5, creative: 5, caring: 4, playful: 2, romantic: 4 }, friendReason: "A musical genius who shares deep conversations", loveReason: "Writes songs for you and shows love in quiet ways" },
];

// Quiz Questions
const questions = [
  {
    text: "It's Saturday night. What's your ideal plan?",
    options: [
      { text: "Cozy night in with a good book or movie", traits: { introverted: 2, playful: -1 } },
      { text: "Party or concert with friends!", traits: { introverted: -2, playful: 2 } },
      { text: "Deep conversation over coffee with a close friend", traits: { intellectual: 2, caring: 1 } },
      { text: "Trying something creative - art, music, cooking", traits: { creative: 2, playful: 1 } }
    ]
  },
  {
    text: "What quality do you value most in a relationship?",
    options: [
      { text: "Intellectual connection and deep talks", traits: { intellectual: 2, romantic: 1 } },
      { text: "Loyalty and emotional support", traits: { caring: 2, romantic: 1 } },
      { text: "Fun, laughter, and adventures together", traits: { playful: 2, creative: 1 } },
      { text: "Passion and romantic gestures", traits: { romantic: 2, caring: 1 } }
    ]
  },
  {
    text: "How do you handle stress?",
    options: [
      { text: "I need alone time to recharge", traits: { introverted: 2 } },
      { text: "I talk it out with friends", traits: { introverted: -2, caring: 1 } },
      { text: "I throw myself into a creative project", traits: { creative: 2 } },
      { text: "I distract myself with fun activities", traits: { playful: 2 } }
    ]
  },
  {
    text: "Pick your perfect date activity:",
    options: [
      { text: "Museum or art gallery visit", traits: { intellectual: 2, creative: 1 } },
      { text: "Amusement park or fun activity", traits: { playful: 2, romantic: 1 } },
      { text: "Cooking dinner together at home", traits: { caring: 2, introverted: 1 } },
      { text: "Stargazing and deep conversations", traits: { romantic: 2, intellectual: 1 } }
    ]
  },
  {
    text: "What's your communication style?",
    options: [
      { text: "I express my feelings openly and often", traits: { introverted: -2, romantic: 1 } },
      { text: "I show love through actions, not words", traits: { introverted: 2, caring: 1 } },
      { text: "I love playful teasing and jokes", traits: { playful: 2 } },
      { text: "I enjoy deep, meaningful conversations", traits: { intellectual: 2, caring: 1 } }
    ]
  },
  {
    text: "Choose a superpower:",
    options: [
      { text: "Read minds - understand others deeply", traits: { intellectual: 2, caring: 1 } },
      { text: "Teleportation - adventure anywhere!", traits: { playful: 2, creative: 1 } },
      { text: "Healing powers - help those you love", traits: { caring: 2, romantic: 1 } },
      { text: "Time control - create perfect moments", traits: { romantic: 2, creative: 1 } }
    ]
  },
  {
    text: "What describes your ideal partner?",
    options: [
      { text: "Someone who challenges me intellectually", traits: { intellectual: 2 } },
      { text: "Someone who makes me laugh every day", traits: { playful: 2 } },
      { text: "Someone who's my rock and safe space", traits: { caring: 2 } },
      { text: "Someone creative and unique", traits: { creative: 2 } }
    ]
  }
];

// State
let currentQuestion = 0;
let userTraits = {
  intellectual: 0,
  introverted: 0,
  creative: 0,
  caring: 0,
  playful: 0,
  romantic: 0
};

// Screen Management
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });
  document.getElementById(screenId).classList.add('active');
}

// Start Quiz
function startQuiz() {
  currentQuestion = 0;
  userTraits = { intellectual: 0, introverted: 0, creative: 0, caring: 0, playful: 0, romantic: 0 };
  document.getElementById('total-q').textContent = questions.length;
  showScreen('quiz');
  displayQuestion();
}

// Display Question
function displayQuestion() {
  const question = questions[currentQuestion];
  document.getElementById('current-q').textContent = currentQuestion + 1;
  document.getElementById('question-text').textContent = question.text;
  document.getElementById('progress').style.width = `${((currentQuestion) / questions.length) * 100}%`;

  const optionsContainer = document.getElementById('options');
  optionsContainer.innerHTML = '';

  question.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.className = 'option-btn';
    button.textContent = option.text;
    button.onclick = () => selectOption(index);
    optionsContainer.appendChild(button);
  });
}

// Select Option
function selectOption(index) {
  const selectedTraits = questions[currentQuestion].options[index].traits;

  // Apply traits
  for (const [trait, value] of Object.entries(selectedTraits)) {
    userTraits[trait] += value;
  }

  // Visual feedback
  const buttons = document.querySelectorAll('.option-btn');
  buttons[index].classList.add('selected');

  // Next question or results
  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
      displayQuestion();
    } else {
      showLoading();
    }
  }, 300);
}

// Show Loading
function showLoading() {
  showScreen('loading');
  document.getElementById('progress').style.width = '100%';

  setTimeout(() => {
    calculateResults();
  }, 2000);
}

// Calculate Results
function calculateResults() {
  // Normalize user traits
  const maxTrait = Math.max(...Object.values(userTraits).map(Math.abs)) || 1;
  const normalizedUser = {};
  for (const trait in userTraits) {
    normalizedUser[trait] = (userTraits[trait] / maxTrait) * 5;
  }

  // Calculate compatibility scores
  const scores = idols.map(idol => {
    let friendScore = 0;
    let loveScore = 0;

    // Friend compatibility: similar traits work well
    for (const trait in normalizedUser) {
      const diff = Math.abs(normalizedUser[trait] - idol.traits[trait]);
      friendScore += (5 - diff);
    }

    // Love compatibility: complementary + shared romantic values
    const romanticBonus = (normalizedUser.romantic + idol.traits.romantic) / 2;
    const caringBonus = (normalizedUser.caring + idol.traits.caring) / 2;

    // Some opposites attract for romance
    const introvertBalance = 5 - Math.abs(normalizedUser.introverted - idol.traits.introverted) * 0.5;
    const playfulMatch = 5 - Math.abs(normalizedUser.playful - idol.traits.playful) * 0.3;

    loveScore = friendScore * 0.5 + romanticBonus * 3 + caringBonus * 2 + introvertBalance + playfulMatch;

    // Add some randomness for variety
    friendScore += Math.random() * 3;
    loveScore += Math.random() * 3;

    return {
      idol,
      friendScore,
      loveScore
    };
  });

  // Get best matches (ensure different idols for friend and love)
  scores.sort((a, b) => b.friendScore - a.friendScore);
  const friendMatch = scores[0];

  const loveScores = scores.filter(s => s.idol !== friendMatch.idol);
  loveScores.sort((a, b) => b.loveScore - a.loveScore);
  const loveMatch = loveScores[0];

  displayResults(friendMatch, loveMatch);
}

// Display Results
function displayResults(friendMatch, loveMatch) {
  // Friend Match
  document.getElementById('friend-image').textContent = friendMatch.idol.emoji;
  document.getElementById('friend-name').textContent = friendMatch.idol.name;
  document.getElementById('friend-group').textContent = friendMatch.idol.group;
  document.getElementById('friend-reason').textContent = friendMatch.idol.friendReason;
  document.getElementById('friend-score').textContent = Math.min(98, Math.round(70 + friendMatch.friendScore)).toString() + '%';

  // Love Match
  document.getElementById('love-image').textContent = loveMatch.idol.emoji;
  document.getElementById('love-name').textContent = loveMatch.idol.name;
  document.getElementById('love-group').textContent = loveMatch.idol.group;
  document.getElementById('love-reason').textContent = loveMatch.idol.loveReason;
  document.getElementById('love-score').textContent = Math.min(98, Math.round(70 + loveMatch.loveScore)).toString() + '%';

  // Store for sharing
  window.currentResults = { friendMatch, loveMatch };

  showScreen('results');
}

// Share Functions
function shareTwitter() {
  const { friendMatch, loveMatch } = window.currentResults;
  const text = `My K-Pop Soulmate Match! 👫 Best Friend: ${friendMatch.idol.name} (${friendMatch.idol.group}) 💕 Romantic Match: ${loveMatch.idol.name} (${loveMatch.idol.group}) Find yours at:`;
  const url = window.location.href;
  window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
}

function copyResult() {
  const { friendMatch, loveMatch } = window.currentResults;
  const text = `My K-Pop Soulmate Match!\n👫 Best Friend: ${friendMatch.idol.name} (${friendMatch.idol.group})\n💕 Romantic Match: ${loveMatch.idol.name} (${loveMatch.idol.group})\n\nFind yours at: ${window.location.href}`;

  navigator.clipboard.writeText(text).then(() => {
    const btn = document.querySelector('.share-btn.copy');
    const original = btn.textContent;
    btn.textContent = 'Copied!';
    setTimeout(() => btn.textContent = original, 2000);
  });
}

// Restart Quiz
function restartQuiz() {
  startQuiz();
}

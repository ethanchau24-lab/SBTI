import { Question } from "../types/quiz";

export const questions: Question[] = [
  // --- Self Model (S1, S2, S3) ---
  {
    id: 1,
    text: "In different social circles, I seamlessly swap between entirely different 'masks'.",
    options: [
      {
        id: "a",
        label: "Absolutely. I'm a social chameleon.",
        scores: { S2: -1, So3: -1 },
      },
      {
        id: "b",
        label: "It depends on the situation.",
        scores: { S2: 0, So3: 0 },
      },
      {
        id: "c",
        label: "No way. What you see is what you get.",
        scores: { S2: 1, So3: 1 },
      },
    ],
  },
  {
    id: 2,
    text: "When I see an incredibly successful person my age on social media, my first thought is:",
    options: [
      {
        id: "a",
        label: '"Why am I such a failure?"',
        scores: { S1: -1, S3: -1 },
      },
      {
        id: "b",
        label: '"Good for them, moving on."',
        scores: { S1: 1, S3: 0 },
      },
      {
        id: "c",
        label: '"Whatever, they probably have rich parents."',
        scores: { S1: 0, S3: -1 },
      },
    ],
  },
  {
    id: 3,
    text: "How often do you lie in bed at night replaying an embarrassing moment from 5 years ago?",
    options: [
      {
        id: "a",
        label: "At least once a week. The cringe is eternal.",
        scores: { S1: -1, E1: -1 },
      },
      { id: "b", label: "Rarely, but it happens.", scores: { S1: 0, E1: 0 } },
      {
        id: "c",
        label: "Never. The past is dead to me.",
        scores: { S1: 1, E1: 1 },
      },
    ],
  },
  {
    id: 4,
    text: "If someone criticizes my favorite movie or band:",
    options: [
      {
        id: "a",
        label: "I take it personally and argue back.",
        scores: { S3: -1, So2: -1 },
      },
      {
        id: "b",
        label: "I quietly judge their terrible taste.",
        scores: { S3: 1, So2: 0 },
      },
      {
        id: "c",
        label: "I don't care, people like different things.",
        scores: { S3: 1, So2: 1 },
      },
    ],
  },
  {
    id: 5,
    text: "When asked 'What do you want to do with your life?', I usually feel:",
    options: [
      {
        id: "a",
        label: "A deep existential dread.",
        scores: { S2: -1, A3: -1 },
      },
      { id: "b", label: "I have a vague idea.", scores: { S2: 0, A3: 0 } },
      {
        id: "c",
        label: "I have a clear 5-year plan.",
        scores: { S2: 1, A3: 1 },
      },
    ],
  },
  {
    id: 6,
    text: "I often feel like an imposter and worry people will eventually find out I'm faking it.",
    options: [
      { id: "a", label: "Yes, everyday.", scores: { S1: -1, S2: -1 } },
      {
        id: "b",
        label: "Sometimes, when trying new things.",
        scores: { S1: 0, S2: 0 },
      },
      {
        id: "c",
        label: "No, I know exactly what I'm capable of.",
        scores: { S1: 1, S2: 1 },
      },
    ],
  },

  // --- Emotional Model (E1, E2, E3) ---
  {
    id: 7,
    text: "In a relationship, I often have a sudden, irrational fear that they will abandon me.",
    options: [
      {
        id: "a",
        label: "All the time. I'm a chronic overthinker.",
        scores: { E1: -1, E2: 1 },
      },
      {
        id: "b",
        label: "Occasionally, but I brush it off.",
        scores: { E1: 0, E2: 0 },
      },
      {
        id: "c",
        label: "Never. I'm the one who leaves.",
        scores: { E1: 1, E2: -1 },
      },
    ],
  },
  {
    id: 8,
    text: "When a friend vents to me about their problems for the 100th time:",
    options: [
      {
        id: "a",
        label: "I absorb their pain and feel exhausted.",
        scores: { E2: 1, E3: -1 },
      },
      {
        id: "b",
        label: "I offer practical solutions.",
        scores: { E2: 0, E3: 1 },
      },
      {
        id: "c",
        label: "I zone out and nod occasionally.",
        scores: { E2: -1, E3: 1 },
      },
    ],
  },
  {
    id: 9,
    text: "How long does it take you to get over a breakup or a major rejection?",
    options: [
      {
        id: "a",
        label: "Years. I still think about them.",
        scores: { E1: -1, E2: 1 },
      },
      { id: "b", label: "A few months. Time heals.", scores: { E1: 0, E2: 0 } },
      {
        id: "c",
        label: "Next day. Onto the next one.",
        scores: { E1: 1, E2: -1 },
      },
    ],
  },
  {
    id: 10,
    text: "If I don't get a text back within an hour:",
    options: [
      {
        id: "a",
        label: "I assume they hate me or died.",
        scores: { E1: -1, E3: -1 },
      },
      {
        id: "b",
        label: "I notice, but figure they are busy.",
        scores: { E1: 0, E3: 0 },
      },
      {
        id: "c",
        label: "I didn't even realize they didn't reply.",
        scores: { E1: 1, E3: 1 },
      },
    ],
  },
  {
    id: 11,
    text: "When someone tries to get too close to me too fast:",
    options: [
      {
        id: "a",
        label: "I panic and push them away.",
        scores: { E1: -1, E3: 1 },
      },
      { id: "b", label: "I set polite boundaries.", scores: { E1: 1, E3: 1 } },
      {
        id: "c",
        label: "I dive right in. Let's get married tomorrow.",
        scores: { E1: -1, E3: -1 },
      },
    ],
  },
  {
    id: 12,
    text: "I prefer to deal with my negative emotions by:",
    options: [
      {
        id: "a",
        label: "Venting to anyone who will listen.",
        scores: { E2: 1, E3: -1 },
      },
      {
        id: "b",
        label: "Distracting myself with entertainment.",
        scores: { E2: -1, E3: 0 },
      },
      {
        id: "c",
        label: "Isolating myself until I figure it out.",
        scores: { E2: 0, E3: 1 },
      },
    ],
  },

  // --- Attitude Model (A1, A2, A3) ---
  {
    id: 13,
    text: "Late at night, I often feel that the whole world is just a giant, absurd circus.",
    options: [
      {
        id: "a",
        label: "100%. Everyone is just pretending.",
        scores: { A1: -1, A3: -1 },
      },
      {
        id: "b",
        label: "Sometimes, but we still have to pay rent.",
        scores: { A1: 0, A3: 0 },
      },
      {
        id: "c",
        label: "No, I think society has a solid foundation.",
        scores: { A1: 1, A3: 1 },
      },
    ],
  },
  {
    id: 14,
    text: "When faced with a stupid, bureaucratic rule at work or school:",
    options: [
      {
        id: "a",
        label: "I complain endlessly but follow it.",
        scores: { A2: -1, Ac3: 0 },
      },
      {
        id: "b",
        label: "I quietly find a loophole to bypass it.",
        scores: { A2: 1, Ac3: 1 },
      },
      {
        id: "c",
        label: "I follow it strictly to avoid trouble.",
        scores: { A2: -1, Ac3: -1 },
      },
    ],
  },
  {
    id: 15,
    text: "Do you believe everything happens for a reason?",
    options: [
      { id: "a", label: "Yes, destiny is real.", scores: { A1: 1, A3: 1 } },
      { id: "b", label: "Maybe, I'm not sure.", scores: { A1: 0, A3: 0 } },
      {
        id: "c",
        label: "No, the universe is random chaos.",
        scores: { A1: -1, A3: -1 },
      },
    ],
  },
  {
    id: 16,
    text: "If you found a wallet with $500 and no ID on the street:",
    options: [
      {
        id: "a",
        label: "I'd leave it there. Not my problem.",
        scores: { A2: 0, So1: -1 },
      },
      {
        id: "b",
        label: "Finders keepers! I'm taking the cash.",
        scores: { A2: 1, A1: -1 },
      },
      {
        id: "c",
        label: "I'd hand it to the nearest police station.",
        scores: { A2: -1, A1: 1 },
      },
    ],
  },
  {
    id: 17,
    text: "How do you view 'success'?",
    options: [
      {
        id: "a",
        label: "Money, status, and power.",
        scores: { A3: 1, Ac1: 1 },
      },
      {
        id: "b",
        label: "Living comfortably without stress.",
        scores: { A3: 0, Ac1: -1 },
      },
      {
        id: "c",
        label: "Success is a trap designed by capitalism.",
        scores: { A3: -1, Ac1: -1 },
      },
    ],
  },
  {
    id: 18,
    text: "When things go wrong, my default coping mechanism is:",
    options: [
      {
        id: "a",
        label: "Dark humor and sarcastic memes.",
        scores: { A1: -1, So3: 1 },
      },
      {
        id: "b",
        label: "Trying to fix the problem immediately.",
        scores: { A1: 1, Ac3: 1 },
      },
      {
        id: "c",
        label: "Ignoring it until it goes away.",
        scores: { A1: 0, Ac3: -1 },
      },
    ],
  },

  // --- Action Drive Model (Ac1, Ac2, Ac3) ---
  {
    id: 19,
    text: "[No context] Trust your instinct and choose blindly:",
    options: [
      {
        id: "a",
        label: "Option A looks the safest.",
        scores: { Ac2: -1, A2: -1 },
      },
      {
        id: "b",
        label: "Option B, the middle ground.",
        scores: { Ac2: 0, A2: 0 },
      },
      {
        id: "c",
        label: "Option C, let's get weird.",
        scores: { Ac2: 1, A2: 1 },
      },
    ],
  },
  {
    id: 20,
    text: "You've been sitting on the toilet for 30 minutes trying to poop. You:",
    options: [
      {
        id: "a",
        label: "Accept fate. Sit for another 30 mins scrolling.",
        scores: { Ac3: -1, S1: -1 },
      },
      {
        id: "b",
        label: "Get mad, slap my thigh and yell at my butt.",
        scores: { Ac3: 0, S1: 0 },
      },
      {
        id: "c",
        label: "Be rational. Stand up and buy laxatives.",
        scores: { Ac3: 1, S1: 1 },
      },
    ],
  },
  {
    id: 21,
    text: "When buying something online, I usually:",
    options: [
      {
        id: "a",
        label: "Read 50 reviews, watch videos, still don't buy.",
        scores: { Ac2: -1, Ac3: -1 },
      },
      {
        id: "b",
        label: "Compare a few options and checkout.",
        scores: { Ac2: 0, Ac3: 1 },
      },
      { id: "c", label: "Impulse buy at 3 AM.", scores: { Ac2: 1, Ac3: 1 } },
    ],
  },
  {
    id: 22,
    text: "My to-do list for the weekend usually ends up:",
    options: [
      {
        id: "a",
        label: "100% completed. I am a machine.",
        scores: { Ac1: 1, Ac3: 1 },
      },
      {
        id: "b",
        label: "Half done, the rest pushed to next week.",
        scores: { Ac1: 0, Ac3: 0 },
      },
      {
        id: "c",
        label: "Untouched. I just rotted in bed.",
        scores: { Ac1: -1, Ac3: -1 },
      },
    ],
  },
  {
    id: 23,
    text: "If I suddenly win a $10,000 lottery:",
    options: [
      {
        id: "a",
        label: "Put it straight into savings/investments.",
        scores: { Ac2: -1, Ac1: 1 },
      },
      {
        id: "b",
        label: "Pay off debt, treat myself to a nice meal.",
        scores: { Ac2: 0, Ac1: 0 },
      },
      {
        id: "c",
        label: "Book a flight tomorrow and buy useless gadgets.",
        scores: { Ac2: 1, Ac1: -1 },
      },
    ],
  },
  {
    id: 24,
    text: "When I have a brilliant new idea:",
    options: [
      {
        id: "a",
        label: "I plan it out but never actually start.",
        scores: { Ac2: -1, Ac3: -1 },
      },
      {
        id: "b",
        label: "I start immediately, then abandon it 2 days later.",
        scores: { Ac2: 1, Ac3: -1 },
      },
      {
        id: "c",
        label: "I execute it step by step until it's done.",
        scores: { Ac2: 0, Ac3: 1 },
      },
    ],
  },

  // --- Social Model (So1, So2, So3) ---
  {
    id: 25,
    text: "A friend invites you out for the weekend. You agree, but right before leaving, you think:",
    options: [
      {
        id: "a",
        label: "Hell yes! Finally out of the house!",
        scores: { So1: 1, So2: -1 },
      },
      {
        id: "b",
        label: "Please let them cancel so I can stay in bed...",
        scores: { So1: -1, So2: 1 },
      },
      {
        id: "c",
        label: "Whatever, going or staying is fine.",
        scores: { So1: 0, So2: 0 },
      },
    ],
  },
  {
    id: 26,
    text: "At a party where I don't know anyone:",
    options: [
      {
        id: "a",
        label: "I find the host's pet and hang out with it.",
        scores: { So1: -1, So3: 1 },
      },
      {
        id: "b",
        label: "I awkwardly stand near the snacks.",
        scores: { So1: -1, So3: -1 },
      },
      {
        id: "c",
        label: "I introduce myself and make 3 new friends.",
        scores: { So1: 1, So3: 1 },
      },
    ],
  },
  {
    id: 27,
    text: "When someone gives me a compliment:",
    options: [
      {
        id: "a",
        label: "I deny it immediately ('No, I look terrible').",
        scores: { So3: -1, S1: -1 },
      },
      {
        id: "b",
        label: "I awkwardly say thanks and change the subject.",
        scores: { So3: 0, S1: 0 },
      },
      {
        id: "c",
        label: "I say 'I know, right?' and own it.",
        scores: { So3: 1, S1: 1 },
      },
    ],
  },
  {
    id: 28,
    text: "If a coworker asks about my weekend:",
    options: [
      {
        id: "a",
        label: "I give a generic 'It was good, you?'",
        scores: { So2: 1, So3: -1 },
      },
      {
        id: "b",
        label: "I tell them a brief funny story.",
        scores: { So2: 0, So3: 0 },
      },
      {
        id: "c",
        label: "I overshare about my mental breakdown.",
        scores: { So2: -1, So3: 1 },
      },
    ],
  },
  {
    id: 29,
    text: "When I see a controversial topic online:",
    options: [
      {
        id: "a",
        label: "I write a 500-word essay to destroy my enemies.",
        scores: { So1: 1, So3: 1 },
      },
      {
        id: "b",
        label: "I read the comments with popcorn.",
        scores: { So1: -1, So3: 0 },
      },
      {
        id: "c",
        label: "I scroll past. Who cares?",
        scores: { So1: -1, So3: -1 },
      },
    ],
  },
  {
    id: 30, // Hidden Trigger Question
    text: "It's a Friday night alone at home. Your beverage of choice to survive the night is:",
    options: [
      {
        id: "a",
        label: "Warm milk or herbal tea. Soothing.",
        scores: { Ac1: 0, So1: 0 },
      },
      {
        id: "b",
        label: "A massive soda or bubble tea.",
        scores: { Ac1: 0, So1: 0 },
      },
      {
        id: "c",
        label: "Alcohol. Getting a little tipsy is the human destiny.",
        scores: { A1: -2, Ac2: 2 },
      }, // This heavily skews towards DRUNK personality
    ],
  },
];

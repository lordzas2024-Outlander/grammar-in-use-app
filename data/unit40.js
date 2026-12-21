// Unidad 40 — if I had known … I wish I had known …
// Teoría y ejercicios: copiados literalmente del libro (PDF pp. 80–81 impresas).
// Respuestas: exclusivamente de Key to Exercises (PDF p. 344).
// Cargar DESPUÉS de units.js (el archivo que define window.UNITS_DATA).
window.UNITS_DATA = window.UNITS_DATA || {};
window.UNITS_DATA[40] = {
  theory: [
    {
      title: "A — if I had known …",
      body: "Study this example situation: Last month Gary was in hospital for a few days. Rachel didn’t know this. A few days ago they met by chance. Rachel said: If I’d known you were in hospital, I would have gone to visit you. (= I didn’t know, so I didn’t go to visit you). If I’d known = If I had known. This tells us that she didn’t know before. We use if + had (’d) … to talk about the past (if I’d known / if you’d done etc.):",
      bullets: [
        "I didn’t see you when you passed me in the street. If I’d seen you, I would have said hello.",
        "They didn’t go out last night. They would have gone out if they hadn’t been so tired. (but they were tired)",
        "If you’d been looking where you were going, you wouldn’t have walked into the wall. (but you weren’t looking)",
        "The view was wonderful. I would have taken some pictures if I’d had (= if I had had) a camera with me. (but I didn’t have a camera)",
        "Compare: I’m not hungry. If I was hungry, I would eat something. (now) / I wasn’t hungry. If I had been hungry, I would have eaten something. (past)"
      ]
    },
    {
      title: "B — we do not say ‘if something would have happened’",
      body: "We do not say ‘if something would have happened’. We use would in the other part of the sentence:",
      bullets: [
        "If I had seen you, I would have said hello. (not If I would have seen you)",
        "The short form ’d can be would or had: If I’d seen you, (I’d seen = I had seen) I’d have said hello. (I’d have said = I would have said)"
      ]
    },
    {
      title: "C — I wish … had …",
      body: "We use had done/known/been etc. in the same way after wish. I wish something had happened = I am sorry that it didn’t happen. I wish something hadn’t happened = I am sorry that it happened:",
      bullets: [
        "I wish I’d known that Gary was ill. I would have gone to see him. (but I didn’t know)",
        "I feel sick. I wish I hadn’t eaten so much. (I ate too much)",
        "Do you wish you’d studied science instead of languages? (you didn’t study science)",
        "Compare: I’m glad I saw him. (= I saw him) / I wish I’d seen him. (= I didn’t see him)",
        "We do not say ‘wish … would have …’ . The weather was cold. I wish it had been warmer. (not I wish it would have been)"
      ]
    },
    {
      title: "D — would (do) and would have (done); could have and might have",
      // REVISAR: el libro presenta “would have / could have / might have” con una llave (⎧ ⎨ ⎩); la he aplanado en un bullet.
      body: "Compare would (do) and would have (done):",
      bullets: [
        "If I’d gone to the party last night, I would be tired now. (I am not tired now – present)",
        "If I’d gone to the party last night, I would have met lots of people. (I didn’t meet lots of people – past)",
        "Compare would have, could have and might have: If the weather hadn’t been so bad, we would have gone out. / we could have gone out. (= we would have been able to go out) / we might have gone out. (= maybe we would have gone out)"
      ]
    }
  ],
  exercises: [
    {
      id: "40.1",
      title: "Put the verb into the correct form.",
      // REVISAR: en 40.1 el Key incluye a veces palabras del enunciado entre paréntesis y “If” (p. ej. ítem 2); copio el Key tal cual, sin recortarlo.
      items: [
        { n: "1", prompt: "I didn’t see you. If ____ (I / see) you, ____ (I / say) hello.", answer: "I’d seen … I would have said", isExample: true },
        { n: "2", prompt: "Sarah got to the station just in time to catch her train to the airport. If ____ (she / miss) the train, ____ (she / miss) her flight too.", answer: "If she’d missed / she had missed (the train), she’d have missed / she would have missed (her flight too)." },
        { n: "3", prompt: "Thanks for reminding me about Lisa’s birthday. ____ (I / forget) if ____ (you / not / remind) me.", answer: "I’d have forgotten / I would have forgotten (if) you hadn’t reminded" },
        { n: "4", prompt: "I didn’t have your email address, so I couldn’t contact you. If ____ (I / have) your email address, ____ (I / send) you an email.", answer: "I’d had / I had had (your email address) I’d have sent / I would have sent (you an email)" },
        { n: "5", prompt: "Their trip was OK, but ____ (they / enjoy) it more if the weather ____ (be) better.", answer: "they’d have enjoyed / they would have enjoyed (it more if the weather) had been (better)" },
        { n: "6", prompt: "Sorry we’re late. Our taxi got stuck in the traffic. ____ (it / be) quicker if ____ (we / walk).", answer: "It would have been (quicker if) we’d walked / we had walked" },
        { n: "7", prompt: "Why didn’t you tell me about your problem? If ____ (you / tell) me, ____ (I / try) to help you.", answer: "you’d told / you had told (me) I’d have tried / I would have tried" },
        { n: "8", prompt: "I’m not tired. If ____ (I / be) tired, I’d go home now.", answer: "I were / I was" },
        { n: "9", prompt: "I wasn’t tired last night. If ____ (I / be) tired, I would have gone home earlier.", answer: "I’d been / I had been" }
      ]
    },
    {
      id: "40.2",
      title: "For each situation, write a sentence beginning with If.",
      items: [
        { n: "1", prompt: "I wasn’t hungry, so I didn’t eat anything.", answer: "If I’d been hungry, I would have eaten something.", isExample: true },
        { n: "2", prompt: "The accident happened because the road was icy. If the road ____", answer: "If the road hadn’t been icy, the accident wouldn’t have happened." },
        { n: "3", prompt: "I didn’t know that you had to get up early, so I didn’t wake you up. If I ____", answer: "If I’d known / If I had known (that you had to get up early), I’d have woken / I would have woken you up." },
        { n: "4", prompt: "Unfortunately I lost my phone, so I couldn’t call you.", answer: "If I hadn’t lost my phone (or If I’d had my phone), I’d have called you. or … I would have called you. or … I could have called you." },
        { n: "5", prompt: "Karen wasn’t injured in the crash, because fortunately she was wearing a seat belt.", answer: "If Karen hadn’t been wearing a seat belt, she’d have been injured / she would have been injured (in the crash). or … she might have been injured or … she could have been injured" },
        { n: "6", prompt: "You didn’t have any breakfast – that’s why you’re hungry now.", answer: "If you’d had / If you had had (some) breakfast, you wouldn’t be hungry now." },
        { n: "7", prompt: "I didn’t get a taxi because I didn’t have enough money.", answer: "If I’d had / If I had had enough money, I’d have got / I would have got a taxi. (or … taken a taxi)" },
        { n: "8", prompt: "Dan didn’t do well at school, so he couldn’t go to university.", answer: "If Dan had done well/better at school, he could/would have gone to university." }
      ]
    },
    {
      id: "40.3",
      title: "Imagine that you are in these situations. For each situation, write a sentence with I wish.",
      items: [
        { n: "1", prompt: "You’ve eaten too much and now you feel sick. You say:", answer: "I wish I hadn’t eaten so much.", isExample: true },
        { n: "2", prompt: "When you were younger, you never learned to play a musical instrument. Now you regret this. You say:", answer: "I wish I’d learned / I wish I had learned to play a musical instrument (when I was younger). or I wish I could play … / I wish I was able to play …" },
        { n: "3", prompt: "You’ve painted the gate red. Now you think it doesn’t look good. Red was the wrong colour. You say:", answer: "I wish I hadn’t painted it red. or … the gate red. or I wish I had painted it a different colour." },
        { n: "4", prompt: "You decided to travel by car, but the journey was long and tiring. Going by train would have been better. You say: I wish we ____", answer: "I wish we’d gone / I wish we had gone by train. or I wish we hadn’t gone by car." },
        { n: "5", prompt: "Last year you went to New York with a friend. You didn’t have time to do all the things you wanted to do. You say:", answer: "I wish we’d had / I wish we had had more time (to do all the things we wanted to do)." },
        { n: "6", prompt: "You moved to a new flat a few months ago. Now you don’t like your new flat. You think that moving was a bad idea. You say:", answer: "I wish I hadn’t moved (to my new flat). or I wish I’d stayed where I was. / … stayed in my old flat." }
      ]
    }
  ]
};

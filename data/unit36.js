// Unidad 36 — would
// Teoría y ejercicios: copiados literalmente del libro (PDF pp. 72–73 impresas).
// Respuestas: exclusivamente de Key to Exercises (PDF p. 343).
// Cargar DESPUÉS de units.js (el archivo que define window.UNITS_DATA).
window.UNITS_DATA = window.UNITS_DATA || {};
window.UNITS_DATA[36] = {
  theory: [
    {
      title: "A — would (’d) / wouldn’t: imagining situations",
      body: "We use would (’d) / wouldn’t when we imagine a situation or action (= we think of something that is not real):",
      bullets: [
        "It would be nice to buy a new car, but we can’t afford it.",
        "I’d love to live by the sea.",
        "a: Shall I tell Chris what happened? b: No, I wouldn’t say anything. (= I wouldn’t say anything in your situation)",
        "We use would have (done) when we imagine something that didn’t happen in the past:",
        "They helped us a lot. I don’t know what we’d have done without their help. (we’d have done = we would have done)",
        "It’s a shame you didn’t see the film. You would have liked it.",
        "I didn’t tell Sam what happened. He wouldn’t have been pleased.",
        "Compare would (do) and would have (done): I would call Lisa, but I don’t have her number. (now) / I would have called Lisa, but I didn’t have her number. (past)",
        "I’m not going to invite them to the party. They wouldn’t come anyway. / I didn’t invite them to the party. They wouldn’t have come anyway.",
        "We often use would in sentences with if (see Units 38–40): I would call Lisa if I had her number. / I would have called Lisa if I’d had her number."
      ]
    },
    {
      title: "B — will (’ll) and would (’d)",
      // REVISAR: el libro presenta present / past como una tabla con nombres en versalitas (el OCR dio “aMY”, “LISa”); la he aplanado en bullets y he normalizado los nombres a TOM / AMY / LISA.
      body: "Compare will (’ll) and would (’d):",
      bullets: [
        "I’ll stay a little longer. I’ve got plenty of time. / I’d stay a little longer, but I really have to go now. (so I can’t stay longer)",
        "I’ll call Lisa. I have her number. / I’d call Lisa, but I don’t have her number. (so I can’t call her)",
        "Sometimes would/wouldn’t is the past of will/won’t. Compare present → past:",
        "TOM: I’ll call you on Sunday. → Tom said he’d call me on Sunday.",
        "AMY: I promise I won’t be late. → Amy promised that she wouldn’t be late.",
        "LISA: Oh, no! The car won’t start. → Lisa was annoyed because her car wouldn’t start.",
        "Somebody wouldn’t do something = he/she refused to do it:",
        "I tried to warn him, but he wouldn’t listen to me. (= he refused to listen)",
        "The car wouldn’t start. (= it ‘refused’ to start)"
      ]
    },
    {
      title: "C — would for things that happened regularly in the past",
      body: "You can also use would to talk about things that happened regularly in the past:",
      bullets: [
        "When we were children, we lived by the sea. In summer, if the weather was fine, we would all get up early and go for a swim. (= we did this regularly)",
        "Whenever Richard was angry, he would walk out of the room.",
        "With this meaning, would is similar to used to (see Unit 18): Whenever Richard was angry, he used to walk out of the room."
      ]
    }
  ],
  exercises: [
    {
      id: "36.1",
      title: "Write sentences about yourself. Imagine things you would like or wouldn’t like.",
      // REVISAR: ejercicio de respuesta abierta. Las respuestas son los “Example answers” del Key, no la única respuesta válida.
      items: [
        { n: "1", prompt: "(a place you’d love to live) I’d love to live by the sea.", answer: "I’d love to live by the sea.", isExample: true },
        { n: "2", prompt: "(a job you wouldn’t like to do)", answer: "I wouldn’t like to be a teacher." },
        { n: "3", prompt: "(something you would love to do)", answer: "I’d love to learn to fly a plane." },
        { n: "4", prompt: "(something that would be nice to have)", answer: "It would be nice to have a big garden." },
        { n: "5", prompt: "(a place you’d like to go to)", answer: "I’d like to go to Mexico." }
      ]
    },
    {
      id: "36.2",
      title: "Complete the sentences using would + the following verbs (in the correct form):",
      wordBank: "be / be / do / do / enjoy / enjoy / have / stop",
      items: [
        { n: "1", prompt: "They helped us a lot. I don’t know what we ____ without their help.", answer: "would have done", isExample: true },
        { n: "2", prompt: "You should go and see the film. I think you ____ it.", answer: "’d enjoy / would enjoy" },
        { n: "3", prompt: "It’s a pity you couldn’t come to the party last night. You ____ it.", answer: "’d have enjoyed / would have enjoyed" },
        { n: "4", prompt: "Shall I apply for the job or not? What ____ you ____ in my position?", answer: "would you do" },
        { n: "5", prompt: "I was in a hurry when I saw you. Otherwise I ____ to talk.", answer: "’d have stopped / would have stopped" },
        { n: "6", prompt: "We took a taxi home last night, but got stuck in the traffic. It ____ quicker to walk.", answer: "would have been" },
        { n: "7", prompt: "Why don’t you go and see Clare? She ____ very pleased to see you.", answer: "’d be / would be" },
        { n: "8", prompt: "In an ideal world, everybody ____ enough to eat.", answer: "would have" }
      ]
    },
    {
      id: "36.3",
      title: "Each sentence on the right follows a sentence on the left. Which follows which?",
      wordBank: "a It wouldn’t have been very nice.  |  b It would have been fun.  |  c It would be nice.  |  d It won’t be much fun.  |  e It wouldn’t be very nice.  |  f It will be fun.",
      items: [
        { n: "1", prompt: "I’d like to go to Australia one day.", answer: "c", isExample: true },
        { n: "2", prompt: "I wouldn’t like to live on a busy road.", answer: "e" },
        { n: "3", prompt: "I’m sorry your trip was cancelled.", answer: "b" },
        { n: "4", prompt: "I’m looking forward to going out tonight.", answer: "f" },
        { n: "5", prompt: "I’m glad we didn’t go out in the rain.", answer: "a" },
        { n: "6", prompt: "I’m not looking forward to the trip.", answer: "d" }
      ]
    },
    {
      id: "36.4",
      title: "Write sentences using promised + would/wouldn’t.",
      items: [
        { n: "1", prompt: "I wonder why Laura is late. She promised she wouldn’t be late.", answer: "She promised she wouldn’t be late.", isExample: true },
        { n: "2", prompt: "I wonder why Steve hasn’t called me. He promised ____", answer: "He promised he’d call. / … he would call." },
        { n: "3", prompt: "Why did you tell Amy what I said? You ____", answer: "You promised you wouldn’t tell her. or … wouldn’t tell anyone/anybody." },
        { n: "4", prompt: "I’m surprised they didn’t wait for us. They ____", answer: "They promised they’d wait (for us). / … they would wait." }
      ]
    },
    {
      id: "36.5",
      title: "Complete the sentences. Use wouldn’t + a suitable verb.",
      items: [
        { n: "1", prompt: "I tried to warn him, but he ____ to me.", answer: "wouldn’t listen", isExample: true },
        { n: "2", prompt: "I asked Amanda what had happened, but she ____ me.", answer: "wouldn’t tell" },
        { n: "3", prompt: "Paul was angry about what I’d said and he ____ to me for two weeks.", answer: "wouldn’t speak" },
        { n: "4", prompt: "Martina insisted on carrying all her luggage. She ____ me help her.", answer: "wouldn’t let" }
      ]
    },
    {
      id: "36.6",
      title: "Complete the sentences using would (section C). Choose from these verbs:",
      // REVISAR: en los ítems 4 y 6 el libro imprime “always” entre dos huecos (“he ____ always ____”), pero el Key da “would always forget” / “would always smile” con “always” incluido; copio el Key tal cual.
      wordBank: "forget / shake / share / smile / stay / walk",
      items: [
        { n: "1", prompt: "Whenever Richard was angry, he ____ out of the room.", answer: "would walk", isExample: true },
        { n: "2", prompt: "We used to live next to a railway line. Every time a train went past, the house ____.", answer: "would shake" },
        { n: "3", prompt: "Katherine was always very generous. She didn’t have much, but she ____ what she had with everyone else.", answer: "would share" },
        { n: "4", prompt: "You could never rely on Joe. It didn’t matter how many times you reminded him to do something, he ____ always ____.", answer: "would always forget" },
        { n: "5", prompt: "When we were children, we used to go to the beach a lot. We ____ there all day playing in the sand and swimming in the sea.", answer: "would stay" },
        { n: "6", prompt: "Lucy was always friendly. Whenever I saw her, she ____ always ____ and say hello.", answer: "would always smile" }
      ]
    }
  ]
};

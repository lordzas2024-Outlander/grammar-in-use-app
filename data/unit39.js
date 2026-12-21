// Unidad 39 — if I knew … I wish I knew …
// Teoría y ejercicios: copiados literalmente del libro (PDF pp. 78–79 impresas).
// Respuestas: exclusivamente de Key to Exercises (PDF p. 344).
// Cargar DESPUÉS de units.js (el archivo que define window.UNITS_DATA).
window.UNITS_DATA = window.UNITS_DATA || {};
window.UNITS_DATA[39] = {
  theory: [
    {
      title: "A — if I knew …",
      body: "Study this example situation: Sarah wants to phone Paul, but she can’t do this because she doesn’t know his number. She says: I’d phone him if I knew his number. (I’d phone = I would phone). Sarah doesn’t know Paul’s number, so she says ‘if I knew’. She imagines what she would do if she knew his number. When we imagine a situation like this, we use if + past (if I knew / if you were / if we didn’t etc.). But the meaning is present, not past:",
      bullets: [
        "There are many things I’d like to do if I had more time. (but I don’t have time)",
        "If I didn’t want to go to the party, I wouldn’t go. (but I want to go)",
        "If you were in my position, what would you do?",
        "It’s a pity he can’t drive. It would be useful if he could."
      ]
    },
    {
      title: "B — I wish I knew …",
      body: "We use the past in the same way after wish (I wish I knew / I wish you were etc.). We use wish to say that we regret something, that something is not as we would like it to be:",
      bullets: [
        "I wish I knew Paul’s phone number. (= I don’t know it and I regret this)",
        "I wish I had an umbrella.",
        "Do you ever wish you could fly? (you can’t fly)",
        "It’s very crowded here. I wish there weren’t so many people. (there are a lot of people)",
        "I wish I didn’t have to work tomorrow, but unfortunately I do.",
        "Compare: I’m glad I live here. (I live here and that’s good) / I wish I lived here. (I don’t live here unfortunately)"
      ]
    },
    {
      title: "C — were instead of was",
      body: "After if and wish, you can use were instead of was (if I were / I wish it were etc.). You can also use was. So you can say:",
      bullets: [
        "If I were you, I wouldn’t buy that coat. or If I was you, …",
        "I’d go for a walk if it weren’t so cold. or … if it wasn’t so cold.",
        "I wish Anna were here. or I wish Anna was here."
      ]
    },
    {
      title: "D — we do not usually say ‘if … would’",
      body: "We do not usually say ‘if … would’. We use would (’d) in the other part of the sentence:",
      bullets: [
        "If I were rich, I would travel a lot. (not If I would be rich)",
        "Who would you ask if you needed help? (not if you would need)",
        "In the same way we say: I wish I had something to read. (not I wish I would have)",
        "I wish she were here now. (not I wish she would be)",
        "For ‘I wish … would …’ see Unit 41."
      ]
    },
    {
      title: "E — could",
      body: "Could sometimes means ‘would be able to’ and sometimes ‘was/were able to’:",
      bullets: [
        "She could get a better job if she could speak another language. (she could get = she would be able to get; if she could speak = if she was able to speak)",
        "I wish I could help you. (I wish I could = I wish I was able)"
      ]
    }
  ],
  exercises: [
    {
      id: "39.1",
      title: "Put the verb into the correct form.",
      // REVISAR: en 39.1 ítem 12 el Key incluye “if” dentro de la respuesta (“would you do if you didn’t have”) aunque el libro imprime “if” fuera del hueco; copio el Key tal cual.
      items: [
        { n: "1", prompt: "If ____ (I / know) his number, I would phone him.", answer: "I knew", isExample: true },
        { n: "2", prompt: "____ (I / not / buy) that coat if I were you.", answer: "I wouldn’t buy", isExample: true },
        { n: "3", prompt: "____ (I / help) you if I could, but I’m afraid I can’t.", answer: "I’d help / I would help" },
        { n: "4", prompt: "This soup isn’t very nice. ____ (it / taste) better if it wasn’t so salty.", answer: "It would taste" },
        { n: "5", prompt: "We live in a city and don’t need a car, but we would need one if ____ (we / live) in the country.", answer: "we lived" },
        { n: "6", prompt: "If we had the choice, ____ (we / live) in the country.", answer: "we’d live / we would live" },
        { n: "7", prompt: "I’d make a lot of changes if ____ (I / be) the manager of the company.", answer: "I was / I were" },
        { n: "8", prompt: "I wouldn’t call someone in the middle of the night if ____ (it / not / be) important.", answer: "it wasn’t / it weren’t" },
        { n: "9", prompt: "If I were you, ____ (I / not / wait). ____ (I / go) now.", answer: "I wouldn’t wait … I’d go / I would go" },
        { n: "10", prompt: "You’re always tired because you go to bed so late. If ____ (you / not / go) to bed so late every night, ____ (you / not / be) tired all the time.", answer: "you didn’t go … you wouldn’t be" },
        { n: "11", prompt: "I think there are too many cars. If ____ (there / not / be) so many cars, ____ (there / not / be) so much pollution.", answer: "there weren’t … there wouldn’t be" },
        { n: "12", prompt: "We all need jobs and money, but what ____ (you / do) if ____ (you / not / have) to work?", answer: "would you do if you didn’t have" }
      ]
    },
    {
      id: "39.2",
      title: "Write a sentence with if … for each situation.",
      items: [
        { n: "1", prompt: "We don’t see you very often because you live so far away.", answer: "If you didn’t live so far away, we’d see you more often.", isExample: true },
        { n: "2", prompt: "I like these shoes but they’re too expensive, so I’m not going to buy them. I ____ them if ____ so", answer: "I’d / I would buy them if they weren’t so expensive." },
        { n: "3", prompt: "We’d like to go on holiday, but we can’t afford it. We ____ if ____", answer: "We’d / We would go on holiday if we could afford it." },
        { n: "4", prompt: "It would be nice to have lunch outside but it’s raining, so we can’t. We ____", answer: "We could have lunch outside if it weren’t/wasn’t raining." },
        { n: "5", prompt: "I don’t want his advice, and that’s why I’m not going to ask for it. If ____", answer: "If I wanted his advice, I’d / I would ask for it." }
      ]
    },
    {
      id: "39.3",
      title: "Write sentences beginning I wish … .",
      items: [
        { n: "1", prompt: "I don’t know many people (and I’m lonely).", answer: "I wish I knew more people.", isExample: true },
        { n: "2", prompt: "I don’t have much free time (and I need more). I wish ____", answer: "I wish I had more free time." },
        { n: "3", prompt: "Helen isn’t here (and I need to see her).", answer: "I wish Helen were/was here." },
        { n: "4", prompt: "It’s cold (and I hate cold weather).", answer: "I wish it weren’t/wasn’t (so) cold." },
        { n: "5", prompt: "I live in a big city (and I don’t like it).", answer: "I wish I didn’t live in a big city." },
        { n: "6", prompt: "I can’t find my phone (which is a problem).", answer: "I wish I could find my phone." },
        { n: "7", prompt: "I’m not feeling well (which isn’t good).", answer: "I wish I was/were feeling well/better." },
        { n: "8", prompt: "I have to get up early tomorrow (but I’d prefer to sleep late).", answer: "I wish I didn’t have to get up early tomorrow." },
        { n: "9", prompt: "I don’t know much about science (and I should know more).", answer: "I wish I knew more about science." }
      ]
    },
    {
      id: "39.4",
      title: "Write your own sentences beginning I wish … .",
      // REVISAR: ejercicio de respuesta abierta. Las respuestas son los “Example answers” del Key, no la única respuesta válida.
      items: [
        { n: "1", prompt: "(somewhere you’d like to be now – on the beach, in New York, in bed etc.) I wish I ____", answer: "I wish I was at home." },
        { n: "2", prompt: "(something you’d like to have – a motorbike, more friends, lots of money etc.)", answer: "I wish I had a big garden." },
        { n: "3", prompt: "(something you’d like to be able to do – sing, travel more, cook etc.)", answer: "I wish I could tell jokes." },
        { n: "4", prompt: "(something you’d like to be – famous, more intelligent, good at sport etc.)", answer: "I wish I was taller." }
      ]
    }
  ]
};

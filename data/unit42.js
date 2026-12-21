// Unidad 42 — Passive 1 (is done / was done)
// Teoría y ejercicios: copiados literalmente del libro (PDF pp. 84–85 impresas).
// Respuestas: exclusivamente de Key to Exercises (PDF pp. 344–345).
// Cargar DESPUÉS de units.js (el archivo que define window.UNITS_DATA).
window.UNITS_DATA = window.UNITS_DATA || {};
window.UNITS_DATA[42] = {
  theory: [
    {
      title: "A — active and passive",
      // REVISAR: la teoría A lleva un esquema con “subject / object” y un dibujo; solo he copiado el texto.
      body: "Study this example: This house was built in 1981. ‘This house was built’ is passive. Compare active and passive: Somebody built this house in 1981. (active; subject = Somebody, object = this house) / This house was built in 1981. (passive; subject = This house). When we use an active verb, we say what the subject does:",
      bullets: [
        "My grandfather was a builder. He built this house in 1981.",
        "It’s a big company. It employs two hundred people.",
        "When we use a passive verb, we say what happens to the subject:",
        "‘How old is this house?’ ‘It was built in 1981.’",
        "Two hundred people are employed by the company."
      ]
    },
    {
      title: "B — who or what causes the action (by)",
      body: "When we use the passive, who or what causes the action is often unknown or unimportant:",
      bullets: [
        "A lot of money was stolen in the robbery. (somebody stole it, but we don’t know who)",
        "Is this room cleaned every day? (does somebody clean it? – it’s not important who)",
        "If we want to say who does or what causes the action, we use by:",
        "This house was built by my grandfather.",
        "Two hundred people are employed by the company."
      ]
    },
    {
      title: "C — be + past participle",
      // REVISAR: el libro presenta present simple / past simple en un cuadro con active / passive; lo he aplanado en bullets.
      body: "The passive is be (is/was etc.) + past participle (done/cleaned/seen etc.): (be) done, (be) cleaned, (be) damaged, (be) built, (be) seen etc. The past participle often ends in -ed (cleaned/damaged etc.), but many important verbs are irregular (built/done/stolen etc.). See Appendix 1. Compare active and passive, present simple and past simple:",
      bullets: [
        "Present simple — active: clean(s) / see(s) etc.; passive: am/is/are + cleaned/seen etc.",
        "Somebody cleans this room every day. (active) / This room is cleaned every day. (passive)",
        "Many accidents are caused by careless driving.",
        "I’m not invited to parties very often.",
        "How is this word pronounced?",
        "Past simple — active: cleaned/saw etc.; passive: was/were + cleaned/seen etc.",
        "Somebody cleaned this room yesterday. (active) / This room was cleaned yesterday. (passive)",
        "We were woken up by a loud noise during the night.",
        "‘Did you go to the party?’ ‘No, I wasn’t invited.’",
        "How much money was stolen in the robbery?"
      ]
    }
  ],
  exercises: [
    {
      id: "42.1",
      title: "Complete the sentences. Use these verbs in the correct form, present or past:",
      wordBank: "cause / damage / find / hold / injure / invite / make / overtake / own / send / show / surround",
      items: [
        { n: "1", prompt: "Many accidents ____ by careless driving.", answer: "are caused", isExample: true },
        { n: "2", prompt: "Cheese ____ from milk.", answer: "is made" },
        { n: "3", prompt: "The roof of the building ____ in a storm a few days ago.", answer: "was damaged" },
        { n: "4", prompt: "A cinema is a place where films ____.", answer: "are shown" },
        { n: "5", prompt: "You ____ to the party. Why didn’t you go?", answer: "were invited" },
        { n: "6", prompt: "This plant is very rare. It ____ in very few places.", answer: "’s/is found" },
        { n: "7", prompt: "Although we were driving fast, we ____ by a lot of other cars.", answer: "were overtaken" },
        { n: "8", prompt: "In the US, elections for president ____ every four years.", answer: "are held" },
        { n: "9", prompt: "There was an accident last night, but fortunately nobody ____.", answer: "was injured" },
        { n: "10", prompt: "You can’t see the house from the road. It ____ by trees.", answer: "is surrounded" },
        { n: "11", prompt: "I never received the letter. It ____ to the wrong address.", answer: "was sent" },
        { n: "12", prompt: "The company I work for ____ by a much larger company.", answer: "is owned" }
      ]
    },
    {
      id: "42.2",
      title: "Write questions using the passive. Some are present and some are past.",
      items: [
        { n: "1", prompt: "Ask about glass. (how / make?) How ____", answer: "How is glass made?", isExample: true },
        { n: "2", prompt: "Ask about television. (when / invent?) When ____", answer: "When was television invented?" },
        { n: "3", prompt: "Ask about mountains. (how / form?)", answer: "How are mountains formed?" },
        { n: "4", prompt: "Ask about DNA. (when / discover?)", answer: "When was DNA discovered?" },
        { n: "5", prompt: "Ask about silver. (what / use for?)", answer: "What is silver used for?" }
      ]
    },
    {
      id: "42.3",
      title: "Put the verb into the correct form, present or past, active or passive.",
      items: [
        { n: "1a", prompt: "Two hundred people ____ (employ) by the company.", answer: "are employed", isExample: true },
        { n: "1b", prompt: "The company ____ (employ) 200 people.", answer: "employs", isExample: true },
        { n: "2a", prompt: "Water ____ (cover) most of the earth’s surface.", answer: "covers" },
        { n: "2b", prompt: "How much of the earth’s surface ____ (cover) by water?", answer: "is covered" },
        { n: "3a", prompt: "While I was on holiday, my camera ____ (steal) from my hotel room.", answer: "was stolen" },
        { n: "3b", prompt: "While I was on holiday, my camera ____ (disappear) from my hotel room.", answer: "disappeared" },
        { n: "4a", prompt: "Robert’s parents ____ (die) when he was very young.", answer: "died" },
        { n: "4b", prompt: "Robert and his sister ____ (bring up) by their grandparents.", answer: "were brought up" },
        { n: "5a", prompt: "The boat hit a rock and ____ (sink) quickly.", answer: "sank" },
        { n: "5b", prompt: "Fortunately everybody ____ (rescue).", answer: "was rescued" },
        { n: "6a", prompt: "Bill ____ (fire) from his job. He wasn’t very good at it.", answer: "was fired" },
        { n: "6b", prompt: "Sue ____ (resign) from her job because she didn’t enjoy it any more.", answer: "resigned" },
        { n: "7a", prompt: "It can be noisy living here, but it ____ (not / bother) me.", answer: "doesn’t bother" },
        { n: "7b", prompt: "It can be noisy living here, but I ____ (not / bother) by it.", answer: "’m/am not bothered" },
        { n: "8a", prompt: "Maria had an accident. She ____ (knock) off her bike.", answer: "was knocked" },
        { n: "8b", prompt: "Maria had an accident. She ____ (fall) off her bike.", answer: "fell" },
        { n: "9a", prompt: "I haven’t seen these flowers before. What ____ (they / call)?", answer: "are they called" },
        { n: "9b", prompt: "I haven’t seen these flowers before. What ____ (you / call) them?", answer: "do you call" }
      ]
    },
    {
      id: "42.4",
      title: "Instead of using somebody, they, people etc., write a passive sentence.",
      // REVISAR: el Key da la frase completa en los ítems 3–8, aunque el libro imprime parte de la frase fuera del hueco (p. ej. “____ money.”); copio el Key tal cual.
      items: [
        { n: "1", prompt: "Somebody cleans the room every day. The room ____.", answer: "is cleaned every day", isExample: true },
        { n: "2", prompt: "They cancelled all flights because of fog. All ____.", answer: "All flights were cancelled because of fog." },
        { n: "3", prompt: "Somebody accused me of stealing money. ____ money.", answer: "I was accused of stealing money." },
        { n: "4", prompt: "How do you use this word? How ____ used?", answer: "How is this word used?" },
        { n: "5", prompt: "The price includes all taxes. All ____ in the price.", answer: "All taxes are included in the price." },
        { n: "6", prompt: "People warned us not to go out alone. We ____.", answer: "We were warned not to go out alone." },
        { n: "7", prompt: "We don’t use this office any more. This ____.", answer: "This office isn’t / is not used any more." },
        { n: "8", prompt: "They invited five hundred people to the wedding. Five hundred ____.", answer: "Five hundred people were invited to the wedding." }
      ]
    }
  ]
};

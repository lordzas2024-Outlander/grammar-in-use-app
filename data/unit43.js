// Unidad 43 — Passive 2 (be done / been done / being done)
// Teoría y ejercicios: copiados literalmente del libro (PDF pp. 86–87 impresas).
// Respuestas: exclusivamente de Key to Exercises (PDF p. 345).
// Cargar DESPUÉS de units.js (el archivo que define window.UNITS_DATA).
window.UNITS_DATA = window.UNITS_DATA || {};
window.UNITS_DATA[43] = {
  theory: [
    {
      title: "A — Infinitive",
      // REVISAR: en A–D el libro presenta active / passive en cuadros con dibujo; los he aplanado en un bullet “active: … passive: …”.
      body: "active: (to) do/clean/see etc. — Somebody will clean this room later. / passive: (to) be + done/cleaned/seen etc. — This room will be cleaned later.",
      bullets: [
        "The situation is serious. Something must be done before it’s too late.",
        "A mystery is something that can’t be explained.",
        "The music was very loud and could be heard from a long way away.",
        "A new supermarket is going to be built next year.",
        "Please go away. I want to be left alone."
      ]
    },
    {
      title: "B — Perfect infinitive",
      body: "active: (to) have + done/cleaned/seen etc. — Somebody should have cleaned the room. / passive: (to) have been + done/cleaned/seen etc. — The room should have been cleaned.",
      bullets: [
        "I haven’t received the letter yet. It might have been sent to the wrong address.",
        "If you had locked the car, it wouldn’t have been stolen.",
        "There were some problems at first, but they seem to have been solved."
      ]
    },
    {
      title: "C — Present perfect and past perfect",
      body: "Present perfect — active: have/has + done etc. — The room looks nice. Somebody has cleaned it. / passive: have/has been + done etc. — The room looks nice. It has been cleaned.",
      bullets: [
        "Have you heard? The trip has been cancelled.",
        "Have you ever been bitten by a dog?",
        "‘Are you going to the party?’ ‘No, I haven’t been invited.’",
        "Past perfect — active: had + done etc. — The room looked nice. Somebody had cleaned it. / passive: had been + done etc. — The room looked nice. It had been cleaned.",
        "The vegetables didn’t taste good. They had been cooked too long.",
        "The car was three years old, but hadn’t been used very much."
      ]
    },
    {
      title: "D — Present continuous and past continuous",
      body: "Present continuous — active: am/is/are + (do)ing — Somebody is cleaning the room at the moment. / passive: am/is/are + being (done) — The room is being cleaned at the moment.",
      bullets: [
        "There’s somebody walking behind us. I think we are being followed.",
        "A new bridge is being built across the river. It will be finished next year.",
        "Past continuous — active: was/were + (do)ing — Somebody was cleaning the room when I arrived. / passive: was/were + being (done) — The room was being cleaned when I arrived.",
        "There was somebody walking behind us. I think we were being followed."
      ]
    }
  ],
  exercises: [
    {
      id: "43.1",
      title: "Complete these sentences. Use the following verbs in the passive. Sometimes you need have (might have, would have etc.).",
      wordBank: "arrest / carry / cause / delay / do / forget / keep / knock / know / make / repair / send",
      // REVISAR: en los ejemplos 1 y 2 el libro ya trae la respuesta escrita; asumo que el hueco es “be done” y “have been sent” (deducido del resto de ítems).
      items: [
        { n: "1", prompt: "The situation is serious. Something must ____ before it’s too late.", answer: "be done", isExample: true },
        { n: "2", prompt: "I haven’t received the letter yet. It might ____ to the wrong address.", answer: "have been sent", isExample: true },
        { n: "3", prompt: "A decision will not ____ until the next meeting.", answer: "be made" },
        { n: "4", prompt: "These documents are important. They should always ____ in a safe place.", answer: "be kept" },
        { n: "5", prompt: "This road is in bad condition. It should ____ a long time ago.", answer: "have been repaired" },
        { n: "6", prompt: "The injured man couldn’t walk and had to ____.", answer: "be carried" },
        { n: "7", prompt: "If you hadn’t shouted at the policeman, you wouldn’t ____.", answer: "have been arrested" },
        { n: "8", prompt: "I’m not sure what time I’ll arrive tomorrow. I may ____.", answer: "be delayed" },
        { n: "9", prompt: "It’s not certain how the fire started. It might ____ by an electrical fault.", answer: "have been caused" },
        { n: "10", prompt: "A new school is being built. The old one is going to ____ down.", answer: "be knocked" },
        { n: "11", prompt: "The election is next Sunday. The full results will ____ on Tuesday.", answer: "be known" },
        { n: "12", prompt: "Last week they weren’t speaking to one another. Now they’re happy again. The problem seems to ____.", answer: "have been forgotten" }
      ]
    },
    {
      id: "43.2",
      title: "Make sentences from the words in brackets. Sometimes the verb is active, sometimes passive.",
      items: [
        { n: "1", prompt: "There’s somebody behind us. (We / follow)", answer: "We’re being followed.", isExample: true },
        { n: "2", prompt: "This door is a different colour, isn’t it? (you / paint?)", answer: "Have you painted it?", isExample: true },
        { n: "3", prompt: "My bike has disappeared. (It / steal!) It ____", answer: "It’s been stolen! / It has been stolen!" },
        { n: "4", prompt: "My umbrella has disappeared. (Somebody / take) Somebody ____", answer: "Somebody has taken it. or … taken my umbrella." },
        { n: "5", prompt: "A neighbour of mine disappeared six months ago. (He / not / see / since then) He ____", answer: "He hasn’t been seen since then." },
        { n: "6", prompt: "I wonder how Jessica is these days. (I / not / see / for ages) I ____", answer: "I haven’t seen her for ages." },
        { n: "7", prompt: "A friend of mine was stung by a bee recently. (you / ever / sting / bee?) ____ you ____", answer: "Have you ever been stung by a bee?" },
        { n: "8", prompt: "The bridge was damaged recently. (It / repair / at the moment) It ____", answer: "It’s / It is being repaired at the moment." },
        { n: "9", prompt: "Tom’s car was stolen recently. (It / not / find / yet)", answer: "It hasn’t / It has not been found yet." },
        { n: "10", prompt: "I went into the room and saw that the table and chairs were not in the same place. (The furniture / move) The ____", answer: "The furniture had been moved." }
      ]
    },
    {
      id: "43.3",
      title: "Instead of using ‘somebody’, ‘they’ etc., write a passive sentence.",
      // REVISAR: el Key da la frase completa en los ítems 2–8, aunque el libro imprime parte de la frase fuera del hueco; copio el Key tal cual.
      items: [
        { n: "1", prompt: "Somebody has cleaned the room. The room ____.", answer: "has been cleaned", isExample: true },
        { n: "2", prompt: "They are building a new road around the city. A ____ around the city.", answer: "A new road is being built" },
        { n: "3", prompt: "They have built two new hotels near the airport. Two ____ near the airport.", answer: "Two new hotels have been built" },
        { n: "4", prompt: "When I last visited, they were building some new houses here. When I last visited, some ____.", answer: "some new houses were being built" },
        { n: "5", prompt: "The meeting is now on 15 April. They have changed the date. The date of ____.", answer: "The date of the meeting has been changed." },
        { n: "6", prompt: "I didn’t know that somebody was recording our conversation. I didn’t know that our ____.", answer: "I didn’t know that our conversation was being recorded." },
        { n: "7", prompt: "Is anyone doing anything about the problem? ____ anything ____ the problem?", answer: "Is anything being done about the problem?" },
        { n: "8", prompt: "The windows were very dirty. Nobody had cleaned them for ages. The windows were very dirty. They ____.", answer: "They hadn’t / had not been cleaned for ages." }
      ]
    }
  ]
};

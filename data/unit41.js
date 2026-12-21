// Unidad 41 — wish
// Teoría y ejercicios: copiados literalmente del libro (PDF pp. 82–83 impresas).
// Respuestas: exclusivamente de Key to Exercises (PDF p. 344).
// Cargar DESPUÉS de units.js (el archivo que define window.UNITS_DATA).
window.UNITS_DATA = window.UNITS_DATA || {};
window.UNITS_DATA[41] = {
  theory: [
    {
      title: "A — wish somebody luck / hope",
      body: "We say ‘wish somebody luck / all the best / success’ etc. :",
      bullets: [
        "I wish you all the best in the future.",
        "I saw Mark before the exam and he wished me luck.",
        "We say ‘wish somebody something’ (luck, happiness etc.), but we do not say ‘I wish something happens’. We use hope in this situation:",
        "I’m sorry you’re not well. I hope you feel better soon. (not I wish you feel)",
        "Compare I wish and I hope: I wish you a pleasant stay at this hotel. / I hope you enjoy your stay at this hotel. (not I wish you enjoy)"
      ]
    },
    {
      title: "B — wish to say that we regret something",
      body: "We also use wish to say that we regret something, that something is not as we would like it. When we use wish in this way, we use the past (knew/lived etc.), but the meaning is present:",
      bullets: [
        "I wish I knew what to do about the problem. (but I don’t know)",
        "I wish you didn’t have to go so soon. (but you have to go)",
        "Do you wish you lived near the sea? (you don’t live near the sea)",
        "Jack’s going on a trip to Mexico soon. I wish I was going too. (but I’m not going)",
        "To say that we regret something that happened before, we use wish + had known / had said etc. :",
        "I wish I’d known about the party. I’d have gone if I’d known. (but I didn’t know)",
        "It was a stupid thing to say. I wish I hadn’t said it. (but I said it)",
        "See also Units 39 and 40."
      ]
    },
    {
      title: "C — I wish I could …",
      body: "I wish I could (do something) = I regret that I cannot do it:",
      bullets: [
        "I’m sorry you have to go. I wish you could stay longer. (but you can’t)",
        "I’ve met that man before. I wish I could remember his name. (but I can’t)",
        "I wish I could have (done something) = I regret that I could not do it: I hear the party was great. I wish I could have gone. (but I couldn’t go)"
      ]
    },
    {
      title: "D — I wish … would …",
      body: "You can say ‘I wish something would happen’. For example: It’s been raining all day. Tanya doesn’t like it. She says: I wish it would stop raining. Tanya would like the rain to stop, but this will probably not happen. We use I wish … would when we would like something to happen or change. We often use I wish … would to complain about a situation:",
      bullets: [
        "The phone has been ringing for five minutes. I wish somebody would answer it.",
        "I wish you’d do (= you would do) something instead of just sitting and doing nothing.",
        "You can use I wish … wouldn’t … to complain about things that people do repeatedly: I wish you wouldn’t keep interrupting me. (= please stop interrupting me)"
      ]
    },
    {
      title: "E — I wish … would … is not for how we would like things to be",
      body: "We use I wish … would … to say that we want something to happen. We do not use I wish … would … to say how we would like things to be. Compare:",
      bullets: [
        "I wish Sarah would come. (= I want her to come) but I wish Sarah was (or were) here now. (not I wish Sarah would be)",
        "I wish somebody would buy me a car. but I wish I had a car. (not I wish I would have)"
      ]
    }
  ],
  exercises: [
    {
      id: "41.1",
      title: "Put in wish(ed) or hope(d).",
      items: [
        { n: "1", prompt: "I ____ you a pleasant stay at this hotel.", answer: "wish", isExample: true },
        { n: "2", prompt: "Enjoy your holiday. I ____ you have a great time.", answer: "hope" },
        { n: "3", prompt: "Goodbye. I ____ you all the best for the future.", answer: "wish" },
        { n: "4", prompt: "We said goodbye to each other and ____ each other luck.", answer: "wished" },
        { n: "5", prompt: "We’re going to have a picnic tomorrow, so I ____ the weather is nice.", answer: "hope" },
        { n: "6", prompt: "Congratulations on your new job. I ____ you every success.", answer: "wish" },
        { n: "7", prompt: "Good luck in your new job. I ____ it works out well for you.", answer: "hope" }
      ]
    },
    {
      id: "41.2",
      title: "Complete the sentences.",
      // REVISAR: en el ejemplo 1 el libro ya trae la respuesta escrita (“I wish I was going too.”); asumo que el hueco es “was going” (deducido del enunciado).
      items: [
        { n: "1", prompt: "Jack is going on a trip to Mexico soon. I wish I ____ too.", answer: "was going", isExample: true },
        { n: "2", prompt: "I’m very tired and I have so much to do. I wish I ____ so tired.", answer: "wasn’t/weren’t" },
        { n: "3", prompt: "You didn’t tell me you were ill. Why not? I wish you ____ me.", answer: "’d told / had told" },
        { n: "4", prompt: "I don’t have enough free time. I wish I ____ more free time.", answer: "had / could have" },
        { n: "5", prompt: "I can’t make up my mind what to do. I wish I ____ decide.", answer: "could" },
        { n: "6", prompt: "I bought these shoes, but now I don’t like them. I wish I ____ them.", answer: "hadn’t bought" },
        { n: "7", prompt: "We have to go out now and I don’t want to go. I wish we ____ to go out now.", answer: "didn’t have" },
        { n: "8", prompt: "Unfortunately I couldn’t go to the wedding last month. I wish I could ____.", answer: "have gone" }
      ]
    },
    {
      id: "41.3",
      title: "What do you say in these situations? Write sentences with I wish … would … .",
      items: [
        { n: "1", prompt: "It’s raining. You want to go out, but not in the rain. You say:", answer: "I wish it would stop raining.", isExample: true },
        { n: "2", prompt: "You’re waiting for Jane. She’s late and you’re getting impatient. You say to yourself: I wish she ____", answer: "I wish she would come. or … would hurry up." },
        { n: "3", prompt: "You’re looking for a job – so far without success. Nobody will give you a job. You say: I wish somebody ____", answer: "I wish somebody would give me a job." },
        { n: "4", prompt: "You can hear a dog barking. It’s been barking a long time and you’re trying to study. You say:", answer: "I wish the/that dog would stop barking." },
        { n: "5", prompt: "For the following situations, write sentences with I wish … wouldn’t … . Your friend is driving very fast. She always drives fast and you don’t like this. You say to her: I wish you ____", answer: "I wish you wouldn’t drive so fast." },
        { n: "6", prompt: "Joe leaves the door open all the time. This annoys you. You say to Joe:", answer: "I wish you wouldn’t leave the door open (all the time)." },
        { n: "7", prompt: "A lot of people drop litter in the street. You don’t like this. You say: I wish people ____", answer: "I wish people wouldn’t drop litter in the street." }
      ]
    },
    {
      id: "41.4",
      title: "Put the verb into the correct form.",
      // REVISAR: en los ejemplos 1 y 2 el libro ya trae la respuesta escrita; asumo que el hueco es “I hadn’t said it” y “it would stop” (deducido del enunciado).
      items: [
        { n: "1", prompt: "It was a stupid thing to say. I wish ____. (I / not / say)", answer: "I hadn’t said it", isExample: true },
        { n: "2", prompt: "I’m fed up with this rain. I wish ____. (it / stop)", answer: "it would stop", isExample: true },
        { n: "3", prompt: "It’s a difficult question. I wish ____ the answer. (I / know)", answer: "I knew" },
        { n: "4", prompt: "I really didn’t enjoy the party. I wish ____. (we / not / go)", answer: "we hadn’t gone" },
        { n: "5", prompt: "I wish ____. We’ve been waiting for 20 minutes. (the bus / come)", answer: "the bus would come" },
        { n: "6", prompt: "You’re lucky to be going away. I wish ____ with you. (I / can / come)", answer: "I could come" },
        { n: "7", prompt: "Our flat is rather small. I wish ____ a bit bigger. (it / be)", answer: "it was/were" },
        { n: "8", prompt: "I should have listened to you. I wish ____ your advice. (I / take)", answer: "I’d taken / I had taken" },
        { n: "9", prompt: "You keep interrupting me! I wish ____. (you / listen)", answer: "you’d listen / you would listen" },
        { n: "10", prompt: "You’re always complaining. I wish ____ all the time. (you / not / complain)", answer: "you wouldn’t complain or you didn’t complain" },
        { n: "11", prompt: "It’s freezing today. I wish ____ so cold. I hate cold weather. (it / not / be)", answer: "it wasn’t/weren’t" },
        { n: "12", prompt: "I wish ____. It’s horrible! (the weather / change)", answer: "the weather would change" },
        { n: "13", prompt: "I wish ____ a piano. I’d love to have one. (I / have)", answer: "I had / I could have" },
        { n: "14", prompt: "When we were in London last year, we didn’t have time to see all the things we wanted to see. I wish ____ there longer. (we / can / stay)", answer: "we could have stayed" }
      ]
    }
  ]
};

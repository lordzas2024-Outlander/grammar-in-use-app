// Unidad 44 — Passive 3
// Teoría y ejercicios: copiados literalmente del libro (PDF pp. 88–89 impresas).
// Respuestas: exclusivamente de Key to Exercises (PDF p. 348).
// Cargar DESPUÉS de units.js (el archivo que define window.UNITS_DATA).
window.UNITS_DATA = window.UNITS_DATA || {};
window.UNITS_DATA[44] = {
  theory: [
    {
      title: "A — I was offered … / we were given … etc.",
      // REVISAR: el libro marca “object 1 / object 2” con llaves y dibujo sobre “My grandfather gave me this watch.”; solo he copiado el texto.
      body: "Some verbs can have two objects. For example, give: My grandfather gave me this watch. (me = object 1, this watch = object 2). It is possible to make two passive sentences: I was given this watch (by my grandfather). or This watch was given to me (by my grandfather). Other verbs which can have two objects are: ask, offer, pay, show, tell. When we use these verbs in the passive, most often we begin with the person:",
      bullets: [
        "I’ve been offered the job, but I don’t think I want it. (= somebody has offered me the job)",
        "You will be given plenty of time to decide. (= we will give you plenty of time)",
        "I didn’t see the original document, but I was shown a copy. (= somebody showed me a copy)",
        "Tim has an easy job – he’s paid a lot of money to do very little. (= somebody pays him a lot)"
      ]
    },
    {
      title: "B — I don’t like being …",
      body: "The passive of doing/seeing etc. is being done / being seen etc. Compare: active: I don’t like people telling me what to do. / passive: I don’t like being told what to do.",
      bullets: [
        "I remember being taken to the zoo when I was a child. (= I remember somebody taking me to the zoo)",
        "Steve hates being kept waiting. (= he hates people keeping him waiting)",
        "We climbed over the wall without being seen. (= without anybody seeing us)"
      ]
    },
    {
      title: "C — I was born …",
      body: "We say ‘I was born …’ (not I am born):",
      bullets: [
        "I was born in Chicago. (past)",
        "Where were you born? (not Where are you born?) (past)",
        "but How many babies are born every day? (present)"
      ]
    },
    {
      title: "D — get",
      body: "You can use get for the passive:",
      bullets: [
        "There was a fight, but nobody got hurt. (= nobody was hurt)",
        "I don’t get invited to many parties. (= I’m not invited)",
        "I’m surprised Liz didn’t get offered the job. (= Liz wasn’t offered the job)",
        "We use get only when things happen. For example, you cannot use get in these sentences: Jessica is liked by everybody. (not gets liked – this is not a ‘happening’)",
        "Peter was a mystery man. Very little was known about him. (not got known)",
        "We use get mainly in informal spoken English. You can use be in all situations.",
        "We also use get in the following expressions (which are not passive in meaning): get married, get divorced / get dressed (= put on your clothes) / get lost (= not know where you are) / get changed (= change your clothes)"
      ]
    }
  ],
  exercises: [
    {
      id: "44.1",
      title: "Complete the sentences using the correct form of the verb.",
      items: [
        { n: "1", prompt: "I tried to contact Tom. I called his office but I ____ (tell) that he was in a meeting.", answer: "was told", isExample: true },
        { n: "2", prompt: "Amy retired from her job recently. She ____ (give) a present by her colleagues.", answer: "was given" },
        { n: "3", prompt: "I didn’t know there was a meeting yesterday. I ____ (not / tell) about it.", answer: "wasn’t told / was not told" },
        { n: "4", prompt: "Sarah’s salary is very low. I don’t understand why she ____ (pay) so little.", answer: "’s paid / is paid" },
        { n: "5", prompt: "You will need to use this machine. Have you ____ (show) how it works?", answer: "been shown" },
        { n: "6", prompt: "I had an interview for a job recently. It wasn’t easy. I ____ (ask) some questions that were very hard for me to answer.", answer: "was asked" },
        { n: "7", prompt: "They didn’t tell us much about the project. We ____ (not / give) enough information.", answer: "weren’t given / were not given" },
        { n: "8", prompt: "I was surprised to get the job I applied for. I didn’t expect ____ (offer) it.", answer: "to be offered" }
      ]
    },
    {
      id: "44.2",
      title: "Complete the sentences using being + the following verbs (in the correct form):",
      wordBank: "bite / give / invite / keep / knock down / stick / treat",
      items: [
        { n: "1", prompt: "Steve hates ____ waiting.", answer: "being kept", isExample: true },
        { n: "2", prompt: "We went to the wedding without ____.", answer: "being invited" },
        { n: "3", prompt: "I like giving presents and I also like ____ them.", answer: "being given" },
        { n: "4", prompt: "It’s a busy road and I don’t like crossing it. I’m afraid of ____.", answer: "being knocked down" },
        { n: "5", prompt: "How do you avoid ____ by mosquitoes?", answer: "being bitten" },
        { n: "6", prompt: "I’m an adult. I don’t like ____ like a child.", answer: "being treated" },
        { n: "7", prompt: "You can’t do anything about ____ in a traffic jam.", answer: "being stuck" }
      ]
    },
    {
      id: "44.3",
      title: "Complete the sentences using get or got + the following verbs (in the correct form):",
      wordBank: "ask / break / hurt / pay / steal / sting / stop / use",
      items: [
        { n: "1", prompt: "There was a fight, but nobody ____.", answer: "got hurt", isExample: true },
        { n: "2", prompt: "Alex ____ by a bee while he was sitting in the garden.", answer: "got stung" },
        { n: "3", prompt: "These tennis courts don’t ____ very often. Not many people want to play here.", answer: "get used" },
        { n: "4", prompt: "I used to have a bike, but it ____ a few months ago.", answer: "got stolen" },
        { n: "5", prompt: "Rachel works hard, but she doesn’t ____ very much.", answer: "get paid" },
        { n: "6", prompt: "Please pack these things very carefully. I don’t want anything to ____.", answer: "get broken" },
        { n: "7", prompt: "People often want to know what my job is. I ____ that question a lot.", answer: "get asked" },
        { n: "8", prompt: "Last night I ____ by the police as I was driving home. One of the lights on my car wasn’t working.", answer: "got stopped" }
      ]
    },
    {
      id: "44.4",
      title: "Complete the sentences.",
      // REVISAR: en los ejemplos 1 y 2 el libro ya trae la respuesta escrita; asumo que el hueco es “offered” y “get” (deducido del resto de ítems).
      items: [
        { n: "1", prompt: "I’ve been ____ the job, but I don’t think I’ll accept it.", answer: "offered", isExample: true },
        { n: "2", prompt: "I don’t ____ invited to many parties.", answer: "get", isExample: true },
        { n: "3", prompt: "Which year ____ you born in?", answer: "were" },
        { n: "4", prompt: "I haven’t been ____ any information yet.", answer: "given" },
        { n: "5", prompt: "I didn’t know the way, so I got ____.", answer: "lost" },
        { n: "6", prompt: "He doesn’t like ____ interrupted when he’s speaking.", answer: "being" },
        { n: "7", prompt: "How did the window ____ broken? What happened?", answer: "get" },
        { n: "8", prompt: "She’s a voluntary worker. She ____ get paid.", answer: "doesn’t" },
        { n: "9", prompt: "I ____ born in a small town in the north of the country.", answer: "was" },
        { n: "10", prompt: "We had to do what we did. We ____ given any choice.", answer: "weren’t" }
      ]
    }
  ]
};

// Unidad 38 — if I do … and if I did …
// Teoría y ejercicios: copiados literalmente del libro (PDF pp. 76–77 impresas).
// Respuestas: exclusivamente de Key to Exercises (PDF pp. 343–344).
// Cargar DESPUÉS de units.js (el archivo que define window.UNITS_DATA).
window.UNITS_DATA = window.UNITS_DATA || {};
window.UNITS_DATA[38] = {
  theory: [
    {
      title: "A — if we take … / if we took …",
      // REVISAR: la teoría A va acompañada de dibujos con bocadillos; solo he copiado el texto, no el contenido de las ilustraciones (repiten las mismas frases).
      body: "Compare these examples:",
      bullets: [
        "(1) LISA: Shall we take the bus or the train? JESS: If we take the bus, it will be cheaper. For Jess, it is possible that they will take the bus, so she says: If we take the bus, it will be …",
        "(2) Lisa and Jess decide to take the train. Later, Jess talks to Joe. JOE: How are you going to travel? JESS: We’re going to take the train. If we took the bus, it would be cheaper, but the train is quicker.",
        "Now Jess knows they are not going to take the bus, so she says: If we took the bus, it would be …"
      ]
    },
    {
      title: "B — if + past: the meaning is not past",
      body: "When we talk about something that will not happen, or we don’t expect that it will happen, we use if + past (if we went / if there was etc.). But the meaning is not past:",
      bullets: [
        "What would you do if you won a lot of money? (I don’t really expect this to happen)",
        "If there was an election tomorrow, who would you vote for? (there will not be an election tomorrow)",
        "I’d be surprised if they didn’t come to the party. (I expect them to come)",
        "Compare if I find and if I found: I think I left my watch at your house. If you find it, can you call me?",
        "but If you found a wallet in the street, what would you do with it?"
      ]
    },
    {
      title: "C — would in the other part of the sentence",
      body: "We do not normally use would in the if-part of the sentence:",
      bullets: [
        "I’d be very scared if somebody pointed a gun at me. (not if somebody would point)",
        "If we went by bus, it would be cheaper. (not If we would go)",
        "In the other part of the sentence (not the if-part) we use would (’d) / wouldn’t: I’d be (= I would be) scared if somebody pointed a gun at me.",
        "I’m not going to bed yet. I’m not tired. If I went to bed now, I wouldn’t sleep.",
        "What would you do if you were bitten by a snake?",
        "Could and might are also possible: If I won a lot of money, I might buy a house. (= it is possible that I would buy a house)",
        "If it stopped raining, we could go out. (= we would be able to go out)"
      ]
    }
  ],
  exercises: [
    {
      id: "38.1",
      title: "Complete the sentences. Choose from:",
      wordBank: "did / dropped / found / happened / lost / was / went",
      items: [
        { n: "1", prompt: "If you ____ a wallet in the street, what would you do with it?", answer: "found", isExample: true },
        { n: "2", prompt: "Be careful with that vase. If you ____ it, it would break into small pieces.", answer: "dropped" },
        { n: "3", prompt: "This notebook is very important to me. I’d be very upset if I ____ it.", answer: "lost" },
        { n: "4", prompt: "I don’t expect to lose my job but if that ____, I’d have to find another one.", answer: "happened" },
        { n: "5", prompt: "We’re thinking about our holiday for next year. If we ____ to Italy, would you come with us?", answer: "went" },
        { n: "6", prompt: "I don’t think he’ll fail the exam. I’d be very surprised if he ____.", answer: "did" },
        { n: "7", prompt: "If there ____ a fire in the building, would you know how to put the fire out?", answer: "was" }
      ]
    },
    {
      id: "38.2",
      title: "What do you say in these situations?",
      items: [
        { n: "1", prompt: "Of course you don’t expect to win the lottery. Which do you say? a If I win the lottery, I’ll buy a big house. b If I won the lottery, I’d buy a big house.", answer: "b", isExample: true },
        { n: "2", prompt: "You’re not going to sell your car because it’s old and not worth much. Which do you say? a If I sell my car, I won’t get much money for it. b If I sold my car, I wouldn’t get much money for it.", answer: "b" },
        { n: "3", prompt: "You often see Sarah. A friend of yours wants to contact her. Which do you say? a If I see Sarah, I’ll tell her to call you. b If I saw Sarah, I’d tell her to call you.", answer: "a" },
        { n: "4", prompt: "You don’t expect that there will be a fire in the building. Which do you say? a What will you do if there is a fire in the building? b What would you do if there was a fire in the building?", answer: "b" },
        { n: "5", prompt: "You’ve never lost your passport. You can only imagine it. a I don’t know what I’ll do if I lose my passport. b I don’t know what I’d do if I lost my passport.", answer: "b" },
        { n: "6", prompt: "Somebody stops you and asks the way to a bank. Which do you say? a If you go right at the end of this street, you’ll see a bank on your left. b If you went right at the end of this street, you’d see a bank on your left.", answer: "a" },
        { n: "7", prompt: "You’re in a lift. There is an emergency button. Nobody is going to press it. Which do you say? a What will happen if somebody presses that button? b What would happen if somebody pressed that button?", answer: "b" }
      ]
    },
    {
      id: "38.3",
      title: "Complete the sentences.",
      items: [
        { n: "1", prompt: "I’d be very scared if somebody ____ (somebody / point) a gun at me.", answer: "pointed", isExample: true },
        { n: "2", prompt: "I can’t afford to buy a car. If ____ (I / buy) a car, I’d have to borrow the money.", answer: "I bought" },
        { n: "3", prompt: "If you had a party, who ____ (you / invite)?", answer: "would you invite" },
        { n: "4", prompt: "Don’t lend James your car. If ____ (he / ask) me, I wouldn’t lend him mine.", answer: "he asked" },
        { n: "5", prompt: "I don’t think Gary and Emma will get married. ____ (I / be) amazed if they did.", answer: "I’d be / I would be" },
        { n: "6", prompt: "If ____ (somebody / give) me $20,000, ____ (I / have) a long holiday.", answer: "somebody gave … I’d have / I would have" },
        { n: "7", prompt: "____ (you / be) nervous if ____ (you / meet) a famous person?", answer: "Would you be … you met" },
        { n: "8", prompt: "What ____ (you / do) if ____ (you / be) in a lift and ____ (it / stop) between floors?", answer: "would you do … you were … it stopped" }
      ]
    },
    {
      id: "38.4",
      title: "Write sentences beginning If … .",
      items: [
        { n: "1", prompt: "We’re not going to take the 10.30 train. (we / arrive too early)", answer: "If we took the 10.30 train, we’d arrive too early.", isExample: true },
        { n: "2", prompt: "We’re not going to stay at a hotel. (it / cost too much) If we ____, it ____", answer: "If we stayed at a hotel, it would cost too much." },
        { n: "3", prompt: "There’s no point in telling you what happened. (you / not / believe) If I ____", answer: "If I told you what happened, you wouldn’t believe me. or … believe it." },
        { n: "4", prompt: "Sally has no plans to leave her job. (it / hard to find another one) If she ____", answer: "If she left her job, it would be hard to find another one." },
        { n: "5", prompt: "Kevin is not going to apply for the job. (he / not / get it).", answer: "If he applied for the job, he wouldn’t get it." }
      ]
    }
  ]
};

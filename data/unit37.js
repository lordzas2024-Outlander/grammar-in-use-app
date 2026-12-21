// Unidad 37 — can/could/would you … ? etc. (Requests, offers, permission and invitations)
// Teoría y ejercicios: copiados literalmente del libro (PDF pp. 74–75 impresas).
// Respuestas: exclusivamente de Key to Exercises (PDF p. 343).
// Cargar DESPUÉS de units.js (el archivo que define window.UNITS_DATA).
window.UNITS_DATA = window.UNITS_DATA || {};
window.UNITS_DATA[37] = {
  theory: [
    {
      title: "A — Asking people to do things (requests)",
      body: "We use can or could to ask people to do things:",
      bullets: [
        "Can you wait a moment, please? or Could you wait a moment, please?",
        "Helen, can you do me a favour?",
        "Excuse me, could you tell me how to get to the bus station?",
        "Could you open the door, please?",
        "You can say Do you think you could … ? : Do you think you could take me to the airport? (not Do you think you can)"
      ]
    },
    {
      title: "B — Asking for things",
      body: "To ask for something, we use Can (I) have … ? / Could (I) have … ? or Can (I) get … ?:",
      bullets: [
        "(in a shop) Can I have these postcards, please? or Can I get these postcards, please?",
        "(in a restaurant) Could we have the menu, please? or Can we have the menu, please?",
        "May I have … ? is also possible: May I have these postcards, please?"
      ]
    },
    {
      title: "C — Asking to do things",
      body: "We use can I or could I to ask to do something:",
      bullets: [
        "(on the phone) Hello, can I speak to Steve, please?",
        "‘Could I use your phone charger?’ ‘Sure.’",
        "Do you think I could borrow your bike?",
        "May is also possible: May I ask you a question? May is more formal than can or could.",
        "You can also say: Do you mind if I … ? / Is it all right if I … ? / Is it OK if I … ?",
        "Do you mind if I use your phone charger?",
        "‘Is it all right if I sit here?’ ‘Yes, of course.’"
      ]
    },
    {
      title: "D — Offering and inviting",
      body: "You can use Can I … ? to offer to do something:",
      bullets: [
        "‘Can I help you?’ ‘No, it’s OK. I can manage, thanks.’",
        "‘Can I get you some coffee?’ ‘That would be nice.’",
        "To offer or to invite, we use Would you like … ? (not Do you like):",
        "‘Would you like some coffee?’ ‘No, thanks.’",
        "‘Would you like to eat with us tonight?’ ‘That would be great.’",
        "I’d like … (= I would like) is a polite way to say what you want:",
        "(at a tourist information office) I’d like some information about hotels, please.",
        "(in a shop) I’d like to try on this jacket, please."
      ]
    }
  ],
  exercises: [
    {
      id: "37.1",
      title: "Which goes with which?",
      wordBank: "a It depends what you want me to do.  |  b No, that’s fine.  |  c Me too. Let’s go out for a walk.  |  d Sure. It’s the door on the left.  |  e Yes, here you are.  |  f No, it’s all right. I can manage, thanks.  |  g Maybe. What’s on?  |  h No, thanks. I’m not hungry.",
      items: [
        { n: "1", prompt: "Could you pass the sugar?", answer: "e", isExample: true },
        { n: "2", prompt: "Would you like to go to the cinema?", answer: "g" },
        { n: "3", prompt: "Can I use your toilet?", answer: "d" },
        { n: "4", prompt: "Do you mind if I leave work early?", answer: "b" },
        { n: "5", prompt: "Can you do me a favour?", answer: "a" },
        { n: "6", prompt: "Would you like something to eat?", answer: "h" },
        { n: "7", prompt: "Can I give you a hand?", answer: "f" },
        { n: "8", prompt: "I’d like some fresh air.", answer: "c" }
      ]
    },
    {
      id: "37.2",
      title: "Complete the sentences. Choose from:",
      wordBank: "I’d like / Would you like to try / Do you mind / Can I take / Can I give / Would you like to come / Would you like / I’d like to",
      items: [
        { n: "1", prompt: "You’re driving and you see a friend walking along the road. You stop and say: Hi Joe. ____ you a lift?", answer: "Can I give", isExample: true },
        { n: "2", prompt: "You’re making a cold drink for your friend. Perhaps he wants ice. You ask: ____ ice in your drink?", answer: "Would you like" },
        { n: "3", prompt: "You’re ordering something to eat in a cafe. You say: ____ a chicken salad, please.", answer: "I’d like" },
        { n: "4", prompt: "You have an extra ticket for a concert. Maybe your friend will come. You ask: ____ to a concert tomorrow night?", answer: "Would you like to come" },
        { n: "5", prompt: "You answer the phone. The caller wants to speak to Lisa. You say: Lisa’s not here. ____ a message?", answer: "Can I take" },
        { n: "6", prompt: "You need to see a dentist. You phone for an appointment. You say: Hello. ____ make an appointment, please.", answer: "I’d like to" },
        { n: "7", prompt: "You work in a shoe shop. A customer asks you about some shoes. You ask: ____ them on?", answer: "Would you like to try" },
        { n: "8", prompt: "You go into a cafe and see some people you know. You ask: ____ if I join you?", answer: "Do you mind" }
      ]
    },
    {
      id: "37.3",
      title: "What would you say in these situations?",
      // REVISAR: ejercicio de respuesta abierta. Las respuestas son las del Key, que da varias variantes separadas por “or” y “/”; las copio tal cual.
      items: [
        { n: "1", prompt: "You’re carrying a lot of things. You can’t open the door yourself. There’s a man near the door. You say to him: Could you open the door, please?", answer: "Could you open the door, please?", isExample: true },
        { n: "2", prompt: "You’ve finished your meal in a restaurant and now you want the bill. You ask the waiter:", answer: "Can/Could I/we have the bill, please? or … get the bill?" },
        { n: "3", prompt: "You’ve filled in some forms in English. You want your friend to check them for you. You ask your friend:", answer: "Can/Could you check these forms (for me)? or Do you think you could check …?" },
        { n: "4", prompt: "The woman in the next room is playing music. It’s very loud. You want her to turn it down. You say to her:", answer: "Can/Could you turn the music down, please? / … turn it down? or Do you think you could turn …?" },
        { n: "5", prompt: "You’re on a train. The window is open and you’re cold. You’d like to close it. You ask the man next to you:", answer: "Is it OK if I close the window? or Is it all right if …? or Can I close …? or Do you mind if I close …?" },
        { n: "6", prompt: "You’re on a bus. You have a seat, but an elderly man is standing. You offer him your seat. You say to him:", answer: "Would you like to sit down? or Would you like a seat? or Can I offer you a seat?" },
        { n: "7", prompt: "You’re a tourist. You want to go to the station, but you don’t know how to get there. You ask at your hotel:", answer: "Can/Could you tell me how to get to the station? or … the way to the station? or … where the station is?" },
        { n: "8", prompt: "You are in a clothes shop. You see some trousers you like and you want to try them on. You say to the shop assistant:", answer: "Can/Could I try on these trousers? or Can/Could I try these (trousers) on? or I’d like to try on these trousers. or Is it OK if I try …" },
        { n: "9", prompt: "You meet a very famous person. You want to get his/her autograph. You ask:", answer: "Can/Could I get your autograph? / … have your autograph? or Do you think I could get/have your autograph?" }
      ]
    }
  ]
};

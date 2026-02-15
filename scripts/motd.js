// text for randomly generating a message on the index

const messages = [
  "areumdaaaaawo",
  "above the clouds were cliffs",
  "welcome, traveller!",
  "did you catch any good waves surfing the web?",
  "bensalatfahrradmichaeljacksonschwarz@ben-ben-hallo.kazakhstan.de.ben",
  "nothing beats a jet2 holiday!",
  "love is everywhere",
  "this dancer is considered an essential worker",
  "you are the 100th visitor, you win an ipod!",
  "on the interwebs. straight up \"cobding it\". and by it,<br>haha well, lets justr say... my webbed site",
  "release your ihibitions FEEL THE RAIN ON YOUR SKIN",
  "how many kms did you scroll to get here?",
  "bingle bongle dingle dangle, yickidy doo, yickidy dah<br>ping pong, lippy tappy too tah.",
  "i went to kazanka-20 and everybody knew you.<br>i guess you're an <a href=\"https://www.youtube.com/watch?v=o35K3QspoRo\">all-siberian hero</a>.",
  "\"ee ee eee dźwig!\" - robert makłowicz",
  "snack time!",
  "why not take a break? you can leave the internet by pressing alt+f4",
  "julians-art is also brought to you by contributions to neocities<br>and from viewers like you. thank you!",
  "*wii sports theme*",
  "science rules!",
  "website construction ahead? uh, yeah, it does.",
  "*toots your horn*",
  "what's up? what's up?<br>what the fuck's up dennys???",
  "kwe mi nah",
  "wagoo wagoo",
  "awiwiwi",
  "oh long john<br>oh long johnson",
  "noot noot!",
  "do something, gromit!",
  "i hab mauldäschle in mei bobbes nei gschubst",
  "ran ran ruuuu!",
  "I get severe dysphoria from my spine being made of bone<br>and cerebral tissue as opposed to flexible bits of interconnected plastic",
  "i'd share my leaf umbrella with you :)",
  "*bites your shins*",
  "czech out my art or i'll zničit your krtka",
  "the french were cooking when they started coming up with<br>names of numbers after 70 except the stove was off",
  "tody on medium gear, what happens when taste exhoost fume?<br>no jeremiah, car gad bas for helf.",
  "juli i think the site is bronke",
  "hi on top gear fock cahs",
  "i'd kinda like to be the president<br>so i could show you how your money's spent",
  "i have gotten my arms stuck in my shirt by putting each arm<br>through the opposite sleeve a total of 3 times",
  "warte auf den bus bus bus, chillen ist ein muss muss muss",
  "where'd all the good people go?",
  "i'd live till the sun sets beyond the horizon",
  "do the walk of life",
  "like the wind, you came here running",
  "i travel the distance between where i was and where i would<br>like to be a little later",
  "sometimes i think i'm just a part of the wind",
  "wish i was an english muffin",
  "quit? don't quit? noodles!",
  "a mask won't hide who you are inside",
  "and i see the light now",
  "la vie est biscuit",
  "let's we go, amigo!",
  "thiss is democrrracyy manifest!",
  "worrying about your little world falling apart",
  "waiting for them to play gangnam style",
  "things will get better",
  "cuz i'm a-making my own way",
  "pfff c'est trop fatiguant",
  "heartbeat! increasing heartbeat!",
  "i bring home the bacon and eat it myself",
  "cucumber cool, you zucchini!",
  "catching signals that sound in the dark",
  "you will never ever catch me",
  "na oida leiwand",
  "write like you're running out of time",
  "actually, he was just the pretty good gatsby",
  "these sweet instincts ruin my life",
  "what's a human being gotta be like",
  "schrödinger's gay",
  "there must be a better place to be somebody, be somebody else",
  "every time i write these words they become a taboo",
  "home's everywhere that i've ever been",
  "death goes swiftly for those who wait",
  "barbecutie",
  "go back i want to be monke!",
  "we've got to get in to get out",
  "haha jonathan, you are coding my html!",
  "why do they call it website when you webbed sight the code<br>writes the internet so you when the webbed is site?",
  "i'm smarter than the average bear!",
  "and meet friends like this! shizz bang bits!",
  "xnopyt",
  "toki ma Sonko!",
  "certified <a href=\"https://www.youtube.com/watch?v=yjiDj6FgTMA\">Homofürst</a>",
];

const colors = [
  "var(--red)",
  "var(--orange)",
  "var(--sunflower)",
  "var(--green)",
  "var(--teal)",
  "var(--blue)",
  "var(--violet)",
  "var(--pink)",
  "var(--gold)",
  "var(--grey)",
]

/* holiday-checking code
const date = new Date();
console.log(date.getMonth() + "" + date.getDay())
switch(date.getMonth() + "" + date.getDay()) {
  case "931":
    let motd = "happy halloween!";
    break;
  default:
    motd = messages[Math.floor(Math.random() * messages.length)];
    let color = colors[Math.floor(Math.random() * colors.length)];
}
*/

let motd = messages[Math.floor(Math.random() * messages.length)];
let color = colors[Math.floor(Math.random() * colors.length)];

document.getElementById("motd").innerHTML = motd;
document.getElementById("motd").style.color = color;
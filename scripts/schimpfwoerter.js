const praefixe = [
	"Dumm",
	"Abschaum",
	"Dusch",
	"Scheiss",
	"Schwanz",
	"Fick",
	"Voll",
	"Arsch",
	"Hund",
	"Links",
	"Hintern",
	"Penis",
	"Dreck",
	"Popo",
	"Weidel",
	"Arschloch",
	"Sperma",
	"Pisse",
	"Wichs",
	"Kack",
]

const suffixe = [
	"arsch",
	"tüte",
	"scheiss",
	"kopf",
	"hut",
	"trottel",
	"fick",
	"fürst",
	"geist",
	"gesicht",
	"bündel",
	"lutscher",
	"junge",
	"fleck",
	"stock",
	"düse",
	"clown",
	"waffel",
	"kottlett",
	"kobold",
]

let prae = praefixe[Math.floor(Math.random() * praefixe.length)];
let suf = suffixe[Math.floor(Math.random() * suffixe.length)];
let schimpfwort = prae + suf;

document.getElementById("schimpfwort").innerHTML = schimpfwort;
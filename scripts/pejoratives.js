const prefixes = [
	"dumb",
	"scum",
	"douche",
	"shit",
	"dick",
	"fuck",
	"dip",
	"ass",
	"dog",
	"lib",
	"butt",
	"cock",
	"dirt",
	"bum",
	"trump",
	"twat",
	"cum",
	"piss",
	"wank",
	"poop",
]

const suffixes = [
	"ass",
	"bag",
	"shit",
	"head",
	"hat",
	"tard",
	"fuck",
	"lord",
	"wit",
	"face",
	"wad",
	"sucker",
	"boy",
	"stain",
	"stick",
	"nozzle",
	"clown",
	"waffle",
	"nugget",
	"goblin",
]

let pre = prefixes[Math.floor(Math.random() * prefixes.length)];
let suf = suffixes[Math.floor(Math.random() * suffixes.length)];
let pejorative = pre + suf;

document.getElementById("pejorative").innerHTML = pejorative;
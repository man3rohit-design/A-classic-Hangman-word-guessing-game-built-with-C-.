/**
 * words.js — Word bank for Hangman Game
 * Each entry: { word, hint, difficulty: 'easy'|'medium'|'hard' }
 */

const WORD_BANK = {
  animals: [
    // Easy
    { word: "CAT",        hint: "A common household pet that purrs.",         difficulty: "easy"   },
    { word: "DOG",        hint: "Man's best friend.",                         difficulty: "easy"   },
    { word: "COW",        hint: "A farm animal that gives milk.",             difficulty: "easy"   },
    { word: "HEN",        hint: "A female chicken.",                          difficulty: "easy"   },
    { word: "PIG",        hint: "A farm animal known for rolling in mud.",    difficulty: "easy"   },
    { word: "BEE",        hint: "It makes honey and can sting.",              difficulty: "easy"   },
    { word: "ANT",        hint: "A tiny insect that lives in colonies.",      difficulty: "easy"   },
    { word: "OWL",        hint: "A nocturnal bird that hoots.",               difficulty: "easy"   },
    { word: "FOX",        hint: "A cunning wild animal with a bushy tail.",   difficulty: "easy"   },
    // Medium
    { word: "TIGER",      hint: "The largest wild cat, with orange stripes.", difficulty: "medium" },
    { word: "PANDA",      hint: "A black-and-white bear from China.",         difficulty: "medium" },
    { word: "SHARK",      hint: "A large predatory fish in the ocean.",       difficulty: "medium" },
    { word: "EAGLE",      hint: "A large bird of prey with sharp talons.",    difficulty: "medium" },
    { word: "KOALA",      hint: "An Australian marsupial that eats eucalyptus.", difficulty: "medium" },
    { word: "LLAMA",      hint: "A South American camelid used as a pack animal.", difficulty: "medium" },
    { word: "BISON",      hint: "A large wild ox of North America.",          difficulty: "medium" },
    { word: "COBRA",      hint: "A venomous snake that spreads its hood.",    difficulty: "medium" },
    { word: "HORSE",      hint: "A large animal humans ride for transport.",  difficulty: "medium" },
    // Hard
    { word: "PLATYPUS",   hint: "An egg-laying mammal with a duck-like bill.", difficulty: "hard" },
    { word: "CHAMELEON",  hint: "A lizard that can change its skin color.",   difficulty: "hard"   },
    { word: "ORANGUTAN",  hint: "A great ape from Borneo and Sumatra.",       difficulty: "hard"   },
    { word: "CHIMPANZEE", hint: "Our closest living primate relative.",       difficulty: "hard"   },
    { word: "CROCODILE",  hint: "A large reptile that lurks in rivers.",      difficulty: "hard"   },
    { word: "WOLVERINE",  hint: "A fierce solitary mammal related to weasels.", difficulty: "hard" },
    { word: "FLAMINGO",   hint: "A pink bird that stands on one leg.",        difficulty: "hard"   },
  ],
  countries: [
    { word: "CUBA",        hint: "Caribbean island nation near Florida.",     difficulty: "easy"   },
    { word: "PERU",        hint: "South American country home to Machu Picchu.", difficulty: "easy" },
    { word: "IRAQ",        hint: "A Middle Eastern country with ancient Mesopotamian history.", difficulty: "easy" },
    { word: "IRAN",        hint: "A Persian Gulf nation, formerly called Persia.", difficulty: "easy" },
    { word: "CHAD",        hint: "A landlocked country in north-central Africa.", difficulty: "easy" },
    { word: "KENYA",       hint: "East African country famous for safaris.", difficulty: "medium" },
    { word: "JAPAN",       hint: "An island nation in East Asia known for sushi.", difficulty: "medium" },
    { word: "SPAIN",       hint: "A European country famous for flamenco and paella.", difficulty: "medium" },
    { word: "EGYPT",       hint: "Country with ancient pyramids along the Nile.", difficulty: "medium" },
    { word: "INDIA",       hint: "World's most populous democracy, home to the Taj Mahal.", difficulty: "medium" },
    { word: "BRAZIL",      hint: "Largest country in South America.",         difficulty: "medium" },
    { word: "FRANCE",      hint: "Country with the Eiffel Tower, in Western Europe.", difficulty: "medium" },
    { word: "CANADA",      hint: "The second-largest country in the world by area.", difficulty: "medium" },
    { word: "MEXICO",      hint: "North American country known for tacos and Aztec ruins.", difficulty: "medium" },
    { word: "AUSTRALIA",   hint: "A country and a continent, home to kangaroos.", difficulty: "hard" },
    { word: "ARGENTINA",   hint: "South American country famous for tango and Messi.", difficulty: "hard" },
    { word: "INDONESIA",   hint: "Archipelago nation in Southeast Asia with 17,000 islands.", difficulty: "hard" },
    { word: "MOZAMBIQUE",  hint: "East African country on the Indian Ocean coast.", difficulty: "hard" },
    { word: "SWITZERLAND", hint: "A landlocked European country famous for watches and chocolate.", difficulty: "hard" },
  ],
  movies: [
    { word: "JAWS",        hint: "Spielberg's classic about a great white shark.", difficulty: "easy" },
    { word: "DUNE",        hint: "An epic sci-fi film based on Frank Herbert's novel.", difficulty: "easy" },
    { word: "FROZEN",      hint: "Disney animated movie with the song 'Let It Go'.", difficulty: "medium" },
    { word: "AVATAR",      hint: "James Cameron's sci-fi epic set on Pandora.", difficulty: "medium" },
    { word: "TITANIC",     hint: "A 1997 film about a ship that struck an iceberg.", difficulty: "medium" },
    { word: "MATRIX",      hint: "A sci-fi film about simulated reality and red/blue pills.", difficulty: "medium" },
    { word: "INCEPTION",   hint: "Christopher Nolan film about entering people's dreams.", difficulty: "hard" },
    { word: "GLADIATOR",   hint: "An epic set in ancient Rome starring Russell Crowe.", difficulty: "hard" },
    { word: "PARASITE",    hint: "Korean thriller that won the Academy Award for Best Picture in 2020.", difficulty: "hard" },
    { word: "INTERSTELLAR",hint: "Nolan's epic about space travel through a wormhole.", difficulty: "hard" },
    { word: "WHIPLASH",    hint: "A film about a drumming student and his intense instructor.", difficulty: "hard" },
  ],
  sports: [
    { word: "GOLF",        hint: "A sport played with clubs and small white balls on a course.", difficulty: "easy" },
    { word: "POLO",        hint: "A sport played on horseback, hitting a ball with a mallet.", difficulty: "easy" },
    { word: "RUGBY",       hint: "A contact sport played with an oval ball.", difficulty: "medium" },
    { word: "TENNIS",      hint: "A racket sport played on a rectangular court.",  difficulty: "medium" },
    { word: "BOXING",      hint: "A combat sport where two people fight with gloved fists.", difficulty: "medium" },
    { word: "CYCLING",     hint: "A sport that involves riding bicycles over distances.", difficulty: "medium" },
    { word: "SWIMMING",    hint: "A sport performed in water using different strokes.", difficulty: "medium" },
    { word: "BASEBALL",    hint: "A bat-and-ball sport popular in the USA and Japan.", difficulty: "hard" },
    { word: "BASKETBALL",  hint: "A team sport where you shoot a ball through a hoop.", difficulty: "hard" },
    { word: "VOLLEYBALL",  hint: "A net sport where teams hit a ball over the net.", difficulty: "hard" },
    { word: "BADMINTON",   hint: "A racket sport played with a shuttlecock.",  difficulty: "hard" },
    { word: "FENCING",     hint: "A sword-fighting sport using foils or sabres.", difficulty: "medium" },
  ],
  technology: [
    { word: "WIFI",        hint: "Wireless technology used to connect to the internet.", difficulty: "easy" },
    { word: "BYTE",        hint: "A unit of digital information, equal to 8 bits.", difficulty: "easy" },
    { word: "PIXEL",       hint: "The smallest unit of a digital image.",     difficulty: "medium" },
    { word: "ROBOT",       hint: "An automated machine that can perform tasks.", difficulty: "medium" },
    { word: "VIRUS",       hint: "Malicious software designed to harm computers.", difficulty: "medium" },
    { word: "SERVER",      hint: "A computer that provides data to other computers.", difficulty: "medium" },
    { word: "CURSOR",      hint: "A movable indicator on your computer screen.", difficulty: "medium" },
    { word: "BROWSER",     hint: "Software used to access and navigate the internet.", difficulty: "hard" },
    { word: "DATABASE",    hint: "An organized collection of structured information.", difficulty: "hard" },
    { word: "ALGORITHM",   hint: "A step-by-step procedure for solving a problem.", difficulty: "hard" },
    { word: "BLOCKCHAIN",  hint: "A distributed digital ledger technology behind cryptocurrencies.", difficulty: "hard" },
    { word: "ENCRYPTION",  hint: "The process of converting data into a coded format.", difficulty: "hard" },
    { word: "JAVASCRIPT",  hint: "A programming language used primarily for web development.", difficulty: "hard" },
  ],
  food: [
    { word: "RICE",        hint: "A staple grain eaten across Asia.",          difficulty: "easy"   },
    { word: "CAKE",        hint: "A sweet baked dessert, often served at birthdays.", difficulty: "easy" },
    { word: "TACO",        hint: "A Mexican dish with a folded tortilla.",     difficulty: "easy"   },
    { word: "SUSHI",       hint: "Japanese dish of vinegared rice and fish.", difficulty: "medium" },
    { word: "PASTA",       hint: "An Italian dish made from flour and water, many shapes.", difficulty: "medium" },
    { word: "PIZZA",       hint: "An Italian flatbread topped with cheese and sauce.", difficulty: "medium" },
    { word: "WAFFLE",      hint: "A batter-based cake baked in a waffle iron.", difficulty: "medium" },
    { word: "BURRITO",     hint: "A Mexican wrap filled with rice, beans, and meat.", difficulty: "hard" },
    { word: "CROISSANT",   hint: "A flaky, buttery French pastry shaped like a crescent.", difficulty: "hard" },
    { word: "LASAGNE",     hint: "An Italian baked pasta dish with layered sauce.", difficulty: "hard" },
    { word: "DUMPLINGS",   hint: "Dough wrapped around a filling, popular in Asian cuisine.", difficulty: "hard" },
    { word: "BRUSCHETTA",  hint: "An Italian appetizer of toasted bread rubbed with garlic.", difficulty: "hard" },
  ],
};

const CATEGORIES = [
  { id: "animals",    label: "Animals",    icon: "🦁" },
  { id: "countries",  label: "Countries",  icon: "🌍" },
  { id: "movies",     label: "Movies",     icon: "🎬" },
  { id: "sports",     label: "Sports",     icon: "⚽" },
  { id: "technology", label: "Technology", icon: "💻" },
  { id: "food",       label: "Food",       icon: "🍕" },
];

/**
 * Get a random word from the selected category and difficulty.
 * Falls back to any difficulty if not enough words exist.
 */
function getRandomWord(category, difficulty) {
  const pool = (WORD_BANK[category] || []).filter(w => w.difficulty === difficulty);
  const fallback = WORD_BANK[category] || [];
  const source = pool.length > 0 ? pool : fallback;
  return source[Math.floor(Math.random() * source.length)];
}

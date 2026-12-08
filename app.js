const BIP39_WORDLIST = [
  "abandon", "ability", "able", "about", "above", "absent", "absorb", "abstract", "absurd", "abuse", "access", "accident", "account", "accuse", "achieve", "acid",
  "acoustic", "acquire", "across", "act", "action", "actor", "actress", "actual", "adapt", "add", "addict", "address", "adjust", "admit", "adult", "advance",
  "advice", "aerobic", "affair", "afford", "afraid", "again", "age", "agent", "agree", "ahead", "aim", "air", "airport", "aisle", "alarm", "album",
  "alcohol", "alert", "alien", "all", "alley", "allow", "almost", "alone", "alpha", "already", "also", "alter", "always", "amateur", "amazing", "among",
  "amount", "amused", "analyst", "anchor", "ancient", "anger", "angle", "angry", "animal", "ankle", "announce", "annual", "another", "answer", "antenna", "antique",
  "anxiety", "any", "apart", "apology", "appear", "apple", "approve", "april", "arch", "arctic", "area", "arena", "argue", "arm", "armed", "armor",
  "army", "around", "arrange", "arrest", "arrive", "arrow", "art", "artefact", "artist", "artwork", "ask", "aspect", "assault", "asset", "assist", "assume",
  "asthma", "athlete", "atom", "attack", "attend", "attitude", "attract", "auction", "audit", "august", "aunt", "author", "auto", "autumn", "average", "avocado",
  "avoid", "awake", "aware", "away", "awesome", "awful", "awkward", "axis", "baby", "bachelor", "bacon", "badge", "bag", "balance", "balcony", "ball",
  "bamboo", "banana", "banner", "bar", "barely", "bargain", "barrel", "base", "basic", "basket", "battle", "beach", "bean", "beauty", "because", "become",
  "beef", "before", "begin", "behave", "behind", "believe", "below", "belt", "bench", "benefit", "best", "betray", "better", "between", "beyond", "bicycle",
  "bid", "bike", "bind", "biology", "bird", "birth", "bitter", "black", "blade", "blame", "blanket", "blast", "bleak", "bless", "blind", "blood",
  "blossom", "blouse", "blue", "blur", "blush", "board", "boat", "body", "boil", "bomb", "bone", "bonus", "book", "boost", "border", "boring",
  "borrow", "boss", "bottom", "bounce", "box", "boy", "bracket", "brain", "brand", "brass", "brave", "bread", "breeze", "brick", "bridge", "brief",
  "bright", "bring", "brisk", "broccoli", "broken", "bronze", "broom", "brother", "brown", "brush", "bubble", "buddy", "budget", "buffalo", "build", "bulb",
  "bulk", "bullet", "bundle", "bunker", "burden", "burger", "burst", "bus", "business", "busy", "butter", "buyer", "buzz", "cabbage", "cabin", "cable",
  "cactus", "cage", "cake", "call", "calm", "camera", "camp", "can", "canal", "cancel", "candy", "cannon", "canoe", "canvas", "canyon", "capable",
  "capital", "captain", "car", "carbon", "card", "cargo", "carpet", "carry", "cart", "case", "cash", "casino", "castle", "casual", "cat", "catalog",
  "catch", "category", "cattle", "caught", "cause", "caution", "cave", "ceiling", "celery", "cement", "census", "century", "cereal", "certain", "chair", "chalk",
  "champion", "change", "chaos", "chapter", "charge", "chase", "chat", "cheap", "check", "cheese", "chef", "cherry", "chest", "chicken", "chief", "child",
  "chimney", "choice", "choose", "chronic", "chuckle", "chunk", "churn", "cigar", "cinnamon", "circle", "citizen", "city", "civil", "claim", "clap", "clarify",
  "claw", "clay", "clean", "clerk", "clever", "click", "client", "cliff", "climb", "clinic", "clip", "clock", "clog", "close", "cloth", "cloud",
  "clown", "club", "clump", "cluster", "clutch", "coach", "coast", "coconut", "code", "coffee", "coil", "coin", "collect", "color", "column", "combine",
  "come", "comfort", "comic", "common", "company", "concert", "conduct", "confirm", "congress", "connect", "consider", "control", "convince", "cook", "cool", "copper",
  "copy", "coral", "core", "corn", "correct", "cost", "cotton", "couch", "country", "couple", "course", "cousin", "cover", "coyote", "crack", "cradle",
  "craft", "cram", "crane", "crash", "crater", "crawl", "crazy", "cream", "credit", "creek", "crew", "cricket", "crime", "crisp", "critic", "crop",
  "cross", "crouch", "crowd", "crucial", "cruel", "cruise", "crumble", "crunch", "crush", "cry", "crystal", "cube", "culture", "cup", "cupboard", "curious",
  "current", "curtain", "curve", "cushion", "custom", "cute", "cycle", "dad", "damage", "damp", "dance", "danger", "daring", "dash", "daughter", "dawn",
  "day", "deal", "debate", "debris", "decade", "december", "decide", "decline", "decorate", "decrease", "deer", "defense", "define", "defy", "degree", "delay",
  "deliver", "demand", "demise", "denial", "dentist", "deny", "depart", "depend", "deposit", "depth", "deputy", "derive", "describe", "desert", "design", "desk",
  "despair", "destroy", "detail", "detect", "develop", "device", "devote", "diagram", "dial", "diamond", "diary", "dice", "diesel", "diet", "differ", "digital",
  "dignity", "dilemma", "dinner", "dinosaur", "direct", "dirt", "disagree", "discover", "disease", "dish", "dismiss", "disorder", "display", "distance", "divert", "divide",
  "divorce", "dizzy", "doctor", "document", "dog", "doll", "dolphin", "domain", "donate", "donkey", "donor", "door", "dose", "double", "dove", "draft",
  "dragon", "drama", "drastic", "draw", "dream", "dress", "drift", "drill", "drink", "drip", "drive", "drop", "drum", "dry", "duck", "dumb",
  "dune", "during", "dust", "dutch", "duty", "dwarf", "dynamic", "eager", "eagle", "early", "earn", "earth", "easily", "east", "easy", "echo",
  "ecology", "economy", "edge", "edit", "educate", "effort", "egg", "eight", "either", "elbow", "elder", "electric", "elegant", "element", "elephant", "elevator",
  "elite", "else", "embark", "embody", "embrace", "emerge", "emotion", "employ", "empower", "empty", "enable", "enact", "end", "endless", "endorse", "enemy",
  "energy", "enforce", "engage", "engine", "enhance", "enjoy", "enlist", "enough", "enrich", "enroll", "ensure", "enter", "entire", "entry", "envelope", "episode",
  "equal", "equip", "era", "erase", "erode", "erosion", "error", "erupt", "escape", "essay", "essence", "estate", "eternal", "ethics", "evidence", "evil",
  "evoke", "evolve", "exact", "example", "excess", "exchange", "excite", "exclude", "excuse", "execute", "exercise", "exhaust", "exhibit", "exile", "exist", "exit",
  "exotic", "expand", "expect", "expire", "explain", "expose", "express", "extend", "extra", "eye", "eyebrow", "fabric", "face", "faculty", "fade", "faint",
  "faith", "fall", "false", "fame", "family", "famous", "fan", "fancy", "fantasy", "farm", "fashion", "fat", "fatal", "father", "fatigue", "fault",
  "favorite", "feature", "february", "federal", "fee", "feed", "feel", "female", "fence", "festival", "fetch", "fever", "few", "fiber", "fiction", "field",
  "figure", "file", "film", "filter", "final", "find", "fine", "finger", "finish", "fire", "firm", "first", "fiscal", "fish", "fit", "fitness",
  "fix", "flag", "flame", "flash", "flat", "flavor", "flee", "flight", "flip", "float", "flock", "floor", "flower", "fluid", "flush", "fly",
  "foam", "focus", "fog", "foil", "fold", "follow", "food", "foot", "force", "forest", "forget", "fork", "fortune", "forum", "forward", "fossil",
  "foster", "found", "fox", "fragile", "frame", "frequent", "fresh", "friend", "fringe", "frog", "front", "frost", "frown", "frozen", "fruit", "fuel",
  "fun", "funny", "furnace", "fury", "future", "gadget", "gain", "galaxy", "gallery", "game", "gap", "garage", "garbage", "garden", "garlic", "garment",
  "gas", "gasp", "gate", "gather", "gauge", "gaze", "general", "genius", "genre", "gentle", "genuine", "gesture", "ghost", "giant", "gift", "giggle",
  "ginger", "giraffe", "girl", "give", "glad", "glance", "glare", "glass", "glide", "glimpse", "globe", "gloom", "glory", "glove", "glow", "glue",
  "goat", "goddess", "gold", "good", "goose", "gorilla", "gospel", "gossip", "govern", "gown", "grab", "grace", "grain", "grant", "grape", "grass",
  "gravity", "great", "green", "grid", "grief", "grit", "grocery", "group", "grow", "grunt", "guard", "guess", "guide", "guilt", "guitar", "gun",
  "gym", "habit", "hair", "half", "hammer", "hamster", "hand", "happy", "harbor", "hard", "harsh", "harvest", "hat", "have", "hawk", "hazard",
  "head", "health", "heart", "heavy", "hedgehog", "height", "hello", "helmet", "help", "hen", "hero", "hidden", "high", "hill", "hint", "hip",
  "hire", "history", "hobby", "hockey", "hold", "hole", "holiday", "hollow", "home", "honey", "hood", "hope", "horn", "horror", "horse", "hospital",
  "host", "hotel", "hour", "hover", "hub", "huge", "human", "humble", "humor", "hundred", "hungry", "hunt", "hurdle", "hurry", "hurt", "husband",
  "hybrid", "ice", "icon", "idea", "identify", "idle", "ignore", "ill", "illegal", "illness", "image", "imitate", "immense", "immune", "impact", "impose",
  "improve", "impulse", "inch", "include", "income", "increase", "index", "indicate", "indoor", "industry", "infant", "inflict", "inform", "inhale", "inherit", "initial",
  "inject", "injury", "inmate", "inner", "innocent", "input", "inquiry", "insane", "insect", "inside", "inspire", "install", "intact", "interest", "into", "invest",
  "invite", "involve", "iron", "island", "isolate", "issue", "item", "ivory", "jacket", "jaguar", "jar", "jazz", "jealous", "jeans", "jelly", "jewel",
  "job", "join", "joke", "journey", "joy", "judge", "juice", "jump", "jungle", "junior", "junk", "just", "kangaroo", "keen", "keep", "ketchup",
  "key", "kick", "kid", "kidney", "kind", "kingdom", "kiss", "kit", "kitchen", "kite", "kitten", "kiwi", "knee", "knife", "knock", "know",
  "lab", "label", "labor", "ladder", "lady", "lake", "lamp", "language", "laptop", "large", "later", "latin", "laugh", "laundry", "lava", "law",
  "lawn", "lawsuit", "layer", "lazy", "leader", "leaf", "learn", "leave", "lecture", "left", "leg", "legal", "legend", "leisure", "lemon", "lend",
  "length", "lens", "leopard", "lesson", "letter", "level", "liar", "liberty", "library", "license", "life", "lift", "light", "like", "limb", "limit",
  "link", "lion", "liquid", "list", "little", "live", "lizard", "load", "loan", "lobster", "local", "lock", "logic", "lonely", "long", "loop",
  "lottery", "loud", "lounge", "love", "loyal", "lucky", "luggage", "lumber", "lunar", "lunch", "luxury", "lyrics", "machine", "mad", "magic", "magnet",
  "maid", "mail", "main", "major", "make", "mammal", "man", "manage", "mandate", "mango", "mansion", "manual", "maple", "marble", "march", "margin",
  "marine", "market", "marriage", "mask", "mass", "master", "match", "material", "math", "matrix", "matter", "maximum", "maze", "meadow", "mean", "measure",
  "meat", "mechanic", "medal", "media", "melody", "melt", "member", "memory", "mention", "menu", "mercy", "merge", "merit", "merry", "mesh", "message",
  "metal", "method", "middle", "midnight", "milk", "million", "mimic", "mind", "minimum", "minor", "minute", "miracle", "mirror", "misery", "miss", "mistake",
  "mix", "mixed", "mixture", "mobile", "model", "modify", "mom", "moment", "monitor", "monkey", "monster", "month", "moon", "moral", "more", "morning",
  "mosquito", "mother", "motion", "motor", "mountain", "mouse", "move", "movie", "much", "muffin", "mule", "multiply", "muscle", "museum", "mushroom", "music",
  "must", "mutual", "myself", "mystery", "myth", "naive", "name", "napkin", "narrow", "nasty", "nation", "nature", "near", "neck", "need", "negative",
  "neglect", "neither", "nephew", "nerve", "nest", "net", "network", "neutral", "never", "news", "next", "nice", "night", "noble", "noise", "nominee",
  "noodle", "normal", "north", "nose", "notable", "note", "nothing", "notice", "novel", "now", "nuclear", "number", "nurse", "nut", "oak", "obey",
  "object", "oblige", "obscure", "observe", "obtain", "obvious", "occur", "ocean", "october", "odor", "off", "offer", "office", "often", "oil", "okay",
  "old", "olive", "olympic", "omit", "once", "one", "onion", "online", "only", "open", "opera", "opinion", "oppose", "option", "orange", "orbit",
  "orchard", "order", "ordinary", "organ", "orient", "original", "orphan", "ostrich", "other", "outdoor", "outer", "output", "outside", "oval", "oven", "over",
  "own", "owner", "oxygen", "oyster", "ozone", "pact", "paddle", "page", "pair", "palace", "palm", "panda", "panel", "panic", "panther", "paper",
  "parade", "parent", "park", "parrot", "party", "pass", "patch", "path", "patient", "patrol", "pattern", "pause", "pave", "payment", "peace", "peanut",
  "pear", "peasant", "pelican", "pen", "penalty", "pencil", "people", "pepper", "perfect", "permit", "person", "pet", "phone", "photo", "phrase", "physical",
  "piano", "picnic", "picture", "piece", "pig", "pigeon", "pill", "pilot", "pink", "pioneer", "pipe", "pistol", "pitch", "pizza", "place", "planet",
  "plastic", "plate", "play", "please", "pledge", "pluck", "plug", "plunge", "poem", "poet", "point", "polar", "pole", "police", "pond", "pony",
  "pool", "popular", "portion", "position", "possible", "post", "potato", "pottery", "poverty", "powder", "power", "practice", "praise", "predict", "prefer", "prepare",
  "present", "pretty", "prevent", "price", "pride", "primary", "print", "priority", "prison", "private", "prize", "problem", "process", "produce", "profit", "program",
  "project", "promote", "proof", "property", "prosper", "protect", "proud", "provide", "public", "pudding", "pull", "pulp", "pulse", "pumpkin", "punch", "pupil",
  "puppy", "purchase", "purity", "purpose", "purse", "push", "put", "puzzle", "pyramid", "quality", "quantum", "quarter", "question", "quick", "quit", "quiz",
  "quote", "rabbit", "raccoon", "race", "rack", "radar", "radio", "rail", "rain", "raise", "rally", "ramp", "ranch", "random", "range", "rapid",
  "rare", "rate", "rather", "raven", "raw", "razor", "ready", "real", "reason", "rebel", "rebuild", "recall", "receive", "recipe", "record", "recycle",
  "reduce", "reflect", "reform", "refuse", "region", "regret", "regular", "reject", "relax", "release", "relief", "rely", "remain", "remember", "remind", "remove",
  "render", "renew", "rent", "reopen", "repair", "repeat", "replace", "report", "require", "rescue", "resemble", "resist", "resource", "response", "result", "retire",
  "retreat", "return", "reunion", "reveal", "review", "reward", "rhythm", "rib", "ribbon", "rice", "rich", "ride", "ridge", "rifle", "right", "rigid",
  "ring", "riot", "ripple", "risk", "ritual", "rival", "river", "road", "roast", "robot", "robust", "rocket", "romance", "roof", "rookie", "room",
  "rose", "rotate", "rough", "round", "route", "royal", "rubber", "rude", "rug", "rule", "run", "runway", "rural", "sad", "saddle", "sadness",
  "safe", "sail", "salad", "salmon", "salon", "salt", "salute", "same", "sample", "sand", "satisfy", "satoshi", "sauce", "sausage", "save", "say",
  "scale", "scan", "scare", "scatter", "scene", "scheme", "school", "science", "scissors", "scorpion", "scout", "scrap", "screen", "script", "scrub", "sea",
  "search", "season", "seat", "second", "secret", "section", "security", "seed", "seek", "segment", "select", "sell", "seminar", "senior", "sense", "sentence",
  "series", "service", "session", "settle", "setup", "seven", "shadow", "shaft", "shallow", "share", "shed", "shell", "sheriff", "shield", "shift", "shine",
  "ship", "shiver", "shock", "shoe", "shoot", "shop", "short", "shoulder", "shove", "shrimp", "shrug", "shuffle", "shy", "sibling", "sick", "side",
  "siege", "sight", "sign", "silent", "silk", "silly", "silver", "similar", "simple", "since", "sing", "siren", "sister", "situate", "six", "size",
  "skate", "sketch", "ski", "skill", "skin", "skirt", "skull", "slab", "slam", "sleep", "slender", "slice", "slide", "slight", "slim", "slogan",
  "slot", "slow", "slush", "small", "smart", "smile", "smoke", "smooth", "snack", "snake", "snap", "sniff", "snow", "soap", "soccer", "social",
  "sock", "soda", "soft", "solar", "soldier", "solid", "solution", "solve", "someone", "song", "soon", "sorry", "sort", "soul", "sound", "soup",
  "source", "south", "space", "spare", "spatial", "spawn", "speak", "special", "speed", "spell", "spend", "sphere", "spice", "spider", "spike", "spin",
  "spirit", "split", "spoil", "sponsor", "spoon", "sport", "spot", "spray", "spread", "spring", "spy", "square", "squeeze", "squirrel", "stable", "stadium",
  "staff", "stage", "stairs", "stamp", "stand", "start", "state", "stay", "steak", "steel", "stem", "step", "stereo", "stick", "still", "sting",
  "stock", "stomach", "stone", "stool", "story", "stove", "strategy", "street", "strike", "strong", "struggle", "student", "stuff", "stumble", "style", "subject",
  "submit", "subway", "success", "such", "sudden", "suffer", "sugar", "suggest", "suit", "summer", "sun", "sunny", "sunset", "super", "supply", "supreme",
  "sure", "surface", "surge", "surprise", "surround", "survey", "suspect", "sustain", "swallow", "swamp", "swap", "swarm", "swear", "sweet", "swift", "swim",
  "swing", "switch", "sword", "symbol", "symptom", "syrup", "system", "table", "tackle", "tag", "tail", "talent", "talk", "tank", "tape", "target",
  "task", "taste", "tattoo", "taxi", "teach", "team", "tell", "ten", "tenant", "tennis", "tent", "term", "test", "text", "thank", "that",
  "theme", "then", "theory", "there", "they", "thing", "this", "thought", "three", "thrive", "throw", "thumb", "thunder", "ticket", "tide", "tiger",
  "tilt", "timber", "time", "tiny", "tip", "tired", "tissue", "title", "toast", "tobacco", "today", "toddler", "toe", "together", "toilet", "token",
  "tomato", "tomorrow", "tone", "tongue", "tonight", "tool", "tooth", "top", "topic", "topple", "torch", "tornado", "tortoise", "toss", "total", "tourist",
  "toward", "tower", "town", "toy", "track", "trade", "traffic", "tragic", "train", "transfer", "trap", "trash", "travel", "tray", "treat", "tree",
  "trend", "trial", "tribe", "trick", "trigger", "trim", "trip", "trophy", "trouble", "truck", "true", "truly", "trumpet", "trust", "truth", "try",
  "tube", "tuition", "tumble", "tuna", "tunnel", "turkey", "turn", "turtle", "twelve", "twenty", "twice", "twin", "twist", "two", "type", "typical",
  "ugly", "umbrella", "unable", "unaware", "uncle", "uncover", "under", "undo", "unfair", "unfold", "unhappy", "uniform", "unique", "unit", "universe", "unknown",
  "unlock", "until", "unusual", "unveil", "update", "upgrade", "uphold", "upon", "upper", "upset", "urban", "urge", "usage", "use", "used", "useful",
  "useless", "usual", "utility", "vacant", "vacuum", "vague", "valid", "valley", "valve", "van", "vanish", "vapor", "various", "vast", "vault", "vehicle",
  "velvet", "vendor", "venture", "venue", "verb", "verify", "version", "very", "vessel", "veteran", "viable", "vibrant", "vicious", "victory", "video", "view",
  "village", "vintage", "violin", "virtual", "virus", "visa", "visit", "visual", "vital", "vivid", "vocal", "voice", "void", "volcano", "volume", "vote",
  "voyage", "wage", "wagon", "wait", "walk", "wall", "walnut", "want", "warfare", "warm", "warrior", "wash", "wasp", "waste", "water", "wave",
  "way", "wealth", "weapon", "wear", "weasel", "weather", "web", "wedding", "weekend", "weird", "welcome", "west", "wet", "whale", "what", "wheat",
  "wheel", "when", "where", "whip", "whisper", "wide", "width", "wife", "wild", "will", "win", "window", "wine", "wing", "wink", "winner",
  "winter", "wire", "wisdom", "wise", "wish", "witness", "wolf", "woman", "wonder", "wood", "wool", "word", "work", "world", "worry", "worth",
  "wrap", "wreck", "wrestle", "wrist", "write", "wrong", "yard", "year", "yellow", "you", "young", "youth", "zebra", "zero", "zone", "zoo"
];

let currentLang = "en";
let mouseEntropySamples = [];
let mouseEventCount = 0;
const MIN_MOUSE_EVENTS = 500;

const I18N = {
  en: {
    subtitle: "Air-gapped cryptographic key generator powered by local hardware & physical entropy (Mouse/Touch chaos, Screen metrics, CPU timing jitter, and OS HW CSPRNG). Works 100% offline.",
    sourceLabel: "Select local entropy source:",
    generateBtn: "Harvest Local Entropy",
    mousePadLabel: "Move cursor or swipe inside the pad to collect physical entropy:",
    mouseEventsFmt: (cnt, min) => `${cnt} / ${min} events`,
    metaSourceLabel: "Active Sources",
    metaBytesLabel: "Entropy Pool Size",
    hashLabel: "256-Bit Key (SHA-256)",
    seedLabel: "BIP39 Seed Phrase (24 Words)",
    miniCopy: "Copy",
    miniCopied: "Copied!",
    printBtn: "🖨️ Print HEX & Addresses",
    hdSectionTitle: "HD Bitcoin Addresses (from BIP39 Seed Phrase — Depth 3)",
    thPath: "Derivation Path",
    thAddr: "Bitcoin Address",
    thWif: "Private Key (WIF)",
    rawSectionTitle: "Direct Mainnet P2PKH Keys (from Raw 256-Bit HEX)",
    thFormat: "Format",
    thRawAddr: "Bitcoin Address",
    thRawWif: "Private Key (WIF)",
    compLabel: "Compressed",
    uncompLabel: "Uncompressed",
    fetching: "⚙️ Harvesting physical & hardware entropy locally...",
    success: "✅ Offline entropy successfully harvested and whitened.",
    errPrefix: "❌ Error: ",
    errMouseNeedMore: (cnt, min) => `Please move your mouse/finger inside the pad first (${cnt}/${min} events collected).`,
    bytesFmt: (totalBytes, localBytes, count) => `${totalBytes} bytes (${localBytes} B sensors + 32 B CSPRNG + 32 B Jitter, ${count} samples)`,
    rawFmt: (sample) => `Sample raw sensor values: ${sample}...`
  },
  ru: {
    subtitle: "Автономный генератор криптографических ключей на основе локальной физической и аппаратной энтропии (хаос мыши/тачскрина, параметры экрана, джиттер CPU и HW CSPRNG ОС). Работает 100% без интернета.",
    sourceLabel: "Выберите локальный источник энтропии:",
    generateBtn: "Собрать локальную энтропию",
    mousePadLabel: "Поводите курсором или пальцем внутри области для сбора физического хаоса:",
    mouseEventsFmt: (cnt, min) => `${cnt} / ${min} событий`,
    metaSourceLabel: "Активные источники",
    metaBytesLabel: "Размер пула энтропии",
    hashLabel: "256-битный ключ (SHA-256)",
    seedLabel: "Seed-фраза BIP39 (24 слова)",
    miniCopy: "Копировать",
    miniCopied: "Готово!",
    printBtn: "🖨️ Печать HEX и адресов",
    hdSectionTitle: "HD Биткоин-адреса (из BIP39 Seed-фразы — Глубина 3)",
    thPath: "Путь деривации",
    thAddr: "Биткоин-адрес",
    thWif: "Приватный ключ (WIF)",
    rawSectionTitle: "Прямые Mainnet P2PKH ключи (из сырого 256-битного HEX)",
    thFormat: "Формат",
    thRawAddr: "Биткоин-адрес",
    thRawWif: "Приватный ключ (WIF)",
    compLabel: "Сжатый (Compressed)",
    uncompLabel: "Несжатый (Uncompressed)",
    fetching: "⚙️ Сбор локальной физической и аппаратной энтропии...",
    success: "✅ Автономная энтропия успешно собрана и отбелена.",
    errPrefix: "❌ Ошибка: ",
    errMouseNeedMore: (cnt, min) => `Сначала поводите мышью/пальцем по области сбора (${cnt}/${min} событий).`,
    bytesFmt: (totalBytes, localBytes, count) => `${totalBytes} байт (${localBytes} Б датчики + 32 Б CSPRNG + 32 Б Jitter, ${count} замеров)`,
    rawFmt: (sample) => `Фрагмент сырых замеров датчиков: ${sample}...`
  }
};

let isHarvesting = false;

function initEntropyPad() {
  const canvas = document.getElementById("entropyCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function recordPointer(clientX, clientY) {
    if (isHarvesting) return;

    const rect = canvas.getBoundingClientRect();
    const x = (clientX - rect.left) * (canvas.width / rect.width);
    const y = (clientY - rect.top) * (canvas.height / rect.height);
    const now = performance.now();

    mouseEntropySamples.push(x, y, now);
    if (mouseEntropySamples.length > 3000) {
      mouseEntropySamples.splice(0, 3);
    }
    mouseEventCount++;

    ctx.fillStyle = "rgba(245, 197, 66, 0.75)";
    ctx.beginPath();
    ctx.arc(x, y, 2.2, 0, Math.PI * 2);
    ctx.fill();

    updateMouseCounterUI();

    // Автоматически скрываем окно мыши и запускаем генерацию при 100 событиях
    if (mouseEventCount >= MIN_MOUSE_EVENTS) {
      document.getElementById("mousePadBox").style.display = "none";
      harvestEntropy();
    }
  }

  canvas.addEventListener("mousemove", (e) => recordPointer(e.clientX, e.clientY));
  canvas.addEventListener("touchmove", (e) => {
    if (e.touches && e.touches.length > 0) {
      const touch = e.touches.item(0);
      recordPointer(touch.clientX, touch.clientY);
    }
  }, { passive: true });
}
function updateMouseCounterUI() {
  const t = I18N[currentLang];
  const counterEl = document.getElementById("mouseCounter");
  if (!counterEl) return;
  counterEl.textContent = t.mouseEventsFmt(mouseEventCount, MIN_MOUSE_EVENTS);
  if (mouseEventCount >= MIN_MOUSE_EVENTS) {
    counterEl.classList.add("ready");
  } else {
    counterEl.classList.remove("ready");
  }
}

function handleSourceChange() {
  const selected = document.getElementById("sourceSelect").value;
  const padBox = document.getElementById("mousePadBox");
  padBox.style.display = (selected === "all" || selected === "mouse") ? "block" : "none";
}

function resetEntropyPad() {
  mouseEntropySamples = [];
  mouseEventCount = 0;
  const canvas = document.getElementById("entropyCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  updateMouseCounterUI();
}

window.addEventListener("DOMContentLoaded", () => {
  initEntropyPad();
  handleSourceChange();
});

function toggleLanguage() {
  currentLang = currentLang === "en" ? "ru" : "en";
  document.documentElement.lang = currentLang;
  document.getElementById("langToggle").textContent = currentLang === "en" ? "RU" : "EN";

  const t = I18N[currentLang];
  document.getElementById("subtitle").textContent = t.subtitle;
  document.getElementById("sourceLabel").textContent = t.sourceLabel;
  document.getElementById("generateBtn").textContent = t.generateBtn;
  document.getElementById("mousePadLabel").textContent = t.mousePadLabel;
  updateMouseCounterUI();

  document.getElementById("metaSourceLabel").textContent = t.metaSourceLabel;
  document.getElementById("metaBytesLabel").textContent = t.metaBytesLabel;
  document.getElementById("hashLabel").textContent = t.hashLabel;
  document.getElementById("seedLabel").textContent = t.seedLabel;
  document.getElementById("printBtn").textContent = t.printBtn;

  document.getElementById("hdSectionTitle").textContent = t.hdSectionTitle;
  document.getElementById("thPath").textContent = t.thPath;
  document.getElementById("thAddr").textContent = t.thAddr;
  document.getElementById("thWif").textContent = t.thWif;

  document.getElementById("rawSectionTitle").textContent = t.rawSectionTitle;
  document.getElementById("thFormat").textContent = t.thFormat;
  document.getElementById("thRawAddr").textContent = t.thAddr;
  document.getElementById("thRawWif").textContent = t.thWif;
  document.getElementById("compFormatLabel").textContent = t.compLabel;
  document.getElementById("uncompFormatLabel").textContent = t.uncompLabel;

  document.querySelectorAll(".btn-copy-mini").forEach(btn => {
    btn.textContent = t.miniCopy;
  });

  const options = document.querySelectorAll("#sourceSelect option");
  options.forEach(opt => {
    opt.textContent = opt.getAttribute(`data-${currentLang}`);
  });
}

function extractLSBBytes(numbers) {
  const buffer = new ArrayBuffer(numbers.length * 8);
  const floatView = new Float64Array(buffer);
  const byteView = new Uint8Array(buffer);

  for (let i = 0; i < numbers.length; i++) {
    floatView[i] = numbers[i];
  }

  const lsbArray = new Uint8Array(numbers.length * 2);
  for (let i = 0; i < numbers.length; i++) {
    lsbArray[i * 2] = byteView[i * 8];
    lsbArray[i * 2 + 1] = byteView[i * 8 + 1];
  }
  return lsbArray;
}

function collectScreenAndEnvNumbers() {
  return [
    window.screen.width,
    window.screen.height,
    window.screen.availWidth,
    window.screen.availHeight,
    window.screen.colorDepth,
    window.screen.pixelDepth,
    window.devicePixelRatio || 1,
    window.innerWidth,
    window.innerHeight,
    window.screenX || 0,
    window.screenY || 0,
    navigator.hardwareConcurrency || 1,
    navigator.deviceMemory || 1,
    new Date().getTimezoneOffset(),
    performance.now()
  ];
}

function collectCpuJitterNumbers() {
  const jitterSamples = [];
  for (let i = 0; i < 16; i++) {
    const t0 = performance.now();
    let acc = 0;
    for (let j = 0; j < 128; j++) {
      acc += Math.sqrt(i * 128 + j + 1) * Math.sin(j + 1);
    }
    const t1 = performance.now();
    jitterSamples.push(t1, (t1 - t0) + acc * 1e-12);
  }
  return jitterSamples;
}

async function sha256Bytes(uint8Array) {
  const hashBuffer = await crypto.subtle.digest("SHA-256", uint8Array);
  return new Uint8Array(hashBuffer);
}

async function sha256Hex(uint8Array) {
  const bytes = await sha256Bytes(uint8Array);
  return bytesToHex(bytes);
}

function bytesToHex(bytes) {
  return Array.from(bytes).map(b => b.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.substr(i * 2, 2), 16);
  }
  return bytes;
}

async function entropyHexToBip39(hexStr) {
  if (typeof hexStr !== "string" || !/^[0-9a-fA-F]{64}$/.test(hexStr)) {
    throw new Error("Invalid HEX string: expected 64 hex characters.");
  }
  const entropyBytes = hexToBytes(hexStr);
  const hashBytes = await sha256Bytes(entropyBytes);
  const checksumByte = hashBytes.at(0);

  let bitString = "";
  for (let i = 0; i < entropyBytes.length; i++) {
    bitString += entropyBytes[i].toString(2).padStart(8, "0");
  }
  bitString += checksumByte.toString(2).padStart(8, "0");

  const words = [];
  for (let i = 0; i < 24; i++) {
    const chunk = bitString.slice(i * 11, (i + 1) * 11);
    const index = parseInt(chunk, 2);
    words.push(BIP39_WORDLIST[index]);
  }
  return words.join(" ");
}
function ripemd160(msgBytes) {
  const zl = [
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
    7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8,
    3, 10, 14, 4, 9, 15, 8, 1, 2, 7, 0, 6, 13, 11, 5, 12,
    1, 9, 11, 10, 0, 8, 12, 4, 13, 3, 7, 15, 14, 5, 6, 2,
    4, 0, 5, 9, 7, 12, 2, 10, 14, 1, 3, 8, 11, 6, 15, 13
  ];
  const zr = [
    5, 14, 7, 0, 9, 2, 11, 4, 13, 6, 15, 8, 1, 10, 3, 12,
    6, 11, 3, 7, 0, 13, 5, 10, 14, 15, 8, 12, 4, 9, 1, 2,
    15, 5, 1, 3, 7, 14, 6, 9, 11, 8, 12, 2, 10, 0, 4, 13,
    8, 6, 4, 1, 3, 11, 15, 0, 5, 12, 2, 13, 9, 7, 10, 14,
    12, 15, 10, 4, 1, 5, 8, 7, 6, 2, 13, 14, 0, 3, 9, 11
  ];
  const sl = [
    11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8,
    7, 6, 8, 13, 11, 9, 7, 15, 7, 12, 15, 9, 11, 7, 13, 12,
    11, 13, 6, 7, 14, 9, 13, 15, 14, 8, 13, 6, 5, 12, 7, 5,
    11, 12, 14, 15, 14, 15, 9, 8, 9, 14, 5, 6, 8, 6, 5, 12,
    9, 15, 5, 11, 6, 8, 13, 12, 5, 12, 13, 14, 11, 8, 5, 6
  ];
  const sr = [
    8, 9, 9, 11, 13, 15, 15, 5, 7, 7, 8, 11, 14, 14, 12, 6,
    9, 13, 15, 7, 12, 8, 9, 11, 7, 7, 12, 7, 6, 15, 13, 11,
    9, 7, 15, 11, 8, 6, 6, 14, 12, 13, 5, 14, 13, 13, 7, 5,
    15, 5, 8, 11, 14, 14, 6, 14, 6, 9, 12, 9, 12, 5, 15, 8,
    8, 5, 12, 9, 12, 5, 14, 6, 8, 13, 6, 5, 15, 13, 11, 11
  ];
  const hl = [0x00000000, 0x5a827999, 0x6ed9eba1, 0x8f1bbcdc, 0xa953fd4e];
  const hr = [0x50a28be6, 0x5c4dd124, 0x6d703ef3, 0x7a6d76e9, 0x00000000];

  const len = msgBytes.length;
  const bitLen = len * 8;
  const padLen = ((len + 8) >> 6) * 64 + 64;
  const buf = new Uint8Array(padLen);
  buf.set(msgBytes);
  buf[len] = 0x80;
  const view = new DataView(buf.buffer);
  view.setUint32(padLen - 8, bitLen >>> 0, true);
  view.setUint32(padLen - 4, Math.floor(bitLen / 0x100000000) >>> 0, true);

  let h0 = 0x67452301, h1 = 0xefcdab89, h2 = 0x98badcfe, h3 = 0x10325476, h4 = 0xc3d2e1f0;
  const rotl = (x, n) => ((x << n) | (x >>> (32 - n))) >>> 0;
  const f = (j, x, y, z) => {
    if (j < 16) return (x ^ y ^ z) >>> 0;
    if (j < 32) return ((x & y) | (~x & z)) >>> 0;
    if (j < 48) return ((x | ~y) ^ z) >>> 0;
    if (j < 64) return ((x & z) | (y & ~z)) >>> 0;
    return (x ^ (y | ~z)) >>> 0;
  };

  for (let i = 0; i < padLen; i += 64) {
    const x = new Uint32Array(16);
    for (let j = 0; j < 16; j++) x[j] = view.getUint32(i + j * 4, true);

    let al = h0, bl = h1, cl = h2, dl = h3, el = h4;
    let ar = h0, br = h1, cr = h2, dr = h3, er = h4;

    for (let j = 0; j < 80; j++) {
      const rnd = (j / 16) | 0;
      let tl = (al + f(j, bl, cl, dl) + x[zl[j]] + hl[rnd]) >>> 0;
      tl = (rotl(tl, sl[j]) + el) >>> 0;
      al = el; el = dl; dl = rotl(cl, 10); cl = bl; bl = tl;

      let tr = (ar + f(79 - j, br, cr, dr) + x[zr[j]] + hr[rnd]) >>> 0;
      tr = (rotl(tr, sr[j]) + er) >>> 0;
      ar = er; er = dr; dr = rotl(cr, 10); cr = br; br = tr;
    }

    const t = (h1 + cl + dr) >>> 0;
    h1 = (h2 + dl + er) >>> 0;
    h2 = (h3 + el + ar) >>> 0;
    h3 = (h4 + al + br) >>> 0;
    h4 = (h0 + bl + cr) >>> 0;
    h0 = t;
  }

  const out = new Uint8Array(20);
  const outView = new DataView(out.buffer);
  outView.setUint32(0, h0, true);
  outView.setUint32(4, h1, true);
  outView.setUint32(8, h2, true);
  outView.setUint32(12, h3, true);
  outView.setUint32(16, h4, true);
  return out;
}

const SECP_P = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2Fn;
const SECP_N = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141n;
const SECP_GX = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798n;
const SECP_GY = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8n;

function mod(a, m = SECP_P) {
  const res = a % m;
  return res >= 0n ? res : res + m;
}

function modInv(a, m = SECP_P) {
  let t = 0n, newT = 1n;
  let r = m, newR = mod(a, m);
  while (newR !== 0n) {
    const q = r / newR;
    [t, newT] = [newT, t - q * newT];
    [r, newR] = [newR, r - q * newR];
  }
  return mod(t, m);
}

function pointAdd(p1, p2) {
  if (!p1) return p2;
  if (!p2) return p1;
  const [x1, y1] = p1;
  const [x2, y2] = p2;
  if (x1 === x2 && y1 !== y2) return null;
  let lam;
  if (x1 === x2 && y1 === y2) {
    lam = mod(3n * x1 * x1 * modInv(2n * y1));
  } else {
    lam = mod((y2 - y1) * modInv(x2 - x1));
  }
  const x3 = mod(lam * lam - x1 - x2);
  const y3 = mod(lam * (x1 - x3) - y1);
  return [x3, y3];
}

function scalarMult(k) {
  let res = null;
  let addend = [SECP_GX, SECP_GY];
  let n = k;
  while (n > 0n) {
    if (n & 1n) res = pointAdd(res, addend);
    addend = pointAdd(addend, addend);
    n >>= 1n;
  }
  return res;
}
const B58_ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function base58Encode(bytes) {
  let num = 0n;
  for (const b of bytes) {
    num = num * 256n + BigInt(b);
  }
  let str = "";
  while (num > 0n) {
    const rem = Number(num % 58n);
    str = B58_ALPHABET[rem] + str;
    num /= 58n;
  }
  for (const b of bytes) {
    if (b === 0) str = "1" + str;
    else break;
  }
  return str;
}

async function base58Check(payloadBytes) {
  const h1 = await sha256Bytes(payloadBytes);
  const h2 = await sha256Bytes(h1);
  const full = new Uint8Array(payloadBytes.length + 4);
  full.set(payloadBytes, 0);
  full.set(h2.slice(0, 4), payloadBytes.length);
  return base58Encode(full);
}

async function hash160(pubKeyBytes) {
  const sha = await sha256Bytes(pubKeyBytes);
  return ripemd160(sha);
}

async function deriveBitcoinKeys(privHex) {
  let privBig = BigInt("0x" + privHex);
  if (privBig === 0n || privBig >= SECP_N) {
    privBig = mod(privBig, SECP_N - 1n) + 1n;
  }
  const cleanPrivHex = privBig.toString(16).padStart(64, "0");
  const privBytes = hexToBytes(cleanPrivHex);

  const [px, py] = scalarMult(privBig);
  const xHex = px.toString(16).padStart(64, "0");
  const yHex = py.toString(16).padStart(64, "0");

  const prefix = (py & 1n) === 0n ? "02" : "03";
  const compPubHex = prefix + xHex;
  const compPubBytes = hexToBytes(compPubHex);

  const uncompPubHex = "04" + xHex + yHex;
  const uncompPubBytes = hexToBytes(uncompPubHex);

  const compH160 = await hash160(compPubBytes);
  const compPayload = new Uint8Array(21);
  compPayload.set([0x00], 0);
  compPayload.set(compH160, 1);
  const compAddr = await base58Check(compPayload);

  const uncompH160 = await hash160(uncompPubBytes);
  const uncompPayload = new Uint8Array(21);
  uncompPayload.set([0x00], 0);
  uncompPayload.set(uncompH160, 1);
  const uncompAddr = await base58Check(uncompPayload);

  const wifCompPayload = new Uint8Array(34);
  wifCompPayload.set([0x80], 0);
  wifCompPayload.set(privBytes, 1);
  wifCompPayload.set([0x01], 33);
  const wifComp = await base58Check(wifCompPayload);

  const wifUncompPayload = new Uint8Array(33);
  wifUncompPayload.set([0x80], 0);
  wifUncompPayload.set(privBytes, 1);
  const wifUncomp = await base58Check(wifUncompPayload);

  document.getElementById("compAddrVal").textContent = compAddr;
  document.getElementById("compWifVal").textContent = wifComp;

  document.getElementById("uncompAddrVal").textContent = uncompAddr;
  document.getElementById("uncompWifVal").textContent = wifUncomp;
}

const BECH32_CHARSET = "qpzry9x8gf2tvdw0s3jn54khce6mua7l";

function bech32Polymod(values) {
  const GEN = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3];
  let chk = 1;
  for (const v of values) {
    const b = chk >> 25;
    chk = ((chk & 0x1ffffff) << 5) ^ v;
    for (let i = 0; i < 5; i++) {
      if ((b >> i) & 1) chk ^= GEN[i];
    }
  }
  return chk;
}

function encodeBech32(hrp, witnessVersion, dataBytes) {
  let acc = 0, bits = 0;
  const words = [witnessVersion];
  for (const b of dataBytes) {
    acc = (acc << 8) | b;
    bits += 8;
    while (bits >= 5) {
      bits -= 5;
      words.push((acc >> bits) & 31);
    }
  }
  if (bits > 0) words.push((acc << (5 - bits)) & 31);

  const hrpExpand = [...hrp].map(c => c.charCodeAt(0) >> 5)
    .concat(new Array(1).fill(0), [...hrp].map(c => c.charCodeAt(0) & 31));
  const polymod = bech32Polymod(hrpExpand.concat(words, new Array(6).fill(0))) ^ 1;
  const checksum = [];
  for (let i = 0; i < 6; i++) {
    checksum.push((polymod >> (5 * (5 - i))) & 31);
  }
  return hrp + "1" + words.concat(checksum).map(d => BECH32_CHARSET[d]).join("");
}

async function hmacSha512(keyBytes, dataBytes) {
  const cryptoKey = await crypto.subtle.importKey(
    "raw", keyBytes, { name: "HMAC", hash: "SHA-512" }, false, ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", cryptoKey, dataBytes);
  return new Uint8Array(sig);
}

async function mnemonicToSeed(mnemonic, passphrase = "") {
  const enc = new TextEncoder();
  const mNorm = enc.encode(mnemonic.normalize("NFKD"));
  const sNorm = enc.encode(("mnemonic" + passphrase).normalize("NFKD"));
  const baseKey = await crypto.subtle.importKey("raw", mNorm, "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: sNorm, iterations: 2048, hash: "SHA-512" },
    baseKey,
    512
  );
  return new Uint8Array(bits);
}

function getCompressedPubBytes(privBytes) {
  const privBig = BigInt("0x" + bytesToHex(privBytes));
  const [px, py] = scalarMult(privBig);
  const prefix = (py & 1n) === 0n ? "02" : "03";
  return hexToBytes(prefix + px.toString(16).padStart(64, "0"));
}

async function privBytesToWifCompressed(privBytes) {
  const payload = new Uint8Array(34);
  payload.set([0x80], 0);
  payload.set(privBytes, 1);
  payload.set([0x01], 33);
  return await base58Check(payload);
}

async function deriveBip32Path(seedBytes, path) {
  const enc = new TextEncoder();
  let I = await hmacSha512(enc.encode("Bitcoin seed"), seedBytes);
  let priv = I.slice(0, 32);
  let chain = I.slice(32, 64);

  const segments = path.replace(/^m\//, "").split("/");
  for (const seg of segments) {
    const hardened = seg.endsWith("'") || seg.endsWith("h");
    const idx = parseInt(seg, 10) + (hardened ? 0x80000000 : 0);

    const data = new Uint8Array(37);
    if (hardened) {
      data.set([0x00], 0);
      data.set(priv, 1);
    } else {
      data.set(getCompressedPubBytes(priv), 0);
    }
    new DataView(data.buffer).setUint32(33, idx >>> 0, false);

    I = await hmacSha512(chain, data);
    const ilBig = BigInt("0x" + bytesToHex(I.slice(0, 32)));
    const kParBig = BigInt("0x" + bytesToHex(priv));
    const childBig = mod(ilBig + kParBig, SECP_N);

    priv = hexToBytes(childBig.toString(16).padStart(64, "0"));
    chain = I.slice(32, 64);
  }
  return priv;
}
async function deriveHdAddressesFromMnemonic(mnemonic, depth = 3) {
  const seed = await mnemonicToSeed(mnemonic);
  const t = I18N[currentLang];

  const group44 = { standard: "BIP44", header: "BIP44 — Legacy P2PKH (m/44'/0'/0'/0/0..2)", items: [] };
  const group49 = { standard: "BIP49", header: "BIP49 — Nested SegWit P2SH-P2WPKH (m/49'/0'/0'/0/0..2)", items: [] };
  const group84 = { standard: "BIP84", header: "BIP84 — Native SegWit Bech32 (m/84'/0'/0'/0/0..2)", items: [] };

  for (let i = 0; i < depth; i++) {
    const path44 = `m/44'/0'/0'/0/${i}`;
    const priv44 = await deriveBip32Path(seed, path44);
    const pub44 = getCompressedPubBytes(priv44);
    const h160_44 = await hash160(pub44);
    const payload44 = new Uint8Array(21);
    payload44.set([0x00], 0);
    payload44.set(h160_44, 1);
    group44.items.push({
      path: path44,
      address: await base58Check(payload44),
      wif: await privBytesToWifCompressed(priv44)
    });

    const path49 = `m/49'/0'/0'/0/${i}`;
    const priv49 = await deriveBip32Path(seed, path49);
    const pub49 = getCompressedPubBytes(priv49);
    const pubHash49 = await hash160(pub49);
    const redeemScript = new Uint8Array(22);
    redeemScript.set([0x00, 0x14], 0);
    redeemScript.set(pubHash49, 2);
    const scriptHash49 = await hash160(redeemScript);
    const payload49 = new Uint8Array(21);
    payload49.set([0x05], 0);
    payload49.set(scriptHash49, 1);
    group49.items.push({
      path: path49,
      address: await base58Check(payload49),
      wif: await privBytesToWifCompressed(priv49)
    });

    const path84 = `m/84'/0'/0'/0/${i}`;
    const priv84 = await deriveBip32Path(seed, path84);
    const pub84 = getCompressedPubBytes(priv84);
    const h160_84 = await hash160(pub84);
    group84.items.push({
      path: path84,
      address: encodeBech32("bc", 0, h160_84),
      wif: await privBytesToWifCompressed(priv84)
    });
  }

  const groups = [group44, group49, group84];
  let htmlRows = "";
  let rowIndex = 0;

  for (const group of groups) {
    htmlRows += `
      <tr class="group-header-row">
        <td colspan="4">${group.header}</td>
      </tr>
    `;

    for (const item of group.items) {
      const addrId = `hdAddr_${rowIndex}`;
      const wifId = `hdWif_${rowIndex}`;
      const btnAddrId = `btn_${addrId}`;
      const btnWifId = `btn_${wifId}`;

      htmlRows += `
        <tr>
          <td><span class="std-badge">${group.standard}</span></td>
          <td><span class="path-code">${item.path}</span></td>
          <td>
            <div class="cell-flex">
              <span id="${addrId}" class="mono-val addr-highlight">${item.address}</span>
              <button id="${btnAddrId}" class="btn-copy-mini" onclick="copyText('${addrId}', '${btnAddrId}')">${t.miniCopy}</button>
            </div>
          </td>
          <td>
            <div class="cell-flex">
              <span id="${wifId}" class="mono-val wif-highlight">${item.wif}</span>
              <button id="${btnWifId}" class="btn-copy-mini" onclick="copyText('${wifId}', '${btnWifId}')">${t.miniCopy}</button>
            </div>
          </td>
        </tr>
      `;
      rowIndex++;
    }
  }

  document.getElementById("hdTableBody").innerHTML = htmlRows;
}

async function harvestEntropy() {
  if (isHarvesting) return;
  isHarvesting = true;
  const t = I18N[currentLang];
  const btn = document.getElementById("generateBtn");
  const log = document.getElementById("statusLog");
  const resultBox = document.getElementById("resultBox");
  const selected = document.getElementById("sourceSelect").value;

  btn.disabled = true;
  resultBox.style.display = "none";
  log.textContent = t.fetching;

  try {
    let sensorNumbers = [];
    const activeNames = [];

    if (selected === "all" || selected === "mouse") {
      if (mouseEventCount < MIN_MOUSE_EVENTS) {
        const padBox = document.getElementById("mousePadBox");
        padBox.style.display = "block";
        updateMouseCounterUI();
        log.textContent = "🖱️ " + t.mousePadLabel;
        return;
      }
      sensorNumbers = sensorNumbers.concat(mouseEntropySamples);
      activeNames.push("Mouse/Touch Chaos");
    }

    if (selected === "all" || selected === "screen") {
      sensorNumbers = sensorNumbers.concat(collectScreenAndEnvNumbers());
      activeNames.push("Screen & Env Metrics");
    }

    const jitterNumbers = collectCpuJitterNumbers();
    const jitterBytes = extractLSBBytes(jitterNumbers);
    if (selected === "all" || selected === "jitter") {
      activeNames.push("CPU Timing Jitter");
    }

    const hardwareSeed = new Uint8Array(32);
    crypto.getRandomValues(hardwareSeed);
    if (selected === "all" || selected === "csprng") {
      activeNames.push("OS HW CSPRNG");
    }

    const sensorBytes = extractLSBBytes(sensorNumbers);

    const combinedPool = new Uint8Array(sensorBytes.length + hardwareSeed.length + jitterBytes.length);
    combinedPool.set(sensorBytes, 0);
    combinedPool.set(hardwareSeed, sensorBytes.length);
    combinedPool.set(jitterBytes, sensorBytes.length + hardwareSeed.length);

    const finalHash = await sha256Hex(combinedPool);

    const previewNums = sensorNumbers.length > 0 ? sensorNumbers : jitterNumbers;
    document.getElementById("metaSource").textContent = activeNames.join(" + ");
    document.getElementById("metaBytes").textContent = t.bytesFmt(
      combinedPool.length,
      sensorBytes.length,
      sensorNumbers.length
    );
    document.getElementById("hashOutput").textContent = finalHash;
    document.getElementById("rawPreview").textContent = t.rawFmt(
      previewNums.slice(0, 12).map(n => Number(n.toFixed(4))).join(", ")
    );

    const mnemonicPhrase = await entropyHexToBip39(finalHash);
    document.getElementById("seedVal").textContent = mnemonicPhrase;

    await deriveHdAddressesFromMnemonic(mnemonicPhrase, 3);
    await deriveBitcoinKeys(finalHash);

    resetEntropyPad();

    log.textContent = t.success;
    resultBox.style.display = "block";
  } catch (err) {
    log.textContent = t.errPrefix + err.message;
  } finally {
    btn.disabled = false;
    isHarvesting = false;
  }
}

function copyText(elementId, btnId) {
  const t = I18N[currentLang];
  const text = document.getElementById(elementId).textContent;
  const copyBtn = document.getElementById(btnId);

  navigator.clipboard.writeText(text);
  copyBtn.textContent = t.miniCopied;
  setTimeout(() => {
    copyBtn.textContent = t.miniCopy;
  }, 2000);
}

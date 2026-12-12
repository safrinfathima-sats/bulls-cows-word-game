/**
 * Bulls and Cows 4-letter English Isograms
 * (Words with 4 distinct, non-repeated letters)
 */

export const SECRET_WORDS: string[] = [
  'ARCH', 'ARMY', 'AUNT', 'BAKE', 'BALD', 'BAND', 'BANK', 'BARK', 'BARN', 'BASE',
  'BATH', 'BEAK', 'BEAM', 'BEAN', 'BEAR', 'BEAT', 'BELT', 'BEND', 'BEST', 'BIKE',
  'BIRD', 'BITE', 'BLOW', 'BLUE', 'BOAT', 'BOIL', 'BOLD', 'BOLT', 'BONE', 'BOWL',
  'BURN', 'BUSH', 'BUSY', 'CAGE', 'CAKE', 'CALM', 'CAMP', 'CARD', 'CARE', 'CART',
  'CASE', 'CASH', 'CAST', 'CAVE', 'CHAT', 'CHEF', 'CHIN', 'CHIP', 'CITY', 'CLAP',
  'CLAW', 'CLAY', 'CLIP', 'CLUB', 'CLUE', 'COAL', 'COAT', 'CODE', 'COIN', 'COLD',
  'COME', 'CONE', 'CORN', 'COST', 'COZY', 'CRAB', 'CREW', 'CROP', 'CROW', 'CUBE',
  'CURE', 'CURL', 'CUTE', 'DAMP', 'DARE', 'DARK', 'DART', 'DATE', 'DAWN', 'DEAL',
  'DEAR', 'DECK', 'DESK', 'DIAL', 'DICE', 'DIET', 'DIRT', 'DISH', 'DISK', 'DIVE',
  'DOCK', 'DONE', 'DOVE', 'DOWN', 'DRAW', 'DROP', 'DRUM', 'DUCK', 'DUST', 'DUTY',
  'EACH', 'EARN', 'EASY', 'EAST', 'ECHO', 'EDIT', 'EPIC', 'EXAM', 'EXIT', 'FACE',
  'FACT', 'FAIL', 'FAIR', 'FAKE', 'FAME', 'FARM', 'FAST', 'FATE', 'FEAR', 'FILE',
  'FILM', 'FIND', 'FINE', 'FIRE', 'FIRM', 'FISH', 'FIST', 'FIVE', 'FLAG', 'FLAT',
  'FLOW', 'FOAM', 'FOLD', 'FOLK', 'FOND', 'FORK', 'FORM', 'FORT', 'FOUR', 'FROG',
  'FROM', 'FUEL', 'GAME', 'GATE', 'GEAR', 'GIFT', 'GIRL', 'GIVE', 'GLAD', 'GLOW',
  'GLUE', 'GOAL', 'GOAT', 'GOLD', 'GOLF', 'GONE', 'GOWN', 'GRAB', 'GRAY', 'GRID',
  'GRIN', 'GRIP', 'GROW', 'HAIR', 'HALF', 'HAND', 'HANG', 'HARD', 'HARM', 'HATE',
  'HAVE', 'HAWK', 'HEAD', 'HEAL', 'HEAR', 'HEAT', 'HELP', 'HERB', 'HERO', 'HIDE',
  'HIKE', 'HINT', 'HOLD', 'HOLE', 'HOME', 'HOPE', 'HORN', 'HOST', 'HOUR', 'HUGE',
  'HUNT', 'HURT', 'ICON', 'IDEA', 'IRON', 'ITEM', 'JAIL', 'JOIN', 'JOKE', 'JUMP',
  'JUNE', 'JURY', 'JUST', 'KEPT', 'KIND', 'KING', 'KITE', 'KNIT', 'KNOB', 'KNOT',
  'KNOW', 'LACE', 'LADY', 'LAKE', 'LAMB', 'LAMP', 'LAND', 'LANE', 'LAST', 'LATE',
  'LAZY', 'LEAD', 'LEAF', 'LEAK', 'LEAN', 'LEAP', 'LEFT', 'LEND', 'LENS', 'LIFE',
  'LIFT', 'LIKE', 'LIME', 'LINE', 'LION', 'LIST', 'LIVE', 'LOAD', 'LOAF', 'LOAN',
  'LOCK', 'LONG', 'LOSE', 'LOST', 'LOUD', 'LOVE', 'LUCK', 'LUNG', 'MADE', 'MAIL',
  'MAIN', 'MAKE', 'MANY', 'MARK', 'MASK', 'MATE', 'MAZE', 'MEAL', 'MEAN', 'MEAT',
  'MELT', 'MEND', 'MILD', 'MILK', 'MIND', 'MINE', 'MINT', 'MIST', 'MODE', 'MOLD',
  'MOST', 'MOTH', 'MOVE', 'MULE', 'MUST', 'NAIL', 'NAME', 'NAVY', 'NEAR', 'NEAT',
  'NECK', 'NEST', 'NEWS', 'NEXT', 'NICE', 'NODE', 'NOSE', 'NOTE', 'OKAY', 'ONCE',
  'ONLY', 'OPEN', 'OVAL', 'OVEN', 'OVER', 'PACK', 'PAGE', 'PAID', 'PAIN', 'PAIR',
  'PALE', 'PALM', 'PARK', 'PART', 'PAST', 'PATH', 'PEAK', 'PEAR', 'PICK', 'PILE',
  'PINE', 'PINK', 'PLAN', 'PLAY', 'PLOT', 'PLUG', 'PLUM', 'POEM', 'POET', 'POLE',
  'POND', 'PONY', 'PORT', 'POST', 'POUR', 'PRAY', 'PURE', 'PUSH', 'QUIZ', 'RACE',
  'RACK', 'RAIL', 'RAIN', 'RAKE', 'RANK', 'RATE', 'READ', 'REAL', 'RENT', 'REST',
  'RICE', 'RICH', 'RIDE', 'RING', 'RIPE', 'RISE', 'RISK', 'ROAD', 'ROCK', 'RODE',
  'ROLE', 'ROPE', 'ROSE', 'RUBY', 'RULE', 'RUSH', 'RUST', 'SAFE', 'SAIL', 'SALT',
  'SAME', 'SAND', 'SAVE', 'SCAN', 'SCAR', 'SEAT', 'SELF', 'SEND', 'SHED', 'SHIP',
  'SHOE', 'SHOP', 'SHOT', 'SHOW', 'SHUT', 'SICK', 'SIDE', 'SIGN', 'SILK', 'SING',
  'SINK', 'SITE', 'SIZE', 'SKIN', 'SKIP', 'SLAM', 'SLAP', 'SLID', 'SLIM', 'SLIP',
  'SLOW', 'SNAP', 'SNOW', 'SOAP', 'SOAR', 'SOCK', 'SOFA', 'SOFT', 'SOIL', 'SOLD',
  'SOME', 'SONG', 'SORT', 'SOUP', 'SOUR', 'SPIN', 'SPOT', 'STAR', 'STAY', 'STEM',
  'STEP', 'STEW', 'STIR', 'STOP', 'SUIT', 'SURE', 'SURF', 'SWAN', 'SWAP', 'SWIM',
  'TAIL', 'TAKE', 'TALE', 'TALK', 'TANK', 'TAPE', 'TASK', 'TEAM', 'TEAR', 'TERM',
  'THIN', 'THIS', 'TIDE', 'TIDY', 'TILE', 'TIME', 'TINY', 'TOAD', 'TOLD', 'TONE',
  'TORN', 'TOUR', 'TOWN', 'TRAP', 'TRAY', 'TRIP', 'TRUE', 'TUBE', 'TUNE', 'TURN',
  'TWIG', 'TWIN', 'TYPE', 'UGLY', 'UNIT', 'UPON', 'USED', 'USER', 'VASE', 'VAST',
  'VERY', 'VEST', 'VIEW', 'VINE', 'VOTE', 'WAIT', 'WAKE', 'WALK', 'WANT', 'WARD',
  'WARM', 'WARN', 'WASH', 'WASP', 'WAVE', 'WEAK', 'WEAR', 'WEST', 'WHAT', 'WHEN',
  'WIDE', 'WIFE', 'WILD', 'WIND', 'WINE', 'WING', 'WIPE', 'WIRE', 'WISE', 'WISH',
  'WITH', 'WOLF', 'WORD', 'WORK', 'WORM', 'WRAP', 'YARD', 'YARN', 'YEAR', 'YOGA',
  'ZERO', 'ZINC', 'ZONE'
];

// Additional common valid 4-letter English words with no repeated letters
const ADDITIONAL_VALID_ISOGRAMS: string[] = [
  'ABLE', 'ACID', 'ACRE', 'AGED', 'AIMS', 'AIRS', 'AIRY', 'ALSO', 'ARTS', 'ATOM',
  'AUTO', 'BACK', 'BAGS', 'BAIL', 'BAIT', 'BANG', 'BARE', 'BARS', 'BATS', 'BEAD',
  'BEDS', 'BEGS', 'BENT', 'BETS', 'BIDS', 'BINS', 'BITS', 'BODY', 'BOND', 'BOYS',
  'BRAG', 'BREW', 'BUCK', 'BUDS', 'BUGS', 'BULK', 'BUMP', 'BUNS', 'BURY', 'BUST',
  'CABS', 'CAFE', 'CANS', 'CAPE', 'CAPS', 'CARS', 'CATS', 'CENT', 'CHEW', 'CHOP',
  'COIL', 'COLA', 'COPY', 'CORD', 'CORE', 'COWS', 'CUPS', 'CUTS', 'DAYS', 'DEBT',
  'DEMO', 'DOES', 'DOGS', 'DOTS', 'DRAG', 'DREW', 'DRIP', 'DRUG', 'DUAL', 'DUMP',
  'EARS', 'EATS', 'ENDS', 'FADE', 'FANS', 'FARE', 'FATS', 'FELT', 'FIGS', 'FINS',
  'FITS', 'FLAP', 'FLEW', 'FLEX', 'FLIP', 'FLOP', 'FOGS', 'FONT', 'FORD', 'FUND',
  'FURS', 'FURY', 'FUSE', 'GAIN', 'GAPS', 'GAVE', 'GAZE', 'GERM', 'GETS', 'GOES',
  'GRAD', 'GRAM', 'GREW', 'GREY', 'GUMS', 'GUNS', 'GUYS', 'GYMS', 'HACK', 'HAIL',
  'HATS', 'HELD', 'HENS', 'HERS', 'HIPS', 'HIRE', 'HITS', 'HOLY', 'HUGS', 'HUTS',
  'ICED', 'IDLE', 'INCH', 'INFO', 'INKS', 'INTO', 'JACK', 'JAMS', 'JARS', 'JAWS',
  'JEAN', 'JETS', 'JOBS', 'JOGS', 'JOYS', 'JUGS', 'KEYS', 'KIDS', 'KITS', 'KNEW',
  'LABS', 'LACK', 'LADS', 'LAWN', 'LAWS', 'LEGS', 'LENT', 'LICK', 'LIDS', 'LIES',
  'LINK', 'LIPS', 'LOGS', 'LOTS', 'MALE', 'MARS', 'MATH', 'MICE', 'MILE', 'MORE',
  'NAPS', 'NETS', 'NUTS', 'OATS', 'OILS', 'ONES', 'OURS', 'OWLS', 'OWNS', 'PACE',
  'PADS', 'PAIL', 'PANS', 'PATS', 'PAWS', 'PEAS', 'PENS', 'PETS', 'PIGS', 'PINS',
  'PODS', 'POTS', 'QUIT', 'RAGS', 'RAPS', 'RATS', 'RAYS', 'REDS', 'RIBS', 'RIDS',
  'RIMS', 'RODS', 'ROWS', 'RUDE', 'RUGS', 'RUNS', 'SAID', 'SALE', 'SEAL', 'SEAM',
  'SLED', 'SOAK', 'SORE', 'SUCH', 'TABS', 'TACO',
  'TAGS', 'TAPS', 'TAXI', 'TEAS', 'TENS', 'THAN', 'THEM', 'THEN', 'THEY', 'TIES',
  'TIPS', 'TIRE', 'TOES', 'TONS', 'TOPS', 'TORE', 'TOYS', 'TUBS', 'TUGS', 'TWOS',
  'VETS', 'WARS', 'WAYS', 'WEBS', 'WENT', 'WHOM', 'WIGS', 'WINS', 'WITS',
  'YELP', 'YOUR', 'ZIPS'
];

// All valid unique 4-letter words
export const ALL_VALID_WORDS_SET = new Set<string>([
  ...SECRET_WORDS,
  ...ADDITIONAL_VALID_ISOGRAMS
]);

/**
 * Checks if a string has exactly 4 characters and no duplicate letters.
 */
export function isFourLetterIsogram(word: string): { valid: boolean; reason?: string } {
  const clean = word.trim().toUpperCase();
  if (clean.length !== 4) {
    return { valid: false, reason: `Word must be exactly 4 letters (currently ${clean.length})` };
  }
  if (!/^[A-Z]{4}$/.test(clean)) {
    return { valid: false, reason: 'Word must contain letters only (A-Z)' };
  }
  const seen = new Set<string>();
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (seen.has(ch)) {
      return { valid: false, reason: `Duplicate letter '${ch}' not allowed! All 4 letters must be unique.` };
    }
    seen.add(ch);
  }
  return { valid: true };
}

/**
 * Validates word against dictionary (or allows any isogram if strict mode is disabled)
 */
export function validateGuess(
  guess: string,
  strictDictionary: boolean = true
): { valid: boolean; reason?: string } {
  const isogramCheck = isFourLetterIsogram(guess);
  if (!isogramCheck.valid) {
    return isogramCheck;
  }
  const upper = guess.toUpperCase();
  if (strictDictionary && !ALL_VALID_WORDS_SET.has(upper)) {
    return {
      valid: false,
      reason: `'${upper}' is not in the 4-letter dictionary. Try another 4-letter word.`
    };
  }
  return { valid: true };
}

/**
 * Calculate Bulls (exact letter in exact index) and Cows (letter present in word but different index).
 */
export function calculateBullsAndCows(
  guess: string,
  secret: string
): {
  bulls: number;
  cows: number;
  details: { letter: string; status: 'bull' | 'cow' | 'miss' }[];
} {
  const g = guess.toUpperCase();
  const s = secret.toUpperCase();

  let bulls = 0;
  let cows = 0;
  const details: { letter: string; status: 'bull' | 'cow' | 'miss' }[] = [];

  for (let i = 0; i < 4; i++) {
    const gChar = g[i];
    if (gChar === s[i]) {
      bulls++;
      details.push({ letter: gChar, status: 'bull' });
    } else if (s.includes(gChar)) {
      cows++;
      details.push({ letter: gChar, status: 'cow' });
    } else {
      details.push({ letter: gChar, status: 'miss' });
    }
  }

  return { bulls, cows, details };
}

/**
 * Pick a random secret 4-letter isogram
 */
export function getRandomSecretWord(): string {
  const pool = SECRET_WORDS.filter(w => isFourLetterIsogram(w).valid);
  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
}

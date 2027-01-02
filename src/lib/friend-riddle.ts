// A riddle with a friend's name hidden in it. Safe to import from the browser.
// The name lives only in the part of the link after "#", which browsers don't send
// to the server, so nothing typed here is stored or logged.

export const FRIEND_RIDDLE_PRICE_INR = 49;
export const FRIEND_RIDDLE_PRODUCT = "friend-riddle";
/** Starts the receipt, so this payment can't unlock the Handbook (see isOtherProductOrder). */
export const FRIEND_RIDDLE_RECEIPT = "fr_";
export const MAX_NAME = 12;
export const MAX_FROM = 24;
export const MAX_MESSAGE = 160;

/** In the first word, not in the second, and it's the only letter that is. */
const PAIRS: Record<string, [string, string][]> = {
  A: [["TEA", "TEE"], ["BOAT", "BOT"], ["COAST", "COST"]],
  B: [["TABLE", "TALE"], ["BRIDE", "RIDE"], ["BEAR", "EAR"]],
  C: [["CHAIR", "HAIR"], ["COLD", "OLD"], ["CARD", "DARK"]],
  D: [["GOLD", "GOAL"], ["DRAIN", "RAIN"], ["FRIEND", "FINER"]],
  E: [["PLANET", "PLANT"], ["SMILE", "SLIM"], ["STEP", "STOP"]],
  F: [["FLIGHT", "LIGHT"], ["FARM", "ARM"], ["LEAF", "SALE"]],
  G: [["GLOVE", "LOVE"], ["SONG", "SOON"], ["GRAIN", "RAIN"]],
  H: [["CHAT", "CAT"], ["SHELL", "SELL"], ["HEART", "TEAR"]],
  I: [["PAINT", "PANT"], ["TRAIN", "RANT"], ["HINT", "HUNT"]],
  J: [["JOKE", "WOKE"], ["JUMP", "BUMP"], ["JELLY", "YELL"]],
  K: [["MONKEY", "MONEY"], ["CAKE", "ACE"], ["KITE", "TIE"]],
  L: [["PLAY", "PAY"], ["FLAME", "FAME"], ["SALT", "SAT"]],
  M: [["MOON", "NOON"], ["DREAM", "READ"], ["SMART", "STAR"]],
  N: [["SNOW", "SLOW"], ["SNACK", "SACK"], ["HAND", "HAD"]],
  O: [["HOPE", "HEAP"], ["COAT", "CAT"], ["LOVE", "LIVE"]],
  P: [["PARTY", "TRAY"], ["PLATE", "LATE"], ["PEACH", "EACH"]],
  Q: [["QUILT", "GUILT"], ["QUIET", "SUITE"], ["QUEEN", "TUNE"]],
  R: [["BREAD", "BEAD"], ["CRAB", "CAB"], ["TREE", "TEE"]],
  S: [["SMILE", "MILE"], ["SPARK", "PARK"], ["STEAM", "TEAM"]],
  T: [["HEART", "HEAR"], ["TRAIN", "RAIN"], ["PLANT", "PLAN"]],
  U: [["CLOUD", "COLD"], ["HOUSE", "HOSE"], ["MOUTH", "MOTH"]],
  V: [["SEVEN", "SEEN"], ["LOVE", "LOSE"], ["OVEN", "ONE"]],
  W: [["SWING", "SING"], ["TOWEL", "HOTEL"], ["CROWN", "CORN"]],
  X: [["NEXT", "TEN"], ["BOX", "BOY"], ["SIX", "SIT"]],
  Y: [["PARTY", "PART"], ["YEAR", "EAR"], ["STORY", "SORT"]],
  Z: [["PRIZE", "PRICE"], ["LAZY", "LADY"], ["MAZE", "MAKE"]],
};

export const OCCASIONS = {
  birthday: { label: "Birthday", title: "Happy birthday", line: "The answer was you all along." },
  because: { label: "Just because", title: "No reason at all", line: "Somebody thought of you today." },
  welldone: { label: "Well done", title: "Well done", line: "You earned this one." },
  missyou: { label: "Miss you", title: "Come back soon", line: "Somebody misses you." },
  sorry: { label: "Sorry", title: "I'm sorry", line: "And I hope this made you smile." },
} as const;
export type Occasion = keyof typeof OCCASIONS;

export type Pass = { o: string; t: string };
export type Riddle = { n: string; o: Occasion; f?: string; m?: string; p?: Pass };

/** The first name, as typed, or null when it can't be spelled with A to Z. */
export function cleanName(raw: string): string | null {
  const first = raw.trim().split(/\s+/)[0] ?? "";
  if (!/^[A-Za-z]{2,}$/.test(first) || first.length > MAX_NAME) return null;
  return first[0].toUpperCase() + first.slice(1).toLowerCase();
}

export type Clue = { letter: string; yes: string; no: string };

export function cluesFor(name: string): Clue[] {
  const seen: Record<string, number> = {};
  const usedWords = new Set<string>();
  return [...name.toUpperCase()].map((letter) => {
    const pairs = PAIRS[letter];
    const from = seen[letter] ?? 0;
    // A new pair each time a letter comes back, and no word twice where that's possible.
    const order = pairs.map((_, i) => pairs[(from + i) % pairs.length]);
    const pick = order.find(([a, b]) => !usedWords.has(a) && !usedWords.has(b)) ?? order[0];
    seen[letter] = pairs.indexOf(pick) + 1;
    usedWords.add(pick[0]).add(pick[1]);
    return { letter, yes: pick[0], no: pick[1] };
  });
}

export function encodeRiddle(r: Riddle): string {
  const bytes = new TextEncoder().encode(JSON.stringify(r));
  return btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

/** Reads a link. Anything odd in it is dropped or refused. */
export function decodeRiddle(code: string): Riddle | null {
  try {
    const bin = atob(code.replaceAll("-", "+").replaceAll("_", "/"));
    const r = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)))) as Partial<Riddle>;
    const n = typeof r.n === "string" ? cleanName(r.n) : null;
    if (!n) return null;
    const text = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : undefined);
    const p = r.p && typeof r.p.o === "string" && typeof r.p.t === "string" ? { o: r.p.o.slice(0, 60), t: r.p.t.slice(0, 120) } : undefined;
    const o = r.o && Object.hasOwn(OCCASIONS, r.o) ? r.o : "because";
    return { n, o, f: text(r.f, MAX_FROM), m: text(r.m, MAX_MESSAGE), p };
  } catch {
    return null;
  }
}

export type Step = { story: string; question: string; options: string[]; answer: number; why: string };
export type Story = { title: string; intro: string; steps: Step[]; end: string };

/**
 * The name the riddle spells. In the story the friend's name is already on the page,
 * so the last riddle hides the sender's instead, when they gave one.
 */
export function hiddenName(r: Pick<Riddle, "n" | "o" | "f">, paid: boolean): string {
  const from = paid && r.f ? cleanName(r.f) : null;
  return from && from !== r.n ? from : r.n;
}

/** The longer version. Fixed stories that work for any name. */
export function storyFor({ n, o, f }: Pick<Riddle, "n" | "o" | "f">): Story {
  const last = hiddenName({ n, o, f }, true) === n ? "one last riddle." : "one last riddle: who set all this up?";
  const L = n.length;
  // The story's people never share the friend's name.
  const [TARA, KABIR, OMAR] = ["Tara", "Kabir", "Omar"].map((x) => (x === n ? "Nila" : x));
  if (o === "birthday") {
    return {
      title: `${n} and the missing cake`,
      intro: `At seven o'clock, the birthday cake is gone. There's only a note on the plate: "Find me if you can, ${n}."`,
      steps: [
        {
          story: `Three friends were in the kitchen. ${TARA} says, "${KABIR} took it." ${KABIR} says, "I didn't take it." ${OMAR} says, "I didn't take it."`,
          question: "Only one of them is telling the truth. Who took the cake?",
          options: [TARA, KABIR, OMAR],
          answer: 2,
          why: `If ${TARA} or ${KABIR} had taken it, two of them would be telling the truth. Only ${OMAR} fits.`,
        },
        {
          story: `${OMAR} laughs. "All right. It's behind the one who looks at ${n} every morning, copies everything, and never says a word."`,
          question: `Where should ${n} look?`,
          options: ["Behind the TV", "Behind the mirror", "Behind the door"],
          answer: 1,
          why: `The mirror looks back at ${n} every morning, and copies every move.`,
        },
        {
          story: `Behind the mirror is a small door with a line on it. "Count the letters in your name. Double it. Add ten. Halve it. Take away the letters in your name. Knock that many times."`,
          question: `How many times does ${n} knock?`,
          options: ["Three", "Five", "Ten"],
          answer: 1,
          why: `${L}, then ${2 * L}, then ${2 * L + 10}, then ${L + 5}, then 5. It's five for every name in the world.`,
        },
      ],
      end: `The door opens. There's the cake, and under it is ${last}`,
    };
  }
  return {
    title: `${n} and the last samosa`,
    intro: `There was one samosa left on the plate. Now there isn't, and everybody is looking at ${n}. ${n} didn't take it, and can prove it.`,
    steps: [
      {
        story: `It's nine at night, and the garden light has been broken since Monday. ${TARA} says, "I was out in the garden, reading the newspaper." ${KABIR} says, "I was asleep." ${OMAR} says, "I was washing up."`,
        question: "Whose story doesn't work?",
        options: [`${TARA}'s`, `${KABIR}'s`, `${OMAR}'s`],
        answer: 0,
        why: "Nobody reads a newspaper in a dark garden.",
      },
      {
        story: `${TARA} gives in. "I hid it. It's in something that is empty all night and full all day, and it goes to school."`,
        question: `Where should ${n} look?`,
        options: ["In the fridge", "In the kettle", "In the school bag"],
        answer: 2,
        why: "It's packed in the morning, it goes to school, and it's emptied at night.",
      },
      {
        story: `The bag has a lock with one number. ${TARA} has written the way to find it: "Count the letters in your name. Double it. Add eight. Halve it. Take away the letters in your name."`,
        question: "What's the number?",
        options: ["Four", "Six", "Eight"],
        answer: 0,
        why: `${L}, then ${2 * L}, then ${2 * L + 8}, then ${L + 4}, then 4. It's four for every name in the world.`,
      },
    ],
    end: `The bag opens, and the samosa is still warm. Under it is ${last}`,
  };
}

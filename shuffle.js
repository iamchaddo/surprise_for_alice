const ENCRYPTED_DATA_URL = "surprise.encrypted.json";
const LOCAL_DATA_URL = "chat_days.json";
const displayNames = { sagar: "Sagar", alice: "Alice" };

const moods = [
  {
    id: "love", label: "Love", weight: 1.15,
    patterns: [
      /\b(?:i\s+love\s+(?:you|u)|love\s+(?:you|u)|luv\s+(?:you|u)|ily|pyaar|pyar)\b/i,
      /[❤️❤💕💞💓💗💖💘💝💟🫶😘🥰😍💋]/u,
    ],
  },
  {
    id: "affection", label: "Affection", weight: 1.1,
    patterns: [
      /\b(?:jaan|babu|baby|sweetheart|darling|cutie|miss\s+(?:you|u)|miss\s+you\s+so\s+much|you\s+are\s+special)\b/i,
      /[😘🥰😍🤗🫶]/u,
    ],
  },
  {
    id: "joy", label: "Joy", weight: 1.1,
    patterns: [
      /\b(?:happy|khush|mazaa?|awesome|great news|so good|yay|khushi|mazedar)\b/i,
      /[😊😄😃😁😹🥳🎉]/u,
    ],
  },
  {
    id: "playful", label: "Playful", weight: 1.05,
    patterns: [
      /\b(?:haha+|hehe+|lol|lmao|mazak|masti|tease|pagal|drama|chidhana|funny)\b/i,
      /[😂🤣😆😜🤪😝😏]/u,
    ],
  },
  {
    id: "care", label: "Care", weight: 1.1,
    patterns: [
      /\b(?:take care|reached?|reach home|safe|khana|khaya|kha lena|lunch|dinner|medicine|rest|sleep|so ja|slow chalana|pohch|pahunch|tabiyat|call me when|paani pi)\b/i,
      /[🤗🫂💐]/u,
    ],
  },
  {
    id: "reassurance", label: "Reassurance", weight: 1.15,
    patterns: [
      /\b(?:dont worry|don't worry|tension mat lo|sab theek|ho jayega|manage kar lenge|main hoon|im here|i'm here|dar mat|fikr mat|trust me|i got you|it will be okay|youll be okay)\b/i,
      /[🫂❤️‍🩹🤍]/u,
    ],
  },
  {
    id: "gratitude", label: "Gratitude", weight: 1.1,
    patterns: [
      /\b(?:thank you|thanks|thank u|thx|shukriya|grateful|appreciate|means a lot|blessed|thankful)\b/i,
    ],
  },
  {
    id: "excitement", label: "Excitement", weight: 1.1,
    patterns: [
      /\b(?:excited|cant wait|can't wait|woohoo|party|celebrate|celebration|finally|omg|super happy|trip plan)\b/i,
      /[🤩🥳🎉✨]/u,
    ],
  },
  {
    id: "anticipation", label: "Anticipation", weight: 1,
    patterns: [
      /\b(?:looking forward|intezar|jaldi milenge|when you come|come soon|next time|countdown|kab milenge|waiting for you|kal milenge)\b/i,
      /[⏳🗓️]/u,
    ],
  },
  {
    id: "admiration", label: "Admiration", weight: 1.05,
    patterns: [
      /\b(?:beautiful|handsome|gorgeous|cute|amazing|smart|lovely|achha lag raha|achi lag rahi|mast lag rahi)\b/i,
      /[🌟👏💯]/u,
    ],
  },
  {
    id: "pride", label: "Pride", weight: 1.1,
    patterns: [
      /\b(?:proud of you|you did so well|you did it|so proud|well done|kamaal kar diya|mujhe tum par garv)\b/i,
      /[🏆🥇👏]/u,
    ],
  },
  {
    id: "intimacy", label: "Intimacy", weight: 1.15,
    patterns: [
      /\b(?:kiss|hug|cuddle|sexy|bedroom|night dress|romantic|intimate|gale lag|want you|make love)\b/i,
      /[💋🛏️🌹]/u,
    ],
  },
  {
    id: "worry", label: "Worry", weight: 1.15,
    patterns: [
      /\b(?:worry|worried|tension|darr?|scared|fear|concern|dar lag|kya hua|dikkat|hospital|accident|chot|blood)\b/i,
      /[😟😰😨🫨]/u,
    ],
  },
  {
    id: "anxiety", label: "Anxiety", weight: 1.15,
    patterns: [
      /\b(?:anxious|panic|nervous|ghabrahat|ghabra raha|ghabra rahi|overthink|restless|bechain|saanse tez)\b/i,
      /[😰😨🫨😵‍💫]/u,
    ],
  },
  {
    id: "sad", label: "Sadness", weight: 1.1,
    patterns: [
      /\b(?:sad|cry|crying|rona|ro rahi|ro raha|lonely|heartbroken|low feel|udaas|dukhi|miss those days)\b/i,
      /[😭😢😔😞💔😿]/u,
    ],
  },
  {
    id: "disappointment", label: "Disappointment", weight: 1.1,
    patterns: [
      /\b(?:disappoint\w*|expected better|let down|such a shame|bura laga|dil toot gaya|not what i hoped|kaash aisa hota)\b/i,
      /[😞😔🥀]/u,
    ],
  },
  {
    id: "longing", label: "Longing", weight: 1.1,
    patterns: [
      /\b(?:miss\s+(?:you|u)|wish you were here|kaash tum yahan|door ho|kab aaoge|kab aaogi|yaad aata|yaad aati|come back soon|longing)\b/i,
      /[🥺💌🛫]/u,
    ],
  },
  {
    id: "relief", label: "Relief", weight: 1.1,
    patterns: [
      /\b(?:relieved|thank god|sukoon|tension khatam|sab theek nikla|bach gaye|finally safe|achha hua|good thing)\b/i,
      /[😮‍💨😌🙏]/u,
    ],
  },
  {
    id: "frustration", label: "Frustration", weight: 1.15,
    patterns: [
      /\b(?:frustrat\w*|irritat\w*|annoy\w*|ignored|not listening|fed up|meri baat suno|samajh nahi rahe)\b/i,
      /[😤😒🙄]/u,
    ],
  },
  {
    id: "anger", label: "Anger", weight: 1.25,
    patterns: [
      /\b(?:angry|gussa|naraz|fight|argument|bakwas|chup|rude|shut up|be matlab ka gussa)\b/i,
      /[😡😠🤬💢👿]/u,
    ],
  },
  {
    id: "nostalgia", label: "Nostalgia", weight: 1,
    patterns: [
      /\b(?:remember when|old days|purani yaadein|yaad aata|yaad aati|throwback|those memories|our first)\b/i,
      /[📸🕰️]/u,
    ],
  },
];

const unlockView = document.querySelector("#unlock-view");
const welcomeView = document.querySelector("#welcome-view");
const chatView = document.querySelector("#chat-view");
const unlockForm = document.querySelector("#unlock-form");
const passphraseInput = document.querySelector("#archive-passphrase");
const unlockButton = document.querySelector("#unlock-button");
const unlockStatus = document.querySelector("#unlock-status");
const brokenHeart = document.querySelector("#broken-heart");
const archivePicker = document.querySelector("#archive-picker");
const archiveFileInput = document.querySelector("#archive-file");
const shuffleStart = document.querySelector("#shuffle-start");
const shuffleNext = document.querySelector("#shuffle-next");
const chatLog = document.querySelector("#chat-log");

let days = [];
let currentDay = null;
let encryptedArchive = null;

function parseDate(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day, 12);
}

function formatDate(dateKey, options = { day: "numeric", month: "long", year: "numeric" }) {
  return new Intl.DateTimeFormat("en-IN", options).format(parseDate(dateKey));
}

function chooseDay(excludedDates = []) {
  const available = days.filter((day) => !excludedDates.includes(day.date));
  const pool = available.length ? available : days;
  return pool[Math.floor(Math.random() * pool.length)] || null;
}

function setView(view) {
  document.body.dataset.screen = view;
  unlockView.hidden = view !== "locked";
  welcomeView.hidden = view !== "welcome";
  chatView.hidden = view !== "chat";
}

function setUnlockStatus(message = "") {
  unlockStatus.textContent = message;
  unlockStatus.hidden = !message;
}

function playBrokenHeart() {
  unlockView.classList.remove("is-wrong");
  void unlockView.offsetWidth;
  unlockView.classList.add("is-wrong");
}

function decodeBase64(value) {
  const binary = atob(value);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

async function decryptArchive(envelope, passphrase) {
  if (envelope?.format !== "alice-sagar-chat" || envelope.version !== 1) {
    throw new Error("Unsupported encrypted archive format.");
  }

  const salt = decodeBase64(envelope.kdf.salt);
  const iv = decodeBase64(envelope.cipher.iv);
  const ciphertext = decodeBase64(envelope.ciphertext);
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(passphrase),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  const key = await crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      hash: envelope.kdf.hash,
      salt,
      iterations: envelope.kdf.iterations,
    },
    keyMaterial,
    { name: "AES-GCM", length: envelope.cipher.keyLength },
    false,
    ["decrypt"],
  );
  const cleartext = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv, tagLength: envelope.cipher.tagLength },
    key,
    ciphertext,
  );
  return JSON.parse(new TextDecoder().decode(cleartext));
}

function setDays(data) {
  days = Array.isArray(data.days) ? data.days : [];
  if (!days.length) throw new Error("No chat days are available.");
  shuffleStart.disabled = false;
}

function isLocalPreview() {
  const forceEncrypted = new URLSearchParams(location.search).get("secure") === "1";
  const isLoopback = location.hostname === "localhost" || location.hostname === "127.0.0.1";
  return isLoopback && !forceEncrypted;
}

async function loadLocalPreview() {
  const response = await fetch(LOCAL_DATA_URL);
  if (!response.ok) throw new Error(`Could not load ${LOCAL_DATA_URL}`);
  setDays(await response.json());
  document.querySelector("#load-status").hidden = true;
  setView("welcome");
}

async function unlockArchive(event) {
  event.preventDefault();
  if (!encryptedArchive || unlockButton.disabled) return;

  if (!passphraseInput.value) {
    setUnlockStatus();
    playBrokenHeart();
    passphraseInput.focus();
    return;
  }

  unlockButton.disabled = true;
  passphraseInput.disabled = true;
  setUnlockStatus("Opening Your Surprise…");
  try {
    setDays(await decryptArchive(encryptedArchive, passphraseInput.value));
    passphraseInput.value = "";
    setUnlockStatus();
    setView("welcome");
  } catch {
    passphraseInput.value = "";
    setUnlockStatus();
    playBrokenHeart();
    passphraseInput.focus();
  } finally {
    unlockButton.disabled = false;
    passphraseInput.disabled = false;
  }
}

function beginShuffle() {
  const nextDay = chooseDay(currentDay ? [currentDay.date] : []);
  if (nextDay) displayDay(nextDay);
}

function rollDice(button, onRolled) {
  if (button.disabled) return;
  button.disabled = true;
  button.classList.remove("is-rolling");
  void button.offsetWidth;
  button.classList.add("is-rolling");

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    button.classList.remove("is-rolling");
    button.disabled = false;
    onRolled();
  };

  button.querySelector(".dice-face").addEventListener("animationend", finish, { once: true });
  window.setTimeout(finish, 900);
}

function hasVisibleMessageContent(text) {
  const withoutEditMarker = text.replace(/<\s*This Message Was Edited\s*>/gi, "");
  const hasMediaPlaceholder = /<\s*Media Omitted\s*>/i.test(withoutEditMarker);
  const readableText = withoutEditMarker.replace(/<\s*Media Omitted\s*>/gi, "").replace(/[\s\p{Cf}]/gu, "");
  return hasMediaPlaceholder || readableText.length > 0;
}

function detectMood(messages) {
  const humanMessages = messages.filter((message) => message.kind === "message" && hasVisibleMessageContent(message.text));
  if (!humanMessages.length) return { id: "everyday", label: "Quiet Day" };

  const scores = moods.map((mood) => {
    const matchingMessages = humanMessages.reduce((total, message) => {
      return total + (mood.patterns.some((pattern) => pattern.test(message.text)) ? 1 : 0);
    }, 0);
    return { ...mood, matchingMessages, score: matchingMessages * mood.weight };
  });
  const minimumSignal = humanMessages.length < 8 ? 1 : Math.max(2, Math.ceil(humanMessages.length * 0.02));
  const ranked = scores
    .filter((mood) => mood.matchingMessages >= minimumSignal)
    .sort((first, second) => second.score - first.score);
  if (!ranked.length) return { id: "everyday", label: "Everyday Moments" };

  const strongest = ranked[0];
  const runnerUp = ranked[1];
  if (runnerUp && runnerUp.score >= strongest.score * 0.88) {
    return {
      id: "mixed",
      label: `Mixed : ${strongest.label} + ${runnerUp.label}`,
    };
  }
  return strongest;
}

function capitalizeWordInitials(text) {
  return text.replace(/(^|[^\p{L}\p{N}])(\p{L})/gu, (_match, separator, letter) => separator + letter.toLocaleUpperCase("en-IN"));
}

function formatMessageText(text) {
  const withoutEditMarker = text.replace(/<\s*This Message Was Edited\s*>/gi, "").trimEnd();
  return capitalizeWordInitials(withoutEditMarker);
}

function createMediaIcon() {
  const wrapper = document.createElement("span");
  wrapper.className = "media-icon";
  wrapper.setAttribute("role", "img");
  wrapper.setAttribute("aria-label", "Image or video attachment");

  const namespace = "http://www.w3.org/2000/svg";
  const icon = document.createElementNS(namespace, "svg");
  icon.classList.add("media-picture");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("aria-hidden", "true");

  const frame = document.createElementNS(namespace, "rect");
  frame.setAttribute("x", "3");
  frame.setAttribute("y", "4");
  frame.setAttribute("width", "18");
  frame.setAttribute("height", "16");
  frame.setAttribute("rx", "2.5");

  const sun = document.createElementNS(namespace, "circle");
  sun.setAttribute("cx", "9");
  sun.setAttribute("cy", "9");
  sun.setAttribute("r", "1.5");

  const landscape = document.createElementNS(namespace, "path");
  landscape.setAttribute("d", "m4 17 5-5 3.5 3.5 2.5-2.5 5 5");

  icon.append(frame, sun, landscape);
  wrapper.append(icon);
  return wrapper;
}

function renderMessageContent(container, text) {
  const formatted = formatMessageText(text);
  const parts = formatted.split(/(<\s*Media Omitted\s*>)/gi);
  parts.forEach((part) => {
    if (/^<\s*Media Omitted\s*>$/i.test(part)) container.append(createMediaIcon());
    else if (part) container.append(document.createTextNode(part));
  });
}

function createMessage(message) {
  if (message.kind === "system") {
    const notice = document.createElement("p");
    notice.className = "system-message";
    notice.textContent = formatMessageText(message.text);
    return notice;
  }

  const wrapper = document.createElement("article");
  wrapper.className = `chat-message ${message.sender === "sagar" ? "from-sagar" : "from-alice"}`;

  const bubble = document.createElement("div");
  bubble.className = "message-bubble";

  const sender = document.createElement("span");
  sender.className = "message-sender";
  sender.textContent = displayNames[message.sender] || message.sender;

  const content = document.createElement("p");
  content.className = "message-content";
  renderMessageContent(content, message.text);

  const time = document.createElement("time");
  time.className = "message-time";
  time.textContent = message.time;
  time.dateTime = message.time;

  bubble.append(sender, content, time);
  wrapper.append(bubble);
  return wrapper;
}

function displayDay(day) {
  currentDay = day;
  const mood = detectMood(currentDay.messages);
  document.body.dataset.mood = mood.id;
  document.querySelector("#chat-date").textContent = formatDate(currentDay.date);
  document.querySelector("#mood-label").textContent = mood.label;
  chatLog.setAttribute("aria-label", `All messages from ${formatDate(currentDay.date)}`);

  const fragment = document.createDocumentFragment();
  currentDay.messages.forEach((message) => {
    if (message.kind === "message" && !hasVisibleMessageContent(message.text)) return;
    fragment.append(createMessage(message));
  });
  chatLog.replaceChildren(fragment);
  setView("chat");
  chatLog.scrollTop = 0;
}

async function start() {
  if (location.protocol === "file:") {
    passphraseInput.hidden = true;
    unlockButton.hidden = true;
    archivePicker.hidden = false;
    setUnlockStatus("Choose The Surprise File To Continue.");
    return;
  }

  setUnlockStatus("Getting Things Ready…");

  if (isLocalPreview()) {
    try {
      await loadLocalPreview();
      return;
    } catch (error) {
      console.warn("Plain local preview is unavailable; trying the encrypted surprise file.", error);
    }
  }

  try {
    const response = await fetch(ENCRYPTED_DATA_URL, { cache: "no-store" });
    if (!response.ok) throw new Error(`Could not load ${ENCRYPTED_DATA_URL}`);
    encryptedArchive = await response.json();
    setUnlockStatus();
    passphraseInput.disabled = false;
    unlockButton.disabled = false;
  } catch (error) {
    console.error("Could not load the encrypted chat archive.", error);
    setUnlockStatus("The Surprise Couldn’t Load. Refresh And Try Again.");
  }
}

unlockForm.addEventListener("submit", unlockArchive);
brokenHeart.addEventListener("animationend", () => unlockView.classList.remove("is-wrong"));
archivePicker.addEventListener("click", () => archiveFileInput.click());
archiveFileInput.addEventListener("change", async () => {
  const file = archiveFileInput.files?.[0];
  if (!file) return;

  try {
    const candidate = JSON.parse(await file.text());
    if (candidate?.format !== "alice-sagar-chat" || candidate.version !== 1) {
      throw new Error("Unsupported surprise file.");
    }
    encryptedArchive = candidate;
    archivePicker.hidden = true;
    passphraseInput.hidden = false;
    unlockButton.hidden = false;
    passphraseInput.disabled = false;
    unlockButton.disabled = false;
    setUnlockStatus();
    passphraseInput.focus();
  } catch {
    archiveFileInput.value = "";
    setUnlockStatus("That Wasn’t The Right File. Try Again.");
  }
});
shuffleStart.addEventListener("click", () => rollDice(shuffleStart, beginShuffle));
shuffleNext.addEventListener("click", () => rollDice(shuffleNext, beginShuffle));

start();

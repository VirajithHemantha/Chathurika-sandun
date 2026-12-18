export type PrefixKey = "mr" | "mrs" | "miss" | "mrmrs" | "family" | "dear" | "obata" | "depalata" | "samata";

/**
 * Turns a bare guest name into the display name, used as-is in both site languages.
 * "Dear" adds nothing, because the greeting itself already starts with "Dear".
 */
export const PREFIXES: Record<PrefixKey, { label: string; format: (name: string) => string }> = {
  mr: { label: "Mr.", format: (n) => `Mr. ${n}` },
  mrs: { label: "Mrs.", format: (n) => `Mrs. ${n}` },
  miss: { label: "Miss", format: (n) => `Miss ${n}` },
  mrmrs: { label: "Mr. & Mrs.", format: (n) => `Mr. & Mrs. ${n}` },
  family: { label: "Family", format: (n) => `${n} and Family` },
  dear: { label: "Dear", format: (n) => n },
  obata: { label: "ඔබට", format: (n) => `${n} ඔබට` },
  depalata: { label: "ඔබ දෙපළට", format: (n) => `${n} ඔබ දෙපළට` },
  samata: { label: "ඔබ සැමට", format: (n) => `${n} ඔබ සැමට` },
};

/** Sinhala prefixes follow the name and already address the guest, so they skip "Dear". */
const SINHALA_PREFIXES: PrefixKey[] = ["obata", "depalata", "samata"];

export function greeting(name: string, prefix: PrefixKey) {
  const shown = displayName(name, prefix);
  return SINHALA_PREFIXES.includes(prefix) ? shown : `Dear ${shown}`;
}

/** Keys used by links generated before the prefix dropdown existed. */
const LEGACY_PREFIXES: Record<string, PrefixKey> = { depala: "depalata", pavula: "family" };

export const COUPLE = {
  groom: { si: "සඳුන්", en: "Sandun" },
  bride: { si: "චතුරිකා", en: "Chathurika" },
};
export const COUPLE_SIGNATURE = `${COUPLE.bride.en} & ${COUPLE.groom.en}`;

export function toPrefixKey(value: string | null): PrefixKey {
  if (value && value in PREFIXES) return value as PrefixKey;
  if (value && value in LEGACY_PREFIXES) return LEGACY_PREFIXES[value];
  return "dear";
}

export function displayName(name: string, prefix: PrefixKey) {
  return PREFIXES[prefix].format(name.trim());
}

export function buildGuestUrl(origin: string, name: string, prefix: PrefixKey) {
  return `${origin}/${encodeURIComponent(name.trim())}?p=${prefix}`;
}

export function buildInviteMessage(name: string, prefix: PrefixKey, url: string) {
  if (SINHALA_PREFIXES.includes(prefix)) {
    return `${greeting(name, prefix)} ❤️

අපගේ ජීවිතයේ වඩාත්ම විශේෂ දිනය සමරමින්, අප දෙදෙනා එක්ව නව ජීවිතයක් ආරම්භ කරන මේ සුබ අවස්ථාවට සතුටින් පිරි හදවතින් ඔබට ආදරයෙන් ආරාධනා කරමු.

අපගේ විවාහ ආරාධනා පත්‍රය සහ සියලු විස්තර පහත සබැඳිය හරහා බලන්න 🌐:

${url}

ඔබගේ පැමිණීම අපට මහත් සතුටක් වන අතර, මේ සුන්දර මොහොත ඔබ සමඟ සැමරීමට අපි බලාපොරොත්තු වෙමු.

ආදරයෙන්,
❤️ ${COUPLE.groom.si} & ${COUPLE.bride.si}`;
  }
  return `${greeting(name, prefix)} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${url}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${COUPLE.groom.en} & ${COUPLE.bride.en}`;
}

/** Reads the guest from `/<Name>?p=<prefix>`, falling back to the legacy `?to=` link. */
export function readGuestFromLocation(location: Location) {
  const params = new URLSearchParams(location.search);
  let name = "";
  const segment = location.pathname.replace(/^\/+|\/+$/g, "");
  if (segment && !segment.includes("/")) {
    try {
      name = decodeURIComponent(segment).trim();
    } catch {
      name = segment;
    }
  }
  if (!name) name = params.get("to")?.trim() ?? "";
  if (!name) return null;

  return { name, prefix: toPrefixKey(params.get("p")) };
}

// Ronds aux couleurs des clubs (pas de logos officiels).
// Pour ajouter un club : [initiales, couleur 1, couleur 2, "noms séparés par des virgules"]
// Les noms s'écrivent en minuscules, sans accents.
const CLUBS = [
  ["PSG", "#004170", "#DA291C", "paris saint germain,paris sg,psg"],
  ["OM", "#2FAEE0", "#FFFFFF", "marseille,olympique de marseille"],
  ["OL", "#FFFFFF", "#1B3A93", "lyon,olympique lyonnais"],
  ["ASM", "#E2001A", "#FFFFFF", "monaco,as monaco"],
  ["LOSC", "#E01E13", "#20325F", "lille"],
  ["OGCN", "#C8102E", "#111111", "nice,ogc nice"],
  ["RCL", "#FFD100", "#E2001A", "lens"],
  ["SRFC", "#E2001A", "#111111", "rennes,stade rennais"],
  ["SB29", "#E2001A", "#FFFFFF", "brest,stade brestois,stade brestois 29"],
  ["RCSA", "#0066B3", "#FFFFFF", "strasbourg"],
  ["TFC", "#5B2B82", "#FFFFFF", "toulouse"],
  ["FCN", "#FCD405", "#00804A", "nantes"],
  ["AJA", "#FFFFFF", "#1D4F9E", "auxerre"],
  ["PFC", "#0A2240", "#6CACE4", "paris"],
  ["RMA", "#FFFFFF", "#C9A227", "real madrid"],
  ["FCB", "#A50044", "#004D98", "barcelona,barcelone,barca"],
  ["ATM", "#CB3524", "#FFFFFF", "atletico madrid,atletico"],
  ["ATH", "#E30613", "#FFFFFF", "athletic club,athletic bilbao"],
  ["BET", "#00954C", "#FFFFFF", "real betis,betis"],
  ["RSO", "#0067B1", "#FFFFFF", "real sociedad"],
  ["SEV", "#FFFFFF", "#D40E15", "sevilla,seville"],
  ["VCF", "#FFFFFF", "#111111", "valencia,valence"],
  ["VIL", "#FFE667", "#005187", "villarreal"],
  ["CEL", "#8AC3EE", "#FFFFFF", "celta vigo,celta de vigo"],
  ["MCI", "#6CABDD", "#FFFFFF", "manchester city,man city"],
  ["MUN", "#DA291C", "#111111", "manchester united,man united"],
  ["LIV", "#C8102E", "#FFFFFF", "liverpool"],
  ["ARS", "#EF0107", "#FFFFFF", "arsenal"],
  ["CHE", "#034694", "#FFFFFF", "chelsea"],
  ["TOT", "#FFFFFF", "#132257", "tottenham"],
  ["NEW", "#241F20", "#FFFFFF", "newcastle,newcastle united"],
  ["AVL", "#670E36", "#95BFE5", "aston villa"],
  ["WHU", "#7A263A", "#1BB1E7", "west ham"],
  ["BHA", "#0057B8", "#FFFFFF", "brighton"],
  ["EVE", "#003399", "#FFFFFF", "everton"],
  ["CRY", "#1B458F", "#C4122E", "crystal palace"],
  ["FUL", "#FFFFFF", "#111111", "fulham"],
  ["BOU", "#DA291C", "#111111", "bournemouth"],
  ["BRE", "#E30613", "#FFFFFF", "brentford"],
  ["NFO", "#DD0000", "#FFFFFF", "nottingham forest"],
  ["LEE", "#FFFFFF", "#1D428A", "leeds,leeds united"],
  ["SUN", "#EB172B", "#FFFFFF", "sunderland"],
  ["INT", "#010E80", "#111111", "inter milan,inter"],
  ["ACM", "#FB090B", "#111111", "ac milan,milan"],
  ["JUV", "#111111", "#FFFFFF", "juventus"],
  ["NAP", "#12A0D7", "#FFFFFF", "napoli,naples"],
  ["ROM", "#8E1F2F", "#F0BC42", "roma,as roma,as rome"],
  ["LAZ", "#87D8F7", "#FFFFFF", "lazio"],
  ["ATA", "#1E71B8", "#111111", "atalanta"],
  ["FIO", "#482E92", "#FFFFFF", "fiorentina"],
  ["TOR", "#8A1E03", "#FFFFFF", "torino"],
  ["BOL", "#A21C26", "#1A2F48", "bologna,bologne"],
  ["FRO", "#FFDD00", "#1D4F9E", "frosinone"],
  ["FCB", "#DC052D", "#FFFFFF", "bayern,bayern munich"],
  ["BVB", "#FDE100", "#111111", "borussia dortmund,dortmund"],
  ["B04", "#E32221", "#111111", "bayer leverkusen,leverkusen"],
  ["RBL", "#FFFFFF", "#DD0741", "rb leipzig,leipzig"],
  ["SGE", "#111111", "#E1000F", "eintracht francfort,eintracht frankfurt"],
  ["VFB", "#FFFFFF", "#E32219", "stuttgart,vfb stuttgart"],
  ["AJAX", "#FFFFFF", "#D2122E", "ajax"],
  ["PSV", "#ED1C24", "#FFFFFF", "psv,psv eindhoven"],
  ["FEY", "#E2001A", "#FFFFFF", "feyenoord"],
  ["SLB", "#E20E0E", "#FFFFFF", "benfica"],
  ["FCP", "#00428C", "#FFFFFF", "porto"],
  ["SCP", "#008057", "#FFFFFF", "sporting cp,sporting"],
  ["GAL", "#A90432", "#FDB912", "galatasaray"],
  ["FEN", "#002D72", "#FFED00", "fenerbahce,fenebahce"],
  ["BJK", "#111111", "#FFFFFF", "besiktas"],
  ["CEL", "#018749", "#FFFFFF", "celtic"],
  ["RAN", "#1B458F", "#FFFFFF", "rangers"],
];

// Mots ignorés pour comparer les noms ("Marseille " = "marseille", "FC Porto" = "porto")
const IGNORED = new Set(["fc", "sk", "if", "calcio", "f"]);

function words(name) {
  const all = String(name || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[øØ]/g, "o")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  const kept = all.filter((w) => !IGNORED.has(w));
  return kept.length ? kept : all;
}

const INDEX = new Map();
for (const [short, main, second, names] of CLUBS) {
  for (const n of names.split(",")) INDEX.set(words(n).join(" "), { short, main, second });
}

export function clubBadge(name) {
  const w = words(name);
  const known = INDEX.get(w.join(" "));
  if (known) return known;
  const short = w.length > 1 ? w.slice(0, 3).map((x) => x[0]).join("") : (w[0] || "?").slice(0, 3);
  return { short: short.toUpperCase(), main: null, second: null };
}

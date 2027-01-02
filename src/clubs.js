// Ronds aux couleurs des clubs (pas de logos officiels).
// Pour ajouter un club : [initiales, couleur 1, couleur 2, "noms séparés par des virgules"]
// Les noms s'écrivent en minuscules, sans accents.
const CLUBS = [
  ["PSG", "#004170", "#DA291C", "paris saint germain,paris sg,psg,paris saint germain fc"],
  ["OM", "#2FAEE0", "#FFFFFF", "marseille,olympique de marseille"],
  ["OL", "#FFFFFF", "#1B3A93", "lyon,olympique lyonnais,ol lyon"],
  ["ASM", "#E2001A", "#FFFFFF", "monaco,as monaco,as monaco fc"],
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
  ["ATM", "#CB3524", "#FFFFFF", "atletico madrid,atletico,atletico de madrid"],
  ["ATH", "#E30613", "#FFFFFF", "athletic club,athletic bilbao,bilbao"],
  ["BET", "#00954C", "#FFFFFF", "real betis,betis"],
  ["RSO", "#0067B1", "#FFFFFF", "real sociedad,sociedad"],
  ["SEV", "#FFFFFF", "#D40E15", "sevilla,seville,fc seville"],
  ["VCF", "#FFFFFF", "#111111", "valencia,valence"],
  ["VIL", "#FFE667", "#005187", "villarreal"],
  ["CEL", "#8AC3EE", "#FFFFFF", "celta vigo,celta de vigo,celta"],
  ["MCI", "#6CABDD", "#FFFFFF", "manchester city,man city"],
  ["MUN", "#DA291C", "#111111", "manchester united,man united,man utd"],
  ["LIV", "#C8102E", "#FFFFFF", "liverpool"],
  ["ARS", "#EF0107", "#FFFFFF", "arsenal"],
  ["CHE", "#034694", "#FFFFFF", "chelsea"],
  ["TOT", "#FFFFFF", "#132257", "tottenham,tottenham hotspur,spurs"],
  ["NEW", "#241F20", "#FFFFFF", "newcastle,newcastle united,newcastle utd"],
  ["AVL", "#670E36", "#95BFE5", "aston villa"],
  ["WHU", "#7A263A", "#1BB1E7", "west ham"],
  ["BHA", "#0057B8", "#FFFFFF", "brighton,brighton hove albion,brighton and hove albion"],
  ["EVE", "#003399", "#FFFFFF", "everton"],
  ["CRY", "#1B458F", "#C4122E", "crystal palace"],
  ["FUL", "#FFFFFF", "#111111", "fulham"],
  ["BOU", "#DA291C", "#111111", "bournemouth,afc bournemouth"],
  ["BRE", "#E30613", "#FFFFFF", "brentford"],
  ["NFO", "#DD0000", "#FFFFFF", "nottingham forest,forest"],
  ["LEE", "#FFFFFF", "#1D428A", "leeds,leeds united"],
  ["SUN", "#EB172B", "#FFFFFF", "sunderland"],
  ["INT", "#010E80", "#111111", "inter milan,inter,internazionale,inter de milan"],
  ["ACM", "#FB090B", "#111111", "ac milan,milan,milan ac"],
  ["JUV", "#111111", "#FFFFFF", "juventus,juve"],
  ["NAP", "#12A0D7", "#FFFFFF", "napoli,naples"],
  ["ROM", "#8E1F2F", "#F0BC42", "roma,as roma,as rome"],
  ["LAZ", "#87D8F7", "#FFFFFF", "lazio"],
  ["ATA", "#1E71B8", "#111111", "atalanta"],
  ["FIO", "#482E92", "#FFFFFF", "fiorentina"],
  ["TOR", "#8A1E03", "#FFFFFF", "torino"],
  ["BOL", "#A21C26", "#1A2F48", "bologna,bologne"],
  ["FRO", "#FFDD00", "#1D4F9E", "frosinone"],
  ["FCB", "#DC052D", "#FFFFFF", "bayern,bayern munich,fc bayern munchen,bayern munchen"],
  ["BVB", "#FDE100", "#111111", "borussia dortmund,dortmund,bvb"],
  ["B04", "#E32221", "#111111", "bayer leverkusen,leverkusen,bayer 04 leverkusen"],
  ["RBL", "#FFFFFF", "#DD0741", "rb leipzig,leipzig"],
  ["SGE", "#111111", "#E1000F", "eintracht francfort,eintracht frankfurt,francfort,eintracht"],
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
  ["ANG", "#111111", "#FFFFFF", "angers,angers sco,sco angers"],
  ["HAC", "#6CACE4", "#002554", "le havre,havre,havre ac"],
  ["MFC", "#E30613", "#FDD100", "le mans"],
  ["FCL", "#F58220", "#111111", "lorient"],
  ["ESTAC", "#1D4F9E", "#FFFFFF", "troyes,estac troyes"],
  ["COV", "#6CABDD", "#FFFFFF", "coventry,coventry city,conventry city"],
  ["HUL", "#F5A12D", "#111111", "hull,hull city"],
  ["IPS", "#0033A0", "#FFFFFF", "ipswich,ipswich town"],
  ["ALA", "#005BAC", "#FFFFFF", "alaves,deportivo alaves"],
  ["DEP", "#0066B3", "#FFFFFF", "deportivo la coruna,deportivo a coruna,deportivo la corogne,deportivo,la corogne"],
  ["ELC", "#FFFFFF", "#00874A", "elche"],
  ["ESP", "#007FC8", "#FFFFFF", "espanyol,espanol,rcd espanyol,espanyol barcelona"],
  ["GET", "#005999", "#FFFFFF", "getafe"],
  ["LEV", "#004D98", "#A50044", "levante"],
  ["MCF", "#6CB4EE", "#FFFFFF", "malaga"],
  ["OSA", "#D91A21", "#0A346F", "osasuna,ca osasuna"],
  ["RAC", "#FFFFFF", "#009A44", "racing santander,racing de santander"],
  ["RAY", "#FFFFFF", "#E53027", "rayo vallecano,rayo"],
  ["CAG", "#A71E34", "#00264D", "cagliari"],
  ["COM", "#1F4E9E", "#FFFFFF", "como,come"],
  ["GEN", "#A6192E", "#0A2240", "genoa"],
  ["LEC", "#FFED00", "#E2001A", "lecce"],
  ["MON", "#E2001A", "#FFFFFF", "monza,monza 1912,ac monza"],
  ["PAR", "#FFD100", "#1D4F9E", "parma,parme"],
  ["SAS", "#00A752", "#111111", "sassuolo"],
  ["UDI", "#111111", "#FFFFFF", "udinese"],
  ["VEN", "#0B4F3C", "#F58220", "venezia,venise"],
  ["SCF", "#E2001A", "#111111", "freiburg,fribourg,sc freiburg"],
  ["FCA", "#BA3733", "#46714D", "augsburg,augsbourg,fc augsburg"],
  ["SVE", "#111111", "#E2001A", "elversberg,sv elversberg"],
  ["TSG", "#1961B5", "#FFFFFF", "hoffenheim,tsg hoffenheim"],
  ["KOE", "#FFFFFF", "#ED1C24", "koln,cologne,1 koln,1 fc koln"],
  ["M05", "#C3141E", "#FFFFFF", "mainz,mainz 05,mayence,1 mainz 05"],
  ["HSV", "#0A3D91", "#FFFFFF", "hamburg,hamburger sv,hambourg,hsv"],
  ["SVW", "#1D9053", "#FFFFFF", "werder bremen,werder breme,werder"],
  ["SCP", "#005CA9", "#111111", "paderborn,sc paderborn,sc paderborn 07"],
  ["S04", "#004D9D", "#FFFFFF", "schalke,schalke 04,fc schalke 04"],
  ["FCU", "#EB1923", "#FDE100", "union berlin,1 fc union berlin"],
  ["BMG", "#FFFFFF", "#009655", "borussia monchengladbach,monchengladbach,gladbach,m gladbach,borussia m gladbach"],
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

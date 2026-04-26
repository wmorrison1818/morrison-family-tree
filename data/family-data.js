const sourceNote = "Source: familyTree.pdf ancestor chart.";
const photoHint = "Add a portrait image URL or local path here later.";

function familyMember({
  id,
  name,
  generation,
  birthYear = null,
  deathYear = "Unknown",
  title = "Family Member",
  parents = [],
  spouses = [],
  children = []
}) {
  return {
    id,
    name,
    generation,
    birthYear,
    deathYear,
    hometown: "",
    title,
    photoHint,
    parents,
    spouses,
    children,
    story: `${name} appears in the Morrison family tree source chart. Add biographical details, places, and family stories here as they become available.`,
    notes: [sourceNote]
  };
}

window.FAMILY_DATA = [
  familyMember({
    id: "john-morrison-md",
    name: "John Morrison MD",
    generation: 0,
    title: "Ancestor",
    spouses: ["rebecca-bryan"],
    children: ["william-a-morrison-col"]
  }),
  familyMember({
    id: "rebecca-bryan",
    name: "Rebecca Bryan",
    generation: 0,
    title: "Ancestor",
    spouses: ["john-morrison-md"],
    children: ["william-a-morrison-col"]
  }),
  familyMember({
    id: "j-thomure-lasource",
    name: "J Thomure Lasource",
    generation: 0,
    title: "Ancestor",
    spouses: ["helene-beauvais"],
    children: ["c-lasource-thamur"]
  }),
  familyMember({
    id: "helene-beauvais",
    name: "Helene Beauvais",
    generation: 0,
    title: "Ancestor",
    spouses: ["j-thomure-lasource"],
    children: ["c-lasource-thamur"]
  }),
  familyMember({
    id: "nicolas-f-jarrot",
    name: "Nicolas F Jarrot",
    generation: 0,
    title: "Ancestor",
    children: ["nicholas-vital-jarrot"]
  }),
  familyMember({
    id: "j-st-gemme-beauvais",
    name: "J St Gemme Beauvais",
    generation: 0,
    title: "Ancestor",
    spouses: ["mone-felicite-janis"],
    children: ["julia-beauvais"]
  }),
  familyMember({
    id: "mone-felicite-janis",
    name: "Mone Felicite Janis",
    generation: 0,
    title: "Ancestor",
    spouses: ["j-st-gemme-beauvais"],
    children: ["julia-beauvais"]
  }),
  familyMember({
    id: "hugh-iii-h-maxwell",
    name: "Hugh III H Maxwell",
    generation: 0,
    title: "Ancestor",
    spouses: ["elizabeth-elliott"],
    children: ["hugh-c-h-maxwell"]
  }),
  familyMember({
    id: "elizabeth-elliott",
    name: "Elizabeth Elliott",
    generation: 0,
    title: "Ancestor",
    spouses: ["hugh-iii-h-maxwell"],
    children: ["hugh-c-h-maxwell"]
  }),
  familyMember({
    id: "pierre-a-menard-col",
    name: "Pierre A Menard Col",
    generation: 0,
    title: "Ancestor",
    spouses: ["marie-therese-m-godin"],
    children: ["marie-odile-menard"]
  }),
  familyMember({
    id: "marie-therese-m-godin",
    name: "Marie Therese M Godin",
    generation: 0,
    title: "Ancestor",
    spouses: ["pierre-a-menard-col"],
    children: ["marie-odile-menard"]
  }),
  familyMember({
    id: "josiah-allen",
    name: "Josiah Allen",
    generation: 0,
    title: "Ancestor",
    spouses: ["elizabeth-stephenson"],
    children: ["caroline-m-maxwell"]
  }),
  familyMember({
    id: "elizabeth-stephenson",
    name: "Elizabeth Stephenson",
    generation: 0,
    title: "Ancestor",
    spouses: ["josiah-allen"],
    children: ["caroline-m-maxwell"]
  }),
  familyMember({
    id: "william-a-morrison-col",
    name: "William A Morrison Col",
    generation: 1,
    birthYear: 1763,
    deathYear: 1837,
    title: "Ancestor",
    parents: ["john-morrison-md", "rebecca-bryan"],
    spouses: ["c-lasource-thamur"],
    children: ["william-r-morrison"]
  }),
  familyMember({
    id: "c-lasource-thamur",
    name: "C Lasource-Thamur",
    generation: 1,
    birthYear: 1770,
    deathYear: 1798,
    title: "Ancestor",
    parents: ["j-thomure-lasource", "helene-beauvais"],
    spouses: ["william-a-morrison-col"],
    children: ["william-r-morrison"]
  }),
  familyMember({
    id: "nicholas-vital-jarrot",
    name: "Nicholas Vital Jarrot",
    generation: 1,
    birthYear: 1764,
    deathYear: 1820,
    title: "Ancestor",
    parents: ["nicolas-f-jarrot"],
    spouses: ["julia-beauvais"],
    children: ["julia-jarret"]
  }),
  familyMember({
    id: "julia-beauvais",
    name: "Julia Beauvais",
    generation: 1,
    birthYear: 1780,
    deathYear: 1875,
    title: "Ancestor",
    parents: ["j-st-gemme-beauvais", "mone-felicite-janis"],
    spouses: ["nicholas-vital-jarrot"],
    children: ["julia-jarret"]
  }),
  familyMember({
    id: "hugh-c-h-maxwell",
    name: "Hugh C H Maxwell",
    generation: 1,
    birthYear: 1791,
    deathYear: 1833,
    title: "Ancestor",
    parents: ["hugh-iii-h-maxwell", "elizabeth-elliott"],
    spouses: ["marie-odile-menard"],
    children: ["ferdinand-maxwell"]
  }),
  familyMember({
    id: "marie-odile-menard",
    name: "Marie Odile Menard",
    generation: 1,
    birthYear: 1793,
    deathYear: 1863,
    title: "Ancestor",
    parents: ["pierre-a-menard-col", "marie-therese-m-godin"],
    spouses: ["hugh-c-h-maxwell"],
    children: ["ferdinand-maxwell"]
  }),
  familyMember({
    id: "william-r-morrison",
    name: "William R Morrison",
    generation: 2,
    birthYear: 1795,
    deathYear: 1843,
    title: "Ancestor",
    parents: ["william-a-morrison-col", "c-lasource-thamur"],
    spouses: ["julia-jarret"],
    children: ["william-j-m-morrison"]
  }),
  familyMember({
    id: "julia-jarret",
    name: "Julia Jarret",
    generation: 2,
    birthYear: 1807,
    deathYear: 1844,
    title: "Ancestor",
    parents: ["nicholas-vital-jarrot", "julia-beauvais"],
    spouses: ["william-r-morrison"],
    children: ["william-j-m-morrison"]
  }),
  familyMember({
    id: "ferdinand-maxwell",
    name: "Ferdinand Maxwell",
    generation: 2,
    birthYear: 1812,
    deathYear: 1879,
    title: "Ancestor",
    parents: ["hugh-c-h-maxwell", "marie-odile-menard"],
    spouses: ["caroline-m-maxwell"],
    children: ["eveline-h-maxwell"]
  }),
  familyMember({
    id: "caroline-m-maxwell",
    name: "Caroline M Maxwell",
    generation: 2,
    birthYear: 1813,
    deathYear: 1869,
    title: "Ancestor",
    parents: ["josiah-allen", "elizabeth-stephenson"],
    spouses: ["ferdinand-maxwell"],
    children: ["eveline-h-maxwell"]
  }),
  familyMember({
    id: "william-j-m-morrison",
    name: "William J M Morrison",
    generation: 3,
    birthYear: 1840,
    deathYear: 1882,
    title: "Ancestor",
    parents: ["william-r-morrison", "julia-jarret"],
    spouses: ["eveline-h-maxwell"],
    children: ["william-m-morrison-ancestor"]
  }),
  familyMember({
    id: "eveline-h-maxwell",
    name: "Eveline H Maxwell",
    generation: 3,
    birthYear: 1839,
    deathYear: 1883,
    title: "Ancestor",
    parents: ["ferdinand-maxwell", "caroline-m-maxwell"],
    spouses: ["william-j-m-morrison"],
    children: ["william-m-morrison-ancestor"]
  }),
  familyMember({
    id: "william-m-morrison-ancestor",
    name: "William M Morrison",
    generation: 4,
    title: "Ancestor",
    parents: ["william-j-m-morrison", "eveline-h-maxwell"],
    spouses: ["sophia-hartman"],
    children: ["jarrett-j-morrison"]
  }),
  familyMember({
    id: "sophia-hartman",
    name: "Sophia Hartman",
    generation: 4,
    title: "Ancestor",
    spouses: ["william-m-morrison-ancestor"],
    children: ["jarrett-j-morrison"]
  }),
  familyMember({
    id: "john-joseph-link",
    name: "John Joseph Link",
    generation: 4,
    title: "Ancestor",
    spouses: ["julia-gimber"],
    children: ["afra-bertha-link"]
  }),
  familyMember({
    id: "julia-gimber",
    name: "Julia Gimber",
    generation: 4,
    title: "Ancestor",
    spouses: ["john-joseph-link"],
    children: ["afra-bertha-link"]
  }),
  familyMember({
    id: "august-b-voelkerding",
    name: "August B Voelkerding",
    generation: 4,
    title: "Ancestor",
    spouses: ["sabina-ruebling"],
    children: ["leo-volkering"]
  }),
  familyMember({
    id: "sabina-ruebling",
    name: "Sabina Ruebling",
    generation: 4,
    title: "Ancestor",
    spouses: ["august-b-voelkerding"],
    children: ["leo-volkering"]
  }),
  familyMember({
    id: "john-henry-duebbert",
    name: "John Henry Duebbert",
    generation: 4,
    title: "Ancestor",
    spouses: ["marie-elise-dufendack"],
    children: ["ellen-duebbert"]
  }),
  familyMember({
    id: "marie-elise-dufendack",
    name: "Marie Elise Dufendack",
    generation: 4,
    title: "Ancestor",
    spouses: ["john-henry-duebbert"],
    children: ["ellen-duebbert"]
  }),
  familyMember({
    id: "leo-c-bloess",
    name: "Leo C. Bloess",
    generation: 4,
    title: "Ancestor",
    spouses: ["selma-schmitt"],
    children: ["herman-bloess"]
  }),
  familyMember({
    id: "selma-schmitt",
    name: "Selma Schmitt",
    generation: 4,
    title: "Ancestor",
    spouses: ["leo-c-bloess"],
    children: ["herman-bloess"]
  }),
  familyMember({
    id: "albia-meredith-parks",
    name: "Albia Meredith Parks",
    generation: 4,
    title: "Ancestor",
    spouses: ["josie-ella-piccard"],
    children: ["marvalee-parks"]
  }),
  familyMember({
    id: "josie-ella-piccard",
    name: "Josie Ella Piccard",
    generation: 4,
    title: "Ancestor",
    spouses: ["albia-meredith-parks"],
    children: ["marvalee-parks"]
  }),
  familyMember({
    id: "oscar-a-wagner",
    name: "Oscar A Wagner",
    generation: 4,
    title: "Ancestor",
    spouses: ["frederike-f-moerschel"],
    children: ["rudolph-s-wagner"]
  }),
  familyMember({
    id: "frederike-f-moerschel",
    name: "Frederike F Moerschel",
    generation: 4,
    title: "Ancestor",
    spouses: ["oscar-a-wagner"],
    children: ["rudolph-s-wagner"]
  }),
  familyMember({
    id: "arthur-lewis-wasson",
    name: "Arthur Lewis Wasson",
    generation: 4,
    title: "Ancestor",
    spouses: ["elizabeth-j-burnett"],
    children: ["sue-ellen-w-wagner"]
  }),
  familyMember({
    id: "elizabeth-j-burnett",
    name: "Elizabeth J Burnett",
    generation: 4,
    title: "Ancestor",
    spouses: ["arthur-lewis-wasson"],
    children: ["sue-ellen-w-wagner"]
  }),
  familyMember({
    id: "jarrett-j-morrison",
    name: "Jarrett J Morrison",
    generation: 5,
    birthYear: 1886,
    deathYear: 1970,
    title: "Ancestor",
    parents: ["william-m-morrison-ancestor", "sophia-hartman"],
    spouses: ["afra-bertha-link"],
    children: ["arlen-edward-morrison"]
  }),
  familyMember({
    id: "afra-bertha-link",
    name: "Afra Bertha Link",
    generation: 5,
    birthYear: 1887,
    deathYear: 1970,
    title: "Ancestor",
    parents: ["john-joseph-link", "julia-gimber"],
    spouses: ["jarrett-j-morrison"],
    children: ["arlen-edward-morrison"]
  }),
  familyMember({
    id: "leo-volkering",
    name: "Leo Volkering",
    generation: 5,
    title: "Ancestor",
    parents: ["august-b-voelkerding", "sabina-ruebling"],
    spouses: ["ellen-duebbert"],
    children: ["lenora-a-volkering"]
  }),
  familyMember({
    id: "ellen-duebbert",
    name: "Ellen Duebbert",
    generation: 5,
    deathYear: 1981,
    title: "Ancestor",
    parents: ["john-henry-duebbert", "marie-elise-dufendack"],
    spouses: ["leo-volkering"],
    children: ["lenora-a-volkering"]
  }),
  familyMember({
    id: "herman-bloess",
    name: "Herman Bloess",
    generation: 5,
    birthYear: 1896,
    deathYear: 1972,
    title: "Ancestor",
    parents: ["leo-c-bloess", "selma-schmitt"],
    spouses: ["marvalee-parks"],
    children: ["john-allen-bloess"]
  }),
  familyMember({
    id: "marvalee-parks",
    name: "Marvalee Parks",
    generation: 5,
    birthYear: 1899,
    deathYear: 1980,
    title: "Ancestor",
    parents: ["albia-meredith-parks", "josie-ella-piccard"],
    spouses: ["herman-bloess"],
    children: ["john-allen-bloess"]
  }),
  familyMember({
    id: "rudolph-s-wagner",
    name: "Rudolph S Wagner",
    generation: 5,
    birthYear: 1905,
    deathYear: 1972,
    title: "Ancestor",
    parents: ["oscar-a-wagner", "frederike-f-moerschel"],
    spouses: ["sue-ellen-w-wagner"],
    children: ["lydia-irene-wagner"]
  }),
  familyMember({
    id: "sue-ellen-w-wagner",
    name: "Sue Ellen W Wagner",
    generation: 5,
    birthYear: 1906,
    deathYear: 1992,
    title: "Ancestor",
    parents: ["arthur-lewis-wasson", "elizabeth-j-burnett"],
    spouses: ["rudolph-s-wagner"],
    children: ["lydia-irene-wagner"]
  }),
  familyMember({
    id: "arlen-edward-morrison",
    name: "Arlen Edward Morrison",
    generation: 6,
    birthYear: 1932,
    deathYear: 1996,
    title: "Grandparent",
    parents: ["jarrett-j-morrison", "afra-bertha-link"],
    spouses: ["lenora-a-volkering"],
    children: ["clark-edward-morrison"]
  }),
  familyMember({
    id: "lenora-a-volkering",
    name: "Lenora A Volkering",
    generation: 6,
    birthYear: 1932,
    deathYear: 2020,
    title: "Grandparent",
    parents: ["leo-volkering", "ellen-duebbert"],
    spouses: ["arlen-edward-morrison"],
    children: ["clark-edward-morrison"]
  }),
  familyMember({
    id: "john-allen-bloess",
    name: "John Allen Bloess",
    generation: 6,
    birthYear: 1927,
    deathYear: 2015,
    title: "Grandparent",
    parents: ["herman-bloess", "marvalee-parks"],
    spouses: ["lydia-irene-wagner"],
    children: ["susan-leigh-morrison"]
  }),
  familyMember({
    id: "lydia-irene-wagner",
    name: "Lydia Irene Wagner",
    generation: 6,
    birthYear: 1932,
    deathYear: 1983,
    title: "Grandparent",
    parents: ["rudolph-s-wagner", "sue-ellen-w-wagner"],
    spouses: ["john-allen-bloess"],
    children: ["susan-leigh-morrison"]
  }),
  familyMember({
    id: "clark-edward-morrison",
    name: "Clark Edward Morrison",
    generation: 7,
    birthYear: 1959,
    deathYear: "Living",
    title: "Parent",
    parents: ["arlen-edward-morrison", "lenora-a-volkering"],
    spouses: ["susan-leigh-morrison"],
    children: ["william-m-morrison"]
  }),
  familyMember({
    id: "susan-leigh-morrison",
    name: "Susan Leigh Morrison",
    generation: 7,
    birthYear: 1960,
    deathYear: "Living",
    title: "Parent",
    parents: ["john-allen-bloess", "lydia-irene-wagner"],
    spouses: ["clark-edward-morrison"],
    children: ["william-m-morrison"]
  }),
  familyMember({
    id: "william-m-morrison",
    name: "William M Morrison",
    generation: 8,
    birthYear: 1995,
    deathYear: "Living",
    title: "Central Person",
    parents: ["clark-edward-morrison", "susan-leigh-morrison"]
  })
];

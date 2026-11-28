const words = [
  // --- Christianity: Terms ---
  { id: "polytheism", term: "Polytheism", definition: "Belief in and worship of multiple gods.", image: "" },
  { id: "monotheism", term: "Monotheism", definition: "Belief in and worship of a single god.", image: "" },
  { id: "jewish-religion", term: "Jewish Religion", definition: "The monotheistic faith of the Jewish people, based on the Hebrew Bible and belief in one God.", image: "" },
  { id: "old-testament", term: "Old Testament / Hebrew Bible", definition: "The collection of religious texts sacred to Judaism, later adopted by Christians as the first part of the Bible.", image: "" },
  { id: "ten-commandments", term: "Ten Commandments", definition: "A set of moral and religious laws believed to have been given to Moses by God, central to Jewish and Christian ethics.", image: "" },
  { id: "prophet", term: "Prophet", definition: "A person regarded as speaking for or interpreting the will of God.", image: "" },
  { id: "temple-of-jerusalem", term: "Temple of Jerusalem", definition: "The central place of worship for ancient Judaism, built in Jerusalem.", image: "" },
  { id: "diaspora", term: "Diaspora", definition: "The dispersion of the Jewish people outside of their traditional homeland.", image: "" },
  { id: "messiah", term: "Messiah", definition: "In Jewish and Christian belief, a savior or liberator sent by God.", image: "" },
  { id: "christian-religion", term: "Christian Religion", definition: "The monotheistic faith based on the life and teachings of Jesus Christ.", image: "" },
  { id: "baptism", term: "Baptism", definition: "A ritual of purification using water, symbolizing spiritual cleansing and entry into the Christian faith.", image: "" },
  { id: "holy-communion", term: "Holy Communion (Lord's Supper)", definition: "A Christian ritual commemorating Jesus' last meal with his disciples.", image: "" },
  { id: "apostle", term: "Apostle", definition: "One of the original followers of Jesus, sent out to spread his teachings.", image: "" },
  { id: "mission", term: "Mission", definition: "The act of spreading a religion's teachings to new regions or people.", image: "" },
  { id: "bible", term: "Bible", definition: "The sacred scripture of Christianity, made up of the Old and New Testaments.", image: "" },
  { id: "new-testament", term: "New Testament", definition: "The second part of the Christian Bible, focused on the life of Jesus and the early Church.", image: "" },
  { id: "gospel", term: "Gospel", definition: "One of the four biblical accounts of Jesus' life and teachings, written by Matthew, Mark, Luke, and John.", image: "" },
  { id: "martyrs", term: "Martyrs", definition: "People who suffered or died for their religious beliefs.", image: "" },
  { id: "bishop", term: "Bishop", definition: "A senior Christian clergy member overseeing a diocese.", image: "" },
  { id: "episkopos", term: "Episkopos", definition: "The Greek word for 'overseer,' the origin of the word 'bishop.'", image: "" },
  { id: "metropolitan", term: "Metropolitan", definition: "A bishop with authority over the other bishops of a province.", image: "" },
  { id: "presbyter", term: "Presbyter", definition: "An elder or priest in the early Christian church.", image: "" },
  { id: "synod", term: "Synod", definition: "An official assembly of church leaders convened to decide on doctrine.", image: "" },

  // --- Christianity: Names ---
  { id: "jesus", term: "Jesus", definition: "A Jewish preacher born in Bethlehem and raised in Nazareth, regarded by Christians as the Messiah and the central figure of Christianity.", image: "" },
  { id: "saint-peter", term: "Saint Peter", definition: "One of Jesus' twelve apostles, who led the first Christian congregation in Jerusalem.", image: "" },
  { id: "saint-paul", term: "Saint Paul", definition: "Formerly Saul, a persecutor of Christians who converted after a vision of Jesus and became a key apostle spreading Christianity across the Roman Empire.", image: "" },
  { id: "constantine", term: "Constantine", definition: "Roman emperor who issued the Edict of Milan in 313 AD, legalizing Christianity throughout the Empire.", image: "" },

  // --- Christianity: Chronology ---
  { id: "christian-chronology", term: "Christian Chronology (BC/AD)", definition: "The dating system marking years before and after the traditional birth year of Jesus Christ.", image: "" },
  { id: "edict-of-milan", term: "Edict of Milan (313 AD)", definition: "A proclamation by Emperor Constantine that made Christianity a freely practicable religion in the Roman Empire.", image: "" },
  { id: "council-of-nicaea", term: "Council of Nicaea (325 AD)", definition: "A gathering of Christian bishops where the doctrine of the Holy Trinity was established.", image: "" },
  { id: "fall-of-western-rome", term: "Fall of the Western Roman Empire (476 AD)", definition: "The collapse of Roman authority in Western Europe, marking the traditional end of the ancient world.", image: "" },

  // --- Christianity: Topography (with maps) ---
    { id: "jerusalem", term: "Jerusalem", definition: "A city in the Middle East sacred to Judaism and Christianity, central to the early Church.", image: "", mapBox: "35.14,31.72,35.28,31.82" },
  { id: "canaan", term: "Canaan", definition: "An ancient region roughly corresponding to modern Israel and Palestine, referred to in biblical texts.", image: "", mapBox: "34.2,30.9,36.0,33.3" },
  { id: "judea", term: "Judea", definition: "A Roman province in the southern part of ancient Palestine, where Jesus lived and preached.", image: "", mapBox: "34.8,31.2,35.6,31.9" },
  { id: "israel", term: "Israel", definition: "The historic homeland of the Jewish people, and the modern state in the same region.", image: "", mapBox: "34.2,29.4,35.9,33.4" },
  { id: "palestine", term: "Palestine", definition: "The historic region in the eastern Mediterranean encompassing modern Israel and the Palestinian territories.", image: "", mapBox: "34.2,31.2,35.6,32.6" },
  { id: "bethlehem", term: "Bethlehem", definition: "A town near Jerusalem traditionally recognized as the birthplace of Jesus.", image: "", mapBox: "35.16,31.67,35.25,31.74" },

  // --- Hungary Foundation: Names ---
  { id: "geza", term: "Géza", definition: "Grand Prince of Hungary (c. 945/950–997) and father of Stephen I, who adopted Roman Catholicism and steered Hungary toward the West.", image: "" },
  { id: "istvan", term: "István (Stephen I)", definition: "First King of Hungary (975–1038), originally named Vajk, who established the Christian Hungarian kingdom and was crowned around 1000/1001.", image: "" },
  { id: "koppany", term: "Koppány", definition: "A clan leader who claimed the throne by seniority rather than primogeniture and was defeated by Stephen at Veszprém in 997.", image: "" },
  { id: "gyula", term: "Gyula", definition: "The clan leader of Transylvania, defeated by Stephen in 1003.", image: "" },
  { id: "ajtony", term: "Ajtony", definition: "The last independent clan leader in Hungary, defeated by Stephen in 1030.", image: "" },
  { id: "imre", term: "Imre", definition: "Stephen I's only surviving son and heir, educated by Saint Gerard of Csanád, who died at 24 in a hunting accident in 1031 without children.", image: "" },
  { id: "saint-gerard", term: "Saint Gerard of Csanád", definition: "A Venetian Benedictine scholar who gave Prince Imre a strict, scholarly education.", image: "" },
  { id: "vazul", term: "Vazul", definition: "Stephen I's cousin and next in line for succession, imprisoned and blinded by Stephen for following pagan customs.", image: "" },
  { id: "orseolo-peter", term: "Peter Orseolo", definition: "Named by Stephen I as his successor after promising to protect Stephen's wife, though he later placed her under house arrest.", image: "" },
  { id: "conrad-ii", term: "Conrad II", definition: "Holy Roman Emperor whose 1030 attack on Hungary was repelled by Stephen I, leading to formal recognition of Hungarian independence.", image: "" },
  { id: "pope-sylvester-ii", term: "Pope Sylvester II", definition: "The pope associated with granting Stephen I his royal crown, cementing Hungary's place in Western Christendom.", image: "" },

  // --- Hungary Foundation: Terms ---
  { id: "primogeniture", term: "Primogeniture", definition: "A system of inheritance in which the first-born son inherits the throne; the Western practice championed by Stephen I.", image: "" },
  { id: "seniority", term: "Seniority (succession)", definition: "A system of succession in which rule passes to the eldest surviving male relative rather than a direct son; championed by Koppány.", image: "" },
  { id: "bailiff", term: "Bailiff", definition: "A royal official who acted as both military leader and judge within a county, responsible for collecting taxes.", image: "" },
  { id: "county", term: "County", definition: "An administrative district established under Stephen I, each centered on a castle district.", image: "" },
  { id: "palatine", term: "Palatine", definition: "The royal judge who led the royal assembly of advisors and represented the king.", image: "" },
  { id: "tithe", term: "Tithe", definition: "A mandatory church tax introduced under Stephen I.", image: "" },
  { id: "archbishopric", term: "Archbishopric", definition: "A senior ecclesiastical division led by an archbishop; Hungary's were established at Esztergom and Kalocsa.", image: "" },
  { id: "apostolic-king", term: "Apostolic King", definition: "A title given to Stephen I reflecting his role in spreading and organizing Christianity throughout Hungary.", image: "" },
  { id: "private-possession", term: "Private Possession", definition: "Land personally controlled by the king rather than distributed to nobles; Stephen I held roughly two-thirds of Hungary's land this way.", image: "" },

  // --- Hungary Foundation: Places (with maps) ---
   { id: "veszprem", term: "Veszprém", definition: "The site of Stephen I's decisive 997 victory over Koppány.", image: "", mapBox: "17.85,47.06,17.97,47.13" },
  { id: "szekesfehervar", term: "Székesfehérvár", definition: "The city where Stephen I was crowned king of Hungary.", image: "", mapBox: "18.36,47.15,18.48,47.22" },
  { id: "esztergom-kalocsa", term: "Esztergom and Kalocsa", definition: "The two archbishoprics established under Stephen I, forming the backbone of Hungary's early church administration.", image: "", mapBox: "18.5,46.5,19.0,47.8" },

  // --- Mongol Invasion: Names ---
  { id: "julianus", term: "Friar Julianus", definition: "A Dominican friar sent east by Béla IV in 1235 who located the distant Hungarian relatives in Magna Hungary and warned of the coming Mongol threat.", image: "" },
  { id: "genghis-khan", term: "Genghis Khan", definition: "The leader who united the Mongol tribes and drove their territorial expansion, setting the stage for the invasion of Hungary.", image: "" },
  { id: "batu-khan", term: "Batu Khan", definition: "The Mongol commander who led the invasion of Hungary and the victory at the Battle of Muhi in 1241.", image: "" },
  { id: "kotony", term: "Kötöny", definition: "The leader of the Cumans in Hungary, killed by Hungarian nobles, which prompted the Cumans to abandon Hungary before the Mongol invasion.", image: "" },
  { id: "bela-iv", term: "Béla IV", definition: "King of Hungary (1235–1270) during the Mongol invasion, who fled to Austria after the Battle of Muhi and later led the kingdom's reconstruction.", image: "" },

  // --- Mongol Invasion: Terms ---
  { id: "friar", term: "Friar", definition: "A member of a Christian religious order, often sent on missionary or diplomatic journeys, such as Julianus.", image: "" },
  { id: "cumans", term: "Cumans", definition: "A nomadic people invited into Hungary for protection against the Mongols, later granted land and, eventually, noble privileges.", image: "" },
  { id: "battle-of-muhi", term: "Battle of Muhi", definition: "The decisive battle of April 10–11, 1241, where the Mongol army under Batu Khan crushed Hungarian forces.", image: "" },

  // --- Mongol Invasion: Places (with maps) ---
   { id: "muhi", term: "Muhi", definition: "The site of the 1241 battle where the Mongols decisively defeated the Hungarian army.", image: "", mapBox: "20.65,48.0,20.9,48.17" },
  { id: "magna-hungary", term: "Magna Hungary", definition: "A distant eastern region where Friar Julianus located relatives of the Hungarians and the Cuman tribe.", image: "", mapBox: "52.0,52.5,60.0,57.0" },
  { id: "island-of-rabbits", term: "Island of Rabbits", definition: "The island where Béla IV's daughter Margaret became a nun after being offered to God.", image: "", mapBox: "19.03,47.52,19.07,47.55" },

  // --- Charles Robert: Names ---
  { id: "wenceslas-of-bohemia", term: "Wenceslas of Bohemia (Premysl Vencel)", definition: "Son of the Bohemian king, crowned King of Hungary in 1301 at a young age; returned to Bohemia after his father's death.", image: "" },
  { id: "otto-of-bavaria", term: "Otto of Wittelsbach", definition: "Duke of Bavaria, crowned King of Hungary in 1305; later captured by a Transylvanian warlord, stripped of his crown, and forced to flee.", image: "" },
  { id: "charles-robert", term: "Charles Robert", definition: "King of Hungary from 1308 (fully validated in 1310), who centralized royal power, reformed the economy, and founded a new ruling system based on honor-lands.", image: "" },
  { id: "andrew-iii", term: "Andrew III", definition: "The last Hungarian king of the Árpád dynasty, whose death without a male heir in 1301 triggered a succession crisis.", image: "" },
  { id: "laszlo-kan", term: "László Kán", definition: "A powerful noble who gave up the Holy Crown of Hungary to Charles Robert through diplomatic negotiation rather than war.", image: "" },
  { id: "amade-aba", term: "Amádé Aba", definition: "An oligarch defeated by Charles Robert at the Battle of Rozgony in 1312.", image: "" },
  { id: "kopasz-borsa", term: "Kopasz Borsa", definition: "An oligarch defeated alongside Amádé Aba at the Battle of Rozgony in 1312.", image: "" },
  { id: "mate-csak", term: "Máté Csák", definition: "A powerful oligarch who resisted Charles Robert's rule until his death in 1321, after which his lands came under royal control.", image: "" },
  { id: "felician-zach", term: "Felicián Zách", definition: "A former supporter of Máté Csák who attempted to assassinate the royal family at Visegrád in 1330, reportedly in revenge for an assault on his daughter.", image: "" },
  { id: "casimir-iii", term: "Casimir III", definition: "King of Poland who made a succession agreement with Charles Robert: if he died without a male heir, Charles Robert's son Louis would inherit the Polish throne.", image: "" },
  { id: "louis", term: "Louis (son of Charles Robert)", definition: "The older son of Charles Robert, positioned to inherit the Polish throne under treaty with Casimir III.", image: "" },
  { id: "andras", term: "András (son of Charles Robert)", definition: "The younger son of Charles Robert, arranged to marry Joanna of Naples as part of a diplomatic alliance.", image: "" },
  { id: "joanna-of-naples", term: "Joanna of Naples", definition: "Heir to the throne of Naples, arranged to marry András, the younger son of Charles Robert.", image: "" },

  // --- Charles Robert: Terms ---
  { id: "divide-et-impera", term: "Divide et Impera", definition: "Latin for 'divide and rule' — a strategy of turning rival nobles against each other to weaken their collective power.", image: "" },
  { id: "honor-lands", term: "Honor-lands", definition: "Land grants tied to a title rather than owned outright; both the land and title could be revoked by the king, keeping barons dependent on royal favor.", image: "" },
  { id: "banderia-army", term: "Banderia Army", definition: "A military system combining the king's own troops with the private armies (banderia) of barons and counties, each fighting under its own banner.", image: "" },
  { id: "urbura", term: "Urbura", definition: "A mining reform introduced by Charles Robert to boost royal income from mining while preserving good relations with landlords.", image: "" },
  { id: "debasement", term: "Debasement", definition: "The practice of reducing a coin's precious metal content to generate royal income, common before Charles Robert's monetary reform.", image: "" },
  { id: "golden-forint", term: "Golden Forint", definition: "A stable, high-value gold coin introduced by Charles Robert in 1325 to replace the old system of yearly currency debasement.", image: "" },
  { id: "gate-tax", term: "Gate Tax", definition: "A tax introduced to replace the royal income previously generated through currency debasement.", image: "" },
  { id: "customs-duty", term: "Customs Duty (Thirtieth)", definition: "A trade tax, also called the thirtieth, introduced to replace income lost after ending currency debasement.", image: "" },

  // --- Charles Robert: Places (with maps) ---
    { id: "rozgony", term: "Rozgony", definition: "Site of Charles Robert's decisive 1312 victory over the oligarchs Amádé Aba and Kopasz Borsa.", image: "", mapBox: "21.25,48.72,21.42,48.82" },
  { id: "visegrad-summit", term: "Visegrád Summit (1335)", definition: "A meeting between Hungary, Bohemia, and Poland aimed at agreeing on a new trade route bypassing Vienna and forming a wider alliance.", image: "", mapBox: "18.92,47.76,19.03,47.81" },
  { id: "kormocbanya", term: "Körmöcbánya (Kremnica)", definition: "A mining town developed under Charles Robert to boost precious metal extraction.", image: "", mapBox: "18.87,48.68,18.97,48.75" },
  { id: "selmecbanya", term: "Selmecbánya (Banská Štiavnica)", definition: "A major silver mining town developed during Charles Robert's reign.", image: "", mapBox: "18.84,48.42,18.95,48.49" },
  { id: "besztercebanya", term: "Besztercebánya (Banská Bystrica)", definition: "A mining town that grew prosperous under Charles Robert's mining reforms.", image: "", mapBox: "19.1,48.70,19.21,48.78" },
    // --- Matthias: Names ---
  { id: "janos-hunyadi", term: "János Hunyadi", definition: "A Hungarian nobleman and successful military commander against the Ottomans, who served as governor and regent for the young Ladislaus V before dying of plague in 1456.", image: "" },
  { id: "laszlo-hunyadi", term: "László Hunyadi", definition: "János Hunyadi's elder son, who tried to seize power in Hungary and killed Ulrik Cillei, for which he was executed by Ladislaus V in 1457.", image: "" },
  { id: "mihaly-szilagyi", term: "Mihály Szilágyi", definition: "An influential baron and brother-in-law of János Hunyadi, who led the Hunyadi league, secured Matthias's election as king, and served as his governor and later as a military leader against the Turks.", image: "" },
  { id: "ulrik-cillei", term: "Ulrik Cillei", definition: "A powerful rival baron killed by László Hunyadi, triggering László's own execution by King Ladislaus V.", image: "" },
  { id: "laszlo-v", term: "Ladislaus V", definition: "King of Hungary who executed László Hunyadi in 1457 and took the young Matthias Hunyadi hostage to Prague, where he died suddenly of illness.", image: "" },
  { id: "vitez-janos", term: "Vitéz János", definition: "A Hungarian churchman who, alongside Janus Pannonius, conspired with dissatisfied barons against Matthias in 1471.", image: "" },
  { id: "janus-pannonius", term: "Janus Pannonius", definition: "A renowned Hungarian humanist poet who joined Vitéz János's failed 1471 plot against King Matthias.", image: "" },
  { id: "frederick-iii", term: "Frederick III", definition: "Holy Roman Emperor who held the Holy Crown of Hungary until Matthias bought it back under the Treaty of Wiener Neustadt in 1463, and against whom Matthias later declared war.", image: "" },
  { id: "catherine-of-podebrady", term: "Catherine of Poděbrady", definition: "Daughter of the King of Bohemia, whose promised marriage to Matthias was one of the early challenges of his reign.", image: "" },
  { id: "pal-kinizsi", term: "Pál Kinizsi", definition: "A Hungarian general who won a decisive victory over the Ottomans at the Battle of Kenyérmező in 1479.", image: "" },
  { id: "bayezid-ii", term: "Bayezid II", definition: "The Ottoman sultan who signed a peace treaty with Matthias in 1483, ending Hungarian-Ottoman warfare until 1520.", image: "" },
  { id: "beatrice-of-naples", term: "Beatrice of Naples", definition: "Matthias's wife, who in 1476 helped bring the Italian Renaissance to the Hungarian royal court.", image: "" },
  { id: "janos-corvin", term: "János Corvin", definition: "Matthias's illegitimate son, whom he unsuccessfully tried to establish as his heir to the Hungarian throne.", image: "" },

  // --- Matthias: Terms ---
  { id: "garai-cillei-league", term: "Garai-Cillei League", definition: "A powerful alliance of barons that opposed László Hunyadi's attempt to seize power in Hungary.", image: "" },
  { id: "hunyadi-league", term: "Hunyadi League", definition: "The faction of nobles loyal to the Hunyadi family, led by Mihály Szilágyi, who secured Matthias's election as king.", image: "" },
  { id: "hearth-tax", term: "Hearth Tax (füstpénz)", definition: "A tax replacing the old gate tax under Matthias, with previous exemptions abolished so that all households were required to pay.", image: "" },
  { id: "exemptions", term: "Exemptions", definition: "Previous exceptions from taxation, abolished under Matthias so that everyone was required to pay.", image: "" },
  { id: "duty-of-the-crown", term: "Duty of the Crown", definition: "The renamed version of the old 'thirtieth' customs duty under Matthias's reign.", image: "" },
  { id: "extraordinary-war-tax", term: "Extraordinary War Tax", definition: "A tax collected several times a year under Matthias to fund national defense and the army, eventually making up half of royal income.", image: "" },
  { id: "black-army", term: "Black Army", definition: "Matthias's professional mercenary force, paid a monthly salary and controlled directly by the king, more expensive but more effective than traditional feudal levies.", image: "" },
  { id: "treaty-of-wiener-neustadt", term: "Treaty of Wiener Neustadt (1463)", definition: "An agreement in which Matthias bought back the Holy Crown of Hungary from Frederick III, promising the throne to the Habsburgs if he died without a male heir.", image: "" },
  { id: "estates", term: "Estates", definition: "The assembled representatives of the nobility and other privileged groups, whom Matthias was required to consult and summon annually early in his reign.", image: "" },
  { id: "bibliotheca-corviniana", term: "Bibliotheca Corviniana", definition: "Matthias's famous royal library, one of the greatest collections of books and manuscripts in Renaissance Europe.", image: "" },

  // --- Matthias: Places (with maps) ---
  { id: "kenyermezo", term: "Kenyérmező", definition: "The site in Transylvania of Pál Kinizsi's decisive 1479 victory over an invading Ottoman army.", image: "", mapBox: "23.0,46.0,24.0,46.6" },
  { id: "visegrad-castle", term: "Visegrád Castle", definition: "A royal castle rebuilt in Renaissance style during Matthias's reign.", image: "", mapBox: "18.92,47.76,19.03,47.81" },
  { id: "bohemia-region", term: "Bohemia", definition: "A kingdom whose throne Matthias campaigned for in 1468 and 1474, though he never ruled it in full.", image: "", mapBox: "12.0,48.5,16.8,51.1" },
  { id: "moravia", term: "Moravia", definition: "A region Matthias secured for himself during his campaigns for the Bohemian throne.", image: "", mapBox: "15.5,48.5,18.0,50.3" },
  { id: "silesia", term: "Silesia", definition: "A region Matthias secured for himself alongside Moravia during his Bohemian campaigns.", image: "", mapBox: "14.5,49.5,18.5,51.5" },
  { id: "vienna", term: "Vienna", definition: "The capital of Frederick III's territories, occupied by Matthias in 1485 and made his new capital.", image: "", mapBox: "16.18,48.12,16.50,48.32" },

  // --- Age of Exploration: Names ---
  { id: "bartholomeu-dias", term: "Bartholomeu Dias", definition: "Portuguese explorer who in 1487 reached the southern tip of Africa, the Cape of Good Hope, proving Africa could be circumnavigated.", image: "" },
  { id: "vasco-da-gama", term: "Vasco da Gama", definition: "Portuguese explorer who reached India in 1497–1498, establishing a direct sea trade route to the East.", image: "" },
  { id: "christopher-columbus", term: "Christopher Columbus", definition: "Explorer whose 1492 voyage, intended to reach Asia, instead led to the European discovery of the Americas.", image: "" },
  { id: "amerigo-vespucci", term: "Amerigo Vespucci", definition: "Explorer and cartographer who, at the start of the 16th century, argued that the Americas were a separate continent rather than part of Asia; the continent was later named after him.", image: "" },
  { id: "ferdinand-magellan", term: "Ferdinand Magellan", definition: "Explorer whose 1519–1522 expedition completed the first circumnavigation of the globe, proving the Earth is spherical, though he died during the voyage.", image: "" },
  { id: "martin-waldseemuller", term: "Martin Waldseemüller", definition: "A cartographer who used Amerigo Vespucci's name to label the newly recognized continent 'America' on his maps.", image: "" },

  // --- Age of Exploration: Terms ---
  { id: "maps-tool", term: "Maps", definition: "Improved navigational charts that made long ocean voyages significantly less risky during the Age of Exploration.", image: "" },
  { id: "compass", term: "Compass", definition: "A navigational instrument used by sailors to determine direction at sea.", image: "" },
  { id: "sextant", term: "Sextant", definition: "A navigational instrument used to determine a ship's position by measuring the angle between celestial objects and the horizon.", image: "" },
  { id: "caravel", term: "Caravel", definition: "A fast, maneuverable ship design well suited to long ocean voyages, widely used by Portuguese and Spanish explorers.", image: "" },
  { id: "sailor-schools", term: "Sailor Schools", definition: "Dedicated schools, such as those established in Portugal, that trained skilled navigators for long ocean voyages.", image: "" },
  { id: "gold-hunger", term: "Gold Hunger", definition: "Europe's strong demand for gold to finance trade with the East, a key motivation behind the Age of Exploration.", image: "" },
  { id: "treaty-of-tordesillas", term: "Treaty of Tordesillas (1494)", definition: "A papal treaty setting a dividing line at 46°37' W longitude in the Americas between Portuguese and Spanish colonial claims.", image: "" },
  { id: "treaty-of-saragossa", term: "Treaty of Saragossa (1529)", definition: "A papal treaty setting a dividing line at 144°30' E longitude in Asia between Portuguese and Spanish colonial claims.", image: "" },
  { id: "colony", term: "Colony", definition: "A territory settled and controlled by a foreign power, typically for the extraction of resources and raw materials.", image: "" },
  { id: "conquistadors", term: "Conquistadors", definition: "Spanish and Portuguese soldiers and explorers who conquered territories in the Americas during the Age of Exploration.", image: "" },
  { id: "triangular-atlantic-trade", term: "Triangular Atlantic Trade", definition: "The transatlantic trade network linking Europe, Africa, and the Americas, through which enslaved Africans were transported to work in mines and on plantations.", image: "" },
  { id: "price-revolution", term: "Price Revolution", definition: "A sustained rise in the prices of industrial and agricultural goods across Europe, caused by the influx of silver and gold from the colonies.", image: "" },
  { id: "core-periphery-theory", term: "Core-Periphery Theory", definition: "A theory describing how Western Europe's economy modernized and grew after the Age of Exploration while Eastern and Central Europe fell behind in development.", image: "" },

  // --- Age of Exploration: Places (with maps) ---
  { id: "cape-of-good-hope", term: "Cape of Good Hope", definition: "The southern tip of Africa reached by Bartholomeu Dias in 1487, proving the continent could be circumnavigated.", image: "", mapBox: "18.2,-34.5,18.6,-34.1" },
    // --- Reformation: Names ---
  { id: "martin-luther", term: "Martin Luther", definition: "An Augustinian monk and theology professor who publicly criticized the sale of indulgences and launched the Reformation by posting his Ninety-Five Theses in 1517.", image: "" },
  { id: "pope-leo-x", term: "Pope Leo X", definition: "The pope who excommunicated Martin Luther in 1520 in response to his challenges to Church authority.", image: "" },
  { id: "charles-v", term: "Charles V", definition: "Holy Roman Emperor who declared Luther a heretic at the Edict of Worms in 1521.", image: "" },
  { id: "ulrich-zwingli", term: "Ulrich Zwingli", definition: "A Swiss reformer who, alongside John Calvin, helped establish the Reformed (Calvinist) Church.", image: "" },
  { id: "john-calvin", term: "John Calvin", definition: "A reformer who established Calvinism, centered on the doctrine of predestination, and created a theocratic government in Geneva.", image: "" },
  { id: "thomas-muntzer", term: "Thomas Müntzer", definition: "A radical reformer who rejected infant baptism and whose ideas, popular among the lower classes, were tied to the German Peasants' War.", image: "" },
  { id: "michael-servetus", term: "Michael Servetus", definition: "An Antitrinitarian theologian who denied the Holy Trinity and was burned at the stake in Geneva on Calvin's orders.", image: "" },
  { id: "johannes-gutenberg", term: "Johannes Gutenberg", definition: "Inventor of the printing press around 1440, whose technology helped spread Protestant ideas and boosted education across Europe.", image: "" },

  // --- Reformation: Terms ---
  { id: "patronage-of-arts", term: "Patronage of the Arts", definition: "Financial support of artists and art projects by wealthy or powerful figures, including Church leaders criticized for excessive spending before the Reformation.", image: "" },
  { id: "simony", term: "Simony", definition: "The practice of buying or selling Church offices and positions, widely criticized as corrupt before the Reformation.", image: "" },
  { id: "nepotism", term: "Nepotism", definition: "The practice of favoring relatives for positions of power, including within the Church hierarchy.", image: "" },
  { id: "letters-of-indulgence", term: "Letters of Indulgence (búcsúcédulák)", definition: "Documents sold by the Church promising reduced punishment for sin, whose sale became a central target of Martin Luther's criticism.", image: "" },
  { id: "ninety-five-theses", term: "Ninety-Five Theses", definition: "A list of ninety-five arguments against Church practices, especially the sale of indulgences, posted by Martin Luther on the Wittenberg church door in 1517.", image: "" },
  { id: "excommunication", term: "Excommunication", definition: "Formal exclusion from the Church, the penalty imposed on Martin Luther by Pope Leo X in 1520.", image: "" },
  { id: "heretic", term: "Heretic", definition: "A person holding beliefs considered to contradict official Church doctrine; Luther was declared one at the Edict of Worms.", image: "" },
  { id: "edict-of-worms", term: "Edict of Worms (1521)", definition: "A decree by Holy Roman Emperor Charles V formally declaring Martin Luther a heretic.", image: "" },
  { id: "diet-of-speyer", term: "Diet of Speyer (1529)", definition: "An imperial assembly at which supporters of reform issued a formal protest, giving rise to the term 'Protestantism.'", image: "" },
  { id: "protestantism", term: "Protestantism", definition: "The branch of Christianity originating from the protest issued at the Diet of Speyer in 1529, encompassing Lutheran, Calvinist, and other reformed traditions.", image: "" },
  { id: "predestination", term: "Predestination", definition: "The Calvinist doctrine holding that God has already determined who will be saved.", image: "" },
  { id: "virtue", term: "Virtue (as taught by Calvinism)", definition: "In Calvinist teaching, hard work was considered a moral virtue and a sign of God's favor.", image: "" },
  { id: "presbyters", term: "Presbyters", definition: "Church elders who, under the Calvinist consistory system, took part in overseeing and governing the Church.", image: "" },
  { id: "consistory", term: "Consistory", definition: "A democratic Church governing body in Calvinism in which presbyters participated in Church oversight.", image: "" },
  { id: "theocracy", term: "Theocracy", definition: "A system of government based on religious law, established by John Calvin in Geneva.", image: "" },
  { id: "anabaptism", term: "Anabaptism", definition: "A reform movement, associated with Thomas Müntzer, that rejected infant baptism in favor of baptism as an adult choice.", image: "" },
  { id: "german-peasants-war", term: "The German Peasants' War (1524–1525)", definition: "A major uprising of the German lower classes, connected to radical reformist ideas such as those of Thomas Müntzer.", image: "" },
  { id: "antitrinitarians", term: "Antitrinitarians", definition: "A reform movement that denied the Holy Trinity, teaching that there is only one God and that Jesus was merely human.", image: "" },
  { id: "unitarians", term: "Unitarians", definition: "A branch of Antitrinitarian belief that found refuge in Transylvania.", image: "" },
  { id: "peace-of-augsburg", term: "Peace of Augsburg (1555)", definition: "A treaty establishing that the ruler of a given territory could determine its official religion, temporarily easing religious conflict in the Holy Roman Empire.", image: "" },
  { id: "printing-press", term: "Printing Press", definition: "A technology invented by Johannes Gutenberg around 1440 that enabled the rapid spread of Protestant ideas and contributed to rising education across Europe.", image: "" },

  // --- Reformation: Places (with maps) ---
  { id: "germany", term: "Germany", definition: "The region at the heart of the Reformation, where Martin Luther began his challenge to Church authority.", image: "", mapBox: "5.9,47.3,15.0,55.1" },
  { id: "wittenberg", term: "Wittenberg", definition: "The German town where Martin Luther posted his Ninety-Five Theses on the church door in 1517.", image: "", mapBox: "12.56,51.84,12.68,51.90" },
  { id: "wartburg", term: "Wartburg Castle", definition: "The castle where Martin Luther hid and translated the Bible from Latin into German.", image: "", mapBox: "10.28,50.94,10.36,50.99" },
  { id: "geneva", term: "Geneva", definition: "The Swiss city where John Calvin established a Calvinist theocracy and where Michael Servetus was burned at the stake.", image: "", mapBox: "6.10,46.17,6.20,46.24" },
  { id: "transylvania-region", term: "Transylvania", definition: "A region that became a refuge for Unitarian Antitrinitarians fleeing persecution elsewhere in Europe.", image: "", mapBox: "22.5,45.5,26.5,47.5" }
];

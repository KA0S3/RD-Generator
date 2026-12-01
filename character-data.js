const pantheons = {
    "Greek": [
        { name: "Zeus", primary: "Sky", secondary: "Storms", tertiary: ["Nobility", "Order", "Justice"], myth: "Overthrows Titans to rule" },
        { name: "Poseidon", primary: "Oceans", secondary: "Water", tertiary: ["Earth", "Wrath", "Power"], myth: "Earthshaker contests cities" },
        { name: "Hades", primary: "Death", secondary: "Wealth", tertiary: ["Darkness", "Souls", "Earth"], myth: "Abducts Perseph, rules dead" },
        { name: "Hera", primary: "Hearth", secondary: "Nobility", tertiary: ["Order", "Life", "Vengeance"], myth: "Queen punishes Zeus’s lovers" },
        { name: "Athena", primary: "Instinct", secondary: "Civilization", tertiary: ["Craft", "War", "Justice"], myth: "Born from Zeus’s head aiding heroes" },
        { name: "Ares", primary: "War", secondary: "Blood", tertiary: ["Destruction", "Chaos", "Wrath"], myth: "Personifies war’s frenzy" },
        { name: "Apollo", primary: "Sun", secondary: "Music", tertiary: ["Healing", "Light", "Knowledge"], myth: "Slays Python and founds Delphi" },
        { name: "Artemis", primary: "Hunt", secondary: "Wilderness", tertiary: ["Moon", "Beasts", "Freedom"], myth: "Chaste huntress protects maidens" },
        { name: "Hermes", primary: "Travel", secondary: "Trade", tertiary: ["Trickery", "Luck", "Freedom"], myth: "Invents lyre & steals cattle" },
        { name: "Aphrodite", primary: "Love", secondary: "Beauty", tertiary: ["Passion", "Youth", "Zeal"], myth: "Born from sea foam and incites war" },
        { name: "Hephaestus", primary: "Craft", secondary: "Fire", tertiary: ["Metal", "Creation", "Earth"], myth: "Crippled smith forging wonders" },
        { name: "Dionysus", primary: "Passion", secondary: "Chaos", tertiary: ["Growth", "Freedom", "Nature"], myth: "God of wine liberates followers" },
        { name: "Demeter", primary: "Harvest", secondary: "Growth", tertiary: ["Nature", "Life", "Earth"], myth: "Searches for Perseph and makes seasons" },
        { name: "Hestia", primary: "Hearth", secondary: "Peace", tertiary: ["Protection", "Fire", "Balance"], myth: "Keeps hearth and avoids conflict" },
        { name: "Persephone", primary: "Renewal", secondary: "Twilight", tertiary: ["Nature", "Souls", "Death"], myth: "Abduction and annual return" }
    ],
    "Norse": [
        { name: "Odin", primary: "Knowledge", secondary: "Instinct", tertiary: ["Magic", "Secrets", "Fate"], myth: "Trades eye and hangs on tree for runes" },
        { name: "Thor", primary: "Storms", secondary: "Power", tertiary: ["Protection", "Valor", "War"], myth: "Hammer‑wielding giant‑slayer" },
        { name: "Loki", primary: "Trickery", secondary: "Deception", tertiary: ["Chaos", "Fire", "Ruin"], myth: "Trickster causes gods’ troubles" },
        { name: "Frigg", primary: "Fate", secondary: "Protection", tertiary: ["Secrets", "Hearth", "Instinct"], myth: "Knows but cannot alter fates" },
        { name: "Freya", primary: "Magic", secondary: "Love", tertiary: ["War", "Beauty", "Wealth"], myth: "Chooses half of the fallen and seeks lost love" },
        { name: "Freyr", primary: "Harvest", secondary: "Sun", tertiary: ["Growth", "Peace", "Wealth"], myth: "Gives up sword for love and ensures harvest" },
        { name: "Heimdall", primary: "Protection", secondary: "Light", tertiary: ["Order", "Will", "Valor"], myth: "Guards Bifrost and blows horn at doom" },
        { name: "Tyr", primary: "Justice", secondary: "Law", tertiary: ["Valor", "Nobility", "War"], myth: "Loses hand binding Fenrir" },
        { name: "Hel", primary: "Death", secondary: "Shadow", tertiary: ["Souls", "Void", "Darkness"], myth: "Rules underworld for those who die of sickness" },
        { name: "Baldr", primary: "Light", secondary: "Beauty", tertiary: ["Peace", "Glory", "Sun"], myth: "Beloved god slain by mistletoe" },
        { name: "Njord", primary: "Oceans", secondary: "Wealth", tertiary: ["Trade", "Travel", "Water"], myth: "Vanir sea‑god married to Skadi" },
        { name: "Idun", primary: "Youth", secondary: "Renewal", tertiary: ["Healing", "Life", "Growth"], myth: "Keeps apples of youth and is abducted" },
        { name: "Skadi", primary: "Frost", secondary: "Hunt", tertiary: ["Wilderness", "Beasts", "Wrath"], myth: "Giantess seeks compensation and hunts on skis" },
        { name: "Bragi", primary: "Music", secondary: "Knowledge", tertiary: ["Passion", "Craft", "Spirit"], myth: "Poet of gods who greets the dead" },
        { name: "Vidar", primary: "Vengeance", secondary: "Will", tertiary: ["Power", "Justice", "War"], myth: "Avenges Odin by killing Fenrir" }
    ],
    "Egyptian": [
        { name: "Ra", primary: "Sun", secondary: "Order", tertiary: ["Creation", "Sky", "Glory"], myth: "Sun god travels through sky and Duat" },
        { name: "Osiris", primary: "Death", secondary: "Life", tertiary: ["Renewal", "Souls", "Nature"], myth: "Murdered by Set, revived by Isis and judges dead" },
        { name: "Isis", primary: "Magic", secondary: "Healing", tertiary: ["Protection", "Instinct", "Life"], myth: "Revives Osiris and births Horus" },
        { name: "Horus", primary: "Sky", secondary: "Vengeance", tertiary: ["Nobility", "Justice", "War"], myth: "Battles Set and becomes king" },
        { name: "Set", primary: "Chaos", secondary: "Storms", tertiary: ["Destruction", "Darkness", "Ruin"], myth: "Kills Osiris, fights Horus, guards Ra" },
        { name: "Anubis", primary: "Souls", secondary: "Balance", tertiary: ["Twilight", "Protection", "Death"], myth: "God of mummification and psychopomp" },
        { name: "Thoth", primary: "Knowledge", secondary: "Instinct", tertiary: ["Time", "Secrets", "Magic"], myth: "Scribe of gods weighing hearts" },
        { name: "Bastet", primary: "Protection", secondary: "Beasts", tertiary: ["Hearth", "Passion", "Sun"], myth: "Cat goddess guarding homes" },
        { name: "Sekhmet", primary: "Wrath", secondary: "Blood", tertiary: ["Plague", "War", "Fire"], myth: "Sent to punish mankind and appeased with beer" },
        { name: "Nephthys", primary: "Shadow", secondary: "Protection", tertiary: ["Magic", "Death", "Darkness"], myth: "Guards Osiris and comforts the dead" },
        { name: "Hathor", primary: "Love", secondary: "Music", tertiary: ["Beauty", "Peace", "Passion"], myth: "Cow goddess of love and music" },
        { name: "Sobek", primary: "Water", secondary: "Beasts", tertiary: ["Power", "Wrath", "War"], myth: "Crocodile god of Nile" },
        { name: "Amun", primary: "Creation", secondary: "Spirit", tertiary: ["Secrets", "Sky", "Nobility"], myth: "Hidden merges with Ra and breathes life" },
        { name: "Nut", primary: "Sky", secondary: "Twilight", tertiary: ["Void", "Darkness", "Protection"], myth: "Sky goddess arches over earth and births sun" },
        { name: "Ptah", primary: "Craft", secondary: "Metal", tertiary: ["Civilization", "Creation", "Earth"], myth: "Crafts world with heart and tongue" }
    ],
    "Aboriginal": [
        { name: "Rainbow Serpent", primary: "Creation", secondary: "Water", tertiary: ["Life", "Nature", "Magic"], myth: "Creator shapes land and births laws" },
        { name: "Baiame", primary: "Sky", secondary: "Creation", tertiary: ["Law", "Knowledge", "Magic"], myth: "Sky father sets laws and creates" },
        { name: "Bunjil", primary: "Beasts", secondary: "Instinct", tertiary: ["Spirit", "Sky", "Creation"], myth: "Eaglehawk creator sets boundaries and laws" },
        { name: "Yhi", primary: "Sun", secondary: "Light", tertiary: ["Growth", "Spirit", "Creation"], myth: "Sun goddess awakens world" },
        { name: "Daramulum", primary: "Moon", secondary: "Spirit", tertiary: ["Law", "Wilderness", "Magic"], myth: "Son of Baiame guides initiations" },
        { name: "Mamaragan", primary: "Storms", secondary: "Wrath", tertiary: ["Destruction", "Air", "Power"], myth: "Lightning man throws st axes" },
        { name: "Altjira", primary: "Dreams", secondary: "Time", tertiary: ["Void", "Spirit", "Creation"], myth: "Dreamtime god creates world then leaves" },
        { name: "Barnumbirr", primary: "Travel", secondary: "Light", tertiary: ["Twilight", "Fortune", "Spirit"], myth: "Guides souls with morning star" },
        { name: "Wawalag Sisters", primary: "Growth", secondary: "Nature", tertiary: ["Beasts", "Blood", "Magic"], myth: "Sisters shape landscape and songs" },
        { name: "Gnowee", primary: "Sun", secondary: "Travel", tertiary: ["Hunt", "Love", "Light"], myth: "Mother searches for lost son carrying sun" },
        { name: "Wondjina", primary: "Storms", secondary: "Water", tertiary: ["Healing", "Spirit", "Creation"], myth: "Rain spirits control weather with blank faces" },
        { name: "Kunapipi", primary: "Earth", secondary: "Renewal", tertiary: ["Life", "Nature", "Magic"], myth: "Mother goddess births beings and rebirths souls" },
        { name: "Dirawong", primary: "Protection", secondary: "Beasts", tertiary: ["Knowledge", "Growth", "Nature"], myth: "Goanna spirit protects against Bunyip & teaches" },
        { name: "Bamapana", primary: "Trickery", secondary: "Chaos", tertiary: ["Deception", "Freedom", "Ruin"], myth: "Trickster breaks taboos to teach" },
        { name: "Tiddalik", primary: "Water", secondary: "Wealth", tertiary: ["Beasts", "Earth", "Ruin"], myth: "Frog drinks all water then laughs to release" }
    ],
    "Native American": [
        { name: "Coyote", primary: "Trickery", secondary: "Chaos", tertiary: ["Instinct", "Beasts", "Creation"], myth: "Trickster causes chaos and brings fire" },
        { name: "Raven", primary: "Trickery", secondary: "Light", tertiary: ["Magic", "Beasts", "Creation"], myth: "Steals sun and shapes world" },
        { name: "Thunderbirds", primary: "Storms", secondary: "Sky", tertiary: ["Valor", "Justice", "Power"], myth: "Powerful birds cause thunder and fight monsters" },
        { name: "Sedna", primary: "Oceans", secondary: "Beasts", tertiary: ["Wrath", "Water", "Death"], myth: "Sea goddess holds animals until appeased" },
        { name: "White Buffalo Calf Woman", primary: "Peace", secondary: "Law", tertiary: ["Fate", "Spirit", "Beasts"], myth: "Gives sacred pipe and tests hearts" },
        { name: "Manitou", primary: "Spirit", secondary: "Balance", tertiary: ["Nature", "Magic", "Creation"], myth: "Great Spirit pervades all things" },
        { name: "Kokopelli", primary: "Music", secondary: "Growth", tertiary: ["Passion", "Travel", "Trickery"], myth: "Humpbacked flute player spreads life" },
        { name: "Gluskabe", primary: "Valor", secondary: "Craft", tertiary: ["Protection", "Magic", "Trickery"], myth: "Shapes land, tames monsters, teaches people" },
        { name: "Wisakedjak", primary: "Trickery", secondary: "Beasts", tertiary: ["Travel", "Chaos", "Wilderness"], myth: "Survives flood and recreates land" },
        { name: "Spider Woman", primary: "Craft", secondary: "Earth", tertiary: ["Protection", "Instinct", "Creation"], myth: "Creates humans and teaches weaving" },
        { name: "Owasopo", primary: "Fire", secondary: "Music", tertiary: ["Passion", "Youth", "Spirit"], myth: "Sky spirits maintain order" },
        { name: "Nanabozho", primary: "Trickery", secondary: "Nature", tertiary: ["Beasts", "Life", "Will"], myth: "Creates animals and gifts medicine" },
        { name: "Gaoh", primary: "Air", secondary: "Sky", tertiary: ["Storms", "Power", "Nature"], myth: "Giant controlling four winds" },
        { name: "Onshe", primary: "Harvest", secondary: "Hunt", tertiary: ["Earth", "Growth", "Life"], myth: "Spirit ancestors guard mountain gates" },
        { name: "Wakan Tanka", primary: "Spirit", secondary: "Void", tertiary: ["Balance", "Sky", "Creation"], myth: "Great Mystery as all sacredness" }
    ],
    "Polynesian": [
        { name: "Kāne", primary: "Creation", secondary: "Light", tertiary: ["Sky", "Life", "Water"], myth: "High god creates humans and springs" },
        { name: "Kū", primary: "War", secondary: "Valor", tertiary: ["Glory", "Blood", "Power"], myth: "God of war, agriculture and fishing demands sacrifice" },
        { name: "Lono", primary: "Harvest", secondary: "Peace", tertiary: ["Growth", "Music", "Water"], myth: "Agricultural god honoured in Makahiki festival" },
        { name: "Kanaloa", primary: "Oceans", secondary: "Void", tertiary: ["Darkness", "Magic", "Death"], myth: "Deep sea god guides canoes and healing" },
        { name: "Pele", primary: "Fire", secondary: "Destruction", tertiary: ["Earth", "Wrath", "Passion"], myth: "Volcano goddess shapes islands" },
        { name: "Hiʻiaka", primary: "Healing", secondary: "Magic", tertiary: ["Nature", "Valor", "Music"], myth: "Sister of Pele rescues Lohi’au and restores forests" },
        { name: "Laka", primary: "Music", secondary: "Beauty", tertiary: ["Growth", "Passion", "Nature"], myth: "Goddess of dance and forest inspires growth" },
        { name: "Kamohoaliʻi", primary: "Protection", secondary: "Travel", tertiary: ["Oceans", "Beasts", "Water"], myth: "Shark god guides canoes and protects" },
        { name: "Poliʻahu", primary: "Frost", secondary: "Peace", tertiary: ["Beauty", "Earth", "Wrath"], myth: "Snow goddess rivals Pele and cools lava" },
        { name: "Hina", primary: "Moon", secondary: "Healing", tertiary: ["Protection", "Magic", "Life"], myth: "Lunar goddess weaves kapa and controls tides" },
        { name: "Haumea", primary: "Earth", secondary: "Life", tertiary: ["Growth", "Magic", "Creation"], myth: "Earth mother births many children and shape‑shifts" },
        { name: "Kuula", primary: "Harvest", secondary: "Oceans", tertiary: ["Wealth", "Luck", "Beasts"], myth: "Patron of fishermen ensures catches" },
        { name: "Kamapuaʻa", primary: "Beasts", secondary: "Nature", tertiary: ["Chaos", "Power", "Trickery"], myth: "Boar‑god challenges Pele and brings rain" },
        { name: "Māui", primary: "Trickery", secondary: "Valor", tertiary: ["Sun", "Fire", "Oceans"], myth: "Demigod lassoed sun, raised islands and stole fire" },
        { name: "Namaka", primary: "Water", secondary: "Wrath", tertiary: ["Storms", "Destruction", "Oceans"], myth: "Sea goddess fights Pele and punishes" } ,
		{ name: "Oro", primary: "War", secondary: "Peace", tertiary: ["Passion", "Valor", "Glory"], myth: "God of war and peace who demands fierce sacrifices and rules the Arioi" },
    ],
    "African": [
        { name: "Olodumare", primary: "Creation", secondary: "Fate", tertiary: ["Order", "Sky", "Spirit"], myth: "Creator and source of all life" },
        { name: "Obatala", primary: "Peace", secondary: "Light", tertiary: ["Justice", "Instinct", "Creation"], myth: "Molds humans and upholds purity" },
        { name: "Shango", primary: "Storms", secondary: "Fire", tertiary: ["Justice", "Valor", "Power"], myth: "Warrior king wields lightning" },
        { name: "Ogun", primary: "Metal", secondary: "Craft", tertiary: ["Civilization", "War", "Will"], myth: "Clears paths and is god of iron and war" },
        { name: "Oya", primary: "Storms", secondary: "Air", tertiary: ["Chaos", "Death", "Magic"], myth: "Goddess of winds and cemetery gates" },
        { name: "Yemoja", primary: "Oceans", secondary: "Protection", tertiary: ["Life", "Water", "Moon"], myth: "Mother of waters and orishas" },
        { name: "Oshun", primary: "Water", secondary: "Love", tertiary: ["Wealth", "Beauty", "Healing"], myth: "River goddess of beauty and wealth" },
        { name: "Eshu", primary: "Trickery", secondary: "Fate", tertiary: ["Travel", "Trade", "Chaos"], myth: "Messenger and trickster tests choices" },
        { name: "Babalu Aye", primary: "Plague", secondary: "Healing", tertiary: ["Mercy", "Earth", "Death"], myth: "God of plagues and miraculous healing" },
        { name: "Oshosi", primary: "Hunt", secondary: "Justice", tertiary: ["Knowledge", "Wilderness", "Beasts"], myth: "Divine hunter delivering swift justice" },
        { name: "Osanyin", primary: "Nature", secondary: "Healing", tertiary: ["Magic", "Knowledge", "Wilderness"], myth: "‑limbed herbalist knows all plants" },
        { name: "Olokun", primary: "Oceans", secondary: "Void", tertiary: ["Secrets", "Wealth", "Darkness"], myth: "Deity of deep sea holds wealth and secrets" },
        { name: "Aganju", primary: "Fire", secondary: "Earth", tertiary: ["Power", "Wilderness", "Valor"], myth: "Volcano and earth fire deity" },
        { name: "Orunmila", primary: "Instinct", secondary: "Fate", tertiary: ["Secrets", "Knowledge", "Order"], myth: "Master of Ifá knows all fates" },
        { name: "Ibeji", primary: "Youth", secondary: "Fortune", tertiary: ["Passion", "Balance", "Protection"], myth: "Sacred twins bring luck when honoured" }
    ],
    "Slavic": [
        { name: "Perun", primary: "Storms", secondary: "War", tertiary: ["Justice", "Sky", "Valor"], myth: "Thunderer fights Veles" },
        { name: "Veles", primary: "Earth", secondary: "Magic", tertiary: ["Wealth", "Beasts", "Shadow"], myth: "Horned serpent steals cattle and battles Perun" },
        { name: "Svarog", primary: "Fire", secondary: "Craft", tertiary: ["Metal", "Sky", "Creation"], myth: "Smith god shapes world and fire" },
        { name: "Dazhbog", primary: "Sun", secondary: "Light", tertiary: ["Fortune", "Wealth", "Justice"], myth: "Sun god bestows light and bounty" },
        { name: "Lada", primary: "Love", secondary: "Beauty", tertiary: ["Growth", "Peace", "Youth"], myth: "Goddess of love and springtime" },
        { name: "Morana", primary: "Death", secondary: "Frost", tertiary: ["Plague", "Darkness", "Shadow"], myth: "Winter goddess whose effigy is burned" },
        { name: "Stribog", primary: "Air", secondary: "Storms", tertiary: ["Travel", "Frost", "Freedom"], myth: "God of winds and sky gales" },
        { name: "Jarilo", primary: "Growth", secondary: "Passion", tertiary: ["War", "Renewal", "Harvest"], myth: "Spring god returns with vegetation" },
        { name: "Mokoš", primary: "Fate", secondary: "Earth", tertiary: ["Protection", "Hearth", "Wealth"], myth: "Earth mother protects women’s work" },
        { name: "Chernobog", primary: "Darkness", secondary: "Chaos", tertiary: ["Ruin", "Destruction", "Shadow"], myth: "Black god brings bad luck" },
        { name: "Belobog", primary: "Light", secondary: "Order", tertiary: ["Justice", "Fortune", "Peace"], myth: "White god brings good fortune" },
        { name: "Triglav", primary: "Balance", secondary: "Instinct", tertiary: ["Earth", "Sky", "Void"], myth: "Three‑headed deity of realms" },
        { name: "Simargl", primary: "Fire", secondary: "Beasts", tertiary: ["Protection", "Spirit", "Growth"], myth: "Winged hound guards crops and world tree" },
        { name: "Rod", primary: "Creation", secondary: "Fate", tertiary: ["Life", "Souls", "Spirit"], myth: "Primordial god of kin and fate" },
        { name: "Zorya", primary: "Twilight", secondary: "Light", tertiary: ["Protection", "War", "Beauty"], myth: "Twin maidens guard doomsday hound" }
    ],
    "Chinese": [
        { name: "Jade Emperor", primary: "Order", secondary: "Sky", tertiary: ["Law", "Nobility", "Justice"], myth: "Supreme heavenly ruler directs gods" },
        { name: "Nüwa", primary: "Creation", secondary: "Life", tertiary: ["Earth", "Protection", "Balance"], myth: "Creates humans from clay and repairs sky" },
        { name: "Fuxi", primary: "Knowledge", secondary: "Civilization", tertiary: ["Craft", "Instinct", "Magic"], myth: "Teaches fishing, writing and divination" },
        { name: "Guan Yu", primary: "War", secondary: "Valor", tertiary: ["Justice", "Will", "Protection"], myth: "Loyal general deified after death" },
        { name: "Sun Wukong", primary: "Trickery", secondary: "Valor", tertiary: ["Freedom", "Power", "Chaos"], myth: "Monkey King defies Heaven and seeks immortality" },
        { name: "Guanyin", primary: "Mercy", secondary: "Healing", tertiary: ["Peace", "Love", "Protection"], myth: "Goddess of mercy hears all cries" },
        { name: "Xiwangmu", primary: "Life", secondary: "Fate", tertiary: ["Youth", "Nature", "Instinct"], myth: "Queen Mother of West keeps peaches of immortality" },
        { name: "Nezha", primary: "Zeal", secondary: "Fire", tertiary: ["Youth", "Protection", "War"], myth: "Lotus prince fights dragons and sacrifices himself" },
        { name: "Zao Jun", primary: "Hearth", secondary: "Fire", tertiary: ["Justice", "Protection", "Order"], myth: "Kitchen god reports household deeds to Heaven" },
        { name: "Yan Wang", primary: "Death", secondary: "Souls", tertiary: ["Justice", "Law", "Shadow"], myth: "King of hell decides punishments" },
        { name: "Leigong", primary: "Storms", secondary: "Wrath", tertiary: ["Justice", "Sky", "Destruction"], myth: "God of thunder punishes evil" },
        { name: "Chang’e", primary: "Moon", secondary: "Beauty", tertiary: ["Youth", "Secrets", "Light"], myth: "Drinks elixir and ascends to moon" },
        { name: "Hou Yi", primary: "Hunt", secondary: "Sun", tertiary: ["Valor", "Vengeance", "Glory"], myth: "Shoots down nine suns to save earth" },
        { name: "Mazu", primary: "Oceans", secondary: "Protection", tertiary: ["Travel", "Water", "Mercy"], myth: "Sea goddess protects sailors and fishermen" },
        { name: "Caishen", primary: "Wealth", secondary: "Fortune", tertiary: ["Trade", "Luck", "Growth"], myth: "God of wealth invoked at New Year" }
    ],
    "Japanese": [
        { name: "Amaterasu", primary: "Sun", secondary: "Light", tertiary: ["Order", "Beauty", "Nobility"], myth: "Sun goddess hides in cave then returns" },
        { name: "Susanoo", primary: "Storms", secondary: "Chaos", tertiary: ["Valor", "Destruction", "Oceans"], myth: "Storm god slays Orochi and causes mischief" },
        { name: "Tsukuyomi", primary: "Moon", secondary: "Shadow", tertiary: ["Order", "Time", "Secrets"], myth: "Moon god kills food goddess and separates from sun" },
        { name: "Izanagi", primary: "Creation", secondary: "Life", tertiary: ["Sky", "Law", "Order"], myth: "Creates Japan then purifies after Yomi" },
        { name: "Izanami", primary: "Death", secondary: "Void", tertiary: ["Darkness", "Ruin", "Earth"], myth: "Dies giving birth and rules Yomi" },
        { name: "Inari", primary: "Harvest", secondary: "Wealth", tertiary: ["Beasts", "Craft", "Fortune"], myth: "Deity of rice, industry and foxes" },
        { name: "Hachiman", primary: "War", secondary: "Protection", tertiary: ["Valor", "Civilization", "Justice"], myth: "War god and protector of Japan" },
        { name: "Raijin", primary: "Storms", secondary: "Destruction", tertiary: ["Wrath", "Chaos", "Sky"], myth: "Thunder god beats drums causing storms" },
        { name: "Fujin", primary: "Air", secondary: "Freedom", tertiary: ["Travel", "Chaos", "Storms"], myth: "Wind god carries bag of winds" },
        { name: "Ryujin", primary: "Oceans", secondary: "Water", tertiary: ["Beasts", "Wealth", "Storms"], myth: "Dragon king rules sea and controls tides" },
        { name: "Ame‑no‑Uzume", primary: "Passion", secondary: "Music", tertiary: ["Light", "Trickery", "Zeal"], myth: "Dawn goddess coaxes Amaterasu from cave" },
        { name: "Sarutahiko", primary: "Earth", secondary: "Travel", tertiary: ["Protection", "Power", "Instinct"], myth: "Earth deity guards crossroads and guides" },
        { name: "Takemikazuchi", primary: "War", secondary: "Valor", tertiary: ["Storms", "Power", "Justice"], myth: "Sword god subdues land via duel" },
        { name: "Kagutsuchi", primary: "Fire", secondary: "Destruction", tertiary: ["Metal", "Craft", "Wrath"], myth: "Fire god kills his mother and births volcano gods" },
        { name: "Enma‑Daio", primary: "Justice", secondary: "Death", tertiary: ["Souls", "Law", "Order"], myth: "Lord of hell judges the dead" }
    ],
    "Mongolian": [
        { name: "Tengri", primary: "Sky", secondary: "Order", tertiary: ["Nobility", "Justice", "Spirit"], myth: "Blue sky deity commands destiny" },
        { name: "Eseg Malan Tenger", primary: "Creation", secondary: "Instinct", tertiary: ["Peace", "Light", "Knowledge"], myth: "Sky god of instinct creates sun and moon" },
        { name: "Umai", primary: "Life", secondary: "Protection", tertiary: ["Youth", "Hearth", "Earth"], myth: "Earth mother protects pregnant women and infants" },
        { name: "Erlik Khan", primary: "Death", secondary: "Void", tertiary: ["Plague", "Darkness", "Shadow"], myth: "Underworld lord creates sin and judges souls" },
        { name: "Gal Khan", primary: "Fire", secondary: "Hearth", tertiary: ["Protection", "Light", "Balance"], myth: "Fire god protects hearth and family" },
        { name: "Dayisun Tenger", primary: "War", secondary: "Protection", tertiary: ["Glory", "Valor", "Power"], myth: "War god patron of soldiers" },
        { name: "Zasag Tengri", primary: "Law", secondary: "Justice", tertiary: ["Order", "Instinct", "Balance"], myth: "God of state law upholds social order" },
        { name: "Hormusta Tenger", primary: "Storms", secondary: "Sky", tertiary: ["War", "Valor", "Nobility"], myth: "Leader of 99 tngri ensures cosmic justice" },
        { name: "Altan Tenger", primary: "Wealth", secondary: "Earth", tertiary: ["Fortune", "Trade", "Nobility"], myth: "Golden sky god of minerals" },
        { name: "Kisa Tenger", primary: "Healing", secondary: "Mercy", tertiary: ["Life", "Protection", "Spirit"], myth: "Guardian of livestock, especially horses" },
        { name: "Daichin Tenger", primary: "War", secondary: "Zeal", tertiary: ["Valor", "Blood", "Power"], myth: "God of violent conquest inspires madness" },
        { name: "Sagan Ugbu", primary: "Earth", secondary: "Beasts", tertiary: ["Hunt", "Nature", "Instinct"], myth: "White Old Man brings longevity and ecology" },
        { name: "Bodonchar Munkhag", primary: "Spirit", secondary: "Valor", tertiary: ["Nobility", "Blood", "Will"], myth: "Ancestor of Mongols and cunning warrior" },
        { name: "Oda Tengri", primary: "Time", secondary: "Fate", tertiary: ["Secrets", "Void", "Knowledge"], myth: "Mountain wind god sends sudden gales" },
        { name: "Chinggis Khan", primary: "Civilization", secondary: "Law", tertiary: ["War", "Glory", "Will"], myth: "Deified spirit of Genghis Khan unites tribes" }
    ],
    "Mesopotamian": [
        { name: "Anu", primary: "Sky", secondary: "Order", tertiary: ["Nobility", "Law", "Spirit"], myth: "Father of gods and highest authority" },
        { name: "Enlil", primary: "Storms", secondary: "Air", tertiary: ["Destruction", "Order", "Power"], myth: "Air god holds Tablet of Destinies" },
        { name: "Enki", primary: "Water", secondary: "Instinct", tertiary: ["Magic", "Craft", "Creation"], myth: "God of water and instinct saves humans" },
        { name: "Inanna", primary: "Love", secondary: "War", tertiary: ["Passion", "Beauty", "Will"], myth: "Descends to underworld and wields love & war" },
        { name: "Marduk", primary: "Magic", secondary: "Order", tertiary: ["Storms", "Civilization", "Creation"], myth: "Patron of Babylon slays Tiamat and organizes gods" },
        { name: "Utu", primary: "Sun", secondary: "Justice", tertiary: ["Law", "Light", "Knowledge"], myth: "Sun god judges gods and men" },
        { name: "Nanna", primary: "Moon", secondary: "Time", tertiary: ["Instinct", "Light", "Secrets"], myth: "Moon god marks time and imparts instinct" },
        { name: "Ereshkigal", primary: "Death", secondary: "Darkness", tertiary: ["Earth", "Shadow", "Souls"], myth: "Queen of underworld holds souls" },
        { name: "Nergal", primary: "War", secondary: "Plague", tertiary: ["Death", "Fire", "Destruction"], myth: "War and plague god co‑rules underworld" },
        { name: "Ninhursag", primary: "Earth", secondary: "Life", tertiary: ["Growth", "Healing", "Creation"], myth: "Earth mother shapes humans and heals" },
        { name: "Ninurta", primary: "Hunt", secondary: "War", tertiary: ["Harvest", "Power", "Valor"], myth: "Warrior god slays monsters and protects crops" },
        { name: "Ninkasi", primary: "Craft", secondary: "Passion", tertiary: ["Hearth", "Harvest", "Water"], myth: "Goddess of beer and hospitality" },
        { name: "Dumuzid", primary: "Beasts", secondary: "Harvest", tertiary: ["Renewal", "Death", "Youth"], myth: "Shepherd god taken to underworld cycles" },
        { name: "Gula", primary: "Healing", secondary: "Mercy", tertiary: ["Beasts", "Life", "Magic"], myth: "Healing goddess associated with dogs" },
        { name: "Ashur", primary: "War", secondary: "Sky", tertiary: ["Glory", "Nobility", "Zeal"], myth: "Assyrian national god drives expansion" }
    ],
    "Diwata": [
        { name: "Bathala", primary: "Creation", secondary: "Sky", tertiary: ["Order", "Spirit", "Protection"], myth: "Supreme sky father creates world" },
        { name: "Aman Sinaya", primary: "Oceans", secondary: "Water", tertiary: ["Protection", "Trade", "Beasts"], myth: "Sea goddess contends with Bathala and shapes land" },
        { name: "Amihan", primary: "Air", secondary: "Peace", tertiary: ["Freedom", "Healing", "Nature"], myth: "Wind deity helps birth first humans" },
        { name: "Apo Laki", primary: "Sun", secondary: "War", tertiary: ["Valor", "Glory", "Power"], myth: "Sun and war god son of Bathala" },
        { name: "Mayari", primary: "Moon", secondary: "Beauty", tertiary: ["War", "Justice", "Power"], myth: "‑eyed moon goddess shares rule" },
        { name: "Tala", primary: "Light", secondary: "Protection", tertiary: ["Travel", "Secrets", "Sky"], myth: "Star goddess guides travellers" },
        { name: "Anitun Tabu", primary: "Air", secondary: "Water", tertiary: ["Luck", "Chaos", "Storms"], myth: "Tempestuous rain goddess whose tantrums flood villages" },
        { name: "Amanikable", primary: "Oceans", secondary: "Wrath", tertiary: ["Hunt", "Water", "Destruction"], myth: "Sea god spurned by a goddess sends furious storms" },
        { name: "Dian Masalanta", primary: "Love", secondary: "Peace", tertiary: ["Youth", "Healing", "Protection"], myth: "Goddess of love and families who resolves feuds" },
        { name: "Idiyanale", primary: "Craft", secondary: "Harvest", tertiary: ["Beasts", "Earth", "Civilization"], myth: "Patron of agriculture and work ethic" },
        { name: "Aswang", primary: "Darkness", secondary: "Blood", tertiary: ["Beasts", "Death", "Chaos"], myth: "Dark lord of Impiyerno preys on the living" },
        { name: "Dumakulem", primary: "Earth", secondary: "Wilderness", tertiary: ["Protection", "Hunt", "Power"], myth: "Mountain guardian who keeps beasts in check" },
        { name: "Lakapati", primary: "Harvest", secondary: "Earth", tertiary: ["Balance", "Life", "Growth"], myth: "Hermaphroditic fertility deity ensures crops" },
        { name: "Sitan", primary: "Souls", secondary: "Fire", tertiary: ["Vengeance", "Ruin", "Death"], myth: "Underworld master who tempts and torments souls" },
        { name: "Haliya", primary: "Moon", secondary: "Magic", tertiary: ["Protection", "Beasts", "Light"], myth: "Masked moon warrior fends off Bakunawa" }
    ],
    "Hindi": [
        { name: "Brahma", primary: "Creation", secondary: "Instinct", tertiary: ["Knowledge", "Order", "Time"], myth: "Four‑headed creator produces world and Vedas" },
        { name: "Vishnu", primary: "Balance", secondary: "Protection", tertiary: ["Order", "Life", "Peace"], myth: "Preserver takes avatars to restore order" },
        { name: "Shiva", primary: "Destruction", secondary: "Renewal", tertiary: ["Time", "Void", "Magic"], myth: "Lord of time who destroys and transforms" },
        { name: "Durga", primary: "Protection", secondary: "War", tertiary: ["Valor", "Power", "Justice"], myth: "Warrior goddess slays Mahishasura" },
        { name: "Ganesha", primary: "Instinct", secondary: "Freedom", tertiary: ["Luck", "Knowledge", "Wealth"], myth: "Elephant‑headed remover of obstacles" },
        { name: "Indra", primary: "Storms", secondary: "War", tertiary: ["Sky", "Valor", "Glory"], myth: "King of gods wields lightning to defeat Vritra" },
        { name: "Agni", primary: "Fire", secondary: "Hearth", tertiary: ["Light", "Magic", "Zeal"], myth: "Fire god carries offerings to gods" },
        { name: "Yama", primary: "Death", secondary: "Justice", tertiary: ["Law", "Souls", "Time"], myth: "Judge of the dead weighs deeds" },
        { name: "Kali", primary: "Wrath", secondary: "Destruction", tertiary: ["Blood", "Time", "Chaos"], myth: "Dark goddess destroys demonic forces" },
        { name: "Saraswati", primary: "Knowledge", secondary: "Music", tertiary: ["Instinct", "Craft", "Beauty"], myth: "Goddess of speech, music and learning" },
        { name: "Lakshmi", primary: "Wealth", secondary: "Fortune", tertiary: ["Beauty", "Love", "Light"], myth: "Goddess of wealth and good fortune" },
        { name: "Kartikeya", primary: "War", secondary: "Youth", tertiary: ["Glory", "Valor", "Zeal"], myth: "Commander of divine armies rides peacock" },
        { name: "Varuna", primary: "Water", secondary: "Law", tertiary: ["Justice", "Order", "Oceans"], myth: "Ancient god of oceans and moral law" },
        { name: "Vayu", primary: "Air", secondary: "Power", tertiary: ["Freedom", "Storms", "Life"], myth: "Wind god animates universe and heroes" },
        { name: "Hanuman", primary: "Valor", secondary: "Power", tertiary: ["Zeal", "Protection", "Beasts"], myth: "Monkey god lifts mountains and aids Rama" }
    ],
    "Inuit": [
        { name: "Sedna", primary: "Death", secondary: "Oceans", tertiary: ["Frost", "Souls", "Shadow"], myth: "Goddess of sea animals whose anger causes starvation" },
        { name: "Anguta", primary: "Souls", secondary: "Earth", tertiary: ["Darkness", "Justice", "Death"], myth: "Psychopomp carries souls to Adlivun" },
        { name: "Igaluk", primary: "Moon", secondary: "Passion", tertiary: ["Travel", "Light", "Shadow"], myth: "Moon god chases sister Malina across sky" },
        { name: "Malina", primary: "Sun", secondary: "Light", tertiary: ["Peace", "Beauty", "Time"], myth: "Sun goddess flees brother to light world" },
        { name: "Nanook", primary: "Beasts", secondary: "Hunt", tertiary: ["Frost", "Power", "Wilderness"], myth: "Master of polar bears judges hunters" },
        { name: "Tekkeitsertok", primary: "Hunt", secondary: "Wilderness", tertiary: ["Earth", "Beasts", "Protection"], myth: "Tundra god controls herds and protects" },
        { name: "Pinga", primary: "Healing", secondary: "Life", tertiary: ["Souls", "Nature", "Mercy"], myth: "Goddess of medicine and the hunt oversees souls" },
        { name: "Sila", primary: "Air", secondary: "Spirit", tertiary: ["Void", "Storms", "Life"], myth: "Personification of air and the cosmos" },
        { name: "Asiaq", primary: "Storms", secondary: "Water", tertiary: ["Nature", "Growth", "Air"], myth: "Weather goddess controls snow and rain" },
        { name: "Agloolik", primary: "Oceans", secondary: "Protection", tertiary: ["Frost", "Beasts", "Water"], myth: "Spirit under ice helps hunters catch seals" },
        { name: "Issitoq", primary: "Justice", secondary: "Law", tertiary: ["Secrets", "Knowledge", "Frost"], myth: "All‑seeing eye punishes taboo‑breakers" },
        { name: "Nootaikok", primary: "Wealth", secondary: "Travel", tertiary: ["Oceans", "Beasts", "Water"], myth: "Spirit of glaciers guides boats" },
        { name: "Nujalik", primary: "Hunt", secondary: "Wealth", tertiary: ["Nature", "Beasts", "Oceans"], myth: "Goddess of land hunt ensures rabbits and grouse" },
        { name: "Pana", primary: "Souls", secondary: "Magic", tertiary: ["Sky", "Frost", "Death"], myth: "Caretaker of souls before reincarnation" },
        { name: "Kadlu, Kweetoo & Ignirtoq", primary: "Storms", secondary: "Fire", tertiary: ["Chaos", "Destruction", "Sky"], myth: "Sisters create storms by jumping, rubbing sts and urinating" }
    ],
    "Inca": [
        { name: "Viracocha", primary: "Creation", secondary: "Sky", tertiary: ["Oceans", "Order", "Light"], myth: "Creator emerges from Lake Titicaca to make sun, moon and stars" },
        { name: "Inti", primary: "Sun", secondary: "Glory", tertiary: ["Nobility", "Wealth", "Life"], myth: "Sun god and ancestor of Sapa Inca" },
        { name: "Mama Killa", primary: "Moon", secondary: "Time", tertiary: ["Beauty", "Life", "Protection"], myth: "Moon goddess oversees months and marriage" },
        { name: "Pachamama", primary: "Earth", secondary: "Harvest", tertiary: ["Nature", "Growth", "Life"], myth: "Earth mother demands offerings and returns abundance" },
        { name: "Mama Cocha", primary: "Oceans", secondary: "Water", tertiary: ["Beasts", "Trade", "Protection"], myth: "Sea mother ensures marine life and safe voyages" },
        { name: "Illapa", primary: "Storms", secondary: "Water", tertiary: ["War", "Justice", "Sky"], myth: "Weather god hurls lightning and slings sts" },
        { name: "Supay", primary: "Death", secondary: "Earth", tertiary: ["Shadow", "Wealth", "Ruin"], myth: "Underworld lord commands demons and ore" },
        { name: "Pachacamac", primary: "Earth", secondary: "Destruction", tertiary: ["Time", "Creation", "Chaos"], myth: "Earth‑shaper who predicts future and causes quakes" },
        { name: "Urcuchillay", primary: "Beasts", secondary: "Protection", tertiary: ["Wealth", "Light", "Earth"], myth: "Llama god watches flocks" },
        { name: "Mama Zara", primary: "Harvest", secondary: "Growth", tertiary: ["Wealth", "Hearth", "Passion"], myth: "Grain mother resides in maize" },
        { name: "Chaska", primary: "Twilight", secondary: "Beauty", tertiary: ["Youth", "Light", "Love"], myth: "Dawn and Venus goddess guards maidens" },
        { name: "Copacati", primary: "Water", secondary: "Destruction", tertiary: ["Storms", "Wrath", "Earth"], myth: "Water goddess of high lakes demands respect" },
        { name: "Pariacaca", primary: "Water", secondary: "Storms", tertiary: ["Creation", "Valor", "Hunt"], myth: "Storm god born from water becomes falcon" },
        { name: "Catequil", primary: "Storms", secondary: "Light", tertiary: ["Creation", "Fate", "Sky"], myth: "Thunder god answers oracles via clubs" },
        { name: "Apu", primary: "Earth", secondary: "Spirit", tertiary: ["Protection", "Nobility", "Power"], myth: "Deified mountain spirits protect territories" }
    ],
    "Mayan": [
        { name: "Itzamna", primary: "Knowledge", secondary: "Instinct", tertiary: ["Sky", "Creation", "Magic"], myth: "Creator god invents writing and gives maize" },
        { name: "Chaac", primary: "Storms", secondary: "Water", tertiary: ["Harvest", "Earth", "Growth"], myth: "Rain god splits clouds to release rain" },
        { name: "Kukulkan", primary: "Air", secondary: "Sky", tertiary: ["Knowledge", "Sun", "Creation"], myth: "Feathered serpent brings laws and statecraft" },
        { name: "Kinich Ahau", primary: "Sun", secondary: "War", tertiary: ["Fire", "Glory", "Time"], myth: "Sun god turns into jaguar in underworld" },
        { name: "Awilix", primary: "Moon", secondary: "Darkness", tertiary: ["Hunt", "Magic", "Shadow"], myth: "Moon goddess and protector of warriors" },
        { name: "Yum Kaax", primary: "Harvest", secondary: "Nature", tertiary: ["Growth", "Beasts", "Life"], myth: "Wilderness god protects crops and wildlife" },
        { name: "Camazotz", primary: "Beasts", secondary: "Death", tertiary: ["Darkness", "Blood", "Shadow"], myth: "Bat god of sacrifice haunts Xibalba" },
        { name: "Ix Chel", primary: "Healing", secondary: "Moon", tertiary: ["Water", "Craft", "Magic"], myth: "Jaguar goddess heals and sends floods" },
        { name: "Ah Puch", primary: "Ruin", secondary: "Plague", tertiary: ["Death", "Darkness", "Souls"], myth: "Lord of Xibalba welcomes the dead" },
        { name: "Huracan", primary: "Chaos", secondary: "Storms", tertiary: ["Fire", "Destruction", "Earth"], myth: "‑legged storm god brings hurricanes" },
        { name: "Ek Chuaj", primary: "Trade", secondary: "Wealth", tertiary: ["War", "Travel", "Valor"], myth: "Patron of merchants protects cacao & routes" },
        { name: "Hunahpu & Xbalanque", primary: "Trickery", secondary: "Valor", tertiary: ["Magic", "Light", "Sun"], myth: "Hero twins outwit underworld lords through ballgame" },
        { name: "Tohil", primary: "Fire", secondary: "Sun", tertiary: ["War", "Blood", "Zeal"], myth: "Fire god demands blood and grants rule" },
        { name: "Ixmucane & Ixpiyacoc", primary: "Instinct", secondary: "Creation", tertiary: ["Magic", "Earth", "Time"], myth: "Grandparents who shape humans from corn" },
        { name: "Xquic", primary: "Blood", secondary: "Life", tertiary: ["Moon", "Magic", "Renewal"], myth: "Blood Moon goddess defies death to bear hero twins" }
    ],
    "Finnish": [
        { name: "Ukko", primary: "Sky", secondary: "Storms", tertiary: ["Harvest", "Justice", "Power"], myth: "Sky father wields hammer to control weather" },
        { name: "Ilmarinen", primary: "Craft", secondary: "Metal", tertiary: ["Sky", "Creation", "Air"], myth: "Eternal smith forges the Sampo and sky dome" },
        { name: "Väinämöinen", primary: "Music", secondary: "Magic", tertiary: ["Instinct", "Time", "Knowledge"], myth: "Old sage sings spells and shapes lands" },
        { name: "Ahti", primary: "Oceans", secondary: "Wealth", tertiary: ["Magic", "Beasts", "Travel"], myth: "Sea god rewards faithful fishermen" },
        { name: "Vellamo", primary: "Water", secondary: "Nature", tertiary: ["Healing", "Protection", "Oceans"], myth: "Sea goddess whose hair calms storms" },
        { name: "Tapio", primary: "Wilderness", secondary: "Hunt", tertiary: ["Beasts", "Nature", "Earth"], myth: "Forest king cloaked in moss aids hunters" },
        { name: "Mielikki", primary: "Healing", secondary: "Wilderness", tertiary: ["Nature", "Beasts", "Mercy"], myth: "Forest queen heals animals and guides gatherers" },
        { name: "Louhi", primary: "Magic", secondary: "Frost", tertiary: ["Darkness", "Wealth", "Destruction"], myth: "Mistress of Pohjola steals Sampo" },
        { name: "Tuoni", primary: "Death", secondary: "Darkness", tertiary: ["Earth", "Shadow", "Souls"], myth: "God of Tula presides over the dead" },
        { name: "Tutar", primary: "Plague", secondary: "Death", tertiary: ["Ruin", "Shadow", "Darkness"], myth: "Underworld hostess brews beer erasing memory" },
        { name: "Äkräs", primary: "Harvest", secondary: "Growth", tertiary: ["Wealth", "Earth", "Nature"], myth: "God of turnips and abundant harvest" },
        { name: "Tuulikki", primary: "Air", secondary: "Nature", tertiary: ["Wilderness", "Beasts", "Freedom"], myth: "Wind daughter guides wanderers" },
        { name: "Nyyrikki", primary: "Hunt", secondary: "Wilderness", tertiary: ["Protection", "Earth", "Beasts"], myth: "Hunter god marks trees to guide hunters" },
        { name: "Päivätär", primary: "Light", secondary: "Sun", tertiary: ["Beauty", "Craft", "Fate"], myth: "Sun maiden weaves golden yarns" },
        { name: "Kuu", primary: "Moon", secondary: "Darkness", tertiary: ["Time", "Shadow", "Secrets"], myth: "Moon god marks months and inspires reflection" }
    ],
    "Celtic": [
        { name: "The Dagda", primary: "Life", secondary: "Magic", tertiary: ["Power", "Harvest", "Death"], myth: "Good god wields cauldron and club to feed and revive" },
        { name: "The Morrígan", primary: "Fate", secondary: "War", tertiary: ["Death", "Blood", "Beasts"], myth: "Triple goddess foretells and controls battle outcomes" },
        { name: "Lugh", primary: "Valor", secondary: "Craft", tertiary: ["Sun", "Law", "Glory"], myth: "Long‑armed god excels in every craft" },
        { name: "Nuada", primary: "Law", secondary: "Justice", tertiary: ["War", "Nobility", "Valor"], myth: "Silver‑handed king loses hand and regains thr" },
        { name: "Brigid", primary: "Hearth", secondary: "Healing", tertiary: ["Fire", "Craft", "Music"], myth: "Goddess of fire, healing and poetry" },
        { name: "Manannán mac Lir", primary: "Oceans", secondary: "Magic", tertiary: ["Travel", "Secrets", "Beasts"], myth: "Sea god guides souls to Tir na nÓg" },
        { name: "Aengus Og", primary: "Love", secondary: "Youth", tertiary: ["Beauty", "Passion", "Dreams"], myth: "Youthful god inspires love and poetry" },
        { name: "Ogma", primary: "Knowledge", secondary: "Instinct", tertiary: ["Power", "Civilization", "Magic"], myth: "Warrior poet invents Ogham script" },
        { name: "Danu", primary: "Earth", secondary: "Water", tertiary: ["Creation", "Instinct", "Life"], myth: "Mother goddess nurtures Tuatha Dé Danann" },
        { name: "Cernunnos", primary: "Beasts", secondary: "Wilderness", tertiary: ["Nature", "Life", "Wealth"], myth: "Horned god mediates between worlds and animals" },
        { name: "Eriu", primary: "Nobility", secondary: "Earth", tertiary: ["Protection", "Law", "Spirit"], myth: "Land goddess embodies Ireland" },
        { name: "Dian Cecht", primary: "Healing", secondary: "Water", tertiary: ["Magic", "Life", "Craft"], myth: "Physician god heals but kills his son out of jealousy" },
        { name: "Goibniu", primary: "Metal", secondary: "Craft", tertiary: ["Wealth", "Fire", "Healing"], myth: "Smith god forges unbreakable weapons and ale of immortality" },
        { name: "Flidais", primary: "Beasts", secondary: "Hunt", tertiary: ["Nature", "Wilderness", "Wealth"], myth: "Cattle and deer goddess shares herd wealth" },
        { name: "Bres", primary: "Trade", secondary: "Wealth", tertiary: ["Beauty", "Harvest", "Deception"], myth: "Half‑Fomorian king abuses power and is overthrown" }
    ],
    "Aztec": [
        { name: "Huitzilopochtli", primary: "War", secondary: "Sun", tertiary: ["Blood", "Zeal", "Power"], myth: "War god leads Mexica and demands hearts" },
        { name: "Quetzalcoatl", primary: "Air", secondary: "Civilization", tertiary: ["Creation", "Instinct", "Magic"], myth: "Feathered serpent creates humans and brings maize" },
        { name: "Tezcatlipoca", primary: "Magic", secondary: "Fate", tertiary: ["Darkness", "Trickery", "War"], myth: "Smoking mirror controls fate and tests hearts" },
        { name: "Tlaloc", primary: "Storms", secondary: "Water", tertiary: ["Earth", "Harvest", "Wrath"], myth: "Rain god brings storms and floods" },
        { name: "Xipe Totec", primary: "Renewal", secondary: "Blood", tertiary: ["Harvest", "Growth", "Wealth"], myth: "God of spring growth wears flayed skin" },
        { name: "Coatlicue", primary: "Earth", secondary: "Creation", tertiary: ["Destruction", "Death", "Life"], myth: "Earth mother gives birth to gods and wears serpents" },
        { name: "Mictlantecuhtli", primary: "Death", secondary: "Earth", tertiary: ["Darkness", "Souls", "Ruin"], myth: "Lord of Mictlan keeps bs of the dead" },
        { name: "Mictecacihuatl", primary: "Souls", secondary: "Death", tertiary: ["Protection", "Shadow", "Earth"], myth: "Queen of the underworld watches bs" },
        { name: "Chalchiuhtlicue", primary: "Water", secondary: "Oceans", tertiary: ["Healing", "Beauty", "Storms"], myth: "Goddess of lakes and baptism cleanses life" },
        { name: "Xochipilli", primary: "Music", secondary: "Craft", tertiary: ["Love", "Passion", "Beauty"], myth: "Flower prince inspires art and games" },
        { name: "Centeotl", primary: "Harvest", secondary: "Growth", tertiary: ["Life", "Earth", "Wealth"], myth: "Maize god ensures survival through sacrifice" },
        { name: "Tonatiuh", primary: "Sun", secondary: "Glory", tertiary: ["War", "Blood", "Zeal"], myth: "Fifth Sun deity requires hearts to move" },
        { name: "Coyolxauhqui", primary: "Moon", secondary: "Wrath", tertiary: ["Destruction", "War", "Darkness"], myth: "Moon goddess rebels against mother and is slain" },
        { name: "Ehecatl", primary: "Air", secondary: "Freedom", tertiary: ["Travel", "Life", "Creation"], myth: "Wind god clears path for rain" },
        { name: "Tlahuizcalpantecuhtli", primary: "Twilight", secondary: "Destruction", tertiary: ["Wrath", "War", "Light"], myth: "God of the morning star shoots arrows of light" }
    ],
    "Persian": [
        { name: "Ahura Mazda", primary: "Order", secondary: "Light", tertiary: ["Creation", "Instinct", "Justice"], myth: "Wise lord creates universe and opposes Angra Mainyu" },
        { name: "Angra Mainyu", primary: "Chaos", secondary: "Darkness", tertiary: ["Destruction", "Deception", "Ruin"], myth: "Evil spirit seeks to ruin creation" },
        { name: "Anahita", primary: "Healing", secondary: "Water", tertiary: ["Protection", "Instinct", "Life"], myth: "Goddess of waters grants fertility and aids warriors" },
        { name: "Mithra", primary: "Law", secondary: "Justice", tertiary: ["Sun", "War", "Order"], myth: "God of covenants and light witnesses all vows" },
        { name: "Verethragna", primary: "Valor", secondary: "Glory", tertiary: ["Power", "War", "Protection"], myth: "Warrior god takes ten forms to defeat evil" },
        { name: "Atar", primary: "Fire", secondary: "Order", tertiary: ["Light", "Law", "Protection"], myth: "Fire spirit embodies divine presence" },
        { name: "Vohu Manah", primary: "Instinct", secondary: "Peace", tertiary: ["Love", "Knowledge", "Beasts"], myth: "Good thought protects cattle and guides choices" },
        { name: "Asha Vahishta", primary: "Order", secondary: "Fire", tertiary: ["Law", "Justice", "Light"], myth: "Embodiment of Asha orders cosmos" },
        { name: "Spenta Armaiti", primary: "Earth", secondary: "Zeal", tertiary: ["Peace", "Protection", "Life"], myth: "Spirit of earth encourages humility" },
        { name: "Haurvatat", primary: "Water", secondary: "Healing", tertiary: ["Life", "Wealth", "Order"], myth: "Spirit grants wholeness and fresh water" },
        { name: "Ameretat", primary: "Nature", secondary: "Growth", tertiary: ["Life", "Healing", "Earth"], myth: "Spirit of long life nurtures plants" },
        { name: "Sraosha", primary: "Law", secondary: "Protection", tertiary: ["Order", "Knowledge", "Spirit"], myth: "Angel listens to Ahura Mazda and fights demons" },
        { name: "Rashnu", primary: "Justice", secondary: "Souls", tertiary: ["Law", "Order", "Death"], myth: "Angel weighs souls at Chinvat Bridge" },
        { name: "Tishtrya", primary: "Storms", secondary: "Water", tertiary: ["Beasts", "Sky", "Magic"], myth: "Star god fights demon of drought to bring rain" },
        { name: "Zam", primary: "Earth", secondary: "Wealth", tertiary: ["Nature", "Protection", "Life"], myth: "Earth spirit guards mountains and territories" }
    ]
};

// Domain names intentionally remain distinct from the six core stats. The
// workbook uses Strength and Wisdom as domains, while the rules use Power and
// Instinct as core stats.
const canonicalDomainName = (domain) => ({ Power: "Strength", Instinct: "Wisdom" }[domain] || domain);
Object.values(pantheons).forEach(gods => gods.forEach(god => {
    god.primary = canonicalDomainName(god.primary);
    god.secondary = canonicalDomainName(god.secondary);
    god.tertiary = (god.tertiary || []).map(canonicalDomainName);
}));

const pantheonFeatures = {
    "Greek": "Advantage on Influence checks in civilized settlements, cities, and formal courts.",
    "Norse": "Advantage on Survival checks in cold climates and snowy environments.",
    "Egyptian": "Advantage on Lore checks involving tombs, death rituals, and the underworld.",
    "Aboriginal": "Advantage on Navigation checks when traveling through untamed wilderness.",
    "Native American": "Advantage on Animal Handling checks with wild beasts and natural spirits.",
    "Hawaiian": "Advantage on Athletics checks while swimming, diving, or in ocean water.",
    "Polynesian": "Advantage on Athletics checks while swimming, diving, or in ocean water.",
    "African": "Advantage on Persuasion checks when interacting with tight-knit communities or tribes.",
    "Slavic": "Advantage on Perception checks while navigating dense forests and swamps.",
    "Chinese": "Advantage on History checks involving legal matters, contracts, and official bureaucracy.",
    "Japanese": "Advantage on Stealth checks when hiding in shadows or natural concealment.",
    "Mongolian": "Advantage on Animal Handling checks while mounted or traveling open plains.",
    "Mesopotamian": "Advantage on Crafting checks involving stone, clay, and structural engineering.",
    "Diwata": "Advantage on Nature checks inside sacred groves, jungles, and rainforests.",
    "Hindi": "Advantage on Saving Throws against magical illusions, curses, and mental control.",
    "Inuit": "Advantage on Endurance checks to resist freezing temperatures and sub-zero cold.",
    "Inca": "Advantage on Athletics checks when climbing or navigating high-altitude mountain terrain.",
    "Mayan": "Advantage on Knowledge checks involving calendars, astronomy, and tracking time.",
    "Finnish": "Advantage on Crafting checks when forging tools or shelters from forest materials.",
    "Celtic": "Advantage on Medicine checks made near natural rivers, lakes, and ancient stone circles.",
    "Aztec": "Advantage on Attack rolls while your character is currently bloodied or injured.",
    "Persian": "Advantage on Insight checks to detect lies, deceit, and illusions."
};
 // List of names for the randomizer to pull from
const randomNames = [
    "Achilles", "Kaelen", "Lyra", "Theron", "Cassia", 
    "Orion", "Elysia", "Darius", "Nova", "Gael", 
    "Atalanta", "Sylas", "Thorne", "Vesper", "Cyrus"
];
const NAME_PREFIXES = ["Aer", "Thal", "Cor", "Ely", "Mar", "Valen", "Syl", "Drak", "Fen", "Lir", "Tor", "Vor", "Kel", "Mer", "Nor", "Pal", "Qir", "Rin", "Ser", "Ul", "Wyn", "Xal", "Yar", "Zeph", "Gal", "Hael", "Iss", "Jar", "Lis", "Myr", "Nys", "Ori", "Pyr", "Quo", "Rha", "Sun", "Tal", "Uri", "Vel", "Xan", "Yel", "Zar", "Bran", "Cai", "Den", "Eon"];
const NAME_CORES = ["dor", "thys", "riel", "mark", "wen", "var", "neth", "mir", "hyn", "sal", "lun", "tor", "kai", "rec", "fal", "ion", "iar", "ara", "enn", "ora", "eth", "ael", "ian", "orin", "alan", "eris", "yra", "en", "on", "ir", "us", "al", "is", "ar", "os", "um", "ex", "ux", "yx", "ae", "oe", "ue", "ui", "yion", "ean"];
const NAME_SUFFIXES = ["ion", "as", "or", "is", "an", "yr", "en", "et", "ix", "os", "um", "ar", "el", "ud", "us", "es", "al", "on", "ir", "ys", "ai", "ea", "oa"];
const generateRandomName = () => {
    const pick = (parts) => parts[Math.floor(Math.random() * parts.length)];
    const name = pick(NAME_PREFIXES) + pick(NAME_CORES) + pick(NAME_SUFFIXES);
    return name.charAt(0).toUpperCase() + name.slice(1);
};

// Simplified Wounds with individual descriptions
const woundStates = [
    { state: "Healthy", description: "You are unharmed and at full fighting capability." },
    { state: "Bruised", description: "Bruises, scratches, cuts, scrapes, knocks on the head. Requires no immediate treatment, but if left untreated for 2d4+1 hours may become Bloodied. Can be treated with a succesful medicine check.[cite: 1]" },
    { state: "Bloodied", description: "Dangerous cuts, stabs, or heavy damage. Requires intervention of high medical or some magical kind. If left untreated, demigod will blead out in 1d4 hours, moving to broken state.[cite: 1]" },
    { state: "Broken", description: "Body or mind shattered, leaving them on the brink of death. Broken demigods can only be saved by higher level magic or long recovery times.[cite: 1]" },
    { state: "Dead", description: "Bodies destroyed, unable to be healed in any capacity. Can be resurrected only by divine intervention or great magic.[cite: 1]" }
];

// Fatigue levels with individual descriptions
const fatigueStates = [
    { level: 0, state: "Fresh", description: "You are well rested and full of energy." },
    { level: 1, state: "Weary", description: "-1 to Attack Rolls and Ability Checks." },
    { level: 2, state: "Exhausted", description: "Movement speed is halved." },
    { level: 3, state: "Fading", description: "Disadvantage on Saving Throws." },
    { level: 4, state: "Collapsing", description: "Cannot enter an Unleashed State or spend Power of the Divine." },
    { level: 5, state: "Death", description: "The body gives out. The demigod dies unless a specific ability or divine intervention prevents it." }
];

const weaponTraits = {
  "Two-handed": "Requires two hands to wield effectively.",
  "2-Handed": "Requires two hands to wield effectively.",
  "Versatile": "Can be wielded with one or two hands. While wielded in two hands, you can add a +1 to all attack rolls.",
  "Dual": "This weapon may be paired with another one-handed weapon. Dual wielding grants no additional attacks, but you may choose which weapon's effects and armour bonus apply to each attack. Abilities may interact with each weapon separately.",
  "Concealable": "May be hidden on your person. Drawing it can be part of movement instead of a minor action.",
  "Flexible": "Ignores the Touch Range disadvantage and can attack around shields or obstacles where appropriate.",
  "Mounted": "While mounted, after moving 2 meters in a straight line you gain advantage on attack rolls",
  "Thrown": "Can be thrown using its listed range.",
  "Reload": "Must be reloaded after every attack using a minor - major action, depending on weapon.",
  "Brace": "Gain Advantage on the all attacks against creatures that attempt to enter your range from the front this round.",
  "Reach": "Can attack while pulling back.",
  "Finesse": "+1 to attacks when in medium or lower armour."
};

const weaponEffects = {
  "Bleed": "At the end of each of its turns, a bleeding target must make an Endurance Saving Throw (DC 8). On a failure, it suffers one Bruised Wound and remains bleeding; on a success, the bleeding ends. Multiple Bleed effects do not stack.",
  "Brace": "See the Brace trait.",
  "Cleave": "After reducing a creature to Broken or Dead, immediately make another attack against a different creature within reach.",
  "Crush": "Reduce the target's Armour Defence Bonus by 1 against this attack.",
  "Daze": "Target loses its Minor Action next turn.",
  "Disarm": "Target drops one held item.",
  "Entangle": "Target becomes Restrained until it succeeds on a Power or Speed check to break free, or the entangling weapon is removed.",
  "Grapple": "Apply the Grappled condition.",
  "Hook": "Pull the target 2 metres or Trip it.",
  "Ignore Guard": "Ignore the Defence Bonus of Shields or Light Cover against this attack",
  "Pierce": "Ignore 1 Armour Defence Bonus.",
  "Pin": "If the target is adjacent to terrain, it becomes Restrained until it spends an action freeing itself.",
  "Poison": "Deliver any poison currently applied to the weapon.",
  "Pull": "Pull the target up to 2 metres toward you.",
  "Push": "Push the target up to 2 metres away.",
  "Riposte": "If the attack exceeded Defence by 10 or more, the target has Disadvantage on its next melee attack against you.",
  "Stagger": "Target loses any remaining movement this round.",
  "Sweep": "Trip the target. If an ability attacks multiple adjacent creatures, each creature hit is Tripped.",
  "Trip": "Target becomes Prone."
};
	 
const weaponArsenal = [
  { name: "Atlatl", type: "Atlatl", range: "Distant", ability: "Speed", bonus: "+1 Plate", traits: ["Two-handed"], effects: ["Pierce"] },
  { name: "Bec de Corbin", type: "Bec de Corbin", range: "Near", ability: "Power", bonus: "+2 Plate, Heavy", traits: ["Reach", "Two-handed"], effects: ["Hook", "Pierce", "Crush"] },
  { name: "Blowgun", type: "Blowgun", range: "Distant", ability: "Speed", bonus: "+0", traits: ["Concealable", "Two-handed"], effects: ["Poison"] },
  { name: "Chain Weapon", type: "Chain Weapon", range: "Near", ability: "Speed", bonus: "+1 Medium", traits: ["Flexible", "Two-handed"], effects: ["Pull", "Grapple", "Trip"] },
  { name: "Chakram", type: "Chakram", range: "Distant", ability: "Speed", bonus: "+1 Light", traits: ["Thrown"], effects: ["Bleed"] },
  { name: "Club", type: "Club", range: "Close", ability: "Power/Speed", bonus: "+2 Partial", traits: [], effects: ["Stagger", "Daze"] },
  { name: "Composite Bow", type: "Composite Bow", range: "Extreme", ability: "Power", bonus: "+1 Medium, +2 Plate", traits: ["Two-handed"], effects: ["Pierce"] },
  { name: "Curved Sword", type: "Curved Sword", range: "Close", ability: "Speed", bonus: "+1 Light", traits: [], effects: ["Bleed", "Sweep"] },
  { name: "Flail", type: "Flail", range: "Close", ability: "Power", bonus: "+1 Plate", traits: ["Flexible"], effects: ["Ignore Guard", "Disarm"] },
  { name: "Glaive", type: "Glaive", range: "Near", ability: "Speed", bonus: "+1 Medium", traits: ["Reach", "Two-handed"], effects: ["Sweep", "Trip"] },
  { name: "Greataxe", type: "Greataxe", range: "Far", ability: "Power", bonus: "+2 Medium", traits: ["Reach", "Two-handed"], effects: ["Cleave", "Crush"] },
  { name: "Greatsword", type: "Greatsword", range: "Far", ability: "Power", bonus: "+1 Medium, Plate", traits: ["Reach", "Two-handed"], effects: ["Cleave", "Sweep"] },
  { name: "Halberd", type: "Halberd", range: "Far", ability: "Power", bonus: "+1 Medium, +2 Plate", traits: ["Reach", "Two-handed"], effects: ["Hook", "Sweep", "Brace"] },
  { name: "Hand Crossbow", type: "Hand Crossbow", range: "Near", ability: "Speed", bonus: "+1 Light", traits: ["Reload", "Concealable"], effects: ["Bleed"] },
  { name: "Hatchet", type: "Hatchet", range: "Close", ability: "Speed", bonus: "+1 Light", traits: ["Thrown", "Dual"], effects: ["Cleave", "Disarm"] },
  { name: "Javelin", type: "Javelin", range: "Distant", ability: "Speed", bonus: "+1 Medium", traits: ["Thrown"], effects: ["Pierce"] },
  { name: "Knife", type: "Knife", range: "Touch", ability: "Speed", bonus: "+1 Light, Medium, Plate", traits: ["Concealable", "Dual"], effects: ["Bleed", "Pierce"] },
  { name: "Lance", type: "Lance", range: "Far", ability: "Power", bonus: "+2 Mounted Charge", traits: ["Mounted", "Brace"], effects: ["Pierce", "Push"] },
  { name: "Light Crossbow", type: "Light Crossbow", range: "Distant", ability: "Speed", bonus: "+1 Medium", traits: ["Reload", "Two-handed"], effects: ["Pierce", "Pin"] },
  { name: "Longbow", type: "Longbow", range: "Extreme", ability: "Power", bonus: "+1 Plate, Heavy", traits: ["Two-handed"], effects: ["Pierce", "Pin"] },
  { name: "Mace", type: "Mace", range: "Close", ability: "Power", bonus: "+1 Medium, +2 Plate", traits: [], effects: ["Crush", "Daze"] },
  { name: "Martial Arts (Power)", type: "Martial Arts (Power)", range: "Touch", ability: "Power", bonus: "+0", traits: [], effects: ["Stagger", "Daze"] },
  { name: "Martial Arts (Speed)", type: "Martial Arts (Speed)", range: "Touch", ability: "Speed", bonus: "+1 Light", traits: ["Finesse"], effects: ["Trip", "Disarm"] },
  { name: "Maul", type: "Maul", range: "Far", ability: "Power", bonus: "+2 Plate, Heavy", traits: ["Reach", "Two-handed"], effects: ["Crush", "Push", "Daze"] },
  { name: "Pike", type: "Pike", range: "Far", ability: "Power", bonus: "+2 Mounted Targets", traits: ["Reach", "Mounted", "Two-handed"], effects: ["Brace", "Push"] },
  { name: "Poleaxe", type: "Poleaxe", range: "Near", ability: "Power", bonus: "+2 Plate", traits: ["Reach", "Two-handed"], effects: ["Hook", "Crush"] },
  { name: "Punch Dagger", type: "Punch Dagger", range: "Touch", ability: "Speed", bonus: "+1 Medium, Plate, +2 Heavy", traits: ["Concealable", "Dual"], effects: ["Pierce", "Disarm"] },
  { name: "Quarterstaff", type: "Quarterstaff", range: "Near", ability: "Speed", bonus: "+0", traits: ["Two-handed"], effects: ["Trip", "Push"] },
  { name: "Rapier", type: "Rapier", range: "Close", ability: "Speed", bonus: "+1 Medium", traits: ["Finesse"], effects: ["Pierce", "Riposte"] },
  { name: "Rope Dart", type: "Rope Dart", range: "Near", ability: "Speed", bonus: "+1 Light", traits: ["Flexible", "Concealable", "Two-handed"], effects: ["Pull", "Grapple", "Bleed"] },
  { name: "Sabre", type: "Sabre", range: "Close", ability: "Speed", bonus: "+1 Light", traits: [], effects: ["Bleed", "Disarm"] },
  { name: "Scythe", type: "Scythe", range: "Far", ability: "Power", bonus: "+1 Light", traits: ["Reach", "Two-handed"], effects: ["Hook", "Bleed"] },
  { name: "Shortbow", type: "Shortbow", range: "Distant", ability: "Speed", bonus: "+1 Light", traits: ["Two-handed"], effects: ["Bleed"] },
  { name: "Sling", type: "Sling", range: "Distant", ability: "Speed", bonus: "+1 Partial, +1 Medium", traits: [], effects: ["Stagger"] },
  { name: "Spear", type: "Spear", range: "Near", ability: "Speed", bonus: "+1 Medium", traits: ["Brace", "Versatile"], effects: ["Brace", "Pierce"] },
  { name: "Stirrup Crossbow", type: "Stirrup Crossbow", range: "Distant", ability: "Speed", bonus: "+1 Medium, Plate", traits: ["Reload", "Two-handed"], effects: ["Pierce", "Pin"] },
  { name: "Sword", type: "Sword", range: "Close", ability: "Speed", bonus: "+1 Light", traits: [], effects: ["Disarm", "Riposte"] },
  { name: "Throwing Knife", type: "Throwing Knife", range: "Distant", ability: "Speed", bonus: "+1 Light", traits: ["Thrown", "Concealable"], effects: ["Bleed"] },
  { name: "Trident", type: "Trident", range: "Near", ability: "Speed", bonus: "+1 Medium", traits: [], effects: ["Grapple", "Pull"] },
  { name: "War Pick", type: "War Pick", range: "Close", ability: "Power", bonus: "+2 Plate, Heavy", traits: [], effects: ["Pierce", "Crush"] },
  { name: "Whip", type: "Whip", range: "Near", ability: "Speed", bonus: "+0", traits: ["Flexible"], effects: ["Pull", "Trip", "Disarm", "Entangle"] },
];

const magicProficiencies = [
  { type: "Learned Magic", stat: "knowledge", description: "Gain a separate MP pool equal to your Knowledge modifier. Learn abilities from your available domains using MP first, then AP, up to your combined AP and MP. All learned abilities are spells and start unprepared; prepare or unprepare them up to your AP pool in Play Mode." },
  { type: "Influential Magic", stat: "influence", description: "Increase your Power of the Divine capacity by your positive Influence modifier." }
];

            const armourRegistry = [
                { tier: "Unarmoured", bonus: 0, penalty: 0 },
                { tier: "Partial Armour", bonus: 2, penalty: -1 },
                { tier: "Light Armour", bonus: 4, penalty: -2 },
                { tier: "Medium Armour", bonus: 6, penalty: -3 },
                { tier: "Plated Armour", bonus: 8, penalty: -4 },
                { tier: "Heavy Armour", bonus: 10, penalty: -5 }
            ];

const rulesContent = [
  {
    id: "combat",
    label: "Combat",
    sections: [
      {
        title: "Nature of Combat",
        body: [
          "An attack roll represents a full exchange of attacks, feints, pressure, and openings rather than one single swing.",
          "By default, a creature rolls to attack once. Only specific abilities allow multiple attacks, either against one target or spread across several targets.",
          "Other tactical flourishes are handled narratively, using abilities and the Damage Table as the mechanical anchor."
        ]
      },
      {
        title: "Each Turn",
        bullets: ["(1) Move", "(1) One Major Action", "(1) One Minor Action"],
        cards: [
          { title: "Major Actions", items: ["Attack", "Use Ability", "Grapple", "Brace/Block", "Unleash", "Help"] },
          { title: "Minor Actions", items: ["Draw weapon", "Open door", "Stand up", "Speak", "Interact with object"] }
        ],
        note: "After everyone declares movement and rolls attacks, the GM narrates the round as simultaneous action, then damage is settled."
      },
      {
        title: "Training and Rank Proficiencies",
        body: [
          "A trained skill, save or weapon uses twice its associated attribute modifier. Weapon Master can spend 1 AP per weapon to add a third copy of that modifier for up to two weapons.",
          "Rank proficiency entries record a name and an associated attribute for your table to use during play."
        ]
      }
    ]
  },
  {
    id: "travel",
    label: "Range & Travel",
    sections: [
      {
        title: "Range & Movement",
        table: {
          headers: ["Range", "Distance", "Example", "Note"],
          rows: [
            ["Touch", "Touch-1m", "Grapple/knife", ""],
            ["Close", "1-2m", "Sword/handaxe", ""],
            ["Near", "2-3m", "Longsword/Spear/Glaive", "Disadvantage at touch range"],
            ["Far", "3-5m", "Greatsword/Pike", "Disadvantage in tight spaces"],
            ["Distant", "5-25m", "Bow/Hunting bow", "Disadvantage in touch range"],
            ["Extreme", "25-100m", "Longbow", "Disadvantage in close range"]
          ]
        }
      },
      {
        title: "Travel Pace",
        body: [
          "A creature's base combat movement is its Speed score in meters per turn, modified by race, divinity, or abilities.",
          "For longer travel, the group moves at the pace of the slowest creature. Moving at combat pace for extended periods causes Fatigue."
        ]
      }
    ]
  },
  {
    id: "equipment",
    label: "Equipment",
    sections: [
      {
        title: "Armour Ratings",
        body: ["Armour tier sets your baseline defensive value."],
        table: {
          headers: ["Speed Score Penalty", "Armour Category", "Examples", "Defence Bonus (DB)"],
          rows: [
            ["-1", "Partial Armour", "Light protection, perhaps a simple leather breastplate or a cloak", "+2"],
            ["-2", "Light Armour", "Full protection but a light material, easy to move in", "+4"],
            ["-3", "Medium Armour", "Metal breastplate, Metal Helmet, better protection but slows you down", "+6"],
            ["-4", "Plated Armour", "Interlocking plates of metal covers most of your body, you are able to block many incoming attacks", "+8"],
            ["-5", "Heavy Armour", "Full layers of heavy steel armour protects every part of your body. Immovable as a mountain", "+10"]
          ]
        }
      },
      {
        title: "Shield / Cover Rule",
        cards: [
          { title: "Total Cover", text: "Behind a thick stone wall or equivalent: immune to the AoE." },
          { title: "Partial Cover / Raised Shield", text: "Gain Advantage on the saving throw, or automatically reduce resulting wound damage by 1 level." }
        ]
      },
      {
        title: "Shields",
        table: {
          headers: ["Shield", "Hands", "Defence", "Traits"],
          rows: [["Buckler", "One", "+1 DB", "Quick, Light"], ["Shield", "One", "+2 DB", "Standard"], ["Tower Shield", "One", "+2 DB", "Heavy, Cover, Brace"]]
        }
      },
      {
        title: "Ammunition",
        table: {
          headers: ["Ammunition", "Effect"],
          rows: [["Standard Arrows", "Normal."], ["Broadhead", "+1 Light Armour. Causes Bleed; see the Bleed weapon effect for its Endurance save and ongoing wound rules."], ["Bodkin", "Shift the weapon's Armour Bonus one category Lighter (Light -> Medium -> Plate -> Heavy). Cannot Bleed."], ["Barbed", "Causes Bleed; see the Bleed weapon effect. Removing the arrow requires an action or Medicine check."]]
        },
        note: "Bolts naturally start one armour category heavier."
      }
    ]
  },
  {
    id: "weapons",
    label: "Weapons",
    sections: [
      {
        title: "Weapon Reach",
        body: ["When a creature uses movement to enter your weapon's range, or moves through your inner range to reach you, you gain Advantage on your first attack against that creature before the end of the turn."]
      },
      {
        title: "Weapon Effects",
        body: ["When an attack reaches the Weapon Effect result on the Damage Table, choose one listed weapon effect instead of Trip, Grapple, or Disarm."],
        table: {
          headers: ["Effect", "Rule"],
          rows: Object.entries(weaponEffects)
        }
      },
      {
        title: "Weapon Traits",
        table: {
          headers: ["Trait", "Rule"],
          rows: Object.entries(weaponTraits)
        }
      }
    ]
  },
  {
    id: "wounds",
    label: "Wounds",
    sections: [
      {
        title: "Damage Table",
        body: ["When an Attack Roll exceeds Defence, calculate the margin over Defence. Results are cumulative when the margin is high enough."],
        table: {
          headers: ["Margin Over Defence", "Result"],
          rows: [["1-4", "Deal 1 Wound."], ["5-9", "Deal 1 Wound and Trip, Grapple, or Disarm."], ["10-14", "Deal 2 Wounds."], ["15-19", "Deal 2 Wounds and Incapacitate."], ["20-21", "Deal 3 Wounds."], ["22+", "The 4th wound is your Death."]]
        },
        note: "The table can also support environmental effects and saving throws, but set DCs carefully."
      },
      {
        title: "Wounds & Recovery",
        table: {
          headers: ["Wounds", "Effects", "Recovering", "Treatment"],
          rows: [
            ["(1) Bruised", "Bruises, scratches, cuts, scrapes, knocks on the head, and other small daily damage.", "Not deadly alone and easy to heal, but can quickly become worse if ignored.", "No immediate treatment. If untreated for 2d4+1 hours, may become Bloodied. Medicine can treat it."],
            ["(2) Bloodied", "Dangerous cuts, stabs, or heavy damage as a demigod becomes worn out.", "Needs magical or medical intervention and may take more than a single action.", "High medical or magical intervention. If untreated, bleed out in 1d4 hours and move to Broken."],
            ["(3) Broken", "Body or mind shattered, leaving the hero on the brink of death.", "Weeks of recovery; some may never be the same or adventure again.", "Higher level magic or long recovery. Some abilities allow fighting through it temporarily."],
            ["(4) Dead", "Losing all four wounds means death. A final burst may destroy the body beyond normal healing.", "Resurrection requires divine intervention or great magic.", "Recovery from death is rare."]
          ]
        }
      },
      {
        title: "Endurance Bonuses",
        body: ["When taking damage from the Damage Table, a demigod may lower the margin by their Endurance modifier. Uses per long rest equal proficiency bonus."]
      }
    ]
  },
  {
    id: "scale",
    label: "Scale",
    sections: [
      {
        title: "Scale Categories",
        table: {
          headers: ["Scale", "Examples"],
          rows: [["0 - Tiny", "Rats, sprites, small familiars"], ["1 - Mortal", "Humans, elves, beasts, most adventurers"], ["2 - Large", "Ogres, bears, horses, large monsters"], ["3 - Giant", "Giants, dragons, siege creatures"], ["4 - Titanic", "Ancient dragons, krakens, walking fortresses"], ["5 - Divine", "Titans, world-serpents, manifested gods"]]
        }
      },
      {
        title: "Scale Rules",
        cards: [
          { title: "One Scale Larger", items: ["Cannot be Tripped unless you have a relevant ability.", "Has Advantage on checks to resist Grapples.", "Treats your forced movement as 1 meter shorter."] },
          { title: "Two Scales Larger", items: ["Cannot be Tripped or Disarmed by normal means.", "Can only be Grappled with a specific ability.", "Ignores non-magical forced movement."] },
          { title: "Three or More Scales Larger", text: "Treated as a battlefield feature. Normal attacks can wound it, but most combat conditions do not apply unless a divine or specialized ability says otherwise." }
        ]
      }
    ]
  },
  {
    id: "fatigue",
    label: "Fatigue",
    sections: [
      {
        title: "Gaining Fatigue",
        body: ["Gain 1 Fatigue when:"],
        bullets: ["Traveling 8+ hours without proper rest or at combat pace.", "Fighting continuously for 10+ minutes.", "Going 24 hours without sleep.", "Going 24 hours without sufficient food.", "Enduring extreme heat, cold, poison, or magical strain.", "Using certain powerful abilities that say they cause Fatigue."]
      },
      {
        title: "Fatigue Table",
        table: {
          headers: ["Fatigue", "Effects"],
          rows: fatigueStates.filter(f => f.level > 0).map(f => [`${f.level} - ${f.state}`, f.description.replace("[cite: 1]", "")])
        }
      },
      {
        title: "Recovering Fatigue",
        bullets: ["1 hour of rest: Remove 1 Fatigue if you have food and water.", "8 hours of sleep in a safe place: Remove 2 Fatigue.", "Completing a Ritual in a Safe Space: Remove all Fatigue and restore Power of the Divine."],
        note: "A demigod may ignore Fatigue effects for one scene. At the end of that scene, immediately gain 1 additional Fatigue."
      }
    ]
  }
];

const abilitiesLibrary = [
    {"name": "Divine Physique", "tier": 1, "cost": "—", "action": "Passive", "rules": "Your divine body exceeds mortal capability. Gain Advantage on Power checks made to lift, push, pull, force open doors, bend bars, break chains or destroy mundane objects. You count as one size larger when determining carrying capacity only. Your Scale does not increase.", "domains": "Power, Valor, War, Glory, Protection, Zeal"},
    {"name": "Hunter's Instinct", "tier": 1, "cost": "—", "action": "Passive", "rules": "Once you have successfully identified a creature's tracks or scent, you always know the approximate direction it travelled while it remains within 10 km.", "domains": "Hunt, Wilderness, Beasts, Nature, Travel, Secrets"},
    {"name": "Unerring Balance", "tier": 1, "cost": "—", "action": "Passive", "rules": "You ignore difficult footing caused by ice, mud, rubble, ship rigging, ropes and narrow ledges. Gain Advantage on checks made to avoid falling or losing balance.", "domains": "Balance, Air, Travel, Sky, Freedom, Protection"},
    {"name": "Gentle Hands", "tier": 1, "cost": "—", "action": "Passive", "rules": "Gain Advantage on Medicine checks made to stabilize creatures or treat wounds. Treating Bruised wounds takes half the normal time.", "domains": "Healing, Mercy, Life, Love, Peace, Renewal"},
    {"name": "Forge Familiarity", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "After examining an object for one minute, immediately determine its quality, weak points, repair history and approximate value. Gain Advantage when identifying crafted objects.", "domains": "Craft, Metal, Knowledge, Creation, Earth, Instinct"},
    {"name": "Golden Words", "tier": 1, "cost": "—", "action": "Passive", "rules": "Once during each social encounter, after failing a Influence check, immediately reroll it. You must keep the second result.", "domains": "Love, Trade, Nobility, Deception, Trickery, Beauty"},
    {"name": "Sense the Supernatural", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "You instinctively feel active divine power, lingering spirits, curses and magical effects within roughly 20 metres. This reveals presence, not precise location.", "domains": "Magic, Spirit, Secrets, Knowledge, Twilight, Souls"},
    {"name": "Child of the Wild", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "Natural animals start friendlier toward you. Hostile animals hesitate before attacking unless magically controlled, starving or protecting offspring.", "domains": "Nature, Beasts, Wilderness, Hunt, Growth, Peace"},
    {"name": "Fearless", "tier": 1, "cost": "—", "action": "Passive", "rules": "Gain Advantage on Saving Throws against fear, intimidation and supernatural terror.", "domains": "Valor, Glory, Will, War, Power, Zeal"},
    {"name": "Divine Appetite", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "You consume only half the normal food and water. Poor rations count as adequate for recovering Fatigue.", "domains": "Harvest, Hearth, Life, Earth, Renewal, Nature"},
    {"name": "Keen Eyes", "tier": 1, "cost": "—", "action": "Passive", "rules": "Ignore penalties from rain, smoke, fog and double your visual distance when making Perception checks. Dim light counts as bright light for vision-based checks.", "domains": "Sky, Sun, Knowledge, Light, Air, Twilight"},
    {"name": "Whispered Lies", "tier": 1, "cost": "—", "action": "Passive", "rules": "Creatures trying to determine whether you are lying through non magical means have to do so with disadvantage as long as your lies are well crafted and subtle", "domains": "Deception, Trickery, Secrets, Shadow, Chaos, Wealth"},
    {"name": "Shadow Walker", "tier": 1, "cost": "—", "action": "Passive", "rules": "Gain Advantage on Stealth checks while in dim light or darkness. If motionless for one round, creatures must first succeed on a Perception check to notice you.", "domains": "Shadow, Darkness, Moon, Twilight, Secrets, Trickery"},
    {"name": "Fleet Footed", "tier": 1, "cost": "—", "action": "Passive", "rules": "Increase your movement by proficiency bonus metres.", "domains": "Travel, Freedom, Air, Sky, Storms, Zeal"},
    {"name": "Iron Endurance", "tier": 1, "cost": "—", "action": "Passive", "rules": "Gain Advantage on Saving Throws against poison, disease, alcohol and naturally occurring toxins.", "domains": "Blood, Life, Power, Healing, Earth, Protection"},
    {"name": "Calm Mind", "tier": 1, "cost": "—", "action": "Passive", "rules": "Gain Advantage on Saving Throws against magical charms, compulsions and emotional manipulation.", "domains": "Instinct, Balance, Order, Peace, Will, Protection"},
    {"name": "Hearthkeeper", "tier": 1, "cost": "—", "action": "Passive", "rules": "When your group completes a Rest inside a Safe Space that you helped establish, every ally removes one additional Wound", "domains": "Hearth, Peace, Renewal, Life, Healing, Protection"},
    {"name": "Divine Spark", "tier": 1, "rankFree": true, "cost": "—", "action": "Minor Action", "rules": "Produce a harmless magical effect fitting one of your domains. It cannot inflict wounds or grant combat bonuses.", "domains": "Magic, Creation, Spirit, Light, Chaos, Trickery"},
    {"name": "Guiding Breeze", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "You always know the cardinal directions and cannot become naturally lost.", "domains": "Air, Travel, Sky, Storms, Freedom, Knowledge"},
    {"name": "Lucky Break", "tier": 1, "cost": "—", "action": "Passive", "rules": "Twice per day, reroll a natural 1 made on any non-combat d20 roll.", "domains": "Luck, Fortune, Fate, Chaos, Trickery, Travel"},
    {"name": "Stone's Endurance", "tier": 1, "cost": "1 PotD", "action": "Passive", "rules": "You cannot be knocked prone and have advantage on saves against being moved against your will.", "domains": "Earth, Protection, Power, Metal, Valor, Will"},
    {"name": "Eyes of Truth", "tier": 1, "cost": "—", "action": "Passive", "rules": "Gain Advantage when attempting to detect disguises, illusions, forged documents or deliberate deception.", "domains": "Justice, Light, Instinct, Law, Order, Knowledge"},
    {"name": "Beast Speech", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "Communicate simple concepts with non-magical animals.", "domains": "Beasts, Nature, Wilderness, Hunt, Spirit, Freedom"},
    {"name": "Quick Draw", "tier": 1, "cost": "—", "action": "Passive", "rules": "Drawing, swapping or sheathing weapons never requires your Minor Action.", "domains": "War, Freedom, Zeal, Metal, Craft, Passion"},
    {"name": "Battle Rhythm", "tier": 1, "cost": "—", "action": "Passive", "rules": "Gain Advantage on your first Attack Roll of combat.", "domains": "War, Glory, Storms, Wrath, Valor, Vengeance"},
    {"name": "Ocean's Breath", "tier": 1, "cost": "—", "action": "Passive", "rules": "You can breathe under water. Gain Advantage on swimming checks.", "domains": "Oceans, Water, Life, Travel, Frost, Nature"},
    {"name": "Child of Flame", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "Mundane fire and extreme heat never cause Fatigue or discomfort.", "domains": "Fire, Sun, Light, Creation, Destruction, Hearth"},
    {"name": "Child of Frost", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "Mundane cold never causes Fatigue or discomfort.", "domains": "Frost, Water, Oceans, Darkness, Protection, Shadow"},
    {"name": "Grave Sense", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "Automatically sense nearby undead, ghosts and lingering souls within roughly 30 metres.", "domains": "Death, Souls, Spirit, Shadow, Twilight, Secrets"},
    {"name": "Seeds of Renewal", "tier": 1, "cost": "—", "action": "Passive", "rules": "You can spend 4 hours meditating on a place to make plants bloom, fruit grow, and natural environment heal for 50m radius around you.", "domains": "Growth, Renewal, Nature, Life, Harvest, Earth"},
    {"name": "Bloodhound", "tier": 1, "cost": "—", "action": "Passive", "rules": "Once you've seen a creature bleed, gain Advantage on all attempts to track it until it finishes a long rest.", "domains": "Blood, Hunt, Wilderness, Vengeance, Death, Beasts"},
    {"name": "Builder's Eye", "tier": 1, "cost": "—", "action": "Passive", "rules": "Identify structural weaknesses, hidden entrances and collapse points in buildings/caves after one minute of study.", "domains": "Creation, Craft, Civilization, Earth, Metal, Knowledge"},
    {"name": "Voice of Authority", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "Gain Advantage on checks made to organize crowds, command guards or maintain order outside combat.", "domains": "Law, Nobility, Order, Civilization, Justice, War"},
    {"name": "Traveler's Luck", "tier": 1, "cost": "—", "action": "Passive", "rules": "Get advantage on any rolls to travel through difficult terrain/long arduous roads. Additionally get aadvantage on any checks made to resist being moved against your will", "domains": "Travel, Fortune, Luck, Fate, Freedom, Air"},
    {"name": "Moonlit Vision", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "Natural darkness under moonlight counts as bright light for you.", "domains": "Moon, Twilight, Shadow, Darkness, Sky, Hunt"},
    {"name": "Gilded Pedigree", "tier": 1, "cost": "—", "action": "Passive", "rules": "You instantly recognize the sigils, houses, and financial backing of anyone presenting themselves as nobility or wealthy elite. You gain Advantage on checks made to spot high-society imposters or to leverage your own perceived status during formal galas and courtly intrigue.", "domains": "Trade, Wealth, Knowledge, Civilization, Fortune, Luck"},
    {"name": "Kindled Spirit", "tier": 1, "cost": "1 PotD", "action": "Passive", "rules": "Once per short rest when you succeed on a Saving Throw against fear, charm or compulsion, recover 1 PotD.", "domains": "Zeal, Passion, Will, Light, Fire, Power"},
    {"name": "Bearer of Hope", "tier": 1, "cost": "—", "action": "Passive", "rules": "Allies within conversation distance gain Advantage on Saving Throws against despair, surrender and hopelessness.", "domains": "Mercy, Peace, Light, Life, Love, Protection"},
    {"name": "Sure Climber", "tier": 1, "cost": "—", "action": "Passive", "rules": "Gain Advantage on climbing checks. Climbing no longer costs double movement unless the surface is nearly vertical and smooth.", "domains": "Earth, Freedom, Wilderness, Power, Travel, Beasts"},
    {"name": "Battlefield Medic", "tier": 1, "cost": "—", "action": "Passive", "rules": "You may attempt Medicine checks to stabilize/treat a creature as a Minor Action instead of a Major Action.", "domains": "Healing, War, Mercy, Life, Blood, Peace"},
    {"name": "Steady Hands", "tier": 1, "cost": "—", "action": "Passive", "rules": "Gain Advantage on checks requiring careful manual precision such as lock mechanisms, surgery or delicate craftsmanship.", "domains": "Craft, Instinct, Knowledge, Metal, Creation, Beauty"},
    {"name": "One With Darkness", "tier": 1, "cost": "—", "action": "Passive", "rules": "Creatures have Disadvantage to detect you by sight while you remain motionless in darkness.", "domains": "Darkness, Shadow, Secrets, Moon, Twilight, Death"},
    {"name": "Sacred Presence", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "Mundane darkness within 2 metres of you is softly illuminated. Allies recognize you instinctively even through disguises.", "domains": "Light, Sun, Glory, Fire, Protection, Life"},
    {"name": "Natural Forager", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "Gain Advantage on Survival checks made to locate food, fresh water or medicinal herbs.", "domains": "Harvest, Nature, Wilderness, Growth, Life, Hunt"},
    {"name": "Unbreakable Will", "tier": 1, "cost": "1 PotD", "action": "Reaction", "rules": "Whenever you fail a Saving Throw against fear or charm, you may spend 1 PotD to reroll it.", "domains": "Will, Zeal, Instinct, Power, Valor, Order"},
    {"name": "Ritual Adept", "tier": 1, "cost": "—", "action": "Passive", "rules": "Any Ritual you assist with requires half the normal casting time.", "domains": "Magic, Knowledge, Spirit, Time, Creation, Secrets"},
    {"name": "Ancestor's Guidance", "tier": 1, "cost": "—", "action": "Passive", "rules": "Once per day ask the GM one yes-or-no question representing guidance from ancestral spirits. The answer must be truthful but may be cryptic.", "domains": "Souls, Death, Instinct, Knowledge, Spirit, Fortune, Time, Fate"},
    {"name": "Voice of the Crowd", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "After spending ten minutes among a crowd, you gain Advantage on checks to gather rumors or identify influential locals.", "domains": "Civilization, Love, Trade, Secrets, Deception, Trickery"},
    {"name": "Wrathful Presence", "tier": 1, "cost": "—", "action": "Passive", "rules": "Whenever combat begins, creatures who have already seen you fight recognize your dangerous reputation. The GM may rule weak-willed enemies hesitate before engaging you.", "domains": "Wrath, War, Passion, Valor, Vengeance, Power"},
    {"name": "Sacred Craftsman", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "Repairing mundane equipment requires half the normal materials and time.", "domains": "Creation, Craft, Hearth, Metal, Earth, Civilization"},
    {"name": "Keeper of Secrets", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "Gain Advantage on checks made to conceal information, hidden compartments or secret messages.", "domains": "Secrets, Deception, Knowledge, Trickery, Shadow, Darkness"},
    {"name": "Nature's Comfort", "tier": 1, "cost": "—", "action": "Passive", "rules": "Sleeping outdoors counts as sleeping in comfortable conditions for recovering Fatigue/Wounds, provided the environment is not supernatural/specifically dangerous", "domains": "Nature, Growth, Hearth, Wilderness, Life, Peace"},
    {"name": "Living Compass", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "You always know approximately how much time has passed since sunrise and sunset and the shortest route back to any place you last came from.", "domains": "Travel, Time, Sky, Moon, Air, Knowledge"},
    {"name": "Divine Presence", "tier": 1, "cost": "—", "action": "Passive", "rules": "Mortals inherently recognize your divine nature. You gain Advantage on Influence checks against mortals of Scale 1 or lower who are not actively hostile toward you.", "domains": "Nobility, Peace, Beauty, Glory, Love"},
    {"name": "Echo of the Forge", "tier": 1, "rankFree": true, "cost": "—", "action": "Minor Action", "rules": "Inspect an item, passage, structure, or object and gain advantage on any checks to determine if it has been actively or magically tampered with or changed in the last week", "domains": "Craft, Metal, Hearth, Wealth, Secrets"},
    {"name": "Grasping Roots", "tier": 1, "cost": "—", "action": "Passive", "rules": "You ignore difficult terrain in natural environments (forests, swamps, rocky crags). Additionally, you have Advantage on checks made to resist being moved or Tripped while standing on natural earth.", "domains": "Nature, Wilderness, Earth, Growth"},
    {"name": "Stare Icy Daggers", "tier": 1, "cost": "—", "action": "Major Action", "rules": "Emanate a chilling dread. Target a mortal of Scale 1 or lower within Close range. They must pass a Instinct save or lose their Minor Action on their next turn due to shivering fear (Daze).", "domains": "Frost, Death, Void, Shadow, Souls"},
    {"name": "Silver Tongue", "tier": 1, "cost": "—", "action": "Passive", "rules": "You can seamlessly weave minor enchantments into your speech. Once per short rest, if you are caught in a lie, you may immediately reroll the deception check, provided you incorporate a half-truth into the new statement.", "domains": "Deception, Trickery, Secrets, Trade, Chaos"},
    {"name": "Unyielding Will", "tier": 1, "cost": "—", "action": "Reaction", "rules": "Once per short rest, when an attack against you beats your defence by 15-19, you suffer the 2 Wounds but may choose to ignore the Incapacitated condition.", "domains": "Will, Power, Valor, Protection, Zeal"},
    {"name": "Water Weaver", "tier": 1, "cost": "—", "action": "Major Action", "rules": "Manipulate up to 10 litres of water per turn, freezing or shaping it into simple tools (a key, a dagger, a cup) that last for 10 minutes before melting or losing shape.", "domains": "Water, Oceans, Craft, Magic"},
    {"name": "Before the Spear Falls", "tier": 1, "cost": "—", "action": "Passive", "rules": "You constantly perceive echoes of the immediate future. You cannot be surprised in combat, and you may spend 2 PotD to give one attack disadvantage. You can use this feature once per short rest", "domains": "Time, Fate, Fortune, Instinct"},
    {"name": "Impossible Lineage I", "tier": 1, "cost": "—", "action": "Passive", "rules": "Choose one non-combat skill. You automatically succeed at mundane tasks involving it unless dramatically impossible.", "domains": "Knowledge, Creation, Civilization, Instinct, Craft"},
    {"name": "Divine Good", "tier": 1, "cost": "—", "action": "Passive", "rules": "Mortals naturally assume you are sent by your divine parent. Gain Advantage on first impressions unless acting against their interests.", "domains": "Glory, Love, Civilization, Valor, Zeal"},
    {"name": "River's Memory", "tier": 1, "cost": "—", "action": "Passive", "rules": "By touching flowing water you witness echoes of the last hour that occurred there. Never perfect, always symbolic.", "domains": "Water, Time, Knowledge, Fate, Secrets"},
    {"name": "Hero's Landing", "tier": 1, "cost": "—", "action": "Passive", "rules": "Ignore all mundane fall damage under 20m and always land standing.", "domains": "Air, Sky, Power, Glory, Freedom"},
    {"name": "Hearth Watcher", "tier": 1, "cost": "—", "action": "Passive", "rules": "Camps you oversee cannot be surprised by natural predators or weather.", "domains": "Hearth, Protection, Civilization, Peace, Fire"},
    {"name": "Voice of Kings", "tier": 1, "cost": "—", "action": "Passive", "rules": "Gain Advantage when commanding crowds during emergencies.", "domains": "Glory, Valor, Civilization, Order, Instinct"},
    {"name": "Relic Sense", "tier": 1, "cost": "—", "action": "Passive", "rules": "Sense divine artifacts or sacred places within 100m.", "domains": "Magic, Knowledge, Secrets, Creation, Fortune"},
    {"name": "The miracle fix", "tier": 1, "cost": "1 PotD", "action": "Minor Action", "rules": "Instantly repair a mundane object no larger than a cart.", "domains": "Creation, Craft, Metal, Earth, Knowledge"},
    {"name": "Light traveler", "tier": 1, "cost": "—", "action": "Passive", "rules": "Ignore difficult terrain caused by plants, sand or snow.", "domains": "Air, Travel, Nature, Freedom, Sky"},
    {"name": "Honest Weight", "tier": 1, "cost": "—", "action": "Passive", "rules": "You instantly know whether someone is lying through omission or hidden burden, but not the truth itself.", "domains": "Instinct, Balance, Justice, Knowledge, Secrets"},
    {"name": "Blessed Appetite", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "You never suffer illness from spoiled food or water.", "domains": "Life, Renewal, Earth, Harvest, Protection"},
    {"name": "Tinder of the Hearth", "tier": 1, "cost": "1 PotD", "action": "Minor Action", "rules": "Ignite or extinguish non-magical flames within Near range.", "domains": "Fire, Light, Creation, Hearth, Renewal"},
    {"name": "Divine Echo", "tier": 1, "cost": "—", "action": "Passive", "rules": "Perfectly remember any conversation heard within the last month.", "domains": "Knowledge, Instinct, Secrets, Time, Memory"},
    {"name": "Shepherd of Souls", "tier": 1, "cost": "—", "action": "Passive", "rules": "You gain advantage on interactions with ghosts, spirits and undead, and can ask one truthfully answered question per day.", "domains": "Death, Mercy, Peace, Fate, Secrets"},
    {"name": "Weightless Burden", "tier": 1, "cost": "—", "action": "Passive", "rules": "Carry twice your normal capacity without slowing.", "domains": "Power, Earth, Travel, Protection, Glory"},
    {"name": "Storm Nose", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "Predict weather 24 hours in advance with near-perfect accuracy.", "domains": "Storms, Sky, Air, Knowledge, Nature"},
    {"name": "Everlasting Prime", "tier": 1, "cost": "—", "action": "Passive", "rules": "Your physical body does not show signs of aging, weariness, or decay. You always look like you are in the peak of your youth, and you recover from minor physical fatigue twice as fast.", "domains": "Youth, Life, Beauty, Renewal, Healing, Protection"},
    {"name": "Plaguebearer's Resilience", "tier": 1, "cost": "—", "action": "Passive", "rules": "You are completely immune to all mundane diseases, contagions, and parasites. You can instinctively identify the source of any infection or plague within Near range.", "domains": "Plague, Blood, Ruin, Death, Protection, Wilderness"},
    {"name": "Melodic Echo", "tier": 1, "cost": "—", "action": "Passive", "rules": "You can perfectly replicate any sound, instrument tune, or voice you have heard within the past week. You gain Advantage on performance checks involving singing or playing musical instruments and immitating other voices.", "domains": "Music, Passion, Beauty, Civilization, Freedom, Chaos"},
    {"name": "Aura of Ruin", "tier": 1, "cost": "—", "action": "Passive", "rules": "Non-magical, unattended mundane items made of wood, cloth, or leather decay and become brittle or ruined three times as fast when left in your continuous personal possession for over an hour. Additionally you can spend one PotD to instantly destroy a handheld non magical item.", "domains": "Ruin, Destruction, Void, Time, Chaos"},
    {"name": "Font of Innocence", "tier": 1, "cost": "—", "action": "Passive", "rules": "Children and young animals are instinctively drawn to you and trust you completely. Unless caught in a flagrant act of aggression, NPCs assume you are an innocent bystander rather than a threat.", "domains": "Youth, Growth, Life, Deception, Trickery, Peace, Mercy"},
    {"name": "Somnambulist's Step", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "You can move at your normal speed while naturally asleep without tripping, falling, or striking obstacles. As long as you are navigating along a safe, familiar path, you can travel entirely by instinct.", "domains": "Dreams, Travel, Void, Fate, Protection, Twilight"},
    {"name": "Dirge of the Departed", "tier": 1, "cost": "—", "action": "Passive", "rules": "When you sing or play a mournful melody, lingering spirits, ghosts, and undead within 30 metres become calm and passive unless directly attacked. You can additionally attempt to coerce a spirit to move on to their atual rest by making a succesful performance check(DM's discretion)", "domains": "Music, Death, Souls, Spirit, Shadow, Secrets"},
    {"name": "Blighted Touch", "tier": 1, "cost": "1 PotD", "action": "Minor Action", "rules": "Your touch accelerates spoilage. With a Touch you can instantly spoil a week's worth of rations, sour a keg of wine, or cause a small puddle of water to become completely unpotable and disease-ridden. Anyone consuming items tainted by you gains 1 point of Fatigue instead of nourishment.", "domains": "Plague, Ruin, Water, Oceans, Trickery, Deception, Blood"},
    {"name": "Null Footstep", "tier": 1, "cost": "—", "action": "Passive", "rules": "You leave no footprints, scent, or heat signature behind when moving through barren, empty, or desolate terrain (such as deserts, salt flats, or rocky voids).", "domains": "Void, Wilderness, Shadow, Secrets, Air, Sky"},
    {"name": "Shatterpoint", "tier": 1, "cost": "1 PotD", "action": "Minor Action", "rules": "Your eyes flash and you point to an unattended mundane object no larger than a wooden chest, instantly sundering it or cleanly breaking its locks, hinges, or joints.", "domains": "Destruction, Ruin, Craft, Metal, Earth, Power"},
    {"name": "Arbitrator's Gaze", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "You gain Advantage on Insight and Investigation checks made to determine if a written contract or verbal agreement has been violated, or contains hidden, deceptive loopholes.", "domains": "Law, Order, Justice, Nobility, Knowledge, Civilization, Instinct"},
    {"name": "Bloodline Heraldry", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "By looking at two mortals simultaneously, you can instinctively recognize if they share a direct blood relation. You gain Advantage on checks regarding noble lineages and historical genealogies.", "domains": "Blood, Nobility, Civilization, Knowledge, Time, Life"},
    {"name": "Expert Appraiser", "tier": 1, "cost": "—", "action": "Passive", "rules": "You instantly determine the exact market value, material purity, and authenticity of any currency, gemstone, or precious metal. Merchants respect your gaze, giving you Advantage on trade negotiations.", "domains": "Wealth, Trade, Fortune, Luck, Metal, Civilization"},
    {"name": "Eye of the Storm", "tier": 1, "cost": "—", "action": "Passive", "rules": "Torrential rain, gale-force winds, and snowstorms do not impose Disadvantage on your physical or ranged attack rolls. You always remain completely dry in light rain unless you choose otherwise.", "domains": "Storms, Sky, Air, Water, Protection, Oceans"},
    {"name": "Righteous Retribution", "tier": 1, "cost": "—", "action": "Reaction", "rules": "Once per short rest, when an enemy scores a critical hit against you or an ally within Near range, your next attack roll against that specific enemy gains Advantage.", "domains": "Vengeance, Wrath, War, Valor, Justice, Passion"},
    {"name": "Aesthetic Grace", "tier": 1, "cost": "—", "action": "Passive", "rules": "Your physical presence and artistic movements are uniquely captivating. You gain Advantage on Influence checks to persuade or charm individuals who appreciate fine arts, fashion, music, or beauty, or when putting on a perormance in which you are proficient", "domains": "Beauty, Love, Passion, Music, Nobility, Civilization"},
    {"name": "Scales of Equity", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "When performing tasks requiring precise mathematical division (like splitting loot, rations, or measuring weights), you do so flawlessly and instantly. Additionally you have advantage on any checks regarding a city/persons finances or economy.", "domains": "Balance, Order, Law, Justice, Trade, Wealth"},
    {"name": "Solar Radiance", "tier": 1, "cost": "1 PotD", "action": "Minor Action", "rules": "Emit a sudden flash of brilliant solar light. Enemies within Close range must succeed on a Endurance save or suffer Disadvantage on their next physical attack roll due to being dazzled.", "domains": "Sun, Light, Sky, Fire, Glory, Destruction"},
    {"name": "Chilling Grasp", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "Your touch can sap heat rapidly. You can instantly freeze up to a cup of water, preserve perishable food from spoiling for twice as long, or coat a handheld object in thin, non-magical frost.", "domains": "Frost, Water, Oceans, Darkness, Shadow, Hearth"},
    {"name": "Scythe of the Harvest", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "When clearing crops, harvesting flora, or chopping wood, you do so at triple the normal speed. You can instantly tell if a plant or crop is poisonous, diseased, or perfectly ripe by touching it.", "domains": "Harvest, Nature, Growth, Earth, Death, Ruin"},
    {"name": "Gambler's Favor", "tier": 1, "cost": "—", "action": "Passive", "rules": "You always win mundane games of pure chance (like coin flips or simple dice rolls) against ordinary mortals, unless they use cheating mechanisms or magical intervention.", "domains": "Luck, Fortune, Fate, Trickery, Deception, Wealth, Chaos"},
    {"name": "Verdant Springtime", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "Withered, dead, or diseased plants slowly revive and grow healthy if left within your personal living quarters or camp over a short rest. Small flowers sprout in your footsteps when you travel through fertile soil. Spending extended time in the same place makes the flora grow expansively", "domains": "Youth, Growth, Renewal, Nature, Life, Harvest"},
    {"name": "Contagious Phobia", "tier": 1, "cost": "—", "action": "Passive", "rules": "Your presence acts like a psychological contagion. When a mortal within Near range fails a save against fear or intimidation, any ally standing adjacent to them must immediately roll their next fear save with Disadvantage.", "domains": "Plague, Wrath, Vengeance, Will, Secrets, Darkness"},
    {"name": "Harmonic Resonance", "tier": 1, "cost": "—", "action": "Passive", "rules": "The rhythm of your footsteps can sync with ambient sounds. While an instrument is being played or you are actively humming a tune, you and allies within conversation distance gain Advantage on checks made to march or travel long distances without getting fatigued.", "domains": "Music, Travel, Peace, Freedom, Civilization"},
    {"name": "Void Shield", "tier": 1, "cost": "—", "action": "Passive", "rules": "Your thoughts are an empty, silent abyss. You are completely immune to non-magical attempts to read your posture, expressions, or intentions, and you have advantage on checks against magical attempts to read your mind.", "domains": "Void, Secrets, Will, Deception, Shadow, Darkness"},
    {"name": "Vandal's Glee", "tier": 1, "cost": "—", "action": "Passive", "rules": "Your physical attacks and tools/weapons deal double structural damage to inanimate barricades, doors, walls, gates, and fortifications.", "domains": "Ruin, Destruction, War, Power, Metal, Earth"},
    {"name": "Nightmare Stallion", "tier": 1, "cost": "—", "action": "Passive", "rules": "Mundane riding beasts and predators exhibit an unsettling dread when you look into their eyes. They will never willingly attack you unless forced, and you can ride them through terrifying conditions without them panicking.", "domains": "Dreams, Beasts, Wilderness, Hunt, Shadow, Darkness"},
    {"name": "Juvenile Vitality", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "When you successfully stabilize or treat a creature's wounds, their physical appearance temporarily becomes rejuvenated, clearing up minor blemishes and dirt and making them appear in their absolute prime youth for the next 24 hours.", "domains": "Youth, Growth, Life, Renewal, Healing, Beauty"},
    {"name": "Unyielding Judgment", "tier": 1, "cost": "—", "action": "Passive", "rules": "When you witness a creature flagrantly breaking a local law, decree, or solemn oath, your righteous anger flares. You gain Advantage on your first Intimidation or Attack roll against that creature within the hour.", "domains": "Law, Order, Justice, Wrath, Vengeance, Will"},
    {"name": "Miasmic Touch", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "By touching a mortal creature, you can induce a mild, brief fever or bout of coughing that lasts for 10 minutes. While it causes no mechanical combat penalties, it makes them look visibly unwell and sluggish.", "domains": "Plague, Ruin, Destruction, Blood, Chaos"},
    {"name": "Dawn's Rejuvenation", "tier": 1, "cost": "—", "action": "Passive", "rules": "The moment the first rays of the morning sun touch your skin, you feel an instant rush of vigor. Once per day at dawn, you can instantly clear one point of Fatigue OR one Wound without resting.", "domains": "Sun, Light, Youth, Growth, Hearth, Renewal, Life"},
    {"name": "Scavenger's Palette", "tier": 1, "cost": "—", "action": "Passive", "rules": "You can safely consume entirely spoiled, putrid, or insect-infested food and diseased carcass material that would normally incapacitate or poison a mortal. You derive full nourishment from it and suffer no ill effects.", "domains": "Plague, Death, Hunt, Beasts, Wilderness, Blood"},
    {"name": "Fire Fingers", "tier": 1, "rankFree": true, "cost": "1 PotD", "action": "Free", "rules": "Light your hand with a small flame, providing dim light within Close range and the ability to slowly ignite tinder, burn through thin ropes, or warm a small meal without burning yourself.", "domains": "Fire, Light, Hearth, Magic"},
    {"name": "Spectral Hand", "tier": 1, "cost": "—", "action": "Minor Action", "rules": "Manifest a floating, translucent hand to safely manipulate, push, pull, or carry objects up to 10 lbs within Medium range for the duration of a scene.", "domains": "Magic, Souls, Spirit, Trickery"},
    {"name": "Spectral Familiar", "tier": 1, "cost": "—", "action": "Minor Action", "rules": "Summon one small spectral beast for the scene. It can scout within Near range and return a simple impression of what it sees and hears, but it cannot attack, track creatures, manipulate objects, or pass through solid barriers.", "domains": "Beasts, Spirit, Nature, Wilderness, Secrets, Hunt"},
    {"name": "Earth Sculpt", "tier": 1, "rankFree": true, "cost": "—", "action": "Major Action", "rules": "Instantly mold a small patch of loose dirt, sand, or clay into simple shapes, or completely clear a small 5-meter campsite of uncomfortable debris and rocks.", "domains": "Earth, Craft, Creation, Nature"},
    {"name": "Breath of the Sky", "tier": 1, "cost": "—", "action": "Reaction", "rules": "Arrest a dangerous fall. You immediately lose your downward momentum and float gently to the ground, taking no fall damage.", "domains": "Air, Sky, Travel, Freedom, Magic"},
    {"name": "Threads of Fate", "tier": 1, "cost": "1 PotD", "action": "Free", "rules": "A subtle visual shimmer or intuitive tug gently guides you toward the very next step of your immediate quest, acting as a momentary, mystical compass to your objective.", "domains": "Fate, Luck, Travel, Secrets"},
    {"name": "Whispers of the Wild", "tier": 1, "rankFree": true, "cost": "—", "action": "Minor Action", "rules": "The rustling leaves, wind currents, and ambient animal calls subconsciously direct you toward the nearest source of safe drinking water, natural shelter, or edible forage.", "domains": "Nature, Beasts, Hunt, Wilderness"},
    {"name": "Spark of creation", "tier": 1, "cost": "2 PotD", "action": "Downtime", "rules": "As part of a ritual consisting of you creating a small object, you may increase  the value of the item x5 without the excess material components", "domains": "Knowledge, Craft, Renewal, Magic"},
    {"name": "Aura of Grace", "tier": 1, "cost": "—", "action": "Passive", "rules": "Hostile creatures with low knowledge or animalistic instincts will instinctively hesitate, preventing them from targeting you first during the opening round of a combat encounter unless provoked.", "domains": "Beauty, Peace, Protection"},
    {"name": "Burst of Vigor", "tier": 1, "cost": "1 PotD", "action": "Reaction", "rules": "When attempting a Power check to lift, break, or force open a mundane object, you may instantly channel divine energy to add a flat +5 to your final check result.", "domains": "Power, Valor, Glory, Will, Zeal"},
    {"name": "Water's Edge", "tier": 1, "rankFree": true, "cost": "—", "action": "Minor Action", "rules": "Touch a single container of water (up to a waterskin or small bucket in size) and completely purify it, instantly removing all natural poisons, dirt, and diseases.", "domains": "Water, Oceans, Life, Hearth"},
    {"name": "Shadow Cloak", "tier": 1, "cost": "1 PotD", "action": "Reaction", "rules": "Instantly snuff out all non-magical flames within a 10-meter radius of yourself, shrouding the immediate area in total darkness.", "domains": "Shadow, Darkness, Trickery, Void, Secrets"},
    {"name": "Iron Grip", "tier": 1, "cost": "—", "action": "Passive", "rules": "Your grip power is supernaturally reinforced. You cannot be forcibly disarmed of your weapon, shield, or an object you are holding by any mundane, non-magical means.", "domains": "Metal, Power, Will, Earth, Valor"},
    {"name": "Beast's Tongue", "tier": 1, "rankFree": true, "cost": "—", "action": "Major Action", "rules": "Communicate a single, simple concept or question to a non-magical animal and receive a basic emotional response or a one-word conceptual answer in return.", "domains": "Beasts, Nature, Secrets, Wilderness, Knowledge"},
    {"name": "Clockwork Mind", "tier": 1, "rankFree": true, "cost": "—", "action": "Passive", "rules": "You always know the exact time of day, the cardinal directions, and exactly how many hours remain until the next sunrise or sunset, even while deep underground or blinded.", "domains": "Time, Knowledge, Order, Instinct"},
    {"name": "Frost Ward", "tier": 1, "cost": "—", "action": "Passive", "rules": "You are completely immune to the negative environmental effects of extreme cold weather and snow blindness, though you still take cold damage from direct attacks normally.", "domains": "Frost, Wilderness, Protection, Travel"},
    {"name": "Trickster's Coin", "tier": 1, "cost": "1 PotD", "action": "Minor Action", "rules": "Make a small handheld object (like a coin, gem, or key) appear and feel exactly like a different object of similar size and weight for up to one hour.", "domains": "Trickery, Wealth, Deception, Magic"},
    {"name": "Scent of Blood", "tier": 1, "cost": "—", "action": "Passive", "rules": "You can track the presence of actively bleeding or injured creatures (suffering a Bloodied wound or worse) within a 30-meter radius, even through solid walls.", "domains": "Blood, Hunt, Beasts, Death, Wrath"},
    {"name": "Minor mend", "tier": 1, "rankFree": true, "cost": "1 PotD", "action": "Major Action", "rules": "Magically repair a single tear, break, or fracture in a mundane, non-magical object that fits in the palm of your hand, completely restoring its physical integrity.", "domains": "Creation, Craft, Magic, Hearth, Renewal"},
    {"name": "Echoes of the Past", "tier": 1, "cost": "2 PotD", "action": "Major Action", "rules": "Touch an inanimate object to receive a fleeting, blurry, one-second visual vision of the last living creature that held or used it.", "domains": "Time, Secrets, Knowledge, Souls"},
    {"name": "Pebble Cast", "tier": 1, "rankFree": true, "cost": "—", "action": "Major Action", "rules": "Hurl a loose pebble at one creature you can see within Far range. Make a ranged Attack Roll using your Knowledge modifier. Apply the target's normal Defence, including armour, shields and cover. On a hit, cap the margin at 4 and resolve the Damage Table. This attack has no weapon bonuses or weapon effects.", "domains": "Earth, Magic, Craft, Air, Knowledge"},
    {"name": "Phantom Buckler", "tier": 1, "rankFree": true, "cost": "1 PotD", "action": "Minor Action", "rules": "Conjure a luminous Buckler in an empty hand for one scene. While held, use the normal Buckler rules, including +1 Defence Bonus and the Shield / Cover rule. It occupies that hand, cannot stack with another shield, and vanishes if you let go of it. You can maintain only one Phantom Buckler at a time.", "domains": "Protection, Magic, Light, Order, Craft"},
    {"name": "Threshold Chime", "tier": 1, "rankFree": true, "cost": "—", "action": "Major Action", "rules": "Touch a doorway or a window. Before your next short or long rest, the first creature other than you to cross it triggers an audible chime within Near range and ends the spell. The chime cannot identify or stop the creature. You can maintain only one Threshold Chime at a time.", "domains": "Hearth, Protection, Magic, Music, Order"},
    {"name": "Copyist's Charm", "tier": 1, "rankFree": true, "cost": "—", "action": "Major Action", "rules": "Touch a blank sheet and one page of visible writing or a flat drawing. The sheet gains a faithful copy without ink and is visibly marked as a magical copy. The spell does not translate, uncover hidden marks, or recreate magic in the source.", "domains": "Knowledge, Craft, Creation, Magic, Civilization"},
    {"name": "Mooring Rune", "tier": 1, "rankFree": true, "cost": "1 PotD", "action": "Major Action", "rules": "Touch a single unattended mundane object you could carry and the solid surface it rests against. Rune and object stay fixed together for the scene unless a creature succeeds on a Power check against your Divine DC to pull the object loose. The rune ends if the object or surface breaks. You can maintain only one Mooring Rune at a time.", "domains": "Earth, Order, Craft, Magic, Will"},
    {"name": "Arcane Appraisal", "tier": 1, "rankFree": true, "cost": "1 PotD", "action": "Major Action", "rules": "Examine one object you can touch for one minute. If the object has a magical property you observed in use or already know exists, learn that property's purpose and how to activate it. This reveals no other properties and does not activate the object or remove curses.", "domains": "Magic, Knowledge, Secrets, Craft, Wisdom"},
    {"name": "Pressure Bubble", "tier": 1, "rankFree": true, "cost": "1 PotD", "action": "Major Action", "rules": "Touch one willing creature. For up to ten minutes a thin bubble around its head lets it breathe in ordinary smoke, dust, or thin air. The bubble does not supply air underwater or in a vacuum, grant clear sight, or protect against heat or hazards that do not require inhalation.", "domains": "Air, Sky, Life, Protection, Magic"},
    {"name": "Witness Seal", "tier": 1, "rankFree": true, "cost": "—", "action": "Major Action", "rules": "While a willing creature signs a mundane written agreement in front of you, touch the page to place a seal linking that signature to the signer. Anyone can tell if the signature is genuine and whether the signed text has been altered since it was sealed. The seal gives no information about intent and does not enforce the agreement.", "domains": "Law, Order, Justice, Civilization, Magic"},
    {"name": "Dreamless Rest", "tier": 1, "rankFree": true, "cost": "—", "action": "Major Action", "rules": "Touch one willing creature before it sleeps. Until it wakes, it does not dream and abilities that require entering or influencing its dreams cannot target it. This does not put the creature to sleep or change how it recovers during a rest. You can protect only one creature at a time.", "domains": "Dreams, Moon, Peace, Protection, Will"},
    {"name": "Last Breath", "tier": 1, "rankFree": true, "cost": "—", "action": "Major Action", "rules": "Spend one minute examining the remains of a creature that died within the past day. Learn roughly when it died and the broad physical cause, such as drowning, illness, or a wound. The spell does not name an attacker or tell you what happened before the death.", "domains": "Death, Souls, Knowledge, Healing, Secrets"},
    {"name": "Borrowed Face", "tier": 1, "cost": "1 PotD", "action": "Major Action", "rules": "Change the visible appearance of your face, hair, and skin for one scene without changing your size, voice, scent, or clothing. Close scrutiny permits an Instinct check against your Divine DC to see through the disguise. Touch reveals discrepancies in shape or texture.", "domains": "Trickery, Deception, Magic, Beauty, Shadow"},
    {"name": "Keeper's Latch", "tier": 1, "cost": "1 PotD", "action": "Major Action", "rules": "Touch one closed mundane door, window, or container that has a working latch or lock. Until dawn, anyone without its proper key or your permission must succeed on a Power check against your Divine DC to force the opening or a Knowledge check against it to defeat the spell with lockpicks. The spell ends if the closure breaks. You can maintain only one Keeper's Latch at a time.", "domains": "Protection, Order, Magic, Craft, Hearth"},
    {"name": "Salt Remembers", "tier": 1, "rankFree": true, "cost": "—", "action": "Major Action", "rules": "Compare two water samples by touching them. Learn whether they came from the same body of water and whether each was drawn from standing water, flowing water, or the sea. You learn neither the source's location nor what the water has touched since it was drawn.", "domains": "Oceans, Water, Knowledge, Travel, Secrets"},
    {"name": "Moth Ink", "tier": 1, "rankFree": true, "cost": "—", "action": "Major Action", "rules": "Write up to one page and nominate up to three creatures you know. To everyone else, the page appears blank. Your chosen readers can read it until dawn, when the ink becomes visible to everyone. You can conceal only one page at a time, and the ink has no effect on existing writing.", "domains": "Secrets, Trickery, Knowledge, Magic, Moon"},
    {"name": "The Stone Gives Evidence", "tier": 1, "rankFree": true, "cost": "—", "action": "Major Action", "rules": "Spend a minute touching rubble from a structure that collapsed within the past day. Learn where the first break occurred and whether it began with an impact, a failed support, or an unnatural force. The stones reveal neither who caused it nor events unrelated to the collapse.", "domains": "Earth, Ruin, Craft, Knowledge, Justice"},
    {"name": "Song of the Ore Vein", "tier": 1, "rankFree": true, "cost": "—", "action": "Major Action", "rules": "Rest your palm against bare natural rock for one minute. Learn whether unworked metal ore lies within 5 metres of your hand and, if so, the direction and type of the nearest deposit. Worked metal and objects carried by creatures give no reading.", "domains": "Metal, Earth, Craft, Wealth, Nature"},
    {"name": "Cartographer's Thread", "tier": 1, "rankFree": true, "cost": "—", "action": "Major Action", "rules": "Touch a blank piece of cloth or parchment. Until the next dawn it draws a simple map of the route you walk while carrying it, including turns and landmarks you can clearly see. Blank sections remain blank where you could not see. You can mark only one map at a time.", "domains": "Travel, Knowledge, Craft, Order, Civilization"},
    {"name": "Quiet of the Ferryman", "tier": 1, "rankFree": true, "cost": "1 PotD", "action": "Major Action", "rules": "Spend one minute laying a token on the remains of one non-undead creature. Until the next dawn, magic cannot animate those remains as an undead creature while the token stays on the body. The rite does not impede resurrection, speaking with the soul, or moving the body.", "domains": "Death, Souls, Peace, Protection, Twilight"},
    {"name": "Thief of Colours", "tier": 1, "rankFree": true, "cost": "—", "action": "Minor Action", "rules": "Touch two palm-sized patches of mundane cloth or leather. Move the dye from one patch into the other, leaving the donor patch undyed. This can change a trim, ribbon, or small insignia, and the result lasts as ordinary dye. It does not move writing, painted designs, or magical marks.", "domains": "Beauty, Craft, Trickery, Creation, Magic"},
    {"name": "Summoned by Name", "tier": 1, "rankFree": true, "cost": "—", "action": "Major Action", "rules": "Touch a stationary object and speak the name by which you are known to your companions. Until the next dawn, if someone else speaks that name within Near range of the object while you are within Distant range, you feel a tug in its direction. The gift gives no words or speaker's identity and ends on the first tug. You can mark only one object at a time.", "domains": "Spirit, Secrets, Hearth, Magic, Fate"},
    {"name": "Heroic Surge", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Immediately make one additional Attack Roll against a creature already within your weapon's range. This attack follows all normal combat rules and may trigger weapon effects. You may only use Heroic Surge once each turn.", "domains": "War, Valor, Power, Time, Wrath, Zeal"},
    {"name": "Divine Leap", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Leap up to 15 metres horizontally or 8 metres vertically without requiring a check. This movement ignores terrain and does not provoke attacks granted by entering weapon range. You suffer no falling damage from this leap. You can make an attack as part of this leap.", "domains": "Air, Sky, Travel, Freedom, Power"},
    {"name": "Healing Touch", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Touch a creature and reduce one of its Wounds by one stage (Broken → Bloodied, Bloodied→ Bruised, Bruised → Healthy). A creature may only benefit once per short rest or take a level of fatigue", "domains": "Healing, Mercy, Life, Renewal"},
    {"name": "Protective Ward", "tier": 2, "cost": "1 PotD", "action": "Minor Action", "rules": "One creature you can see gains +3 Defence Bonus until the beginning of your next turn. This stacks with armour and shields.", "domains": "Protection, Order, Law, Hearth"},
    {"name": "Heaven's Verdict", "tier": 2, "cost": "1 PotD", "action": "Free (On Hit)", "rules": "After successfully hitting with a weapon attack, increase your result on the Damage Table by +4 before wounds are determined.", "domains": "Wrath, Valor, War, Light, Vengeance, Sun"},
    {"name": "Iron Flesh", "tier": 2, "cost": "1 PotD", "action": "Reaction", "rules": "When an attack hits and you would suffer wounds from the Damage Table, reduce the attack's margin by 3(min 1 wound) before applying wounds and effects.", "domains": "Metal, Earth, Protection, Power, Will"},
    {"name": "Time Slip", "tier": 2, "cost": "2 PotD", "action": "Reaction", "rules": "Immediately move up to half your movement when targeted by an attack/area of effect. If this places you outside the weapon's range before the attack is resolved, the attack automatically misses.", "domains": "Time, Travel, Freedom, Trickery"},
    {"name": "Commanding Presence", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Choose one creature that can hear you. It must succeed on a Instinct Saving Throw or immediately obey a simple one-word command that does not directly cause self-harm.", "domains": "Nobility, Law, Order, Civilization, Justice"},
    {"name": "Shadow's Embrace", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "While in dim light or darkness, the shadows swallow you up. Until you attack or use another Major Action that draws attention, creatures have Disadvantage on Attack Rolls against you unless they possess supernatural sight.", "domains": "Shadow, Darkness, Secrets, Moon, Twilight, Trickery"},
    {"name": "Nature's Grasp", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Plants erupt in a 5 metre area. Creatures inside must succeed on a Power or Speed Saving Throw or become Grappled. Escaping follows the normal Grapple rules.", "domains": "Nature, Growth, Wilderness, Earth, Creation"},
    {"name": "Wrath of the Kiln", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Choose a small area within sight. Every creature inside makes a Speed Saving Throw against your Ability DC. Failure resolves on the Damage Table.", "domains": "Fire, Destruction, Wrath, Ruin, Chaos"},
    {"name": "Thunderer's Summons", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Lightning strikes a visible creature or location. Resolve using the Damage Table. Targets wearing heavy metal armour suffer Disadvantage on the Saving Throw if one is allowed.", "domains": "Storms, Sky, Air, Destruction, Wrath"},
    {"name": "The Mountain's Rampart", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Raise a stone wall roughly 10 metres long, 3 metres high and 30 cm thick. It counts as Total Cover until destroyed or the scene ends.", "domains": "Earth, Creation, Protection, Craft, Civilization"},
    {"name": "Speak with Spirits", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Speak with a lingering soul for up to one minute. The spirit behaves as it would in life, perhaps with some deathly quirks", "domains": "Death, Souls, Spirit, Knowledge, Secrets"},
    {"name": "Dreamwalk", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Enter the dreams of a sleeping creature you touch. You may converse, observe memories or leave symbolic messages. This causes no direct harm.", "domains": "Dreams, Moon, Twilight, Secrets"},
    {"name": "Blessing of Fortune", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "One ally that you touch gains the ability to reroll one ability check, saving throw or attack roll for the next 24 hours. Does not stack.", "domains": "Fortune, Luck, Fate, Chaos"},
    {"name": "Battle Cry", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Allies within 10 metres gain Advantage on all Attack Roll before your next turn.", "domains": "Glory, War, Zeal, Valor, Passion"},
    {"name": "Swift Assault", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Move your full movement before and after making one Attack Roll. This movement ignores attacks granted by entering weapon ranges.", "domains": "War, Travel, Freedom, Air"},
    {"name": "Quarry Sigil", "tier": 2, "cost": "1 PotD", "action": "Minor Action", "rules": "Mark one creature you can see. Until the end of the scene you always know its direction while on the same plane, and gain +2 to Attack Rolls against it.", "domains": "Hunt, Wilderness, Beasts, Nature, Vengeance"},
    {"name": "Purifying Light", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "End one curse, fear effect, magical silence/blindness or illusion affecting a creature you touch.", "domains": "Light, Sun, Healing, Mercy, Order"},
    {"name": "Breaker's Roar", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Push every creature in a 15m line centered on you up to 10 metres in a parralel line(like a wave). Creatures failing a Power Saving Throw are also Knocked Prone and dazed", "domains": "Water, Oceans, Storms, Power, Destruction"},
    {"name": "Chain of Judgment", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "A creature that knowingly lies to you before the end of the scene immediately suffers one Bruised wound unless it succeeds on a Instinct Saving Throw.", "domains": "Justice, Law, Order, Instinct, Vengeance"},
    {"name": "Plague Bearer", "tier": 2, "cost": "1 PotD", "action": "Minor Action", "rules": "Inflict supernatural sickness on a creature you touch. Until cured, the target has Disadvantage on Endurance Saving Throws and Medicine checks, and suffers from clearly looking sick.", "domains": "Plague, Blood, Death, Ruin, Destruction"},
    {"name": "Forge Weapon", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Instantly repair or create one mundane weapon or tool from nearby raw materials matching the right value and type. Items are forged as standard quality.", "domains": "Craft, Metal, Creation, Earth, Fire, Civilization"},
    {"name": "Earthshaker", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Slam the ground. Every creature within 5m radius of you is pushed 10m away and must succeed on a Speed Saving Throw or become Prone and the ground around you becomes difficult terrain", "domains": "Earth, Power, Destruction, Ruin, Chaos"},
    {"name": "Wind Step", "tier": 2, "cost": "1 PotD", "action": "Minor Action", "rules": "Until the end of your next short or long rest, your movement ignores difficult terrain and you may move across water or vertical surfaces provided you do not end your turn there.", "domains": "Air, Sky, Travel, Freedom, Water"},
    {"name": "Riposte Master", "tier": 2, "cost": "1 PotD", "action": "Reaction", "rules": "When a melee attack against you misses, immediately make one Attack Roll against that creature. This attack follows all normal weapon rules.", "domains": "War, Valor, Balance, Power, Vengeance"},
    {"name": "Brace for Impact", "tier": 2, "cost": "—", "action": "Reaction", "rules": "When an ally within 2 metres would take damage, move adjacent to them and both of you gain the benefits of the Brace action until the attack resolves.", "domains": "Protection, Earth, Power, Valor, Hearth"},
    {"name": "Battlefield Commander", "tier": 2, "cost": "1 PotD", "action": "Minor Action", "rules": "Choose one ally that can hear you. They may immediately move up to half their movement without provoking weapon range attacks.", "domains": "War, Nobility, Order, Law, Civilization"},
    {"name": "Predator's Pounce", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Move your full movement in a straight line before making an attack. If you hit, increase the Damage Table result by +3.", "domains": "Hunt, Beasts, Wilderness, Power, Blood, Passion"},
    {"name": "Sundering Blow", "tier": 2, "cost": "2 PotD", "action": "Free (On Hit)", "rules": "When you successfully hit with a melee weapon, you can enact the stagger effect on enemies and push them 5 meters back if they fail a power saving throw.", "domains": "Metal, Power, Destruction, War, Ruin"},
    {"name": "Deflect Missile", "tier": 2, "cost": "1 PotD", "action": "Reaction", "rules": "When targeted by a ranged weapon attack, reduce the attack margin by 3 before resolving the Damage Table. If this does no damage, catch the projectile if it is able to be realistically caught.", "domains": "Air, Balance, Protection, Sky, Metal, Freedom"},
    {"name": "Unstoppable Charge", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Move at least 5 metres directly toward a creature before attacking. If you hit, the target is automatically Pushed 2 metres and Tripped.", "domains": "Power, War, Wrath, Valor, Zeal, Vengeance"},
    {"name": "Echoing Strike", "tier": 2, "cost": "1 PotD", "action": "Free", "rules": "After hitting a creature, choose another creature within 2 metres of the original target. Resolve an attack against it using the same Attack Roll.", "domains": "Magic, War, Chaos, Storms"},
    {"name": "Guardian's Oath", "tier": 2, "cost": "—", "action": "Passive", "rules": "While adjacent to an ally, enemies suffer Disadvantage when attacking that ally if they could legally attack you instead.", "domains": "Protection, Mercy, Valor, Love, Peace, Life"},
    {"name": "Relentless Pursuit", "tier": 2, "cost": "—", "action": "Passive", "rules": "Whenever a creature disengages, retreats or moves away from you, increase your movement by 4 metres until the end of your next turn.", "domains": "Hunt, Travel, Zeal, Blood, Vengeance, Freedom"},
    {"name": "Pierce the Veil", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Until the end of your next short or long rest, you can see invisible creatures, magical disguises and active illusions within 20 metres.", "domains": "Light, Secrets, Magic, Instinct, Knowledge"},
    {"name": "Consecrated Ground", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Create a 5m radius area of divine protection. Allies inside gain Advantage on Saving Throws against fear, curses, spirits, and spell effects.", "domains": "Life, Light, Peace, Protection, Healing, Hearth"},
    {"name": "Smoke and Mirrors", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Fill a small area with supernatural smoke. Creatures inside have Disadvantage on ranged attacks and Perception checks relying on sight.", "domains": "Deception, Shadow, Trickery, Secrets, Darkness"},
    {"name": "Voice of Peace", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Creatures that can hear you must make a Instinct Saving Throw. On a failure they cannot willingly make Attack Rolls until they are attacked or the scene changes.", "domains": "Peace, Mercy, Love, Order, Balance, Civilization"},
    {"name": "Chain Reaction", "tier": 2, "cost": "—", "action": "Passive", "rules": "Whenever your attack Incapacitates or kills a creature, immediately move up to half your movement without spending an action/provoking opportunity attacks.", "domains": "Chaos, Destruction, War, Wrath, Death"},
    {"name": "Shadow Step", "tier": 2, "cost": "1 PotD", "action": "Move", "rules": "Instead of normal movement, you can consume your minor action and instantly step between two areas of dim light or darkness up to Far range.", "domains": "Shadow, Darkness, Twilight, Travel, Trickery"},
    {"name": "Storm's Wrath", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Make a standard Attack Roll. On a success, add +3 to your margin over defence, and automatically trigger the Push effect (2 metres), regardless of the weapon being used.", "domains": "Storms, Wrath, Sky, Destruction"},
    {"name": "Vampiric Strike", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Make a melee Attack Roll. If you successfully deal at least 1 Wound to a creature that has blood, you siphon their vitality, immediately healing 1 of your Wounds.", "domains": "Blood, Death, Souls, Magic, Harvest"},
    {"name": "Illusionary Double", "tier": 2, "cost": "1 PotD", "action": "Minor Action", "rules": "Create a perfect, intangible clone of yourself within Close range that lasts for 1 minute. It mimics your movements and can draw enemy aggro, forcing enemies to guess which target is real.", "domains": "Deception, Trickery, Magic, Dreams"},
    {"name": "Aegis of Light", "tier": 2, "cost": "—", "action": "Reaction", "rules": "When you or an ally within Near range is attacked, summon a blinding ward. Grant a +3 Defence Bonus against that single attack, potentially negating it entirely.", "domains": "Light, Protection, Sun, Valor"},
    {"name": "Beast Shape", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Transform entirely into a Scale 1 beast for up to 1 hour. You gain their physical stats, movement speed, and natural weapons, while retaining your Knowledge, Instinct, and Influence. When using this feature you can not use your PotD", "domains": "Beasts, Wilderness, Nature, Magic, Freedom"},
    {"name": "Raise the Banner", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Allies within Near range ignore Fear and gain Advantage on their next save.", "domains": "Valor, War, Glory, Protection, Zeal"},
    {"name": "World Walker", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Instantly cross any mundane obstacle under 20m without interacting with it.", "domains": "Travel, Time, Freedom"},
    {"name": "Safety of the Gods", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Create a 5m sacred area where Fatigue cannot increase for one scene.", "domains": "Hearth, Peace, Protection, Life, Renewal"},
    {"name": "Name the Guilty", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Know whether one visible creature knowingly committed the crime being discussed.", "domains": "Justice, Instinct, Knowledge, Law, Secrets"},
    {"name": "Forge Destiny", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Permanently improve a mundane crafted item with one narrative quality.", "domains": "Craft, Creation, Metal, Fire, Knowledge"},
    {"name": "Tidecaller", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Move or calm a large body of water within Near range.", "domains": "Water, Storms, Nature, Balance, Oceans"},
    {"name": "Sacred Oath", "tier": 2, "cost": "—", "action": "Special", "rules": "Swear an oath. While pursuing it, regain 1 PotD the first time each day you suffer a Wound.", "domains": "Zeal, Justice, Valor, Fate, Protection"},
    {"name": "Divine Messenger", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Send a spoken message across any distance to someone you have met.", "domains": "Air, Knowledge, Sky, Magic"},
    {"name": "Threads Revealed", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Ask the GM one question about the immediate future. Answer is symbolic but truthful.", "domains": "Fate, Time, Instinct, Secrets, Fortune"},
    {"name": "Heroic Rescue", "tier": 2, "cost": "2 PotD", "action": "Reaction", "rules": "Instantly move adjacent to an ally suffering a Wound.", "domains": "Protection, Valor, Power, Love, War"},
    {"name": "Living Bridge", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Shape stone, roots or ice into a stable crossing.", "domains": "Earth, Nature, Creation, Water, Craft"},
    {"name": "Feast of Plenty", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Create enough wholesome food for twenty people.", "domains": "Harvest, Hearth, Life, Creation, Renewal"},
    {"name": "Glacial Grip", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Freeze the ground beneath a target within Near range. The target must pass a Power Saving Throw or have their movement speed reduced to 0 until the end of their next turn.", "domains": "Frost, Water, Earth, Law"},
    {"name": "Retributive Thorns", "tier": 2, "cost": "—", "action": "Passive", "rules": "Whenever a creature hits you with a melee weapon attack, they suffer an automatic Bruised wound from sharp spectral growths.", "domains": "Nature, Wilderness, Vengeance, Blood, Wrath"},
    {"name": "Tongue of Babel", "tier": 2, "cost": "1 PotD", "action": "Minor Action", "rules": "For the next hour, you can perfectly speak, read, and understand any spoken or written language or dialect you encounter.", "domains": "Knowledge, Civilization, Magic, Secrets, Trade"},
    {"name": "Gravity Anchor", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Create a heavy gravitational field in a 5m radius area. Flying creatures within the area are immediately forced to the ground, and jumping is impossible inside it.", "domains": "Earth, Order, Void, Sky"},
    {"name": "Solar Flare", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Unleash a burst of blinding sunlight. All enemies within 5 metres must pass a Speed Saving Throw or be blinded, suffering Disadvantage on all Attack Rolls until your next turn.", "domains": "Sun, Light, Destruction, Fire"},
    {"name": "Spectral Hound", "tier": 2, "cost": "1 PotD", "action": "Minor Action", "rules": "Summon a spirit hound that lasts for one scene. It cannot attack, but it automatically tracks the scent of any creature you name, tracking them flawlessly across any terrain.", "domains": "Hunt, Death, Moon, Spirit, Wilderness"},
    {"name": "Spectral Beast", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Summon one spectral beast for the scene and choose its form: Hunter or Guardian. The beast cannot attack or be targeted. Once on each of your turns, use a Minor Action to command it to aid you or an ally within Near range: Hunter grants Advantage on that creature's next attack before your next turn; Guardian grants +2 Defence against the next attack targeting that creature before your next turn.", "domains": "Beasts, Spirit, Protection, War, Hunt, Nature"},
    {"name": "Golden Touch", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Touch a mundane object up to 1m squared. Permanently convert a portion of it into solid gold or precious gems worth up to a standard merchant's weekly income. The object changes back from gold after 24 hours. You can use this feature once per short rest.", "domains": "Wealth, Trade, Fortune, Luck, Craft"},
    {"name": "Siren's Aria", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Sing a mesmerizing melody. Up to three targets within Near range must pass a Instinct Saving Throw or become Charmed by you until they take damage or the scene ends. Charmed targets will step forward to shield you from attacks.", "domains": "Music, Beauty, Passion, Love, Deception"},
    {"name": "Rejuvenating Spring", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Channel life energy into the ground. A 5m radius area blooms with vibrant, breathtaking flora. Allies within the area instantly clear 1 level of Fatigue and heal one Bruised wound.", "domains": "Youth, Growth, Renewal, Healing, Life, Beauty"},
    {"name": "Abyssal Grasp", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Summon a patch of absolute zero void within Near range (3m radius). Light cannot penetrate it. Any creature starting its turn inside takes a Bruised wound and has its movement halved due to crushing gravity and cold.", "domains": "Void, Darkness, Shadow, Twilight, Ruin"},
    {"name": "Permafrost Armor", "tier": 2, "cost": "1 PotD", "action": "Reaction", "rules": "When you or an adjacent ally are targeted by an attack, manifest a shield of dense black ice. Increase Defence Bonus by +4 against that attack. If the attack misses, the attacker's weapon or limbs are frozen, giving them Disadvantage on their next physical roll.", "domains": "Frost, Protection, Will, Balance"},
    {"name": "Sovereign Castle", "tier": 2, "cost": "2 PotD", "action": "Minor Action", "rules": "Exude an aura of undeniable authority. Until the end of the next round, any creature attempting to attack you directly must first pass a Instinct Saving Throw. On a failure, they must choose a different target or waste their action.", "domains": "Nobility, Glory, Instinct, Law, Order"},
    {"name": "Pack Alpha's Call", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Conjure a pack of spectral wolves to harry a target within Near range. The target is immediately Flanked and suffers Disadvantage on Speed Saving Throws. Any physical attack against the target deals +2 damage for the next 3 rounds.", "domains": "Beasts, Hunt, Spirit, Moon, Wilderness"},
    {"name": "Somnambulist's Mirage", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Project a dream-like illusion of a hazard (e.g., a chasm or wall of fire) up to 5m wide. Enemies who see it must pass a Instinct Saving Throw or believe it is completely real, refusing to cross it or wasting actions trying to bypass it.", "domains": "Dreams, Deception, Trickery, Shadow, Magic"},
    {"name": "Abundant Harvest", "tier": 2, "cost": "—", "action": "Special", "rules": "Spend an hour blessing a farm, market, or community stockpile. For the next month, food production doubles, spoilage drops to zero, and any commercial transactions within the area yield 20% more profit.", "domains": "Harvest, Growth, Wealth, Trade, Civilization"},
    {"name": "Temporal Bind", "tier": 2, "cost": "3 PotD", "action": "Free (On Hit)", "rules": "After successfully hitting a creature with a ranged or melee attack, freeze them in a localized time pocket until the end of your next round. The target cannot take any actions, move, or be harmed until the start of your next turn.", "domains": "Time, Fate, Luck, Fortune, Will"},
    {"name": "Abyssal Undertow", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Condense ambient moisture into a crushing undercurrent that sweeps through a 15m line. All affected creatures are pulled up to 10m toward you and must succeed on a Power Saving Throw or be pinned Prone under crushing gravity and water weight.", "domains": "Oceans, Water, Storms, Power, Travel, Void"},
    {"name": "Elixir of Primality", "tier": 3, "cost": "3 PotD", "action": "Major Action", "rules": "Infuse one draft with your essence. A creature that drinks it is cured of all non-magical diseases and poisons, has its physical appearance and vigor restored to its absolute prime for 24 hours, clears all Fatigue, and heals up to two Wound stages.", "domains": "Youth, Life, Healing, Renewal, Mercy"},
    {"name": "Chaperone of Souls", "tier": 2, "cost": "1 PotD", "action": "Reaction", "rules": "When a living creature dies within Near range, capture its parting energy. Direct it to either instantly restore 1 Wound to an ally within Close range, or form a fleeting spiritual shield that grants an ally +3 Defence for 1 round.", "domains": "Souls, Spirit, Death, Twilight, Balance"},
    {"name": "Harmonious Cadence", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Play a soothing arrangement that pacifies aggressive impulses. All hostile creatures within 10 meters must pass a Instinct Saving Throw vs DC-5 or lower their weapons. Fighting ceases immediately unless a creature is directly attacked.", "domains": "Music, Passion, Love, Peace, Civilization"},
    {"name": "Gilded Merchant's Guild", "tier": 2, "cost": "—", "action": "Passive", "rules": "You possess supernatural commercial luck. You can always find a willing buyer for any item, acquire goods at a 25% discount.", "domains": "Wealth, Trade, Fortune, Luck, Nobility"},
    {"name": "Font of Innovation", "tier": 2, "cost": "1 PotD per Hour", "action": "Major Action", "rules": "Channel a brilliant flash of architectural or blacksmithing inspiration. For the next hour, you and any allies assisting you work at 5x normal speed, use half the required raw materials, and produce masterwork-quality tools or defenses.", "domains": "Craft, Creation, Fire, Sun, Knowledge"},
    {"name": "Glacial Tundra", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Flash-freeze a massive body of water or a 15-meter area of land. The surface becomes slick, treacherous sheet ice. Creatures moving through it must pass a Speed Saving Throw or fall Prone, and any fire effects in the area are instantly snuffed out.", "domains": "Frost, Oceans, Water, Nature, Wilderness"},
    {"name": "Blight Strike", "tier": 2, "cost": "3 PotD", "action": "Free (On Hit)", "rules": "When you hit an organic creature or plant monster, convert your weapon's impact into an organic rot. The target takes +3 damage, and their biological functions wither, rendering them unable to heal or regenerate any wounds until the end of combat.", "domains": "Plague, Blood, Harvest, Ruin, Destruction"},
    {"name": "Ghastly Display", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Unleash a kaleidoscopic explosion of shifting dreamscapes around you. All enemies facing you must make a Instinct Saving Throw or become transfixed by the sublime beauty, losing their next Minor Action and suffering Disadvantage on attacks.", "domains": "Beauty, Dreams, Deception, Trickery, Light"},
    {"name": "Wildwoods Melody", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Play a wild flute melody to invoke a surge of raw primeval energy. For the next hour, local non-sentient wildlife reverts to its energetic prime, plants grow exponentially to form dense cover, and tracking rolls against you suffer Disadvantage.", "domains": "Youth, Growth, Moon, Beasts, Wilderness, Music"},
    {"name": "Singularity Core", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Create a localized miniature gravity well at a spot you see within Near range. All loose items and enemies within 5m are yanked toward the center on a failed Power save. This lasts for 5 minutes or until you dispel it. Do not let it grow to large", "domains": "Void, Darkness, Will, Destruction"},
    {"name": "Hymn of the Radiant Dawn", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Sing a rousing song that channels blinding magnificence. All allies within 10 meters gain a +2 bonus their next(1) Attack Roll and are cured of the Blinded or Shaken conditions. Enemies looking at you suffer Disadvantage on attacks due to your radiant performance.", "domains": "Music, Beauty, Glory, Passion, Light"},
    {"name": "Ethereal Lullaby", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Perform a hauntingly beautiful melody that induces a peaceful, regenerative slumber. One willing or incapacitated creature falls into a deep trance for 30 minutes. Every time 1 PotD is used(30 mins), they heal one wound of any stage and age backward by one day.", "domains": "Music, Beauty, Dreams, Youth, Spirit"},
    {"name": "Void Bloom", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Plant an otherworldly cosmic seed that rapidly erupts into a gravity-defying alien blossom. The blossom creates a 3m zone of zero-gravity. Allies within the zone are infused with youthful vitality, instantly purging any poisons and treating their next action as if they spent 1 less PotD.", "domains": "Void, Growth, Youth, Creation"},
    {"name": "Scholar's Memory", "tier": 2, "cost": "—", "action": "Passive", "rules": "Perfectly remember anything you have personally studied, read or witnessed.", "domains": "Knowledge, Instinct, Time, Civilization, Secrets"},
    {"name": "Wind Riding", "tier": 2, "cost": "3 PotD", "action": "Major Action", "rules": "Ride the literal air currents around you, gaining a flying speed equal to your standard walking speed for the duration of the current combat encounter or scene.", "domains": "Air, Freedom, Travel, Sky, Magic"},
    {"name": "Volley of Heavens", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Fire a single arrow that magically splits into radiant duplicates mid-air. Make one Attack Roll and apply the result against up to three clustered targets within Medium range(+1 creature = +1 PotD.", "domains": "Hunt, War, Sky, Sun, Magic, Wrath"},
    {"name": "Spellweaver's Ward", "tier": 2, "cost": "2 PotD", "action": "Reaction", "rules": "Manifest an instantaneous, shimmering arcane barrier that halves the final damage of one incoming magical attack targeting you or an adjacent ally.", "domains": "Magic, Protection, Order, Void, Instinct, Will"},
    {"name": "Winds of Destiny", "tier": 2, "cost": "3 PotD", "action": "Major Action", "rules": "Summon a physical, glowing breeze that gently parts mundane(non magical) obstacles (like fog, smoke, or weak underbrush) and physically pulls you in the direction of a hidden objective or concealed door as the breeze brushes past you.", "domains": "Travel, Fate, Instinct, Air, Secrets, Fortune"},
    {"name": "Pulse of the Unseen", "tier": 2, "cost": "3 PotD", "action": "Minor Action", "rules": "Emit a sensory radar pulse. For one round, you ignore all penalties for fighting invisible or heavily obscured enemies and can clearly see the outlines of magical traps within Close range.", "domains": "Magic, Secrets, Void, Light, Knowledge"},
    {"name": "Rooting Grasp", "tier": 2, "cost": "3 PotD", "action": "Major Action", "rules": "Vines or stone erupt beneath a target within Medium range. The target must pass a Speed Saving Throw or become Immobilized until they spend a Major Action to physically break free.", "domains": "Nature, Earth, Growth, Law"},
    {"name": "Elemental Burst", "tier": 2, "cost": "3 PotD", "action": "Major Action", "rules": "Unleash a 5-meter radius explosion of your chosen element at a point within Far range. Enemies must pass a Speed save or take elemental damage according to the damage table.", "domains": "Storms, Fire, Frost, Magic, Destruction, Wrath"},
    {"name": "Blink Step", "tier": 2, "cost": "3 PotD", "action": "Move", "rules": "Step through a tear in space, instantly teleporting to an unoccupied space you can clearly see within Medium range without triggering opportunity attacks or traps in between.", "domains": "Travel, Void, Magic, Shadow, Freedom"},
    {"name": "Soul Tether", "tier": 2, "cost": "1 PotD", "action": "Minor Action", "rules": "Link your lifeforce to an ally within Close range. For the next three rounds, whenever they take damage, you can choose to take half of that damage(rounded up) in their stead.", "domains": "Souls, Spirit, Protection, Love, Blood"},
    {"name": "Venomous Strike", "tier": 2, "cost": "2 PotD", "action": "Free (On Hit)", "rules": "Imbue your weapon with potent toxins. Your successful attack inflicts a Poisoned condition in addition to its normal damage, causing the target to suffer Disadvantage on Endurance checks , it then makes a endurance save and if it fails it has disadvantage on saving throws until start of it's next turn", "domains": "Plague, Nature, Death, Trickery"},
    {"name": "Magnetic Repulsion", "tier": 2, "cost": "3 PotD", "action": "Reaction", "rules": "When targeted by a metallic projectile or a metal melee weapon, generate a sudden magnetic field that forces the attacker to reroll their Attack Roll and take the lower result.", "domains": "Metal, Earth, Protection, Order"},
    {"name": "Chorus of Courage", "tier": 2, "cost": "4 PotD", "action": "Major Action", "rules": "Sing or shout a magical rallying cry. All allies within Medium range immediately recover from the Frightened or Charmed condition and gain resistance to their next incoming wound.", "domains": "Music, Valor, Glory, Zeal, Passion"},
    {"name": "Tongueless Room", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Choose a point you can see within Far range. For up to three rounds, sound cannot be heard inside a 2-metre radius or travel across it. Creatures can still speak inside the area, but nobody hears them. The effect ends early if you dismiss it or become Incapacitated.", "domains": "Music, Secrets, Void, Shadow, Magic"},
    {"name": "Secret Pocket", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Place one unattended nonliving object that fits in both hands into a hidden extradimensional pocket. You may retrieve it with a Minor Action at any time during the scene. The pocket holds one object at a time. If the scene ends before retrieval, the object reappears at your feet in the nearest clear space.", "domains": "Void, Secrets, Magic, Trickery, Wealth"},
    {"name": "Mirror Window", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Mark two hand-sized mirrors by touching both during the same casting. Once before the next dawn, touch either mirror to see what is directly reflected in the other for up to one minute. Both mirrors must be uncovered and on the same plane. No sound, objects or other effects can pass through them. Marking a new pair breaks the old link.", "domains": "Magic, Secrets, Moon, Light, Knowledge"},
    {"name": "Forgefire Grip", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Choose one ordinary metal object you can see within Far range that a creature is holding. The creature may drop it immediately. If it keeps holding the object, it must make an Endurance Saving Throw against your Divine DC or suffer 1 Wound. The object cools immediately after the save or when dropped. This does not affect worn armour or items held by a strap or haft that keeps the creature from touching the hot metal.", "domains": "Fire, Metal, Craft, Sun, Destruction"},
    {"name": "Glass Seed", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Touch bare ground to plant a tiny magical seed. The first creature to step on that spot before the scene ends triggers a burst of brittle crystal and must make a Speed Saving Throw against your Divine DC or suffer 1 Wound. A creature examining the spot can notice the seed with an Instinct check against your Divine DC and remove it with a Minor Action. You can maintain only one Glass Seed at a time.", "domains": "Earth, Growth, Craft, Magic, Ruin"},
    {"name": "Switch Places", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Choose two willing creatures of the same Scale you can see within Near range. They teleport into each other's spaces, bringing equipment they are wearing or carrying. Either creature may be you. The spell fails if either creature is Grappled or cannot fit in the other's space.", "domains": "Travel, Magic, Trickery, Void, Balance"},
    {"name": "Buried Heartbeat", "tier": 2, "cost": "1 PotD", "action": "Minor Action", "rules": "Plant both feet on exposed natural ground and stay still. Until the start of your next turn, sense the direction and approximate number of creatures of your Scale or larger moving on the same continuous ground within Far range. Motionless and airborne creatures leave no signal. The gift does not establish line of sight or remove combat penalties.", "domains": "Earth, Wisdom, Hunt, Wilderness, Secrets"},
    {"name": "Fold Into Stone", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Step into an unworked stone surface large enough to hold you and your worn or carried items. For up to ten minutes you remain still inside its outer layer. You cannot see out, attack, cast, or reach through the stone. Emerge where you entered when the gift ends, or spend a Minor Action to emerge early. If the stone breaks, the gift ends immediately. If your entry space is occupied when you emerge, appear in the nearest open space on the same side.", "domains": "Earth, Secrets, Magic, Shadow, Protection"},
    {"name": "Cradle of the Small", "tier": 2, "cost": "2 PotD", "action": "Major Action", "rules": "Shrink yourself and the gear you are carrying to roughly the height of your hand for up to ten minutes. Use half your normal movement and make no attacks or damaging abilities while shrunk. Your Wounds, Fatigue, and Scale for resolving incoming effects stay the same. Expand early with a Minor Action. If space is too tight when the gift ends, reappear in the nearest space you can occupy.", "domains": "Youth, Magic, Freedom, Trickery, Growth"},
    {"name": "Borrowed Weariness", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Touch a willing creature with at least 1 Fatigue. Reduce its Fatigue by 1 and increase your own by 1. You must be able to take the full point after all reductions. Neither participant may give or receive Fatigue through this gift again until they finish a long rest.", "domains": "Life, Mercy, Love, Blood, Balance"},
    {"name": "Still the Casting", "tier": 2, "cost": "2 PotD", "action": "Reaction", "rules": "When a creature you can see within Far range begins using a Tier 1 ability with a PotD cost, it must succeed on an Instinct Saving Throw against your Divine DC. On a failure, the ability has no effect and its action and PotD are spent. You can interrupt only the use you see, and you cannot end an effect already in place.", "domains": "Magic, Order, Will, Void, Knowledge"},
    {"name": "The Lion's Last Roar", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "While Grappled, unleash a divine roar at the creatures currently Grappling you. Each makes an Endurance Saving Throw against your Divine DC and suffers 1 Wound on a failure. This gift does not end the Grapple or affect anyone who is not holding you.", "domains": "Valor, Beasts, Power, Glory, Storms"},
    {"name": "False Funeral", "tier": 2, "cost": "1 PotD", "action": "Major Action", "rules": "Touch a willing creature. For up to ten minutes, its heartbeat, breathing, and body heat appear absent to mundane examination while it lies still. It remains conscious and can end the gift at any time, and the effect ends if it moves, speaks, or suffers a Wound. Supernatural senses that can detect life still register it as alive.", "domains": "Death, Dreams, Deception, Blood, Twilight"},
    {"name": "Fate Twisted", "tier": 3, "cost": "3 PotD", "action": "Reaction", "rules": "Force a creature that has just succeeded on an Attack Roll, Saving Throw or Ability Check to reroll the die. The new result must be used.", "domains": "Fate, Luck, Fortune, Chaos, Trickery"},
    {"name": "Curse of Misfortune", "tier": 3, "cost": "3 PotD", "action": "Minor Action", "rules": "Choose one creature you can see within distant range, the next success that creature rolls is instead treated as a failure. You can use this feature equal to your proficiency bonus per long rest.", "domains": "Chaos, Fortune, Trickery, Vengeance, Shadow"},
    {"name": "Backflash", "tier": 3, "cost": "3 PotD", "action": "Special", "rules": "Once per long rest declare preparations your character made before arriving. The preparation must be plausible and cannot contradict established events. The GM decides the exact details but the preparation is always partially successful.", "domains": "Time, Secrets, Knowledge, Civilization, Deception"},
    {"name": "I Know A Guy", "tier": 3, "cost": "2 PotD", "action": "Special", "rules": "Once per long rest, declare that you personally know an NPC relevant to the current problem. The NPC exists in the world and has a believable relationship with you. The GM determines their willingness and ability to help.", "domains": "Civilization, Trade, Nobility, Wealth, Love, Travel"},
    {"name": "Threads of Destiny", "tier": 3, "cost": "3 PotD", "action": "Reaction", "rules": "After any d20 is rolled but before narration begins, replace the die with a natural 10. This cannot affect another Threads of Destiny.", "domains": "Fate, Order, Balance, Instinct, Moon"},
    {"name": "Destiny Refused", "tier": 3, "cost": "—", "action": "Passive", "rules": "Once per long rest, when you would die, instead remain at Broken. You immediately gain one complete turn before collapsing unconscious.", "domains": "Fate, Will, Life, Death, Valor, Power"},
    {"name": "Divine Intervention", "tier": 3, "cost": "All Remaining PotD", "action": "Major Action", "rules": "Call directly upon your divine parent. The GM narrates an intervention appropriate to their domains. This ability can never be relied upon to function identically twice.", "domains": "Any Domain (Wildcard)"},
    {"name": "Miracle Worker", "tier": 3, "cost": "3 PotD + 2 Fatigue", "action": "Major Action", "rules": "Instantly heal one creature from Broken to Healthy, removing every wound. This cannot restore the dead. Gain 2 Fatigue after using this ability.", "domains": "Healing, Life, Mercy, Love, Renewal, Peace"},
    {"name": "Soul Reclaimed", "tier": 3, "cost": "5 PotD", "action": "Major Action", "rules": "Touch a creature that died within the last minute and whose body is intact. It returns to life in the Broken state. You can use this ability only once per full rest.", "domains": "Death, Souls, Life, Healing, Renewal, Mercy"},
    {"name": "Master Strategist", "tier": 3, "cost": "1 PotD", "action": "Passive", "rules": "At the beginning of every combat, before Initiative, reposition every willing ally up to half their movement. This movement ignores weapon reach attacks.", "domains": "Instinct, War, Order, Knowledge, Civilization"},
    {"name": "Avatar of War", "tier": 3, "cost": "—", "action": "Passive", "rules": "While Unleashed, every successful attack you make counts as though it exceeded Defence by an additional 5 on the Damage Table.", "domains": "War, Wrath, Valor, Power, Glory, Vengeance"},
    {"name": "Impossible Escape", "tier": 3, "cost": "2 PotD", "action": "Special", "rules": "Once per long rest, you and nearby allies automatically escape mundane imprisonment, restraints or pursuit through a narratively reasonable means determined jointly by you and the GM.", "domains": "Freedom, Travel, Air, Trickery, Luck, Fortune"},
    {"name": "Rewrite the Battlefield", "tier": 3, "cost": "3 PotD", "action": "Major Action", "rules": "Permanently reshape a major terrain feature within sight. Create cliffs, rivers, bridges, walls, sinkholes or similar structures appropriate to your domains.", "domains": "Creation, Earth, Destruction, Magic, Ruin"},
    {"name": "Legendary Reputation", "tier": 3, "cost": "—", "action": "Passive", "rules": "Once per settlement declare that someone important already knows your name and deeds. The GM introduces an appropriate NPC whose attitude begins Friendly unless story circumstances make that impossible.", "domains": "Glory, Nobility, Civilization, Trade, Love, Wealth"},
    {"name": "Divine Sacrifice", "tier": 3, "cost": "4 PotD", "action": "Reaction", "rules": "When an ally would suffer wounds, you instead suffer them. Reduce the Damage Table result by 5 before applying it to yourself.", "domains": "Mercy, Protection, Love, Life, Blood, Valor"},
    {"name": "Lord of Beasts", "tier": 3, "cost": "3 PotD", "action": "Major Action", "rules": "Every natural beast within a kilometer becomes temporarily friendly toward you unless magically compelled otherwise. They will assist however reasonably able, and may react to your calls if safe to do so.", "domains": "Beasts, Nature, Wilderness, Hunt, Freedom, Growth"},
    {"name": "Kingmaker", "tier": 3, "cost": "3 PotD", "action": "Special", "rules": "Once per long rest you can touch one willing character except for yourself, and this creature is naturally inclined to be supported by the public. This character has advantage on any checks it makes to convince groups of people (more than 5) that can understand it.", "domains": "Civilization, Nobility, Law, Order, Glory, Wealth"},
    {"name": "Walking Catastrophe", "tier": 3, "cost": "—", "action": "Passive", "rules": "While Unleashed, whenever you inflict 2 or more wounds with an attack, every adjacent creature must succeed on a Speed Saving Throw or become Prone from the devastation.", "domains": "Destruction, Chaos, Wrath, Ruin, Earth"},
    {"name": "Second Wind of Olympus", "tier": 3, "cost": "3 PotD", "action": "Free", "rules": "Once per long rest immediately remove all Fatigue from yourself.", "domains": "Life, Renewal, Healing, Power, Light, Sun"},
    {"name": "Legendary Craftsman", "tier": 3, "cost": "Full days worth", "action": "Downtime", "rules": "During downtime create a unique masterwork item with one permanent special property approved by the GM. Such items count as magical for the purposes of overcoming magic resistances.", "domains": "Craft, Creation, Metal, Earth, Fire, Wealth"},
    {"name": "Deus Ex Machina", "tier": 3, "cost": "All Remaining PotD", "action": "Special", "rules": "Once per long rest introduce one plausible object, machine or artifact into the current scene that your group reasonably had access to beforehand. The GM determines its exact limitations.", "domains": "Creation, Magic, Knowledge, Craft, Metal"},
    {"name": "Chosen Battlefield", "tier": 3, "cost": "—", "action": "Passive", "rules": "At the beginning of combat you may move one piece of terrain, create one piece of light cover, or declare one environmental feature that has always existed.", "domains": "War, Knowledge, Earth, Order, Protection"},
    {"name": "Unyielding Legend", "tier": 3, "cost": "—", "action": "Passive", "rules": "While Broken, you ignore all penalties associated with being Broken until the end of your next turn. Afterwards you immediately fall unconscious unless healed.", "domains": "Glory, Will, Valor, Power, Zeal"},
    {"name": "Borrowed Miracle", "tier": 3, "cost": "3 PotD", "action": "Major Action", "rules": "Temporarily use one Tier I or Tier II ability possessed by another willing demigod within sight until the end of the scene.", "domains": "Magic, Spirit, Knowledge, Secrets, Fate"},
    {"name": "Avatar of Nature", "tier": 3, "cost": "3 PotD", "action": "Major Action", "rules": "Animate the surrounding environment. Trees, roots, vines and wildlife hinder your enemies, causing all hostile creatures to treat the area as difficult terrain until the end of the encounter.", "domains": "Nature, Growth, Beasts, Wilderness, Life"},
    {"name": "Legendary Duel", "tier": 3, "cost": "3 PotD", "action": "Major Action", "rules": "Challenge one creature. Until one of you falls, attacks made by anyone else against either duelist, and any creatures the duelists attack except each other, suffer Disadvantage.", "domains": "War, Justice, Valor, Law, Power, Vengeance"},
    {"name": "Rewrite Fate", "tier": 3, "cost": "4 PotD", "action": "Reaction", "rules": "After any creature rolls a natural 20, change it into a natural 1, or vice versa. This ability may only be used once per long rest.", "domains": "Fate, Fortune, Luck, Chaos, Time"},
    {"name": "The Last Stand", "tier": 3, "cost": "All Remaining PotD", "action": "Free", "rules": "Immediately enter your Unleashed State without meeting its normal activation condition. At the end of the scene you automatically gain 3 Fatigue.", "domains": "Valor, Wrath, Zeal, War, Power, Vengeance"},
    {"name": "Hearth Until Dawn", "tier": 3, "cost": "3 PotD", "action": "Major Action", "rules": "Create a temporary Safe Space that lasts until dawn. While inside, creatures cannot gain Fatigue, and PotD may be restored by completing a Ritual there. Any enemies attempting to enter this space must succeed on a instinct save against your DC+10.", "domains": "Hearth, Peace, Protection, Life, Light, Magic"},
    {"name": "Voice of the Gods", "tier": 3, "cost": "3 PotD", "action": "Major Action", "rules": "Speak with divine authority. Every creature capable of hearing you must succeed on a Instinct Saving Throw or be unable to willingly interrupt, attack or speak over you until you finish your declaration.", "domains": "Spirit, Law, Order, Justice, Nobility"},
    {"name": "Architect of Civilization", "tier": 3, "cost": "Full days worth", "action": "Downtime", "rules": "During downtime, establish a permanent organization, guild, temple or settlement. It exists in the world thereafter and develops according to the campaign.", "domains": "Civilization, Craft, Law, Order, Creation"},
    {"name": "Echo Through Time", "tier": 3, "cost": "3 PotD", "action": "Special", "rules": "Once per long rest, ask the GM to describe a brief scene that occurred in your current location at any point in history. The vision is truthful but may omit context.", "domains": "Time, Dreams, Knowledge, Secrets, Twilight"},
    {"name": "Deny Destiny", "tier": 3, "cost": "3 PotD", "action": "Reaction", "rules": "At the beginning of each full rest, roll one d20 and record the result. Once before your next full rest, when a foe you can see within Distant range is about to make an Attack Roll, Saving Throw, or Ability Check, spend 3 PotD and use your Reaction before it rolls to replace its roll with the recorded result. The result expires at your next full rest.", "domains": "Fate, Luck, Fortune, Knowledge, Trickery, Time"},
    {"name": "Deny Death", "tier": 3, "cost": "3 PotD", "action": "Reaction", "rules": "Once per full rest, when an attack would reduce you to Dead, spend 3 PotD to remain Broken instead. The attacker immediately suffers 2 Wounds as your divine blood lashes out in retribution.", "domains": "Death, Life, Souls, Will, Vengeance, Blood"},
    {"name": "Plague Bomb", "tier": 3, "cost": "3 PotD", "action": "Major Action", "rules": "Unleash a terrifying wave of necrotic or toxic energy. All hostile creatures within Far range must pass a Endurance save or immediately gain 2 levels of Fatigue and a Bloodied wound.", "domains": "Plague, Ruin, Death, Destruction, Nature"},
    {"name": "Master of Puppets", "tier": 3, "cost": "3 PotD", "action": "Major Action", "rules": "Target a Scale 1 or 2 mortal. They must pass a Instinct save against your dc -5. On a failure, you take complete narrative and mechanical control of their actions and speech for the duration of the scene.", "domains": "Will, Deception, Secrets, Blood, Magic"},
    {"name": "The Stolen Heartbeat", "tier": 3, "cost": "3 PotD", "action": "Special", "rules": "Activate at the start of your turn. You take two full, consecutive turns (Move, Major, Minor) before anyone else can act. At the end of your third turn, you immediately gain 2 levels of Fatigue.", "domains": "Time, Freedom, Chaos, Will"},
    {"name": "Rewrite Memory", "tier": 3, "cost": "3 PotD", "action": "Major Action", "rules": "Touch a mortal creature, they must make a Instinct save. On a fail, you permanently and flawlessly alter their memory of the last 24 hours. They will fiercely rationalize any logical inconsistencies this creates in their mind.", "domains": "Dreams, Secrets, Trickery, Instinct, Deception"},
    {"name": "Meteor Strike", "tier": 3, "cost": "Combined 5", "action": "Major Action", "rules": "Call down a devastating projectile targeting a Distant area. All creatures in a 10-meter radius must make a Speed Save. On a fail, they suffer 2 Wounds (ignoring Armor). On a success, they take 1 Wound. The terrain becomes difficult terrain.", "domains": "Sky, Fire, Sun, Ruin, Destruction"},
    {"name": "Unbreakable Vow", "tier": 3, "cost": "—", "action": "Major Action", "rules": "Forge a supernatural pact between 2 willing(to a degree) creatures. If either creature breaks the exact wording of the pact, they immediately drop to a Broken wound state, regardless of their Scale or current health.", "domains": "Law, Order, Justice, Souls, Fate"},
    {"name": "Winds of the worlds", "tier": 3, "cost": "3 PotD", "action": "Reaction", "rules": "When you or an ally are targeted by a ranged attack or projectile, create a localized vortex. The projectile is redirected at another target of your choice within range.", "domains": "Storms, Air, Protection, Order"},
    {"name": "Font of Vitality", "tier": 3, "cost": "3 PotD", "action": "Major Action", "rules": "Touch a creature to temporarily strip away the ravages of time, age, or magical decay. The target is restored to their prime physical state for the next 24 hours.", "domains": "Youth, Life, Renewal, Time"},
    {"name": "Erasure of Being", "tier": 3, "cost": "4 PotD", "action": "Major Action", "rules": "Target one non-magical object or mundane creature you can see. Your eyes go pitch black as the target is completely removed from existence, leaving no trace behind.", "domains": "Void, Destruction, Secrets, Death"},
    {"name": "Tsunami Wall", "tier": 3, "cost": "3 PotD", "action": "Major Action", "rules": "Create a massive, semi-solid wall of pressurized water. It provides full cover and pushes back any enemies that attempt to cross it with a force capable of knocking them Prone. This water moves over the battlefield(2 meters per round) and dissapates against large solid objects or after 20 meters.", "domains": "Water, Earth, Protection, Chaos"},
    {"name": "Abyssal Pressure", "tier": 3, "cost": "—", "action": "Passive", "rules": "Enemies within touch range of you feel as though they are at the bottom of the ocean. Their movement speed is halved, and they suffer disadvantage on all Power-based checks.", "domains": "Oceans, Power, Ruin, Death"},
    {"name": "Eternal Stasis", "tier": 3, "cost": "3 PotD", "action": "Major Action", "rules": "Encase one creature in unmelting, supernatural frost. The target is frozen in time and space, becoming incapacitated until they or an ally succeed on a Power check against your divine DC + 5.", "domains": "Frost, Time, Peace, Law"},
    {"name": "Shroud of Nothingness", "tier": 3, "cost": "2 PotD", "action": "Special", "rules": "You extinguish all light within a specific area, creating a zone of total, magical darkness that cannot be pierced by non-divine senses.", "domains": "Darkness, Shadow, Trickery, Deception"},
    {"name": "Burning Heart", "tier": 3, "cost": "—", "action": "Passive", "rules": "When an ally you share a bond with is downed in combat, you immediately gain the Unleashed state for one round.", "domains": "Passion, Love, Wrath, Zeal"},
    {"name": "Captivating Presence", "tier": 3, "cost": "2 PotD", "action": "Major Action", "rules": "You radiate an aura of such intense beauty that all creatures within sight must succeed on a Instinct save or be unable to target you with harmful actions for the remainder of the scene or until you target them with an attack first.", "domains": "Beauty, Love, Peace, Nobility"},
    {"name": "Song of the Spheres", "tier": 3, "cost": "1 PotD", "action": "Major Action", "rules": "Hum or whistle a melody that aligns the local reality. As long as you are capable of keeping the tune of your melody, you and all creatures within close range move through the world as if by divine ordinance. You have advantage on stealth checks, you can often find doors being held open, vehicles in conveniant places, and advantage on any checks to keep up your (non combat)momentum.", "domains": "Music, Spirit, Balance, Creation"},
    {"name": "Reaper’s Bounty", "tier": 3, "cost": "4 PotD", "action": "Major Action", "rules": "You draw the life energy out of a defeated enemy or withered plant, converting it into a potent essence that heals you or an ally for 2 Wounds and restores 1 PotD.", "domains": "Harvest, Growth, Nature, Death"},
    {"name": "Elemental Avatar", "tier": 3, "cost": "—", "action": "Free", "rules": "Requirement: Must be in your Unleashed State. You become a pure elemental manifestation of your primary or secondary domain if it matches one of the required domains. Gain total immunity to that element's damage, your attacks deal pure elemental damage, and you can move freely through related terrain (e.g., swimming through earth, walking on air).", "domains": "Fire, Water, Earth, Air, Frost, Storms"},
    {"name": "Wings of the Divine", "tier": 3, "cost": "3 PotD", "action": "Major Action", "rules": "Sprout majestic, tangible wings granting a flying speed triple your walking speed and perfect maneuverability for the duration of a combat encounter or one full hour of travel.", "domains": "Sky, Glory, Light, Freedom, Travel, Nobility"},
    {"name": "Seeking Doom", "tier": 3, "cost": "5 PotD", "action": "Major Action", "rules": "Fire a projectile that aggressively tracks a specific target around corners and heavy cover. This attack ignores all cover bonuses, does not require line of sight, and automatically inflicts a Broken wound on a successful hit.", "domains": "Hunt, Death, Vengeance, Magic, Fate, Ruin"},
    {"name": "Reality Tear", "tier": 3, "cost": "5 PotD", "action": "Major Action", "rules": "Rip a hole in reality within Medium range. All creatures within 10 meters must pass a Endurance save or be pulled 5 meters toward the center. All other active magical effects in the area are immediately dispelled.", "domains": "Magic, Void, Chaos, Destruction, Power"},
    {"name": "Defy the Grave", "tier": 3, "cost": "3 PotD", "action": "Reaction", "rules": "Once per full rest, when an attack would reduce an ally within Near range to Dead, spend 3 PotD and use your Reaction to leave that ally Broken instead.", "domains": "Life, Souls, Healing, Renewal, Light, Protection"},
    {"name": "Seismic Shift", "tier": 3, "cost": "5 PotD", "action": "Major Action", "rules": "Create a massive localized earthquake. All structures within Far range take heavy structural damage, and all grounded creatures in the area must pass a Speed save or fall Prone and suffer a wound from the violent tremors.", "domains": "Earth, Chaos, Ruin, Destruction, Wrath, Nature"},
    {"name": "Dominate Will", "tier": 3, "cost": "4 PotD", "action": "Major Action", "rules": "Force a non-divine creature to pass a Instinct Saving Throw. On a failure, you take complete control of their actions for one round. They will not perform actions that guarantee their own immediate death.", "domains": "Will, Deception, Secrets, Law, Trickery"},
    {"name": "Eclipse of the Sun", "tier": 3, "cost": "5 PotD", "action": "Major Action", "rules": "Plunge the battlefield into absolute, magical darkness that even darkvision cannot pierce, except for you and designated allies. Enemies without a form of truesight suffer automatic Disadvantage on all attacks and saves while within the area, and allies who can see have advantage on attacks against them. Lasts for 3 rounds.", "domains": "Sun, Moon, Darkness, Shadow, Void, Magic"},
    {"name": "Chains of Justice", "tier": 3, "cost": "5 PotD", "action": "Major Action", "rules": "Summon ethereal chains that bind up to three targets within Medium range. Targets must pass a Power save or become Restrained and completely incapable of lying or using magical teleportation for 10 minutes.", "domains": "Justice, Law, Order, Will, Knowledge"},
    {"name": "The Gate of Two Altars", "tier": 3, "cost": "4 PotD", "action": "Major Action", "rules": "Prepare two fixed altars by visiting each and spending one hour inscribing the same sign into both. Later, touch either marked altar to transport yourself and up to three willing creatures within Close range to open spaces beside the other altar on the same plane. Casting requires one uninterrupted minute. If either sign is damaged or there is insufficient open space at the destination, the gate fails. Once the gate opens, both signs fade.", "domains": "Travel, Magic, Civilization, Hearth, Twilight"},
    {"name": "Break the Relic's Voice", "tier": 3, "cost": "3 PotD", "action": "Major Action", "rules": "Spend one minute touching an unattended magical object. Choose one magical property you have already identified. Until dawn it cannot be activated and grants no passive benefit. This does not end effects it already created, remove curses, or affect a relic bound to a living creature or guarded by a deity. You can silence one object at a time.", "domains": "Magic, Void, Secrets, Order, Ruin"},
];

// Keep ability-domain labels aligned with the workbook without changing core
// stat wording inside ability rules.
abilitiesLibrary.forEach(ability => {
    ability.domains = ability.domains
        .split(',')
        .map(domain => canonicalDomainName(domain.trim()))
        .join(', ');
});

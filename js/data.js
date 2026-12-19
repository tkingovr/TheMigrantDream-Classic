// Game Data - Migrant Mania

const GAME_DATA = {
    // Character backgrounds with stat bonuses
    backgrounds: {
        worker: {
            name: "Laborer",
            icon: "👷",
            description: "Strong back, stronger will",
            stats: { strength: 2, endurance: 1 }
        },
        scholar: {
            name: "Scholar",
            icon: "📚",
            description: "Knowledge is power",
            stats: { intelligence: 2, charisma: 1 }
        },
        hustler: {
            name: "Hustler",
            icon: "🎲",
            description: "Fortune favors the bold",
            stats: { luck: 2, stealth: 1 }
        },
        survivor: {
            name: "Survivor",
            icon: "🏃",
            description: "Escaped worse than this",
            stats: { stealth: 2, endurance: 1 }
        }
    },

    // Country bonuses/effects with stereotypes people face
    origins: {
        mexico: {
            name: "Mexico",
            flag: "🇲🇽",
            spanishBonus: true,
            startLocation: "border_town",
            // Police profiling level (0-3): 0=low, 1=medium, 2=high, 3=very high
            policeProfilingLevel: 2,
            policeSuspicion: "drugs", // What cops assume
            // Stereotypes/slurs this nationality faces (for hostile encounters)
            slurs: ["Go back to Mexico!", "Drug dealer!", "Rapist!", "Illegal!", "Border jumper!", "You're taking our jobs!"],
            hostileComments: [
                "I bet you came here in the trunk of a car.",
                "Does your whole family live in one room?",
                "Speak English, this is America!",
                "You people are why we need the wall."
            ],
            // Positive community comments
            supportComments: ["La comunidad te apoya.", "Stay strong, hermano.", "We look out for each other."],
            asylumDifficulty: "hard" // Harder to claim asylum from Mexico
        },
        guatemala: {
            name: "Guatemala",
            flag: "🇬🇹",
            spanishBonus: true,
            startLocation: "border_town",
            policeProfilingLevel: 2,
            policeSuspicion: "gang activity",
            slurs: ["Gang member!", "MS-13!", "Caravan invader!", "Go back to your village!"],
            hostileComments: [
                "You people walk thousands of miles just to steal from us.",
                "I saw your caravan on TV. Invaders!",
                "Are you in a gang? You all are.",
                "Why don't you fix your own country?"
            ],
            supportComments: ["We survived the journey together.", "Guatemala fuerte!", "Our people are resilient."],
            asylumDifficulty: "medium"
        },
        india: {
            name: "India",
            flag: "🇮🇳",
            techBonus: true,
            startLocation: "coastal_city",
            policeProfilingLevel: 1,
            policeSuspicion: "visa fraud",
            slurs: ["H1B abuser!", "Job stealer!", "Go back to your call center!", "Dot head!"],
            hostileComments: [
                "You people are stealing all the tech jobs.",
                "Let me guess, you work in IT?",
                "Is your whole family coming over on chain migration?",
                "You're only here for the green card."
            ],
            supportComments: ["The desi community has your back.", "We help our own.", "Jugaad will get us through."],
            asylumDifficulty: "very_hard" // India considered 'safe' country
        },
        china: {
            name: "China",
            flag: "🇨🇳",
            businessBonus: true,
            startLocation: "coastal_city",
            policeProfilingLevel: 1,
            policeSuspicion: "espionage",
            slurs: ["Communist spy!", "Go back to China!", "Virus spreader!", "You're stealing our secrets!"],
            hostileComments: [
                "Are you spying for the CCP?",
                "Your country gave us the virus!",
                "You people are buying up all our property.",
                "I don't trust anything made in China, including you."
            ],
            supportComments: ["Chinatown looks after its own.", "加油! Stay strong!", "We've faced worse."],
            asylumDifficulty: "medium" // Can claim political persecution
        },
        nigeria: {
            name: "Nigeria",
            flag: "🇳🇬",
            charismaBonus: true,
            startLocation: "coastal_city",
            policeProfilingLevel: 3, // Highest - Black
            policeSuspicion: "drugs",
            slurs: ["Scammer!", "Nigerian prince!", "Go back to Africa!", "Overstayed your visa!"],
            hostileComments: [
                "Let me guess, you're a prince who needs money?",
                "You people are all email scammers.",
                "How many visas did you overstay?",
                "Go back to your hut."
            ],
            supportComments: ["Naija no dey carry last!", "The African community is strong.", "We rise together."],
            asylumDifficulty: "medium"
        },
        syria: {
            name: "Syria",
            flag: "🇸🇾",
            survivalBonus: true,
            startLocation: "coastal_city",
            policeProfilingLevel: 2,
            policeSuspicion: "terrorism",
            slurs: ["Terrorist!", "ISIS!", "Go back to your warzone!", "Refugee go home!", "Sleeper cell!"],
            hostileComments: [
                "Are you going to blow something up?",
                "We don't want your kind here after 9/11.",
                "How do we know you're not ISIS?",
                "Refugees are not welcome here."
            ],
            supportComments: ["We survived war, we'll survive this.", "The Syrian community stands together.", "Allah yusaeiduk."],
            asylumDifficulty: "easy" // Strong asylum case due to war
        },
        philippines: {
            name: "Philippines",
            flag: "🇵🇭",
            healthcareBonus: true,
            startLocation: "coastal_city",
            policeProfilingLevel: 1,
            policeSuspicion: "overstayed visa",
            slurs: ["Mail-order bride!", "Go back to your islands!", "Servant!", "Nurse stealer!"],
            hostileComments: [
                "Did someone order you from a catalog?",
                "You people are taking all the nursing jobs.",
                "Are you someone's nanny or maid?",
                "Speak English, not that island language."
            ],
            supportComments: ["Kababayan, we help each other.", "Filipino resilience is unmatched.", "Mabuhay!"],
            asylumDifficulty: "hard"
        },
        haiti: {
            name: "Haiti",
            flag: "🇭🇹",
            resilienceBonus: true,
            startLocation: "coastal_city",
            policeProfilingLevel: 3, // Highest - Black
            policeSuspicion: "drugs",
            slurs: ["Go back to your shithole country!", "Disease carrier!", "Voodoo person!", "Boat people!"],
            hostileComments: [
                "Your country is a disaster. Don't bring that here.",
                "Do you practice voodoo or something?",
                "You people bring diseases.",
                "Why can't you fix your own country?"
            ],
            supportComments: ["Ayiti pap peri!", "The Haitian spirit is unbreakable.", "Nou se youn."],
            asylumDifficulty: "medium"
        }
    },

    // Game locations
    locations: {
        border_town: {
            name: "Border Town",
            icon: "🏜️",
            description: "Where your American journey begins",
            dangerLevel: 2,
            jobTypes: ["labor", "street"],
            hasICE: true,
            unlocked: true,
            travelCost: 5 // Cheap, basic area
        },
        sanctuary_city: {
            name: "Sanctuary City",
            icon: "🏙️",
            description: "A city that protects its immigrants",
            dangerLevel: 1,
            jobTypes: ["service", "labor", "tech"],
            hasICE: false,
            unlocked: true,
            travelCost: 15 // Safe haven, moderate cost
        },
        industrial_zone: {
            name: "Industrial Zone",
            icon: "🏭",
            description: "Factories need workers, no questions asked",
            dangerLevel: 3,
            jobTypes: ["factory", "labor"],
            hasICE: true,
            unlocked: true,
            travelCost: 10 // Industrial, cheap transit
        },
        farm_country: {
            name: "Farm Country",
            icon: "🌾",
            description: "Someone has to pick the crops",
            dangerLevel: 2,
            jobTypes: ["agriculture"],
            hasICE: true,
            unlocked: true,
            travelCost: 8 // Rural, cheap but far
        },
        coastal_city: {
            name: "Coastal Metropolis",
            icon: "🌉",
            description: "Big dreams, big risks",
            dangerLevel: 2,
            jobTypes: ["service", "tech", "hustle"],
            hasICE: true,
            unlocked: false,
            unlockCost: 200,
            travelCost: 25 // Expensive city
        },
        little_havana: {
            name: "Little Havana",
            icon: "🎺",
            description: "Home away from home",
            dangerLevel: 1,
            jobTypes: ["service", "street", "hustle"],
            hasICE: false,
            unlocked: false,
            unlockCost: 150,
            travelCost: 20 // Cultural hub, moderate
        },
        tech_hub: {
            name: "Silicon Dreams",
            icon: "💻",
            description: "The new gold rush",
            dangerLevel: 2,
            jobTypes: ["tech", "service"],
            hasICE: true,
            unlocked: false,
            unlockCost: 500,
            requiresVisa: true,
            travelCost: 40 // Very expensive area
        },
        capital_city: {
            name: "The Capital",
            icon: "🏛️",
            description: "Where power resides - and Trump himself",
            dangerLevel: 4,
            jobTypes: ["service", "political"],
            hasICE: true,
            unlocked: false,
            requiresCitizenship: true,
            travelCost: 50 // Most expensive, political center
        },
        underground: {
            name: "The Underground",
            icon: "🕳️",
            description: "Black market connections - high risk, high reward",
            dangerLevel: 5,
            jobTypes: ["criminal"],
            hasICE: false,
            unlocked: false,
            unlockCost: 300,
            travelCost: 30 // Risky to access, needs contacts
        }
    },

    // Jobs by type
    jobs: {
        labor: [
            {
                id: "day_labor",
                name: "Day Labor",
                icon: "🔨",
                pay: { min: 30, max: 60 },
                energyCost: 30,
                riskLevel: 1,
                description: "Stand outside Home Depot, hope for the best",
                heatGain: 5,
                skillUsed: "strength",
                skillGain: 0.15
            },
            {
                id: "moving",
                name: "Moving Company",
                icon: "📦",
                pay: { min: 50, max: 90 },
                energyCost: 40,
                riskLevel: 1,
                description: "Lift with your legs, not your back",
                heatGain: 5,
                skillUsed: "strength",
                skillGain: 0.15,
                requires: { strength: 2 }
            },
            {
                id: "construction",
                name: "Construction Work",
                icon: "🏗️",
                pay: { min: 80, max: 120 },
                energyCost: 50,
                riskLevel: 2,
                description: "Building America, one beam at a time",
                heatGain: 10,
                skillUsed: "strength",
                skillGain: 0.2,
                requires: { strength: 3 }
            },
            {
                id: "foreman",
                name: "Construction Foreman",
                icon: "👷",
                pay: { min: 150, max: 220 },
                energyCost: 35,
                riskLevel: 2,
                description: "Lead the crew, earn the respect",
                heatGain: 12,
                skillUsed: "strength",
                skillGain: 0.25,
                requires: { strength: 6, charisma: 3 }
            },
            {
                id: "contractor",
                name: "Independent Contractor",
                icon: "🏠",
                pay: { min: 250, max: 400 },
                energyCost: 40,
                riskLevel: 2,
                description: "Your own business, your own rules",
                heatGain: 15,
                skillUsed: "strength",
                skillGain: 0.3,
                requires: { strength: 8, charisma: 5 }
            }
        ],
        service: [
            {
                id: "dishwasher",
                name: "Dishwasher",
                icon: "🍽️",
                pay: { min: 40, max: 60 },
                energyCost: 25,
                riskLevel: 1,
                description: "The backbone of every restaurant",
                heatGain: 3,
                skillUsed: "endurance",
                skillGain: 0.15
            },
            {
                id: "kitchen",
                name: "Kitchen Staff",
                icon: "👨‍🍳",
                pay: { min: 60, max: 100 },
                energyCost: 35,
                riskLevel: 1,
                description: "Hot kitchen, cold boss",
                heatGain: 5,
                skillUsed: "endurance",
                skillGain: 0.2,
                requires: { endurance: 2 }
            },
            {
                id: "sous_chef",
                name: "Sous Chef",
                icon: "🍳",
                pay: { min: 120, max: 180 },
                energyCost: 40,
                riskLevel: 1,
                description: "Second in command, first in stress",
                heatGain: 8,
                skillUsed: "endurance",
                skillGain: 0.25,
                requires: { endurance: 5, intelligence: 3 }
            },
            {
                id: "head_chef",
                name: "Head Chef",
                icon: "👨‍🍳",
                pay: { min: 200, max: 300 },
                energyCost: 45,
                riskLevel: 1,
                description: "Run the kitchen like your kingdom",
                heatGain: 10,
                skillUsed: "endurance",
                skillGain: 0.3,
                requires: { endurance: 7, intelligence: 5, charisma: 4 }
            },
            {
                id: "cleaning",
                name: "Cleaning Service",
                icon: "🧹",
                pay: { min: 50, max: 80 },
                energyCost: 30,
                riskLevel: 1,
                description: "Making America clean again",
                heatGain: 3,
                skillUsed: "endurance",
                skillGain: 0.15
            },
            {
                id: "cleaning_manager",
                name: "Cleaning Crew Manager",
                icon: "🧼",
                pay: { min: 100, max: 160 },
                energyCost: 25,
                riskLevel: 1,
                description: "Lead a crew, land bigger contracts",
                heatGain: 5,
                skillUsed: "endurance",
                skillGain: 0.2,
                requires: { endurance: 4, charisma: 3 }
            },
            {
                id: "delivery",
                name: "Delivery Driver",
                icon: "🚗",
                pay: { min: 70, max: 120 },
                energyCost: 20,
                riskLevel: 2,
                description: "Gig economy warrior",
                heatGain: 8,
                skillUsed: "endurance",
                skillGain: 0.15,
                requires: { hasCar: true }
            }
        ],
        agriculture: [
            {
                id: "fruit_picking",
                name: "Fruit Picking",
                icon: "🍎",
                pay: { min: 40, max: 70 },
                energyCost: 45,
                riskLevel: 2,
                description: "Seasonal work, permanent exhaustion",
                heatGain: 5,
                skillUsed: "endurance",
                skillGain: 0.15
            },
            {
                id: "farm_hand",
                name: "Farm Hand",
                icon: "🚜",
                pay: { min: 60, max: 100 },
                energyCost: 40,
                riskLevel: 2,
                description: "Early mornings, honest work",
                heatGain: 8,
                skillUsed: "strength",
                skillGain: 0.2,
                requires: { strength: 2 }
            },
            {
                id: "tractor_operator",
                name: "Tractor Operator",
                icon: "🚜",
                pay: { min: 100, max: 150 },
                energyCost: 30,
                riskLevel: 2,
                description: "Heavy machinery, heavy responsibility",
                heatGain: 10,
                skillUsed: "intelligence",
                skillGain: 0.2,
                requires: { strength: 3, intelligence: 3 }
            },
            {
                id: "farm_supervisor",
                name: "Farm Supervisor",
                icon: "🌾",
                pay: { min: 150, max: 220 },
                energyCost: 25,
                riskLevel: 2,
                description: "Manage the land and the workers",
                heatGain: 12,
                skillUsed: "charisma",
                skillGain: 0.25,
                requires: { strength: 5, charisma: 4 }
            }
        ],
        factory: [
            {
                id: "assembly",
                name: "Assembly Line",
                icon: "⚙️",
                pay: { min: 70, max: 110 },
                energyCost: 35,
                riskLevel: 2,
                description: "Repeat until automation replaces you",
                heatGain: 10,
                skillUsed: "endurance",
                skillGain: 0.15
            },
            {
                id: "machine_operator",
                name: "Machine Operator",
                icon: "🔧",
                pay: { min: 100, max: 150 },
                energyCost: 35,
                riskLevel: 2,
                description: "Master the machines before they master you",
                heatGain: 10,
                skillUsed: "intelligence",
                skillGain: 0.2,
                requires: { endurance: 3, intelligence: 2 }
            },
            {
                id: "meat_packing",
                name: "Meat Packing",
                icon: "🥩",
                pay: { min: 90, max: 140 },
                energyCost: 45,
                riskLevel: 3,
                description: "Dangerous work, desperate workers",
                heatGain: 15,
                healthRisk: 10,
                skillUsed: "endurance",
                skillGain: 0.2,
                requires: { strength: 2 }
            },
            {
                id: "line_supervisor",
                name: "Line Supervisor",
                icon: "📋",
                pay: { min: 140, max: 200 },
                energyCost: 30,
                riskLevel: 2,
                description: "Keep production moving, keep workers alive",
                heatGain: 12,
                skillUsed: "charisma",
                skillGain: 0.25,
                requires: { endurance: 5, charisma: 4 }
            }
        ],
        street: [
            {
                id: "street_vendor",
                name: "Street Vendor",
                icon: "🌮",
                pay: { min: 30, max: 80 },
                energyCost: 25,
                riskLevel: 2,
                description: "Tacos, elotes, dreams",
                heatGain: 8,
                skillUsed: "charisma",
                skillGain: 0.15
            },
            {
                id: "food_cart",
                name: "Food Cart Owner",
                icon: "🛒",
                pay: { min: 80, max: 150 },
                energyCost: 30,
                riskLevel: 2,
                description: "Mobile kitchen, growing reputation",
                heatGain: 10,
                skillUsed: "charisma",
                skillGain: 0.2,
                requires: { charisma: 3 }
            },
            {
                id: "food_truck",
                name: "Food Truck",
                icon: "🚚",
                pay: { min: 150, max: 280 },
                energyCost: 35,
                riskLevel: 2,
                description: "The American food dream on wheels",
                heatGain: 12,
                skillUsed: "charisma",
                skillGain: 0.25,
                requires: { charisma: 5, intelligence: 3 }
            },
            {
                id: "busking",
                name: "Street Performance",
                icon: "🎸",
                pay: { min: 20, max: 100 },
                energyCost: 20,
                riskLevel: 1,
                description: "Tips depend on talent and luck",
                heatGain: 3,
                skillUsed: "charisma",
                skillGain: 0.2,
                requires: { charisma: 3 }
            },
            {
                id: "performer",
                name: "Professional Performer",
                icon: "🎭",
                pay: { min: 100, max: 250 },
                energyCost: 25,
                riskLevel: 1,
                description: "Booked gigs and real audiences",
                heatGain: 5,
                skillUsed: "charisma",
                skillGain: 0.3,
                requires: { charisma: 6 }
            }
        ],
        tech: [
            {
                id: "data_entry",
                name: "Data Entry",
                icon: "⌨️",
                pay: { min: 50, max: 80 },
                energyCost: 20,
                riskLevel: 1,
                description: "Mindless typing, easy money",
                heatGain: 3,
                skillUsed: "intelligence",
                skillGain: 0.1
            },
            {
                id: "tech_support",
                name: "Tech Support",
                icon: "🎧",
                pay: { min: 80, max: 120 },
                energyCost: 25,
                riskLevel: 1,
                description: "Have you tried turning it off and on?",
                heatGain: 5,
                skillUsed: "intelligence",
                skillGain: 0.15,
                requires: { intelligence: 2 }
            },
            {
                id: "freelance_dev",
                name: "Freelance Coding",
                icon: "💻",
                pay: { min: 100, max: 200 },
                energyCost: 30,
                riskLevel: 1,
                description: "Remote work, invisible worker",
                heatGain: 0,
                skillUsed: "intelligence",
                skillGain: 0.2,
                requires: { intelligence: 4 }
            },
            {
                id: "senior_dev",
                name: "Senior Developer",
                icon: "🖥️",
                pay: { min: 250, max: 400 },
                energyCost: 35,
                riskLevel: 1,
                description: "Architect of digital dreams",
                heatGain: 0,
                skillUsed: "intelligence",
                skillGain: 0.25,
                requires: { intelligence: 7 }
            },
            {
                id: "tech_lead",
                name: "Tech Lead",
                icon: "👨‍💻",
                pay: { min: 400, max: 600 },
                energyCost: 40,
                riskLevel: 1,
                description: "Lead the team, ship the product",
                heatGain: 0,
                skillUsed: "intelligence",
                skillGain: 0.3,
                requires: { intelligence: 9, charisma: 5 }
            }
        ],
        hustle: [
            {
                id: "reselling",
                name: "Reselling",
                icon: "📱",
                pay: { min: 50, max: 150 },
                energyCost: 20,
                riskLevel: 1,
                description: "Buy low, sell high, repeat",
                heatGain: 3,
                skillUsed: "luck",
                skillGain: 0.15,
                requires: { luck: 2 }
            },
            {
                id: "flipper",
                name: "Professional Flipper",
                icon: "💰",
                pay: { min: 150, max: 350 },
                energyCost: 25,
                riskLevel: 1,
                description: "Find hidden gems, turn massive profits",
                heatGain: 5,
                skillUsed: "luck",
                skillGain: 0.2,
                requires: { luck: 4, intelligence: 3 }
            },
            {
                id: "gambling",
                name: "Underground Poker",
                icon: "🃏",
                pay: { min: -100, max: 300 },
                energyCost: 15,
                riskLevel: 3,
                description: "Risk it all on the river",
                heatGain: 10,
                skillUsed: "luck",
                skillGain: 0.2,
                requires: { luck: 3 }
            },
            {
                id: "high_stakes",
                name: "High Stakes Games",
                icon: "🎰",
                pay: { min: -300, max: 800 },
                energyCost: 20,
                riskLevel: 4,
                description: "Big money tables, bigger risks",
                heatGain: 15,
                skillUsed: "luck",
                skillGain: 0.3,
                requires: { luck: 6 }
            }
        ],
        criminal: [
            {
                id: "smuggling",
                name: "Package Delivery",
                icon: "📦",
                pay: { min: 200, max: 500 },
                energyCost: 25,
                riskLevel: 4,
                description: "Don't ask what's inside",
                heatGain: 25,
                skillUsed: "stealth",
                skillGain: 0.2
            },
            {
                id: "forgery",
                name: "Document Work",
                icon: "📄",
                pay: { min: 150, max: 300 },
                energyCost: 20,
                riskLevel: 4,
                description: "Creative paperwork",
                heatGain: 20,
                skillUsed: "intelligence",
                skillGain: 0.2,
                requires: { intelligence: 3 }
            },
            {
                id: "master_forger",
                name: "Master Forger",
                icon: "🖨️",
                pay: { min: 400, max: 700 },
                energyCost: 25,
                riskLevel: 4,
                description: "Your work is indistinguishable from the real thing",
                heatGain: 25,
                skillUsed: "intelligence",
                skillGain: 0.3,
                requires: { intelligence: 6, stealth: 3 }
            },
            {
                id: "drug_runner",
                name: "Drug Runner",
                icon: "💊",
                pay: { min: 400, max: 800 },
                energyCost: 35,
                riskLevel: 5,
                description: "High risk, high reward. One wrong move and it's over.",
                heatGain: 35,
                healthRisk: 15,
                skillUsed: "stealth",
                skillGain: 0.25,
                requires: { stealth: 2 }
            },
            {
                id: "drug_dealer",
                name: "Drug Dealer",
                icon: "💉",
                pay: { min: 600, max: 1200 },
                energyCost: 30,
                riskLevel: 5,
                description: "Cut out the middleman, keep the profits",
                heatGain: 40,
                healthRisk: 20,
                skillUsed: "stealth",
                skillGain: 0.3,
                requires: { stealth: 5, charisma: 3 }
            },
            {
                id: "gang_enforcer",
                name: "Gang Muscle",
                icon: "👊",
                pay: { min: 300, max: 600 },
                energyCost: 40,
                riskLevel: 5,
                description: "Collect debts. Break things. Don't ask questions.",
                heatGain: 30,
                healthRisk: 20,
                skillUsed: "strength",
                skillGain: 0.25,
                requires: { strength: 3 }
            },
            {
                id: "gang_lieutenant",
                name: "Gang Lieutenant",
                icon: "🔫",
                pay: { min: 500, max: 900 },
                energyCost: 35,
                riskLevel: 5,
                description: "Run a crew, collect the tribute",
                heatGain: 35,
                healthRisk: 15,
                skillUsed: "charisma",
                skillGain: 0.3,
                requires: { strength: 5, charisma: 4 }
            },
            {
                id: "chop_shop",
                name: "Chop Shop Work",
                icon: "🔧",
                pay: { min: 250, max: 450 },
                energyCost: 30,
                riskLevel: 4,
                description: "Stripping stolen cars for parts",
                heatGain: 20,
                skillUsed: "intelligence",
                skillGain: 0.2,
                requires: { intelligence: 2 }
            },
            {
                id: "car_thief",
                name: "Professional Car Thief",
                icon: "🚗",
                pay: { min: 400, max: 800 },
                energyCost: 25,
                riskLevel: 5,
                description: "Steal to order. Luxury models preferred.",
                heatGain: 30,
                skillUsed: "stealth",
                skillGain: 0.25,
                requires: { stealth: 4, intelligence: 3 }
            },
            {
                id: "gambling_den",
                name: "Run Illegal Games",
                icon: "🎰",
                pay: { min: 200, max: 700 },
                energyCost: 20,
                riskLevel: 3,
                description: "Host underground poker and dice games. House always wins.",
                heatGain: 15,
                skillUsed: "luck",
                skillGain: 0.2,
                requires: { luck: 3 }
            },
            {
                id: "fence_goods",
                name: "Fence Stolen Goods",
                icon: "🏪",
                pay: { min: 150, max: 400 },
                energyCost: 15,
                riskLevel: 3,
                description: "Buy low, sell lower, no questions asked",
                heatGain: 15,
                skillUsed: "charisma",
                skillGain: 0.2,
                requires: { charisma: 2 }
            },
            {
                id: "black_market",
                name: "Black Market Boss",
                icon: "🏴",
                pay: { min: 400, max: 900 },
                energyCost: 20,
                riskLevel: 4,
                description: "Run a network of fences and dealers",
                heatGain: 25,
                skillUsed: "charisma",
                skillGain: 0.3,
                requires: { charisma: 6, stealth: 4 }
            },
            {
                id: "hitman",
                name: "Wet Work",
                icon: "🎯",
                pay: { min: 1000, max: 2500 },
                energyCost: 50,
                riskLevel: 5,
                description: "The ultimate crime. Are you desperate enough?",
                heatGain: 50,
                healthRisk: 25,
                karmaLoss: 30,
                skillUsed: "stealth",
                skillGain: 0.35,
                requires: { stealth: 6, strength: 4 }
            }
        ],
        political: [
            {
                id: "campaign_volunteer",
                name: "Campaign Volunteer",
                icon: "📢",
                pay: { min: 0, max: 0 },
                energyCost: 30,
                riskLevel: 1,
                description: "Build connections, not wealth",
                heatGain: 0,
                givesInfluence: true,
                skillUsed: "charisma",
                skillGain: 0.15
            },
            {
                id: "community_organizer",
                name: "Community Organizer",
                icon: "✊",
                pay: { min: 50, max: 100 },
                energyCost: 35,
                riskLevel: 1,
                description: "Unite the people, build power",
                heatGain: 5,
                givesInfluence: true,
                skillUsed: "charisma",
                skillGain: 0.2,
                requires: { charisma: 3 }
            },
            {
                id: "lobbyist_aide",
                name: "Lobbyist Aide",
                icon: "🤝",
                pay: { min: 150, max: 250 },
                energyCost: 25,
                riskLevel: 2,
                description: "Learn how the sausage is made",
                heatGain: 5,
                skillUsed: "charisma",
                skillGain: 0.25,
                requires: { charisma: 4, hasCitizenship: true }
            },
            {
                id: "political_consultant",
                name: "Political Consultant",
                icon: "📊",
                pay: { min: 300, max: 500 },
                energyCost: 30,
                riskLevel: 2,
                description: "Shape campaigns, influence elections",
                heatGain: 5,
                givesInfluence: true,
                skillUsed: "intelligence",
                skillGain: 0.3,
                requires: { charisma: 6, intelligence: 5, hasCitizenship: true }
            }
        ]
    },

    // Citizenship quest paths
    citizenshipPaths: {
        legal: {
            id: "legal",
            name: "The Legal Path",
            icon: "⚖️",
            description: "Do it by the book - if you can afford to wait 10+ years",
            difficulty: "Hard",
            steps: [
                { id: "find_lawyer", name: "Find an Immigration Lawyer", cost: 500, requirement: null },
                { id: "work_visa", name: "Obtain Work Visa", cost: 1000, requirement: "find_lawyer", daysNeeded: 30 },
                { id: "green_card", name: "Apply for Green Card", cost: 2000, requirement: "work_visa", daysNeeded: 90 },
                { id: "wait_period", name: "Mandatory Waiting Period", cost: 0, requirement: "green_card", daysNeeded: 180 },
                { id: "citizenship_test", name: "Pass Citizenship Test", cost: 500, requirement: "wait_period", skillCheck: "intelligence" },
                { id: "naturalization", name: "Naturalization Ceremony", cost: 0, requirement: "citizenship_test" }
            ]
        },
        marriage: {
            id: "marriage",
            name: "The Marriage Path",
            icon: "💒",
            description: "Find love... or at least a convincing arrangement",
            difficulty: "Medium",
            steps: [
                { id: "meet_citizen", name: "Meet a US Citizen", cost: 0, requirement: null, skillCheck: "charisma" },
                { id: "dating", name: "Build Relationship", cost: 200, requirement: "meet_citizen", daysNeeded: 30 },
                { id: "proposal", name: "Get Engaged", cost: 500, requirement: "dating", skillCheck: "charisma" },
                { id: "wedding", name: "Get Married", cost: 1000, requirement: "proposal" },
                { id: "interview", name: "Pass Immigration Interview", cost: 200, requirement: "wedding", skillCheck: "charisma" },
                { id: "conditional_green", name: "Receive Conditional Green Card", cost: 0, requirement: "interview" }
            ]
        },
        forgery: {
            id: "forgery",
            name: "The Forgery Path",
            icon: "📜",
            description: "If you can't get documents legally... make them",
            difficulty: "Risky",
            steps: [
                { id: "find_forger", name: "Find a Document Forger", cost: 300, requirement: null, skillCheck: "stealth" },
                { id: "gather_materials", name: "Gather Required Materials", cost: 200, requirement: "find_forger" },
                { id: "fake_birth_cert", name: "Create Fake Birth Certificate", cost: 1000, requirement: "gather_materials", riskLevel: 4 },
                { id: "fake_ssn", name: "Obtain Fake SSN", cost: 800, requirement: "fake_birth_cert", riskLevel: 5 },
                { id: "establish_identity", name: "Establish New Identity", cost: 500, requirement: "fake_ssn", daysNeeded: 60 }
            ],
            consequences: { heat: 30, canBeDiscovered: true }
        },
        bribery: {
            id: "bribery",
            name: "The Bribery Path",
            icon: "💰",
            description: "Everyone has a price in late-stage capitalism. But can you trust criminals?",
            difficulty: "Expensive & Risky",
            steps: [
                { id: "find_contact", name: "Find Corrupt Official", cost: 500, requirement: null, skillCheck: "luck" },
                { id: "build_trust", name: "Build Trust", cost: 1000, requirement: "find_contact", daysNeeded: 14, scamChance: 0.15, scamType: "ghosted" },
                { id: "negotiate", name: "Negotiate Terms", cost: 0, requirement: "build_trust", skillCheck: "charisma" },
                { id: "pay_bribe", name: "Pay the Bribe", cost: 5000, requirement: "negotiate", scamChance: 0.25, scamType: "ranaway" },
                { id: "receive_docs", name: "Receive Real Documents", cost: 0, requirement: "pay_bribe", daysNeeded: 7, scamChance: 0.20, scamType: "fake" }
            ],
            consequences: { canBeBlackmailed: true }
        },
        asylum: {
            id: "asylum",
            name: "The Asylum Path",
            icon: "🛡️",
            description: "Prove you fled persecution",
            difficulty: "Depends on Origin",
            steps: [
                { id: "file_claim", name: "File Asylum Claim", cost: 0, requirement: null },
                { id: "find_advocate", name: "Find Legal Advocate", cost: 300, requirement: "file_claim" },
                { id: "gather_evidence", name: "Gather Evidence of Persecution", cost: 100, requirement: "find_advocate", daysNeeded: 30 },
                { id: "asylum_interview", name: "Asylum Interview", cost: 0, requirement: "gather_evidence", skillCheck: "charisma" },
                { id: "wait_decision", name: "Wait for Decision", cost: 0, requirement: "asylum_interview", daysNeeded: 120 },
                { id: "approval", name: "Receive Asylum Status", cost: 0, requirement: "wait_decision", successRate: 0.4 }
            ]
        }
    },

    // Ways to defeat Trump
    endgamePaths: {
        election: {
            id: "election",
            name: "Beat Him at the Ballot",
            icon: "🗳️",
            description: "Run for president and win",
            requirements: { citizenship: true, birthCertificate: true, money: 10000, influence: 100 },
            steps: [
                { id: "announce", name: "Announce Candidacy", cost: 1000 },
                { id: "primary", name: "Win Primary", skillCheck: "charisma", cost: 5000 },
                { id: "campaign", name: "Campaign Trail", daysNeeded: 60, cost: 10000 },
                { id: "debate", name: "Debate Trump", skillCheck: "intelligence" },
                { id: "election_day", name: "Election Day", successFactors: ["influence", "charisma", "money"] }
            ]
        },
        scandal: {
            id: "scandal",
            name: "Expose the Truth",
            icon: "📰",
            description: "Dig up dirt and destroy his reputation",
            requirements: { citizenship: true, money: 5000, influence: 50 },
            steps: [
                { id: "investigate", name: "Investigate Trump's Past", skillCheck: "intelligence", cost: 1000 },
                { id: "find_evidence", name: "Find Incriminating Evidence", skillCheck: "luck", daysNeeded: 30 },
                { id: "verify", name: "Verify with Sources", cost: 2000 },
                { id: "find_media", name: "Find Media Willing to Publish", skillCheck: "charisma" },
                { id: "release", name: "Release the Story", successFactors: ["timing", "evidence_quality"] }
            ]
        },
        infiltration: {
            id: "infiltration",
            name: "The Inside Job",
            icon: "🕵️",
            description: "Get close to him, find his weakness",
            requirements: { citizenship: true, stealth: 5, charisma: 4 },
            steps: [
                { id: "get_job", name: "Get Job in Administration", skillCheck: "charisma", cost: 500 },
                { id: "build_trust", name: "Build Trust with Inner Circle", daysNeeded: 60, skillCheck: "charisma" },
                { id: "find_weakness", name: "Discover His Weakness", skillCheck: "intelligence" },
                { id: "exploit", name: "Exploit the Weakness", choices: ["blackmail", "leak", "sabotage"] }
            ]
        },
        revolution: {
            id: "revolution",
            name: "People's Revolution",
            icon: "✊",
            description: "Organize the masses to rise up",
            requirements: { citizenship: true, influence: 200 },
            steps: [
                { id: "organize", name: "Organize Grassroots Movement", cost: 2000, daysNeeded: 30 },
                { id: "protests", name: "Lead Mass Protests", skillCheck: "charisma" },
                { id: "strike", name: "General Strike", daysNeeded: 14, skillCheck: "influence" },
                { id: "demand", name: "Demand Resignation", successFactors: ["movement_size", "public_support"] }
            ]
        },
        assassination: {
            id: "assassination",
            name: "The Final Solution",
            icon: "🎯",
            description: "Extreme measures for extreme times",
            requirements: { stealth: 6, luck: 5 },
            warning: "This path has serious consequences",
            steps: [
                { id: "plan", name: "Plan the Operation", skillCheck: "intelligence" },
                { id: "acquire", name: "Acquire Resources", cost: 3000, skillCheck: "stealth" },
                { id: "infiltrate", name: "Infiltrate Security", skillCheck: "stealth", riskLevel: 5 },
                { id: "execute", name: "Execute the Plan", skillCheck: "luck", riskLevel: 5 }
            ],
            consequences: {
                success: "Become a martyr or villain depending on perspective",
                failure: "Game over - captured or killed"
            }
        }
    },

    // Random events
    events: {
        iceRaid: {
            id: "ice_raid",
            title: "ICE Raid!",
            icon: "🚨",
            text: "Immigration officers are conducting a raid in the area! What do you do?",
            choices: [
                {
                    text: "Run to a safe house",
                    skill: "stealth",
                    successEffect: { heat: -10 },
                    failEffect: { arrested: true },
                    successMessage: "You remember the address a friend gave you - a safe house in the community. You slip through back alleys and knock the secret pattern on the door. Inside, a kind family hides you in their basement until the raid passes. The immigrant network keeps its own safe.",
                    failMessage: "You try to run but trip over a trash can. The noise draws attention and officers surround you before you can escape. No safe house can help you now."
                },
                {
                    text: "Act natural and blend in",
                    skill: "charisma",
                    successEffect: { heat: -5 },
                    failEffect: { heat: 20 },
                    successMessage: "You casually pull out your phone and pretend to take a call. The officers glance at you and move on, convinced you're just another local.",
                    failMessage: "Your nervous body language catches an officer's attention. They don't arrest you, but now they're watching this area more closely."
                },
                {
                    text: "Show fake documents",
                    requires: "fakeID",
                    successEffect: { heat: -15 },
                    failEffect: { arrested: true },
                    successMessage: "The officer examines your documents and nods. 'Everything looks in order.' They move on to check someone else.",
                    failMessage: "The officer squints at your ID, then pulls out a UV light. 'These are fake.' Before you can react, you're in handcuffs."
                },
                {
                    text: "Bribe an officer",
                    requires: { money: 200 },
                    successEffect: { money: -200, heat: -20 },
                    failEffect: { arrested: true },
                    successMessage: "You discreetly slide $200 to the officer. He pockets it without a word and waves you through. 'Get out of here.'",
                    failMessage: "The officer looks at your money with disgust. 'Are you trying to bribe a federal officer?' You've made things much worse."
                }
            ]
        },
        lastChance: {
            id: "last_chance",
            title: "Surrounded!",
            icon: "🚨",
            text: "The officers close in. Handcuffs glint in the light. This is it - your last chance to escape!",
            choices: [
                {
                    text: "Fight and run!",
                    skill: "strength",
                    successEffect: { heat: 30, health: -15, energy: -30 },
                    failEffect: { arrested: true, health: -25 },
                    successMessage: "Adrenaline surges through you. You shove past an officer and sprint like your life depends on it - because it does. You take a hit but keep running. Somehow, miraculously, you escape into the crowd. You're hurt and exhausted, but free. They'll be looking for you now.",
                    failMessage: "You swing wildly but the officers are trained for this. A baton connects with your ribs. You go down hard, gasping for breath. 'Resisting arrest - that's another charge,' one says coldly."
                },
                {
                    text: "Scream for help!",
                    skill: "charisma",
                    successEffect: { heat: 10, reputation: 10 },
                    failEffect: { arrested: true },
                    successMessage: "You shout for help and something incredible happens - bystanders start filming. 'Leave them alone!' someone yells. A crowd forms. The officers, suddenly aware of dozens of phones recording, back off. 'We'll be watching you,' one mutters. The community saved you today.",
                    failMessage: "You cry out but people look away, afraid to get involved. 'Nobody's coming to help you,' the officer sneers as the cuffs click shut."
                },
                {
                    text: "Fake a medical emergency",
                    skill: "luck",
                    successEffect: { heat: 5 },
                    failEffect: { arrested: true },
                    successMessage: "You clutch your chest and collapse, gasping dramatically. 'My heart! Call 911!' The officers hesitate - a death in custody is paperwork nightmare. When the ambulance arrives, you slip away in the chaos. A risky gamble that paid off.",
                    failMessage: "'Nice try,' the officer laughs. 'I've seen that act a hundred times. You're coming with us.'"
                },
                {
                    text: "Offer everything you have",
                    skill: "luck",
                    cost: 0, // Will take all money
                    successEffect: { moneyPercent: -80, heat: 15 },
                    failEffect: { arrested: true, moneyPercent: -50 },
                    successMessage: "You empty your pockets desperately. 'Please, this is everything I have!' One officer looks around, then quickly pockets the cash. 'Get out of here. I never saw you.' You're broke but free.",
                    failMessage: "The officer takes your money anyway. 'Thanks for the donation to the police fund,' he laughs, pushing you into the van."
                },
                {
                    text: "Dive into a hiding spot",
                    skill: "stealth",
                    successEffect: { heat: 5, health: -10 },
                    failEffect: { arrested: true },
                    successMessage: "You spot a dumpster and don't hesitate - you dive in, pulling trash over yourself. The smell is horrific but you stay silent, barely breathing. You hear footsteps, shouting, then... they move on. You wait an hour before crawling out, covered in filth but free.",
                    failMessage: "You try to squeeze behind some boxes but an officer spots your shoe. 'Found one!' They drag you out roughly."
                },
                {
                    text: "Accept your fate",
                    effect: { arrested: true },
                    outcomeMessage: "You raise your hands slowly. Fighting will only make it worse. 'Smart choice,' the officer says, almost respectfully. The cuffs are cold on your wrists. Your American dream ends here... or does it?"
                }
            ]
        },
        police_stop: {
            id: "police_stop",
            title: "Police Stop",
            icon: "🚔",
            text: "A police officer pulls you aside. 'Hey you! Stop right there. You match a description.'",
            racialProfiling: true, // Only triggers based on origin
            textByOrigin: {
                nigeria: "A police officer pulls you aside. 'Hey you! Stop right there. We got reports of drug activity in this area. Empty your pockets.'",
                haiti: "A police officer pulls you aside. 'You there! Stop. We got a call about suspicious activity. You selling something? Empty your pockets.'",
                mexico: "A police officer pulls you aside. 'Hold it. You look like you might be carrying something. We're doing random searches. Empty your pockets.'",
                guatemala: "A police officer pulls you aside. 'Hey! Stop right there. We got gang activity in this area. Show me your hands. Any tattoos?'",
                syria: "A police officer pulls you aside. 'Sir, I need to see some ID. We got a tip about suspicious activity. Where are you from? What's in that bag?'",
                india: "A police officer pulls you aside. 'Excuse me, can I see your visa? We're checking documentation in this area.'",
                china: "A police officer pulls you aside. 'Hey, stop. We got reports of counterfeit goods being sold around here. What's in your bag?'",
                philippines: "A police officer pulls you aside. 'Ma'am/Sir, can I see your ID? Just a routine check.'"
            },
            choices: [
                {
                    text: "Stay calm and comply",
                    skill: "charisma",
                    successEffect: { heat: 5 },
                    failEffect: { heat: 15, money: -50 },
                    successMessage: "You keep your cool, answer politely, and let them search. Finding nothing, they grudgingly let you go. 'Stay out of trouble.'",
                    failMessage: "Despite your cooperation, the officer 'finds' reason to confiscate $50 from your wallet. 'Civil forfeiture. Get a lawyer if you don't like it.' You can't afford to fight it."
                },
                {
                    text: "Assert your rights",
                    skill: "intelligence",
                    successEffect: { karma: 5, reputation: 5 },
                    failEffect: { heat: 25, health: -10 },
                    successMessage: "'Am I being detained or am I free to go?' The officer hesitates. A passerby starts filming. 'Fine, you're free to go,' the officer mutters, walking away.",
                    failMessage: "'Oh, a lawyer, huh?' The officer roughly pushes you against a wall for a 'thorough search.' You end up bruised and humiliated, but at least not arrested."
                },
                {
                    text: "Run for it",
                    skill: "stealth",
                    successEffect: { heat: 20 },
                    failEffect: { arrested: true, health: -20 },
                    successMessage: "You bolt into a crowded street and disappear into the crowd. Your heart pounds for hours afterward. They didn't get a good look at you, but running from police is never a good look.",
                    failMessage: "You make it half a block before you're tackled to the ground. 'Running makes you look guilty!' Now you're facing resisting arrest on top of everything else."
                },
                {
                    text: "Show your lawyer's card",
                    requires: "lawyerCard",
                    successEffect: { heat: -5 },
                    failEffect: { heat: 10 },
                    successMessage: "You calmly hand over your lawyer's card. 'I'm represented by counsel. If you have questions, contact my attorney.' The officer's demeanor changes. 'Have a nice day.'",
                    failMessage: "The officer glances at the card and smirks. 'Good for you. But I still need to search you.' At least they're more careful now."
                },
                {
                    text: "Record the encounter",
                    requires: "burnerPhone",
                    successEffect: { karma: 3, heat: 5 },
                    failEffect: { heat: 15, health: -5 },
                    successMessage: "You pull out your phone and start recording. 'I'm recording this for my safety.' The officer's aggression immediately drops. 'Just a routine check,' they say, suddenly professional.",
                    failMessage: "The officer snatches your phone. 'That's obstruction!' They 'accidentally' drop it, cracking the screen. At least you still have the video..."
                }
            ]
        },
        helpful_citizen: {
            id: "helpful_citizen",
            title: "A Helping Hand",
            icon: "🤝",
            text: "A kind stranger notices you struggling. They offer help.",
            choices: [
                {
                    text: "Accept their help",
                    effect: { money: 50, energy: 20 },
                    outcomeMessage: "The stranger buys you a meal and slips you $50. 'I was in a tough spot once too,' they say with a warm smile. You feel your spirits lift."
                },
                {
                    text: "Decline politely",
                    effect: {},
                    outcomeMessage: "You thank them but insist you're fine. They nod respectfully and wish you luck. Pride intact, but you wonder if you made the right choice."
                },
                {
                    text: "Ask for work instead",
                    effect: { jobLead: true },
                    outcomeMessage: "The stranger's eyes light up. 'Actually, my cousin needs help at his restaurant. Here's the address.' A potential job lead!"
                }
            ]
        },
        scam: {
            id: "scam",
            title: "Too Good to Be True",
            icon: "⚠️",
            text: "Someone offers you 'guaranteed' citizenship documents for a low price.",
            choices: [
                {
                    text: "Take the deal ($300)",
                    skill: "luck",
                    cost: 300,
                    successEffect: { item: "suspiciousDocuments" },
                    failEffect: { money: -300 },
                    successMessage: "Against all odds, the documents look legitimate. Not perfect, but they might pass a casual inspection. You got lucky.",
                    failMessage: "You hand over $300 and the man disappears into an alley. The 'documents' are obviously fake - printed on regular paper. You've been scammed."
                },
                {
                    text: "Report them to authorities",
                    effect: { heat: -10, reputation: 5 },
                    outcomeMessage: "You anonymously tip off the police about the scammer's location. Word spreads that you helped protect the community from a predator."
                },
                {
                    text: "Walk away",
                    effect: {},
                    outcomeMessage: "You trust your instincts and walk away. The man calls after you with increasingly desperate offers. Definitely a scam."
                }
            ]
        },
        workplace_injury: {
            id: "workplace_injury",
            title: "Workplace Accident",
            icon: "🤕",
            text: "You got injured on the job. No workers comp for undocumented workers.",
            choices: [
                {
                    text: "Visit underground doctor ($100)",
                    cost: 100,
                    effect: { health: 30, money: -100 },
                    outcomeMessage: "The unlicensed doctor patches you up in a back room. 'No questions asked,' she says. It's not pretty, but the wound is clean and bandaged properly."
                },
                {
                    text: "Try to rest it off",
                    effect: { health: -20, energy: -30 },
                    outcomeMessage: "You spend two days in bed, hoping it heals on its own. The pain subsides somewhat, but you're weaker and the injury hasn't fully healed."
                },
                {
                    text: "Keep working through the pain",
                    effect: { health: -40, money: 50 },
                    outcomeMessage: "You grit your teeth and keep working. Your boss notices and gives you a small bonus, but the untreated injury is getting worse. This might leave a permanent mark."
                }
            ]
        },
        deportation_news: {
            id: "deportation_news",
            title: "Deportation in the News",
            icon: "📺",
            text: "News shows a mass deportation. People are scared. ICE activity increases.",
            effect: { globalHeat: 10 },
            choices: [
                {
                    text: "Lay low for a few days",
                    effect: { energy: -20, heat: -15 },
                    outcomeMessage: "You stay indoors, only going out for essentials. The anxiety is exhausting, but after a few days the increased patrols move to another neighborhood."
                },
                {
                    text: "Continue as normal",
                    effect: {},
                    outcomeMessage: "Life must go on. You can't hide forever. You keep your head down and go about your business, hoping luck stays on your side."
                }
            ]
        },
        community_support: {
            id: "community_support",
            title: "Community Gathering",
            icon: "🏘️",
            text: "The local immigrant community is having a support meeting.",
            choices: [
                {
                    text: "Attend and network",
                    effect: { contacts: 1, energy: -10 },
                    outcomeMessage: "You meet Maria, who knows a lawyer that helps immigrants pro bono. She also shares tips about which employers pay fairly. A valuable connection."
                },
                {
                    text: "Volunteer to help others",
                    effect: { reputation: 10, energy: -20 },
                    outcomeMessage: "You spend hours helping newcomers navigate paperwork and translating for those who don't speak English. It's exhausting but people remember your kindness."
                },
                {
                    text: "Skip it",
                    effect: {},
                    outcomeMessage: "You decide to rest instead. Sometimes you have to take care of yourself first."
                }
            ]
        },
        cafe_encounter: {
            id: "cafe_encounter",
            title: "Coffee Shop Conversation",
            icon: "☕",
            text: "You're at a small cafe, minding your business. Someone at the next table strikes up a conversation. They seem friendly, talking about the news, the economy, life in America. The conversation flows easily and they open up about their frustrations with 'the system.' Do you open up too?",
            choices: [
                {
                    text: "Share some conspiracy theories",
                    skill: "luck",
                    // Success = they're a fellow skeptic, Fail = they're an informant/Karen
                    successEffect: { influence: 15, karma: 5, contacts: 1 },
                    failEffect: { heat: 25 },
                    successMessage: "Their eyes light up. 'You believe that too?! Did you know about Pestein's island?' You spend an hour trading theories about the elite, Trump's connections, and the rigged system. They slip you a card - turns out they work with an activist group. 'We could use someone like you.'",
                    failMessage: "Their expression changes. 'That sounds like dangerous talk. Are you even supposed to be here?' They pull out their phone, not-so-subtly taking your photo. 'I'm calling someone.' You leave quickly, but the damage is done. Someone reported you to the local neighborhood watch."
                },
                {
                    text: "Share stories about immigration struggles",
                    skill: "charisma",
                    successEffect: { influence: 10, karma: 10, reputation: 5 },
                    failEffect: { heat: 10 },
                    successMessage: "You share your journey - the hardships, the hope, the daily struggles. Their eyes well up. 'I had no idea... my grandparents were immigrants too. We've forgotten.' They insist on paying for your coffee and promise to volunteer at a local immigrant support center.",
                    failMessage: "They listen politely but their body language changes. 'That's... a lot.' They make an excuse and leave quickly. You notice them talking to the barista and pointing in your direction. Great, another person who sees you as 'other.'"
                },
                {
                    text: "Talk about Trump and politics",
                    skill: "intelligence",
                    successEffect: { influence: 20 },
                    failEffect: { heat: 15, health: -5 },
                    successMessage: "You carefully test the waters with some political observations. They lean in, excited. 'Finally, someone who sees through the BS!' A heated but friendly debate ensues about Trump, the wall, and immigration policy. They're a local journalist. 'Can I interview you sometime? Anonymously, of course.'",
                    failMessage: "'MAGA!' they suddenly shout, pulling back their jacket to reveal a Trump shirt. 'You people are what's wrong with this country!' Other patrons stare. One guy in a red hat stands up menacingly. You need to leave. Now. Someone throws a coffee cup at you as you exit."
                },
                {
                    text: "Keep it casual, don't share much",
                    effect: { energy: 5 },
                    outcomeMessage: "You keep the conversation light - weather, sports, the coffee. They seem slightly disappointed but it's a pleasant chat. Sometimes a simple human connection is enough. You part ways with a friendly nod, your secrets intact."
                },
                {
                    text: "Make an excuse and leave",
                    effect: {},
                    outcomeMessage: "Your instincts tell you something's off. 'Sorry, I have to go,' you say, gathering your things. As you leave, you notice them watching you a bit too intently. Trust your gut. Not everyone who seems friendly is a friend."
                }
            ]
        },
        evicted: {
            id: "evicted",
            title: "Eviction Notice",
            icon: "🚪",
            text: "The landlord and two large men are at your door. 'You're three weeks behind on rent. You have one hour to get your things and leave.' The lock is already being changed. Your deposit is gone. You're homeless now.",
            choices: [
                {
                    text: "Accept your fate",
                    effect: { karma: -5 },
                    outcomeMessage: "You gather what little you can carry - some clothes, your phone, a few keepsakes. Within an hour, you're on the street with nowhere to go. The American Dream has turned into a nightmare. You'll have to find shelter... or sleep rough."
                },
                {
                    text: "Plead for more time",
                    skill: "charisma",
                    successEffect: { karma: 5 },
                    failEffect: { karma: -5 },
                    successMessage: "Your desperation must show on your face. The landlord sighs. 'One more week. That's it. After that, I call the cops.' It's not much, but it's something. You need to find money fast.",
                    failMessage: "'I've heard every excuse in the book,' the landlord says flatly. 'Time's up.' The men start moving your belongings to the curb. There's no negotiating your way out of this."
                },
                {
                    text: "Call a community member for help",
                    requires: "communityCard",
                    successEffect: { karma: 10 },
                    failEffect: { karma: -5 },
                    successMessage: "You call Maria from the community center. Within hours, she's found you a temporary room with a family who's been there. 'We take care of our own,' she says. You move to a shared room - humble, but it's shelter.",
                    failMessage: "No one answers. You try again and again, but sometimes the community is stretched too thin. You're on your own."
                }
            ]
        },
        // NPC Encounter events (dynamically modified based on NPC)
        npc_encounter: {
            id: "npc_encounter",
            title: "A Familiar Face",
            icon: "👤",
            isNPCEvent: true,
            // Text and choices are set dynamically based on NPC
            text: "You notice someone you know nearby.",
            choices: [
                {
                    text: "Go say hello",
                    effect: { npcRelationship: 5 },
                    outcomeMessage: "You have a pleasant conversation."
                },
                {
                    text: "Wave and continue on",
                    effect: { npcRelationship: 1 },
                    outcomeMessage: "They wave back with a smile."
                },
                {
                    text: "Pretend you didn't see them",
                    effect: { npcRelationship: -2 },
                    outcomeMessage: "You hurry past. Hopefully they didn't notice."
                }
            ]
        },
        npc_help_request: {
            id: "npc_help_request",
            title: "A Friend in Need",
            icon: "🆘",
            isNPCEvent: true,
            text: "Someone you know approaches you looking worried.",
            choices: [
                {
                    text: "Help them out ($50)",
                    requires: { money: 50 },
                    effect: { money: -50, npcRelationship: 15, karma: 10 },
                    outcomeMessage: "Your generosity won't be forgotten. They promise to return the favor someday."
                },
                {
                    text: "Offer advice instead",
                    skill: "intelligence",
                    successEffect: { npcRelationship: 10, karma: 5 },
                    failEffect: { npcRelationship: -5 },
                    successMessage: "Your advice proves helpful. They're grateful for your wisdom.",
                    failMessage: "Your advice wasn't what they needed. They walk away disappointed."
                },
                {
                    text: "Sorry, I can't help right now",
                    effect: { npcRelationship: -5, karma: -3 },
                    outcomeMessage: "They nod sadly and walk away. You feel a twinge of guilt."
                }
            ]
        },
        npc_opportunity: {
            id: "npc_opportunity",
            title: "An Opportunity",
            icon: "💡",
            isNPCEvent: true,
            text: "A contact reaches out with an opportunity.",
            choices: [
                {
                    text: "Accept the opportunity",
                    effect: { npcRelationship: 10, money: 100 },
                    outcomeMessage: "The opportunity pays off! Your connection proved valuable."
                },
                {
                    text: "Ask for more details first",
                    skill: "intelligence",
                    successEffect: { npcRelationship: 5, money: 150 },
                    failEffect: { npcRelationship: -3 },
                    successMessage: "Good thing you asked - you negotiate better terms!",
                    failMessage: "Your hesitation costs you. The opportunity goes to someone else."
                },
                {
                    text: "Decline politely",
                    effect: { npcRelationship: -2 },
                    outcomeMessage: "They understand, but seem a bit disappointed."
                }
            ]
        },
        npc_gift: {
            id: "npc_gift",
            title: "A Token of Appreciation",
            icon: "🎁",
            isNPCEvent: true,
            text: "Someone you've helped before wants to thank you.",
            choices: [
                {
                    text: "Accept graciously",
                    effect: { npcRelationship: 5, randomItem: true },
                    outcomeMessage: "You accept the gift with gratitude. It's good to have friends."
                },
                {
                    text: "Decline - they need it more",
                    effect: { npcRelationship: 10, karma: 10 },
                    outcomeMessage: "Your selflessness moves them. 'You're one of the good ones,' they say."
                }
            ]
        },
        npc_romance: {
            id: "npc_romance",
            title: "A Special Moment",
            icon: "💕",
            isNPCEvent: true,
            requiresRelationship: 60,
            text: "There's an undeniable tension in the air...",
            choices: [
                {
                    text: "Express your feelings",
                    skill: "charisma",
                    successEffect: { npcRelationship: 20, startRomance: true },
                    failEffect: { npcRelationship: -10 },
                    successMessage: "They feel the same way. This is the beginning of something special.",
                    failMessage: "They're flattered but... it's complicated. Things are awkward now."
                },
                {
                    text: "Keep it friendly for now",
                    effect: { npcRelationship: 5 },
                    outcomeMessage: "You keep things light. Maybe another time."
                }
            ]
        },
        // Underground/Criminal events
        gang_shakedown: {
            id: "gang_shakedown",
            title: "Gang Shakedown",
            icon: "🔪",
            undergroundEvent: true,
            text: "Three gang members corner you in an alley. 'You've been making money on our turf. Time to pay your dues.' They want 40% of your cash.",
            choices: [
                {
                    text: "Pay them off",
                    effect: { moneyPercent: -40 },
                    outcomeMessage: "You hand over the cash. 'Smart choice,' the leader says. 'Keep working, keep paying. We'll be watching.' At least you're alive."
                },
                {
                    text: "Fight back",
                    skill: "strength",
                    successEffect: { reputation: 10, karma: -5 },
                    failEffect: { health: -40, moneyPercent: -50 },
                    successMessage: "You throw the first punch. It's brutal and quick. When it's over, they're running and you've earned respect. Word spreads - you're not to be messed with.",
                    failMessage: "You swing but they're ready. They beat you badly and take more than they originally asked. 'That's the stupid tax,' one laughs as they leave you bleeding."
                },
                {
                    text: "Offer to work for them instead",
                    skill: "charisma",
                    successEffect: { contacts: 1 },
                    failEffect: { moneyPercent: -40, heat: 10 },
                    successMessage: "'You got balls,' the leader admits. 'We could use someone like you.' They take you to meet their boss. You've just joined a gang - but at least you have protection now.",
                    failMessage: "'We don't need more help. We need money.' They take what they want and mark you as someone who tried to be clever. That's not a good reputation in these circles."
                },
                {
                    text: "Run for it",
                    skill: "stealth",
                    successEffect: { heat: 10 },
                    failEffect: { health: -30, moneyPercent: -60 },
                    successMessage: "You bolt before they can react, weaving through alleys you've memorized. They chase but you lose them in the maze of the underground. You'll have to watch your back from now on.",
                    failMessage: "You make it ten feet before they catch you. The beating is savage. 'Running makes it worse,' they explain between kicks. They take almost everything."
                }
            ]
        },
        drug_deal_gone_wrong: {
            id: "drug_deal_gone_wrong",
            title: "Deal Gone Bad",
            icon: "💊",
            undergroundEvent: true,
            text: "The buyer pulls a gun. 'Change of plans. I'm taking the product AND keeping my money.' You're staring down a barrel.",
            choices: [
                {
                    text: "Give up the goods",
                    effect: { money: -200 },
                    outcomeMessage: "You hand over everything. He takes it and runs. You're out $200 worth of product that wasn't even yours. Your supplier won't be happy."
                },
                {
                    text: "Try to talk him down",
                    skill: "charisma",
                    successEffect: { money: 100 },
                    failEffect: { health: -35, money: -300 },
                    successMessage: "'Think about it,' you say calmly. 'You shoot me, cops come. You let me walk, we both make money. Next time, maybe I give you a better price.' He lowers the gun. 'Fine. But I'm paying half.' Half is better than dead.",
                    failMessage: "He doesn't want to hear it. The gun goes off. The bullet grazes you and in the chaos he takes everything. You limp away, bleeding and broke."
                },
                {
                    text: "Grab the gun",
                    skill: "luck",
                    successEffect: { money: 300, karma: -10 },
                    failEffect: { health: -50, money: -400 },
                    successMessage: "You lunge and somehow get control of the gun. Now HE'S the one scared. You take his money, your product, and leave him tied up. Cold, but effective.",
                    failMessage: "You reach for the gun and miss. The bullet doesn't. You wake up in an alley, robbed of everything, barely alive. This life might kill you."
                }
            ]
        },
        undercover_cop: {
            id: "undercover_cop",
            title: "Undercover!",
            icon: "👮",
            undergroundEvent: true,
            text: "The guy you've been dealing with flashes a badge. 'Police! You're under arrest!' But this is the underground... cops here can be bought.",
            choices: [
                {
                    text: "Bribe him ($500)",
                    requires: { money: 500 },
                    successEffect: { money: -500, heat: -10 },
                    failEffect: { arrested: true },
                    successMessage: "You slowly reach for your wallet. 'I think there's been a misunderstanding, officer.' He pockets the cash. 'Get out of here. I never saw you.' Corruption works both ways.",
                    failMessage: "He slaps the money away. 'I'm not dirty like the others!' Turns out you found the one honest cop in the underground. Bad luck."
                },
                {
                    text: "Run!",
                    skill: "stealth",
                    successEffect: { heat: 25 },
                    failEffect: { arrested: true },
                    successMessage: "You know these tunnels better than any cop. You disappear into the darkness, hear him cursing behind you. Your heat is up, but you're free.",
                    failMessage: "You run but he's fast. Backup appears from nowhere. They were ready for runners. You're going away for a long time."
                },
                {
                    text: "Pretend to surrender, then attack",
                    skill: "strength",
                    successEffect: { heat: 30, karma: -15 },
                    failEffect: { health: -40, arrested: true },
                    successMessage: "You put your hands up, then explode into action. The cop goes down hard. You grab his badge and gun - could be useful - and vanish. You just assaulted a cop. There's no going back now.",
                    failMessage: "He's trained for this. You end up face-down on concrete with a knee in your back. 'Resisting arrest AND assault. You're done.'"
                },
                {
                    text: "Give up peacefully",
                    effect: { arrested: true },
                    outcomeMessage: "You raise your hands slowly. Fighting cops never ends well. Maybe you can make a deal, give up some names. It's not noble, but it's survival."
                }
            ]
        },
        rival_gang_war: {
            id: "rival_gang_war",
            title: "Caught in Crossfire",
            icon: "🔫",
            undergroundEvent: true,
            text: "Gunshots echo through the tunnels. Two gangs are fighting for territory and you're caught in the middle. Bullets ricochet off walls.",
            choices: [
                {
                    text: "Take cover and wait it out",
                    skill: "luck",
                    successEffect: { },
                    failEffect: { health: -25 },
                    successMessage: "You dive behind a dumpster and make yourself small. The firefight rages for minutes that feel like hours. When it's over, you emerge unscathed. Lucky.",
                    failMessage: "A stray bullet finds you. Not fatal, but it hurts like hell. You crawl to safety and patch yourself up. This place is getting too dangerous."
                },
                {
                    text: "Help one side",
                    skill: "strength",
                    successEffect: { money: 200, contacts: 1, karma: -10 },
                    failEffect: { health: -35, heat: 20 },
                    successMessage: "You pick a side and join the fight. When the smoke clears, you're standing with the winners. 'You're alright,' their leader says, pressing cash into your hand. 'You ever need work, find me.'",
                    failMessage: "You pick wrong. The side you helped loses, and the winners saw you fighting against them. Now you have enemies AND a bullet wound. Great choice."
                },
                {
                    text: "Use the chaos to loot",
                    skill: "stealth",
                    successEffect: { money: 350, karma: -15 },
                    failEffect: { health: -20, heat: 15 },
                    successMessage: "While they're distracted killing each other, you grab wallets and goods from the fallen. Cold? Yes. Profitable? Very. You disappear before anyone notices.",
                    failMessage: "Someone sees you robbing the dead. 'Vulture!' They take a shot at you. You escape but with a graze wound and a reputation as a corpse-robber. Not good."
                },
                {
                    text: "Escape through the tunnels",
                    skill: "stealth",
                    successEffect: { energy: -20 },
                    failEffect: { health: -15, money: -100 },
                    successMessage: "You know a back way out. You crawl through filthy tunnels, but emerge far from the violence. It takes everything out of you, but you're safe.",
                    failMessage: "You get turned around in the dark. When you finally find an exit, you've been robbed by tunnel dwellers and grazed by a bullet. This isn't your day."
                }
            ]
        },
        package_bust: {
            id: "package_bust",
            title: "Package Inspection",
            icon: "🚔",
            undergroundEvent: true,
            jobTrigger: "smuggling",
            text: "Cops pull you over. 'What's in the package?' They open it - drugs. Lots of them. 'You're in big trouble... unless you can help us out.'",
            choices: [
                {
                    text: "Pay the bribe ($300)",
                    requires: { money: 300 },
                    effect: { money: -300, heat: 10 },
                    outcomeMessage: "'You didn't know what was in there. I get it.' The cop pockets the cash and lets you go. You were just a pawn - but now you're a pawn who's $300 poorer."
                },
                {
                    text: "Give up your contact's name",
                    effect: { heat: -15, karma: -20, reputation: -10 },
                    outcomeMessage: "You snitch. The cops let you go and raid your contact's place that night. You're safe, but you're a rat now. Word will get around. Sleep with one eye open."
                },
                {
                    text: "Play dumb and hope for mercy",
                    skill: "charisma",
                    successEffect: { heat: 5 },
                    failEffect: { arrested: true },
                    successMessage: "'I swear I didn't know! They just said deliver a package!' Your genuine panic convinces them. 'Get out of here. But we're watching you now.'",
                    failMessage: "'Save it for the judge.' They don't buy your act. You're arrested for drug trafficking. Should've paid the bribe."
                },
                {
                    text: "Run!",
                    skill: "stealth",
                    successEffect: { heat: 30 },
                    failEffect: { arrested: true, health: -15 },
                    successMessage: "You bolt before they can react. The package is evidence now, but you're gone. Your employer won't be happy about the lost product, but at least you're free.",
                    failMessage: "You make it three steps before they tackle you. Now it's drug trafficking AND resisting arrest. You've made everything worse."
                }
            ]
        },
        forgery_traced: {
            id: "forgery_traced",
            title: "Documents Traced",
            icon: "📋",
            undergroundEvent: true,
            jobTrigger: "forgery",
            text: "Someone you made documents for got caught. They're tracing the paperwork back to you. A contact tips you off - feds are coming.",
            choices: [
                {
                    text: "Destroy all evidence",
                    skill: "intelligence",
                    successEffect: { heat: 15 },
                    failEffect: { heat: 30, money: -500 },
                    successMessage: "You burn everything - templates, samples, records. When the feds arrive, there's nothing to find. They know you're dirty, but can't prove it. For now.",
                    failMessage: "You miss something. A partial print, a saved file. The feds find enough to connect you. You bribe your way out but it costs everything you made this month."
                },
                {
                    text: "Skip town temporarily",
                    effect: { money: -200, energy: -40 },
                    outcomeMessage: "You disappear for a week, laying low in another city. When you return, the heat has died down. The feds found another target. Cost you time and money, but you're clear."
                },
                {
                    text: "Get a lawyer preemptively",
                    requires: "lawyerCard",
                    effect: { money: -100 },
                    outcomeMessage: "Your lawyer meets the feds at the door. 'My client has nothing to say.' Without hard evidence, they can't do anything. Having a lawyer really does pay off."
                }
            ]
        },
        chop_shop_raid: {
            id: "chop_shop_raid",
            title: "Shop Gets Raided",
            icon: "🚨",
            undergroundEvent: true,
            jobTrigger: "chop_shop",
            text: "Sirens and flashing lights! The chop shop is being raided. Cops are swarming the front entrance.",
            choices: [
                {
                    text: "Hide in a car trunk",
                    skill: "stealth",
                    successEffect: { },
                    failEffect: { arrested: true },
                    successMessage: "You squeeze into a trunk and hold your breath. Cops search the place but miss you. Hours later, when it's quiet, you slip away. Too close.",
                    failMessage: "A cop pops the trunk. 'Well, what do we have here?' Caught like a rat. Literally."
                },
                {
                    text: "Escape through the back",
                    skill: "luck",
                    successEffect: { heat: 15 },
                    failEffect: { health: -20, arrested: true },
                    successMessage: "There's a back window. You're through it and over the fence before anyone sees. You hear shouting behind you but don't look back.",
                    failMessage: "Cops anticipated runners. One's waiting at the back. You try to fight but he's got backup. You're going downtown."
                },
                {
                    text: "Blend in as a customer",
                    skill: "charisma",
                    successEffect: { heat: 5 },
                    failEffect: { heat: 25 },
                    successMessage: "'I was just here to get my car fixed!' You show them your ID, play confused. They're looking for workers, not customers. They let you walk.",
                    failMessage: "Your hands are covered in grease and you smell like motor oil. 'Nice try.' They don't arrest you but now they have your face on file."
                }
            ]
        },
        gambling_den_robbery: {
            id: "gambling_den_robbery",
            title: "Robbers Hit the Game",
            icon: "🎭",
            undergroundEvent: true,
            jobTrigger: "gambling_den",
            text: "Armed men burst in wearing masks. 'Everyone on the ground! Empty your pockets!' They're robbing the gambling den - including you.",
            choices: [
                {
                    text: "Comply and lose your cut",
                    effect: { money: -150 },
                    outcomeMessage: "You hit the floor and hand over your night's earnings. The robbers clean out the safe and vanish. Everyone's alive, but the house lost big tonight."
                },
                {
                    text: "Signal the hidden security",
                    skill: "luck",
                    successEffect: { money: 100, reputation: 10 },
                    failEffect: { health: -30 },
                    successMessage: "You subtly tap a button under the table. Armed guards emerge from a back room. Gunfight erupts - but the robbers lose. The boss is grateful. 'You saved us. Here's a bonus.'",
                    failMessage: "You reach for the panic button but a robber sees you. The pistol whip is brutal. They take extra from you for being a hero."
                },
                {
                    text: "Use the chaos to grab cash",
                    skill: "stealth",
                    successEffect: { money: 250, karma: -10 },
                    failEffect: { health: -15, reputation: -15 },
                    successMessage: "While everyone's focused on the robbers, you pocket stacks from nearby players. Risky, but in the confusion, no one notices. You come out ahead.",
                    failMessage: "Someone sees you pocketing cash. 'This guy's stealing!' Now the robbers AND the players are angry at you. You get roughed up by both sides."
                }
            ]
        },
        protection_money: {
            id: "protection_money",
            title: "Protection Racket",
            icon: "💰",
            undergroundEvent: true,
            text: "A well-dressed man approaches. 'Nice operation you have here. Would be a shame if something happened to it. For $200 a week, we make sure nothing does.'",
            choices: [
                {
                    text: "Pay for protection ($200)",
                    effect: { money: -200 },
                    outcomeMessage: "You pay. It stings, but now you have the backing of a real organization. Nobody will mess with you... except them, every single week."
                },
                {
                    text: "Refuse and threaten back",
                    skill: "charisma",
                    successEffect: { reputation: 15 },
                    failEffect: { health: -20, money: -400 },
                    successMessage: "'I don't need protection. But you might.' Your cold stare and reputation make him reconsider. 'Alright, tough guy. We'll leave you alone... for now.' You've earned respect.",
                    failMessage: "'Wrong answer.' His boys emerge from the shadows. They beat you and take double. 'That's what refusing costs. Next time, pay on time.'"
                },
                {
                    text: "Offer to work for them instead",
                    skill: "intelligence",
                    successEffect: { contacts: 1 },
                    failEffect: { money: -200, karma: -5 },
                    successMessage: "'I can be more valuable as an asset than a mark.' You explain your skills. He smiles. 'Smart. Very smart. Consider yourself recruited. Protection's on us now.'",
                    failMessage: "'Everyone wants to be a wiseguy.' He's not impressed. You pay anyway, but now he thinks you're a schemer. That's not a good reputation to have."
                }
            ]
        },
        drunk_patriot: {
            id: "drunk_patriot",
            title: "Hostile Encounter",
            icon: "😠",
            nationalitySpecific: true, // Flag to use player's nationality for insults
            text: "A drunk man approaches you aggressively. He yells: '{SLUR}'",
            textByOrigin: {
                mexico: "A drunk man spots you and staggers over. 'Hey! Drug dealer! Rapist! Go back to Mexico, border jumper!'",
                guatemala: "A drunk man blocks your path. 'Another caravan invader! MS-13 gang member! We don't want your kind here!'",
                india: "A drunk man shouts at you. 'H1B job stealer! Go back to your call center! You people are taking all our tech jobs!'",
                china: "A drunk man gets in your face. 'Communist spy! Go back to China! Your country gave us the virus!'",
                nigeria: "A drunk man laughs cruelly. 'Hey Nigerian prince! Want to scam me? Email scammer! Go back to Africa!'",
                syria: "A drunk man's face twists with hatred. 'Terrorist! ISIS! We don't want refugees here! Go back to your warzone!'",
                philippines: "A drunk man leers at you. 'Mail-order bride! Or are you someone's maid? Go back to your islands!'",
                haiti: "A drunk man sneers. 'Go back to your shithole country! You people bring diseases! Boat person!'"
            },
            choices: [
                {
                    text: "Ignore and walk away",
                    effect: { },
                    outcomeMessage: "You keep walking, eyes forward. His slurred insults fade behind you. It stings—those words cut deep—but you've survived worse than drunk idiots. You won't give him the satisfaction."
                },
                {
                    text: "Try to reason with them",
                    skill: "charisma",
                    successEffect: { reputation: 5 },
                    failEffect: { health: -10 },
                    successMessage: "You calmly tell him you're just trying to make a living like everyone else. You came here fleeing hardship, not to cause trouble. Something in your words sobers him slightly. 'I... sorry, man. Bad day.' Bystanders nod approvingly at how you handled it.",
                    failMessage: "Your attempt at dialogue enrages him further. 'Don't talk back to me!' He shoves you hard into a wall before stumbling away. Your shoulder throbs with pain."
                },
                {
                    text: "Stand your ground",
                    skill: "strength",
                    successEffect: { reputation: 10 },
                    failEffect: { health: -20, heat: 15 },
                    successMessage: "You step forward and look him dead in the eyes. 'I'm as American as anyone,' you say firmly. Something in your stance makes him reconsider. He mutters and walks away. Others who witnessed it give you respectful nods.",
                    failMessage: "The confrontation turns physical. You take a few hits before someone calls the cops. You manage to slip away, but you're hurt and now the police are looking for someone matching your description."
                }
            ]
        },
        wallet_found: {
            id: "wallet_found",
            title: "Found Wallet",
            icon: "👛",
            text: "You find a wallet on the ground with $200 inside.",
            choices: [
                {
                    text: "Keep the money",
                    effect: { money: 200, karma: -10 },
                    outcomeMessage: "You pocket the cash and toss the wallet in a trash can. $200 richer, but you can't shake the guilt. Someone out there is having a terrible day because of you."
                },
                {
                    text: "Return it to owner",
                    effect: { reputation: 15, karma: 10, money: 50 },
                    outcomeMessage: "You find the owner's address on their ID and return the wallet. The elderly woman tears up with gratitude and insists you take $50 as a reward. 'There are still good people in this world,' she says."
                },
                {
                    text: "Take money, return wallet",
                    effect: { money: 200, karma: -5 },
                    outcomeMessage: "You take the cash but mail the wallet back with the IDs and cards. A compromise between survival and morality. At least they'll get their documents back."
                }
            ]
        },
        job_opportunity: {
            id: "job_opportunity",
            title: "Job Opportunity",
            icon: "💼",
            text: "Someone heard you're a hard worker. They have a special job.",
            choices: [
                {
                    text: "Accept the job",
                    effect: { money: 150, energy: -30 },
                    outcomeMessage: "The 'special job' turns out to be moving furniture for a rich family. Back-breaking work, but they pay cash - $150 for one day's work. Not bad."
                },
                {
                    text: "Ask for details first",
                    effect: { money: 100, energy: -20 },
                    outcomeMessage: "Smart to ask questions. It's legitimate work - helping at a catering event. Less pay than if you'd jumped in blindly, but fewer risks too. You earn $100."
                },
                {
                    text: "Decline",
                    effect: {},
                    outcomeMessage: "You politely decline. Can't be too careful with 'special jobs' - some turn out to be scams or worse. Better safe than sorry."
                }
            ]
        },
        love_interest: {
            id: "love_interest",
            title: "Chance Encounter",
            icon: "💕",
            text: "You meet someone who seems interested in you. They're a US citizen.",
            choices: [
                {
                    text: "Exchange numbers",
                    skill: "charisma",
                    successEffect: { marriageProgress: 1 },
                    failEffect: {},
                    successMessage: "You chat for a while and there's a real connection. They give you their number with a shy smile. 'Call me sometime.' Your heart flutters with possibility.",
                    failMessage: "You try to make conversation but can't find the right words. They excuse themselves politely. Maybe next time you'll be smoother."
                },
                {
                    text: "Flirt boldly",
                    skill: "luck",
                    successEffect: { marriageProgress: 2 },
                    failEffect: { reputation: -5 },
                    successMessage: "Fortune favors the bold! Your confident approach impresses them. 'I like someone who knows what they want,' they laugh. You exchange numbers AND make plans for dinner.",
                    failMessage: "Your bold approach comes across as too aggressive. They make an excuse to leave, and you overhear them telling their friend about 'that creepy person.' Ouch."
                },
                {
                    text: "Focus on work",
                    effect: {},
                    outcomeMessage: "Romance can wait - you have bigger priorities right now. You smile politely and move on. Survival first, love later."
                }
            ]
        },
        stranger_offer: {
            id: "stranger_offer",
            title: "Suspicious Offer",
            icon: "🕵️",
            text: "A well-dressed stranger approaches you with a 'business opportunity' - delivering packages for quick cash.",
            choices: [
                {
                    text: "Accept the job",
                    skill: "luck",
                    successEffect: { money: 200 },
                    failEffect: { money: -50, heat: 25 },
                    successMessage: "The packages turn out to be legitimate - just knockoff designer goods. Easy money, no questions asked. You pocket $200.",
                    failMessage: "The 'packages' contain drugs. Police pull you over during delivery. You manage to run, but they got a good look at you and you dropped $50 in the escape."
                },
                {
                    text: "Demand more information",
                    effect: { },
                    outcomeMessage: "You press for details. The stranger's smile fades and he walks away muttering. Whatever that was, it wasn't legal. Good call."
                },
                {
                    text: "Refuse and leave",
                    effect: { karma: 5 },
                    outcomeMessage: "You trust your gut and decline. As you walk away, you see police arresting another person who took the job. You made the right choice."
                }
            ]
        },
        landlord_trouble: {
            id: "landlord_trouble",
            title: "Landlord Problems",
            icon: "🏠",
            text: "Your landlord is raising rent by $100 and threatening to report you to ICE if you complain.",
            choices: [
                {
                    text: "Pay the increase",
                    effect: { money: -100 },
                    outcomeMessage: "You can't risk being reported. You pay the extra $100, even though it means eating less this month. The landlord smirks as he takes your money."
                },
                {
                    text: "Negotiate firmly",
                    skill: "charisma",
                    successEffect: { money: -50 },
                    failEffect: { money: -100, heat: 15 },
                    successMessage: "You calmly point out that reporting you would mean losing a tenant who always pays on time. The landlord grudgingly settles for a $50 increase.",
                    failMessage: "The landlord doesn't budge and seems offended you'd push back. You pay the full increase, and he mutters about 'keeping an eye on you.'"
                },
                {
                    text: "Start looking for new housing",
                    effect: { energy: -25, money: -50 },
                    outcomeMessage: "You pay this month but start searching for alternatives. It takes time and energy, but you find a new place. Moving costs $50, but at least you're free of that crook."
                }
            ]
        },
        food_poisoning: {
            id: "food_poisoning",
            title: "Bad Street Food",
            icon: "🤢",
            text: "That cheap taco from the street vendor didn't sit well. You're violently ill.",
            choices: [
                {
                    text: "Buy medicine at pharmacy",
                    effect: { money: -30, health: 20, energy: -10 },
                    outcomeMessage: "You drag yourself to a pharmacy and buy some medicine. It helps, but you're still weak for a couple days. At least the worst is over."
                },
                {
                    text: "Tough it out",
                    effect: { health: -30, energy: -40 },
                    outcomeMessage: "You spend two miserable days unable to keep anything down. No work, no pay, and you feel like death. Should've bought the medicine."
                },
                {
                    text: "Ask a friend for help",
                    skill: "charisma",
                    successEffect: { health: 15, energy: -15 },
                    failEffect: { health: -20, energy: -30 },
                    successMessage: "A friend brings you soup and medicine from their own supply. 'We look out for each other,' they say. You recover faster with their help.",
                    failMessage: "Nobody's available to help. You suffer through it alone, getting worse before you get better."
                }
            ]
        },
        police_stop: {
            id: "police_stop",
            title: "Police Stop",
            icon: "🚔",
            text: "A police officer stops you for 'matching a description.' They ask for ID.",
            choices: [
                {
                    text: "Show your real ID",
                    skill: "luck",
                    successEffect: { heat: 5 },
                    failEffect: { heat: 30 },
                    successMessage: "The officer glances at your foreign ID, grunts, and waves you on. 'You're not who we're looking for.' Close call.",
                    failMessage: "The officer studies your ID closely and makes a call. They let you go, but now your name is in the system. ICE might come knocking."
                },
                {
                    text: "Show fake ID",
                    requires: "fakeID",
                    skill: "luck",
                    successEffect: { heat: -5 },
                    failEffect: { arrested: true },
                    successMessage: "Your fake ID passes inspection. The officer apologizes for the inconvenience and lets you go. Your heart doesn't stop racing for an hour.",
                    failMessage: "The officer's eyes narrow. 'This doesn't look right.' They call for backup. Your gamble didn't pay off."
                },
                {
                    text: "Run",
                    skill: "stealth",
                    successEffect: { heat: 20 },
                    failEffect: { arrested: true, health: -15 },
                    successMessage: "You bolt before the officer can react, ducking through alleys you know by heart. You escape, but now you're definitely on their radar.",
                    failMessage: "You try to run but the officer tackles you hard. The pavement scrapes your face as they cuff you. 'Running just makes it worse, buddy.'"
                }
            ]
        },
        generous_tip: {
            id: "generous_tip",
            title: "Big Tipper",
            icon: "💰",
            text: "A wealthy customer at your job seems impressed with your work and wants to give you a large tip.",
            choices: [
                {
                    text: "Accept gratefully",
                    effect: { money: 100, karma: 5 },
                    outcomeMessage: "You accept the $100 tip with genuine thanks. 'You work harder than anyone I've seen,' the customer says. 'America needs more people like you.' A rare moment of recognition."
                },
                {
                    text: "Share with coworkers",
                    effect: { money: 50, reputation: 15, karma: 10 },
                    outcomeMessage: "You split the tip with your coworkers. They're surprised and grateful. 'Most people would've kept it all,' one says. You've made real friends today."
                },
                {
                    text: "Politely decline",
                    effect: { reputation: 5 },
                    outcomeMessage: "You decline the tip, saying you're just doing your job. The customer insists you're too humble. Your boss notices and seems impressed by your integrity."
                }
            ]
        },
        // Events where burner phone is useful
        community_warning: {
            id: "community_warning",
            title: "ICE Patrol Alert",
            icon: "⚠️",
            text: "Word spreads through the community: ICE is conducting patrols in your area. People are panicking.",
            choices: [
                {
                    text: "Check community alert network (Phone)",
                    requires: "burnerPhone",
                    effect: { heat: -20, energy: -10 },
                    outcomeMessage: "Your burner phone buzzes with real-time updates from the community network. You learn the exact streets to avoid and which safe houses are open. The patrol passes right by your hiding spot without noticing."
                },
                {
                    text: "Try to find information on the street",
                    effect: { heat: 10, energy: -25 },
                    outcomeMessage: "You desperately ask around but rumors are contradictory. You waste hours hiding in the wrong places while the patrol has already moved on. If only you had a phone to get real information..."
                },
                {
                    text: "Stay home and wait it out",
                    effect: { energy: -15 },
                    outcomeMessage: "You hunker down at home, curtains drawn, barely breathing. Hours pass in silence. Eventually you hear through neighbors that the patrol has moved on. You're safe, but shaken."
                }
            ]
        },
        detained_friend: {
            id: "detained_friend",
            title: "Friend Detained",
            icon: "😰",
            text: "Your friend Miguel has been detained by ICE! His family is frantic. They need to contact a lawyer immediately.",
            choices: [
                {
                    text: "Call the immigration lawyer (Phone)",
                    requires: "burnerPhone",
                    effect: { money: -50, reputation: 20, karma: 15 },
                    outcomeMessage: "You use your burner phone to call the pro-bono immigration lawyer the community knows. Within hours, the lawyer is at the detention center. Miguel is released on bond a week later. His family calls you a hero."
                },
                {
                    text: "Run to find a payphone",
                    effect: { energy: -30, money: -10 },
                    outcomeMessage: "You spend an hour finding a working payphone and another hour getting through to a lawyer's office. By the time help arrives, Miguel has already been transferred to a facility hours away. The family is devastated."
                },
                {
                    text: "Nothing I can do",
                    effect: { karma: -10 },
                    outcomeMessage: "You feel helpless without a way to call for help. Days later, you learn Miguel was deported. His children will grow up without their father. You wonder if you could have done more."
                }
            ]
        },
        job_tip_off: {
            id: "job_tip_off",
            title: "Urgent Job Opportunity",
            icon: "💼",
            text: "A high-paying job just opened up but they need someone NOW. The employer is interviewing in an hour.",
            choices: [
                {
                    text: "Call to schedule interview (Phone)",
                    requires: "burnerPhone",
                    effect: { money: 200, reputation: 10 },
                    outcomeMessage: "You call immediately and schedule the first interview slot. You arrive prepared and get hired on the spot. The employer is impressed by your responsiveness. '$200 bonus for starting today,' he says."
                },
                {
                    text: "Rush there in person",
                    skill: "luck",
                    successEffect: { money: 100 },
                    failEffect: { energy: -30 },
                    successMessage: "You sprint across town and arrive just in time. You get the job, but barely. 'You're lucky you made it,' the employer says.",
                    failMessage: "By the time you arrive, soaked in sweat, the position is filled. 'Should've called ahead,' the boss shrugs. The trip was a waste."
                },
                {
                    text: "Let it go, too risky",
                    effect: {},
                    outcomeMessage: "You can't take the risk of rushing across town. The opportunity passes, but there will be others. Maybe."
                }
            ]
        },
        lost_in_city: {
            id: "lost_in_city",
            title: "Lost in Unfamiliar Area",
            icon: "🗺️",
            text: "You're lost in an unfamiliar part of the city. It's getting dark and this neighborhood looks dangerous.",
            choices: [
                {
                    text: "Use GPS on phone",
                    requires: "burnerPhone",
                    effect: { energy: -5 },
                    outcomeMessage: "You pull out your burner phone and quickly find directions home. Twenty minutes later, you're back in familiar territory. Technology: 1, Getting lost: 0."
                },
                {
                    text: "Ask strangers for directions",
                    skill: "charisma",
                    successEffect: { energy: -15 },
                    failEffect: { money: -30, health: -10 },
                    successMessage: "A kind shop owner gives you clear directions and even offers you water for the walk. 'Be careful out there,' she says.",
                    failMessage: "The first person you ask tries to 'help' by leading you to a dead-end alley. You lose $30 and take a punch to the ribs before escaping."
                },
                {
                    text: "Wander until you recognize something",
                    effect: { energy: -40, heat: 5 },
                    outcomeMessage: "You walk for hours in the dark. By the time you find your way home, you're exhausted and a police car has passed you twice, eyeing you suspiciously."
                }
            ]
        },
        // Realistic ICE encounters based on real events
        workplace_raid: {
            id: "workplace_raid",
            title: "Workplace Raid",
            icon: "🚨",
            text: "ICE agents storm into your workplace! People are screaming and running. Officers are blocking the exits.",
            choices: [
                {
                    text: "Alert coworkers on phone",
                    requires: "burnerPhone",
                    effect: { heat: 25, karma: 15 },
                    outcomeMessage: "As chaos erupts, you quickly text the community alert network. Workers at nearby businesses start evacuating before ICE can expand their raid. You're detained for questioning but released after 6 terrifying hours. Your warning saved others."
                },
                {
                    text: "Hide in the storage room",
                    skill: "stealth",
                    successEffect: { heat: 20 },
                    failEffect: { arrested: true },
                    successMessage: "You slip into a cramped storage space and stay absolutely still for two hours. Through the thin walls, you hear coworkers being led away in handcuffs. Eventually, the agents leave. You emerge shaking but free.",
                    failMessage: "An agent finds you hiding behind boxes. 'Nice try,' he says coldly, cuffing you. You're loaded into a van with a dozen others, all looking as terrified as you feel."
                },
                {
                    text: "Blend in with customers",
                    skill: "luck",
                    successEffect: { heat: 15 },
                    failEffect: { arrested: true },
                    successMessage: "You grab a shopping cart and pretend to be a customer. An agent looks at you, and your heart stops, but he moves on. When they finally leave, you walk out the front door on trembling legs.",
                    failMessage: "You try to blend in, but an agent stops you. 'ID please.' When you hesitate, he knows. 'We've got another one!' he calls out."
                }
            ]
        },
        protesters_block_ice: {
            id: "protesters_block_ice",
            title: "Protesters vs ICE",
            icon: "✊",
            text: "Protesters have surrounded an ICE vehicle, blocking them from taking detained immigrants away! The agents are trying to disperse the crowd.",
            choices: [
                {
                    text: "Slip away in the confusion",
                    effect: { heat: -10 },
                    outcomeMessage: "The protesters create chaos and distraction. You quietly slip through the crowd and disappear into a side street. Those brave people gave you a chance—don't waste it."
                },
                {
                    text: "Join the protest",
                    skill: "charisma",
                    successEffect: { reputation: 20, karma: 15 },
                    failEffect: { arrested: true },
                    successMessage: "You join the human chain around the ICE vehicle. 'We will not be silent!' the crowd chants. After three hours, ICE backs down and releases the detainees. Your photo makes the local news—a symbol of resistance.",
                    failMessage: "The protest turns chaotic when police arrive. In the confusion, you're grabbed by an officer and handed directly to ICE. 'Got one trying to escape,' he says."
                },
                {
                    text: "Record everything on phone",
                    requires: "burnerPhone",
                    effect: { reputation: 15, karma: 10 },
                    outcomeMessage: "You record the entire confrontation. The video goes viral, showing ICE agents shoving peaceful protesters. A civil rights organization uses your footage as evidence. You've contributed to something bigger than yourself."
                }
            ]
        },
        ice_checkpoint: {
            id: "ice_checkpoint",
            title: "Surprise Checkpoint",
            icon: "🛑",
            text: "ICE has set up a surprise checkpoint on the main road. Cars are being stopped and checked. You see people being pulled from vehicles.",
            choices: [
                {
                    text: "Check alternate routes (Phone)",
                    requires: "burnerPhone",
                    effect: { energy: -15 },
                    outcomeMessage: "You quickly check community posts and find a side road that bypasses the checkpoint. It adds 30 minutes to your trip, but you arrive home safely. Your phone might be the best investment you ever made."
                },
                {
                    text: "Turn around and walk back",
                    effect: { energy: -25, heat: 5 },
                    outcomeMessage: "You make a sharp U-turn and walk the long way home. An officer watches you turn but doesn't follow. Four hours later, you finally reach home, feet aching but heart still beating."
                },
                {
                    text: "Act confident and walk through",
                    skill: "luck",
                    successEffect: { },
                    failEffect: { arrested: true },
                    successMessage: "You walk with purpose, pretending to talk on an imaginary phone. The agents, focused on vehicles, barely glance at you. You're through before they can think twice.",
                    failMessage: "'Hey, you!' An agent steps in front of you. 'ID check.' Your confident facade crumbles as they find nothing but foreign documents."
                }
            ]
        },
        vigil_for_victim: {
            id: "vigil_for_victim",
            title: "Vigil for Fallen Community Member",
            icon: "🕯️",
            text: "The community gathers for a vigil. A young man was shot during a raid—he was unarmed, just scared. Candles illuminate tearful faces.",
            choices: [
                {
                    text: "Attend and mourn",
                    effect: { energy: -15, reputation: 10, karma: 10 },
                    outcomeMessage: "You stand with the community, candle in hand. His mother speaks: 'He just wanted a better life.' You cry alongside strangers who understand your fear, your hope, your grief. Tomorrow you'll fight on. Tonight, you mourn."
                },
                {
                    text: "Speak to the press",
                    skill: "charisma",
                    successEffect: { reputation: 25, heat: 15 },
                    failEffect: { heat: 30 },
                    successMessage: "Reporters ask for comment. Through tears, you speak of the man's dreams, his kindness, the injustice. Your words are broadcast nationwide. You've put a face on the crisis, but also a target on your back.",
                    failMessage: "Your words come out jumbled through sobs. The reporter moves on. Later, you see yourself on TV looking suspicious instead of sympathetic. You've drawn attention for nothing."
                },
                {
                    text: "Stay home, it's too dangerous",
                    effect: { karma: -5 },
                    outcomeMessage: "You watch the vigil on the news from your small room. Part of you feels guilty, but another part knows survival sometimes means staying invisible. You light a candle alone."
                }
            ]
        },
        safe_house_network: {
            id: "safe_house_network",
            title: "Safe House Invitation",
            icon: "🏠",
            text: "A community organizer approaches you quietly. 'We run a safe house network. If things get bad, would you want to know the locations?'",
            choices: [
                {
                    text: "Yes, share via phone",
                    requires: "burnerPhone",
                    effect: { reputation: 15 },
                    outcomeMessage: "She texts you encrypted addresses of three safe houses around the city. 'Memorize, then delete,' she says. You do. In a crisis, you now have places to run. This network has saved hundreds."
                },
                {
                    text: "Yes, I'll memorize them",
                    skill: "intelligence",
                    successEffect: { reputation: 10 },
                    failEffect: { },
                    successMessage: "She whispers three addresses. You repeat them in your head until they're burned into memory. 'Good,' she nods. 'Welcome to the resistance.'",
                    failMessage: "She tells you the addresses but between nerves and unfamiliar street names, you're not sure you'll remember them correctly when it counts."
                },
                {
                    text: "No, too risky to know",
                    effect: {},
                    outcomeMessage: "You decline. What you don't know, you can't reveal under pressure. She nods understandingly. 'If you change your mind, find me at the community center.' You hope you never need to."
                }
            ]
        },
        neighborhood_watch: {
            id: "neighborhood_watch",
            title: "ICE Spotter",
            icon: "👀",
            text: "You notice unmarked vehicles circling the neighborhood. Men in plain clothes are watching the streets. ICE? FBI? Something's about to happen.",
            choices: [
                {
                    text: "Alert the community network (Phone)",
                    requires: "burnerPhone",
                    effect: { heat: -5, reputation: 20, karma: 15 },
                    outcomeMessage: "You quickly snap photos and text the community alert group with descriptions and license plates. Within minutes, everyone in the neighborhood knows. Families with vulnerable members disappear. When the raid happens an hour later, they find only empty apartments."
                },
                {
                    text: "Go door to door warning people",
                    effect: { energy: -30, reputation: 15, heat: 10 },
                    outcomeMessage: "You run from door to door, breathlessly warning everyone you can. Some listen, some don't believe you. The physical effort is exhausting and you're seen by the watchers, but at least some families get away."
                },
                {
                    text: "Mind your own business",
                    effect: {},
                    outcomeMessage: "You go home and lock the door. An hour later, you hear the commotion—doors being kicked in, children crying, engines roaring. You survived. But the silence of your neighbors' now-empty homes haunts you."
                }
            ]
        },
        // Events based on real ICE stories (2024-2025)
        courthouse_trap: {
            id: "courthouse_trap",
            title: "Court Date Surprise",
            icon: "⚖️",
            text: "You hear about a new ICE tactic: they're getting judges to dismiss immigrants' cases, then arresting them right outside the courthouse. People who showed up to follow the law are being grabbed before they can even leave the building.",
            choices: [
                {
                    text: "Skip your next court appointment",
                    effect: { heat: -10, karma: -5 },
                    outcomeMessage: "You don't show up to court. You're ordered deported in absentia, but at least you're not in handcuffs. It's a terrible choice, but there were no good options. You'll have to live even more carefully now."
                },
                {
                    text: "Go anyway—you have rights",
                    skill: "luck",
                    successEffect: { reputation: 10 },
                    failEffect: { arrested: true },
                    successMessage: "You attend court with your heart pounding. Your case proceeds normally—no dismissal, no waiting agents. This time. But you see others led away in handcuffs, their only crime: following the rules.",
                    failMessage: "The judge dismisses your case. Relief floods you—until you step outside and feel a hand on your shoulder. 'ICE. You're coming with us.' They were waiting all along."
                },
                {
                    text: "Get legal representation first (Phone)",
                    requires: "burnerPhone",
                    effect: { money: -100, heat: -5 },
                    outcomeMessage: "You call an immigration lawyer who arranges to meet you at the courthouse. Their presence and documentation makes ICE think twice. The lawyer files an emergency motion citing the new federal ruling against courthouse arrests. You're safe—for now."
                }
            ]
        },
        fingerprint_appointment: {
            id: "fingerprint_appointment",
            title: "Biometrics Appointment",
            icon: "🖐️",
            text: "You receive a notice: you must appear at the USCIS office for a fingerprinting appointment. It's a routine part of your immigration process, but you've heard stories of people being arrested at these appointments.",
            choices: [
                {
                    text: "Go to the appointment",
                    skill: "luck",
                    successEffect: { reputation: 5 },
                    failEffect: { arrested: true },
                    successMessage: "You go, get fingerprinted, and leave without incident. The clerk even smiles at you. 'Good luck with your case,' she says. A small moment of humanity in a dehumanizing system.",
                    failMessage: "You complete your fingerprints, but as you exit, ICE agents approach. A Colombian family ahead of you—parents and three kids—are being separated right there in the lobby. The children scream. Then they turn to you."
                },
                {
                    text: "Reschedule and prepare",
                    effect: { heat: 5 },
                    outcomeMessage: "You reschedule the appointment, giving you time to prepare. You'll bring a lawyer, notify friends, and have a plan if things go wrong. It delays your case, but might keep you free."
                },
                {
                    text: "Have someone check the location first (Phone)",
                    requires: "burnerPhone",
                    effect: { energy: -10 },
                    outcomeMessage: "You text your community network, and a friend scouts the USCIS office before you arrive. 'All clear today—no ICE vans.' You go in, complete your appointment, and leave safely. Information is power."
                }
            ]
        },
        traffic_stop_nightmare: {
            id: "traffic_stop_nightmare",
            title: "Routine Traffic Stop",
            icon: "🚗",
            text: "A police officer pulls over the car you're in for a broken taillight. The driver is nervous. So are you.",
            choices: [
                {
                    text: "Stay calm and silent",
                    skill: "luck",
                    successEffect: {},
                    failEffect: { heat: 30 },
                    successMessage: "The officer runs the plates, gives the driver a warning, and lets you go. Your silence kept you invisible. Sometimes being unremarkable is a superpower.",
                    failMessage: "The officer asks for everyone's IDs. When you show your foreign documents, his eyes narrow. He calls someone. Twenty minutes later, you're transferred to ICE custody. All over a taillight."
                },
                {
                    text: "Run while they're distracted",
                    skill: "stealth",
                    successEffect: { heat: 25, energy: -30 },
                    failEffect: { arrested: true, health: -20 },
                    successMessage: "While the officer talks to the driver, you quietly slip out and disappear into a nearby alley. Your heart doesn't stop pounding for hours. Running makes you look guilty, but being caught is worse.",
                    failMessage: "You bolt from the car. The officer tackles you before you make it ten feet. 'Why'd you run?' he demands, knee on your back. Now you're not just undocumented—you've committed a crime."
                },
                {
                    text: "Assert your rights",
                    effect: { heat: 15 },
                    outcomeMessage: "You calmly state: 'I don't consent to searches. Am I being detained?' The officer looks annoyed but has no probable cause. He takes his time, makes you sweat, but eventually lets everyone go. Knowing your rights helped."
                }
            ]
        },
        construction_raid: {
            id: "construction_raid",
            title: "Massive Construction Site Raid",
            icon: "🏗️",
            text: "ICE descends on a major construction site in force. Hundreds of agents, helicopters overhead. This is the largest raid you've heard of. Workers are fleeing in all directions.",
            choices: [
                {
                    text: "Blend in with management",
                    skill: "charisma",
                    successEffect: { heat: -5 },
                    failEffect: { arrested: true },
                    successMessage: "You grab a clipboard and a hard hat with 'SUPERVISOR' written on it. You walk purposefully, barking orders at no one. An agent glances at you and moves on. Acting like you belong saved your life.",
                    failMessage: "You try to look official, but an agent notices your hands—calloused from real work, not paper-pushing. 'Nice try,' he says, checking your ID. Your performance wasn't convincing enough."
                },
                {
                    text: "Hide in the unfinished building",
                    skill: "stealth",
                    successEffect: { energy: -40, health: -10 },
                    failEffect: { arrested: true },
                    successMessage: "You climb into an unfinished elevator shaft and stay silent for six hours. When you finally emerge, the site is empty—except for scattered hard hats and abandoned lunch boxes. You made it."
                },
                {
                    text: "Follow the escape plan (Phone)",
                    requires: "burnerPhone",
                    effect: { heat: 5, energy: -20 },
                    outcomeMessage: "Your community group had planned for this. A text message tells you which gate is unwatched, and a car is waiting two blocks away. You and three coworkers escape together. Preparation saved you."
                }
            ]
        },
        ice_checkin_trap: {
            id: "ice_checkin_trap",
            title: "Routine Check-In",
            icon: "📋",
            text: "It's time for your regular ICE check-in. You've been doing these for years without problems. But the news says they're now arresting people at check-ins—even those with no criminal records.",
            choices: [
                {
                    text: "Go as required",
                    skill: "luck",
                    successEffect: { heat: -5 },
                    failEffect: { arrested: true },
                    successMessage: "You sign in, wait nervously, sign out. The officer barely looks at you. 'See you next month.' You walk out barely believing your luck. But how long can this last?",
                    failMessage: "This time is different. 'Please wait here,' the officer says, not meeting your eyes. Two agents appear. 'There's been a change in your case.' Years of following the rules meant nothing. They arrest you anyway."
                },
                {
                    text: "Skip it and lay low",
                    effect: { heat: 20 },
                    outcomeMessage: "You don't show up. You know there will be consequences—a warrant, maybe. But being arrested at a check-in feels like walking into a trap. You'll figure out next steps later."
                },
                {
                    text: "Bring a lawyer and witnesses",
                    effect: { money: -200 },
                    outcomeMessage: "You hire a lawyer to accompany you. She brings a local reporter. When ICE sees the camera and the legal representation, they process your check-in quickly and professionally. It cost money, but witnesses make a difference."
                }
            ]
        },
        separated_family: {
            id: "separated_family",
            title: "Family Torn Apart",
            icon: "💔",
            text: "You witness a family being separated at a government office. Parents in handcuffs, three children—ages 5, 11, and 15—screaming as strangers take them away to a federal shelter. It could have been you.",
            choices: [
                {
                    text: "Record everything (Phone)",
                    requires: "burnerPhone",
                    effect: { reputation: 15, karma: 10, heat: 5 },
                    outcomeMessage: "You capture the children's screams, the parents' desperate pleas, the cold efficiency of the agents. The video gets hundreds of thousands of views. It won't bring that family back together, but the world sees the truth."
                },
                {
                    text: "Try to help the children",
                    skill: "charisma",
                    successEffect: { karma: 15, reputation: 10 },
                    failEffect: { heat: 20 },
                    successMessage: "You approach and speak calmly in their language, getting the oldest child's aunt's phone number. Later, you connect them with an advocacy group. The family is still separated, but at least they're not alone.",
                    failMessage: "An agent pushes you back. 'This doesn't concern you.' Your attempt to help only draws attention to yourself. Now they're looking at you too."
                },
                {
                    text: "Leave before you're noticed",
                    effect: { karma: -5 },
                    outcomeMessage: "You slip out a side door, heart pounding. Those children's faces will haunt you. But you're no good to anyone if you're detained too. Survival sometimes means walking away."
                }
            ]
        },
        // Asylum Process Events
        uscis_mail: {
            id: "uscis_mail",
            title: "Official Mail",
            icon: "📬",
            text: "An official envelope from USCIS arrives. Your hands tremble as you open it. It's a request for additional evidence for your asylum case. Deadline: 30 days.",
            choices: [
                {
                    text: "Gather evidence immediately",
                    effect: { money: -50, energy: -25, citizenshipBonus: 10 },
                    outcomeMessage: "You spend the next week collecting documents, affidavits from witnesses back home, medical records of persecution injuries, news articles about conditions in your country. It's exhausting and expensive, but you mail everything with two weeks to spare."
                },
                {
                    text: "Ask lawyer for help (Phone)",
                    requires: "burnerPhone",
                    effect: { money: -150, citizenshipBonus: 15 },
                    outcomeMessage: "Your lawyer helps you understand exactly what USCIS wants. She knows the right format, the right language, the exact evidence that strengthens cases. The response you send is professional and compelling."
                },
                {
                    text: "Ignore it—too risky to respond",
                    effect: { citizenshipPenalty: 30, heat: 10 },
                    outcomeMessage: "You're afraid responding will draw more attention. But ignoring USCIS is never a good idea. Your case is now considered abandoned. You'll have to start over—if you get the chance."
                }
            ]
        },
        asylum_interview_notice: {
            id: "asylum_interview_notice",
            title: "Interview Scheduled",
            icon: "📅",
            text: "After months of waiting, your asylum interview is finally scheduled. This is it—the moment that could determine your entire future. The date is three weeks away.",
            choices: [
                {
                    text: "Prepare intensely",
                    effect: { energy: -40, citizenshipBonus: 20 },
                    outcomeMessage: "You practice your story every day, memorizing dates, names, details. You research common questions. You prepare documents in perfect order. By interview day, you know your case inside out."
                },
                {
                    text: "Hire interview coach",
                    effect: { money: -200, citizenshipBonus: 25 },
                    outcomeMessage: "A former asylum officer coaches you on what interviewers look for, how to present evidence, how to handle tough questions. 'Be honest, be consistent, be detailed,' she advises. The investment feels worth it."
                },
                {
                    text: "Wing it—your story is true",
                    skill: "charisma",
                    successEffect: { citizenshipBonus: 10 },
                    failEffect: { citizenshipPenalty: 20 },
                    successMessage: "Your genuine emotion and consistent story impress the officer. 'Thank you for your courage in sharing this,' she says. Sometimes truth speaks for itself.",
                    failMessage: "Under pressure, you mix up dates. You forget key details. The officer's expression grows skeptical. 'These inconsistencies concern me,' she notes. Your genuine story sounded made up because you didn't prepare."
                }
            ]
        },
        asylum_office_call: {
            id: "asylum_office_call",
            title: "Call from Immigration Office",
            icon: "📞",
            text: "Your phone rings—it's the asylum office. They need you to come in tomorrow for 'additional processing.' No explanation given. Do you go?",
            choices: [
                {
                    text: "Go as requested",
                    skill: "luck",
                    successEffect: { citizenshipBonus: 15 },
                    failEffect: { arrested: true },
                    successMessage: "It's just paperwork—a signature they forgot, a form that needed updating. The officer apologizes for the vague call. 'Didn't mean to scare you.' You leave with your case progressing.",
                    failMessage: "It wasn't routine processing. ICE agents are waiting. The call was a trap—they're arresting people who've been complying with the system. Your reward for following rules is handcuffs."
                },
                {
                    text: "Call back to verify (Phone)",
                    requires: "burnerPhone",
                    effect: { energy: -10 },
                    outcomeMessage: "You call the official USCIS number and verify the appointment is legitimate. You also learn what it's about—just a signature for a form. You go, sign, and leave in five minutes. Verification saved you anxiety and possibly worse."
                },
                {
                    text: "Send a lawyer instead",
                    effect: { money: -150 },
                    outcomeMessage: "Your lawyer goes in your place, with power of attorney. She reports back: it was legitimate, just paperwork. But she noticed ICE in the building that day, arresting others. Your caution was warranted."
                }
            ]
        },
        evidence_gathering: {
            id: "evidence_gathering",
            title: "Evidence Hunt",
            icon: "🔍",
            text: "Your asylum case needs documentation proving persecution in your home country. You need witness statements, news articles, medical records—anything that proves your story.",
            choices: [
                {
                    text: "Contact people back home (Phone)",
                    requires: "burnerPhone",
                    effect: { money: -30, citizenshipBonus: 15, energy: -20 },
                    outcomeMessage: "Using your burner phone, you carefully contact old friends and family. Some are too scared to help—the people who hurt you are still there. But others bravely send sworn statements and photos. You have evidence."
                },
                {
                    text: "Research online for documentation",
                    effect: { energy: -30, citizenshipBonus: 10 },
                    outcomeMessage: "You spend hours finding news articles, human rights reports, State Department advisories about your home country. You print everything, highlight relevant sections. It's not as personal as witness statements, but it's something."
                },
                {
                    text: "Visit immigrant community center",
                    effect: { energy: -15, reputation: 10, citizenshipBonus: 12 },
                    outcomeMessage: "At the community center, you meet others from your country who've been through this. They share resources: template affidavit forms, lists of experts who testify about conditions, contacts at human rights organizations. You're not alone in this fight."
                }
            ]
        },
        // Heat Reduction Events
        lay_low: {
            id: "lay_low",
            title: "Time to Disappear",
            icon: "🏠",
            text: "With ICE activity increasing, you decide it might be time to lay low for a while. Keep your head down. Avoid patterns.",
            choices: [
                {
                    text: "Stay home for a week",
                    effect: { heat: -25, energy: -40, money: -100 },
                    outcomeMessage: "You call in sick to work, cancel all plans, barely leave your apartment. You survive on delivered groceries. It's lonely and expensive, but after a week, you feel the pressure lifting. The heat dies down."
                },
                {
                    text: "Change your routine",
                    effect: { heat: -15, energy: -20 },
                    outcomeMessage: "You take different routes, leave at different times, shop at different stores. No patterns for anyone to track. It's exhausting, constantly thinking about who might be watching. But it works."
                },
                {
                    text: "Move to a new neighborhood",
                    effect: { heat: -35, money: -300 },
                    outcomeMessage: "You pack up everything and move across the city. New address, new neighbors, new patterns. It costs you savings and stability, but in your new neighborhood, nobody knows your face."
                }
            ]
        },
        community_protection: {
            id: "community_protection",
            title: "Community Shield",
            icon: "🛡️",
            text: "A local church offers sanctuary to undocumented immigrants. ICE has traditionally avoided entering houses of worship. It might be a chance to lower your profile.",
            choices: [
                {
                    text: "Take sanctuary",
                    effect: { heat: -30, energy: -25 },
                    outcomeMessage: "You spend two weeks living in the church basement. It's cramped, you can't leave, but you're safe. Church members bring food and news. When the ICE sweep passes, you emerge with a much lower profile."
                },
                {
                    text: "Volunteer but don't stay",
                    effect: { heat: -10, reputation: 20, karma: 15 },
                    outcomeMessage: "You help at the church, supporting others in sanctuary. Your visible community role actually makes you harder to target—local news covers the 'immigrant support network.' Being public, paradoxically, makes you safer."
                },
                {
                    text: "It's too risky to be associated",
                    effect: {},
                    outcomeMessage: "You worry that being seen at a known sanctuary location will put a target on your back. You stay away. Maybe you're being paranoid. Or maybe you're being smart."
                }
            ]
        },
        know_your_rights: {
            id: "know_your_rights",
            title: "Know Your Rights Workshop",
            icon: "📚",
            text: "A community organization is hosting a 'Know Your Rights' workshop. They teach immigrants how to interact with ICE, what to say, what not to say.",
            choices: [
                {
                    text: "Attend and learn",
                    effect: { heat: -10, reputation: 10 },
                    outcomeMessage: "You learn crucial information: you don't have to open your door without a warrant signed by a judge. You can remain silent. You can refuse to sign anything. Knowledge is protection."
                },
                {
                    text: "Attend and volunteer to help",
                    effect: { heat: -5, reputation: 20, karma: 15 },
                    outcomeMessage: "You not only attend but help translate and explain concepts to newcomers. The organizers thank you. 'We need more people like you,' they say. You leave feeling empowered instead of afraid."
                },
                {
                    text: "Too scared to attend",
                    effect: { heat: 5 },
                    outcomeMessage: "What if ICE is watching the workshop? What if they're taking photos of attendees? You stay home, scrolling anxiously through news. Your fear keeps you isolated and uninformed."
                }
            ]
        },
        new_identity_papers: {
            id: "new_identity_papers",
            title: "A New Start",
            icon: "🪪",
            text: "Someone offers to get you new identity papers—different name, different history. It's expensive and risky, but it would mean starting over completely.",
            choices: [
                {
                    text: "Get the new identity",
                    effect: { money: -500, heat: -40 },
                    outcomeMessage: "You pay a steep price for a new identity. Social security number, driver's license, even a birth certificate. You're a different person now. The old you—with all their heat—effectively no longer exists."
                },
                {
                    text: "Just get a new address on file",
                    effect: { money: -100, heat: -20 },
                    outcomeMessage: "You don't want a fake identity, but a PO box in a different county helps you disappear a bit. Mail goes somewhere they won't find you. It's a small layer of protection."
                },
                {
                    text: "That's too illegal for me",
                    effect: { karma: 5 },
                    outcomeMessage: "You decline. Using fake documents could mean prison time if caught—not just deportation. You'll find another way to survive, one that doesn't make you a criminal."
                }
            ]
        },
        lawyer_consultation: {
            id: "lawyer_consultation",
            title: "Legal Help",
            icon: "⚖️",
            text: "A pro bono immigration lawyer has an opening. A legal consultation could help you understand your options and potentially reduce your risk.",
            choices: [
                {
                    text: "Full consultation and case review",
                    effect: { money: -100, heat: -15, citizenshipBonus: 10 },
                    outcomeMessage: "The lawyer reviews your entire case, finds options you didn't know existed. She files a motion that puts your deportation on hold. 'You have more rights than you think,' she says."
                },
                {
                    text: "Just ask about my current risk",
                    effect: { heat: -10 },
                    outcomeMessage: "The lawyer explains your current legal status and risks clearly. She gives you specific advice on what to do if ICE comes. You leave feeling more prepared, less afraid."
                },
                {
                    text: "I can't afford any legal help",
                    effect: {},
                    outcomeMessage: "You can't afford even the reduced fee. The lawyer gives you a card anyway. 'If ICE ever detains you, call me immediately. I'll help pro bono.' It's something."
                }
            ]
        },
        // Nationality-specific events
        job_interview_prejudice: {
            id: "job_interview_prejudice",
            title: "Job Interview",
            icon: "💼",
            nationalitySpecific: true,
            text: "You have a job interview, but the interviewer seems uncomfortable.",
            textByOrigin: {
                mexico: "The interviewer looks at your resume, then at you. 'So... do you have papers? We can't hire illegals.' He hasn't even asked about your qualifications.",
                guatemala: "The interviewer squints. 'Guatemala, huh? You're not in a gang, are you? We had trouble with some Central Americans before.'",
                india: "The interviewer sighs. 'Another H1B applicant? Look, we're trying to hire Americans first. Plus your accent... customers might complain.'",
                china: "The interviewer leans back. 'You're from China? We have to be careful these days. Security concerns, you understand. Can't have spies.'",
                nigeria: "The interviewer chuckles. 'Nigeria! Like those prince emails, right?' He's not taking your application seriously at all.",
                syria: "The interviewer's smile fades when he sees your origin. 'Syria? That's... look, some of our customers might not feel safe. You understand.'",
                philippines: "The interviewer glances at your resume. 'Philippines? We're not really hiring for nursing or domestic work right now.' He hasn't even noticed you applied for a different position.",
                haiti: "The interviewer wrinkles his nose. 'Haiti? Isn't that place full of problems? We need reliable workers here.'"
            },
            choices: [
                {
                    text: "Stay professional and prove them wrong",
                    skill: "charisma",
                    successEffect: { money: 150, reputation: 10 },
                    failEffect: { energy: -20 },
                    successMessage: "You ignore the prejudice and calmly demonstrate your skills and experience. By the end, the interviewer looks embarrassed. 'I... you're actually perfect for this. When can you start?' You got the job despite their bias.",
                    failMessage: "You try to stay professional, but the interviewer has already made up their mind. 'We'll call you,' they say, but you know they won't. Another door closed because of where you're from."
                },
                {
                    text: "Call out their prejudice",
                    effect: { reputation: 15, karma: 10 },
                    outcomeMessage: "You calmly but firmly point out their stereotyping. 'I'm a qualified professional, not a stereotype.' The interviewer sputters. You don't get the job, but you leave with your dignity. Word spreads that you stood up for yourself."
                },
                {
                    text: "Just leave",
                    effect: { energy: -10 },
                    outcomeMessage: "You politely excuse yourself and leave. Life's too short to beg for approval from bigots. There will be other opportunities with better people."
                }
            ]
        },
        community_solidarity: {
            id: "community_solidarity",
            title: "Community Support",
            icon: "🤝",
            nationalitySpecific: true,
            text: "You find others from your homeland.",
            textByOrigin: {
                mexico: "You find a Mexican restaurant where everyone speaks Spanish and nobody asks questions. The owner treats you like family. 'Aquí estás seguro,' he says. You're safe here.",
                guatemala: "You meet Guatemalans who made the same journey you did. They share stories of crossing borders, of hope and loss. You're not alone.",
                india: "You find the local Indian community center. Aunties feed you home-cooked food and uncles offer job connections. 'Beta, we take care of our own.'",
                china: "In Chinatown, you find people who understand. They speak your dialect, share news from home, and know which employers don't ask too many questions.",
                nigeria: "You find other Nigerians at a community gathering. The music, the food, the laughter—it feels like home. 'Naija no dey carry last!' they cheer.",
                syria: "At the mosque, you meet Syrian families who fled the same war. You share memories of home, of what was lost. Together, you're rebuilding hope.",
                philippines: "You find a Filipino community event. Karaoke, adobo, and people who call you 'kabayan.' 'We Filipinos stick together,' someone says, handing you a plate of food.",
                haiti: "You meet Haitians at a community center. Creole fills the air, and for a moment, you forget you're thousands of miles from home. 'Nou se youn,' they say. We are one."
            },
            choices: [
                {
                    text: "Stay and connect",
                    effect: { energy: 20, health: 10, reputation: 15 },
                    outcomeMessage: "You spend hours with your community. They share job tips, safe places to stay, and warnings about ICE activity. More importantly, they remind you who you are and where you come from. You leave feeling stronger."
                },
                {
                    text: "Ask for help finding work",
                    effect: { reputation: 10, money: 50 },
                    outcomeMessage: "Your community comes through. Someone knows someone who needs a worker—no questions asked, fair pay. They even front you some cash until your first paycheck. This is how you survive."
                },
                {
                    text: "Offer to help others",
                    effect: { energy: -15, reputation: 20, karma: 15 },
                    outcomeMessage: "You spend the day helping newcomers navigate this strange country. You translate, explain customs, share hard-won knowledge. It feels good to give back. You've been them. Now you can help."
                }
            ]
        },
        media_stereotype: {
            id: "media_stereotype",
            title: "In The News",
            icon: "📺",
            nationalitySpecific: true,
            text: "You see your nationality in the news, and it's not good.",
            textByOrigin: {
                mexico: "The TV shows Trump ranting: 'They're bringing drugs, they're bringing crime, they're rapists.' He's talking about people like you. The person next to you at the bar gives you a look.",
                guatemala: "Breaking news shows footage of 'the caravan'—people walking toward a better life, treated like an invasion force. 'Animals,' the commentator calls them. Your people.",
                india: "A news segment claims 'Indians are stealing American jobs through H1B fraud.' The graphic shows a stereotypical IT worker. People in the room glance at you.",
                china: "The news blares about 'Chinese spies in America' and 'the China virus.' Someone mutters, 'Can't trust any of them.' They're looking in your direction.",
                nigeria: "A story about 'Nigerian scam rings' plays on the TV. The anchor makes a joke about princes. Everyone laughs except you.",
                syria: "Another segment about 'Syrian refugees and terrorism risks.' They show ISIS footage, then refugee families, as if they're the same. Your stomach turns.",
                philippines: "The news runs a story about 'mail-order brides' and 'exploitation.' They're sensationalizing your people's struggles for ratings.",
                haiti: "Trump's 'shithole countries' comment replays on screen. The bar laughs. Someone says, 'He's not wrong.' They don't know you're from there."
            },
            choices: [
                {
                    text: "Speak up and educate",
                    skill: "charisma",
                    successEffect: { reputation: 15, karma: 10 },
                    failEffect: { heat: 10, health: -10 },
                    successMessage: "You calmly share your story—why you left, what you've survived, who your people really are. By the end, even the skeptics are nodding. 'I never thought about it that way,' someone admits. You changed minds today.",
                    failMessage: "Your attempt to explain backfires. 'Spoken like a real [slur],' someone sneers. The room turns hostile. You leave quickly, but not before someone snaps your photo."
                },
                {
                    text: "Stay silent and leave",
                    effect: { energy: -15 },
                    outcomeMessage: "You can't fight every battle. You quietly finish your drink and leave. The hateful words follow you home, echoing in your mind. This is the invisible weight you carry every day."
                },
                {
                    text: "Find others who understand (Phone)",
                    requires: "burnerPhone",
                    effect: { energy: 10, reputation: 5 },
                    outcomeMessage: "You text your community group. Within minutes, supportive messages flood in. Others saw the same broadcast. 'Don't let them define us,' someone writes. You're not alone in this fight against stereotypes."
                }
            ]
        },
        unexpected_ally: {
            id: "unexpected_ally",
            title: "Unexpected Kindness",
            icon: "💝",
            nationalitySpecific: true,
            text: "Someone surprises you with kindness.",
            textByOrigin: {
                mexico: "An elderly white woman stops you on the street. 'I heard what that man said to you. I'm sorry. My best friend is from Mexico. Not everyone here is like that.' She squeezes your hand.",
                guatemala: "A stranger at the bus stop notices your accent. 'Guatemala? My daughter-in-law is from there. Beautiful country, wonderful people. Don't let anyone tell you different.'",
                india: "Your neighbor knocks on your door with a plate of cookies. 'I noticed you're from India. My grandson's best friend is Indian. Welcome to the neighborhood, truly.'",
                china: "After a customer yells at you about 'the virus,' another steps forward. 'That was racist and wrong. I'm sorry you deal with that. You belong here as much as anyone.'",
                nigeria: "A coworker pulls you aside. 'I heard what they said. That prince joke stuff—it's ignorant. I've worked with you for weeks. You're one of the hardest workers here.'",
                syria: "A veteran approaches you. 'I served in Syria. I know what your people have been through. You're not terrorists—you're survivors. Welcome to America, brother.'",
                philippines: "An elderly patient at your workplace holds your hand. 'Filipino nurses saved my life. Your people are heroes. Don't let anyone make you feel less than.'",
                haiti: "After someone makes a cruel joke about Haiti, a stranger defends you. 'I've been to Haiti. The people there have more dignity than you'll ever have.' They walk out with you."
            },
            choices: [
                {
                    text: "Thank them sincerely",
                    effect: { health: 15, energy: 15, karma: 5 },
                    outcomeMessage: "Tears well up as you thank them. In a world that often feels hostile, this small act of humanity means everything. You're reminded that not everyone here hates you. Some see you as human."
                },
                {
                    text: "Share your story with them",
                    effect: { energy: -10, reputation: 10, karma: 10 },
                    outcomeMessage: "You open up about your journey—why you left, what you hope for. They listen intently. 'I had no idea,' they say. 'Thank you for trusting me with that.' You've made a real connection."
                },
                {
                    text: "Pay it forward",
                    effect: { energy: -10, karma: 15, reputation: 10 },
                    outcomeMessage: "Their kindness inspires you. Later that day, you help another immigrant who looks lost and scared—just like you once were. The cycle of kindness continues."
                }
            ]
        }
    },

    // Fake news headlines
    fakeNews: [
        "BREAKING: Trump claims immigrants are 'stealing American sunshine'",
        "Study shows immigrants responsible for 110% of crime (margin of error: 115%)",
        "Trump: 'I have the best words, the biggest walls, tremendous deportations'",
        "EXCLUSIVE: Immigrants secretly replacing American flags with taco stands",
        "Trump signs executive order making English the only legal emotion",
        "Scientists confirm: Border wall will also block bad weather from Mexico",
        "Trump claims he invented the concept of legal immigration",
        "Breaking: Trump confuses immigrant with his own reflection, demands deportation",
        "New policy: Immigrants must prove they don't know any Spanish to stay",
        "Trump: 'Nobody knows more about being American than me, a very stable genius'",
        "Report: 9 out of 10 problems blamed on immigrants, remaining 1 blamed on their food",
        "Trump proposes citizenship test requiring applicants to pronounce 'Massachusetts'",
        "ALERT: Immigrant caravan spotted carrying dangerous weapons (aka: job applications)",
        "Trump claims he would have caught all immigrants if he wasn't so busy being perfect",
        "New study: Immigrants working jobs Americans refuse to do are 'stealing' those jobs",
        "Trump: 'The wall just got 10 feet higher and more imaginary'",
        "Breaking: Trump unsure if Ellis Island was always 'infested with immigrants'",
        "Economy crashes, Trump blames immigrant who worked at local Taco Bell",
        "Trump announces 'Immigrant Hunter' reality TV show, says ratings will be 'huge'",
        "BREAKING: More names from Dr. Pestein files to be released, Trump not concerned",
        "Trump on Pestein: 'I've never met him. Well, maybe once. Or 26 times. Who's counting?'",
        "Leaked memo: Trump asked DOJ to 'lose' certain Pestein evidence",
        "Billionaire found dead in cell, Trump tweets 'Very suspicious!' while playing golf",
        "New Pestein documents reveal names of powerful visitors, Trump says 'witch hunt'",
        "ECONOMY: Avocado prices rise, Trump blames immigrants and demands wall around grocery stores",
        "Trump proposes new policy: Immigrants must compete on reality TV for citizenship",
        "Study: Late-stage capitalism working exactly as intended, billionaires pleased",
        "Trump claims he's 'the best president for immigrants' while signing deportation orders",
        "Breaking: Trump discovers his own grandfather was an immigrant, calls it 'fake news'",
        "New conspiracy: Birds aren't real, and they're helping immigrants cross the border",
        "Trump: 'I would release my tax returns but they're being audited by immigrants'",
        "EXCLUSIVE: Trump's border wall now 100% imaginary, costs still somehow rising"
    ],

    // Conspiracy theories
    // Social media feed - replaces conspiracy corner
    socialMedia: {
        // Different types of posts
        trumpTweets: [
            { user: "@RealDonaldTrump", verified: true, text: "The FAKE NEWS media won't tell you about the BILLIONS of illegals pouring across our border! SAD!", likes: "847K", retweets: "203K" },
            { user: "@RealDonaldTrump", verified: true, text: "I will build a WALL and it will be BEAUTIFUL. Mexico will pay for it. Trust me!", likes: "1.2M", retweets: "456K" },
            { user: "@RealDonaldTrump", verified: true, text: "Just had a PERFECT phone call with Pestein. Great guy! Never met him though. Fake news!", likes: "234K", retweets: "89K" },
            { user: "@RealDonaldTrump", verified: true, text: "WITCH HUNT! They're coming after me because I'm WINNING. The immigrants love me!", likes: "567K", retweets: "178K" },
            { user: "@RealDonaldTrump", verified: true, text: "My IQ is one of the highest. Immigrants are bringing drugs, crime... some, I assume, are good people.", likes: "432K", retweets: "234K" },
            { user: "@RealDonaldTrump", verified: true, text: "DEPORT THEM ALL! Except the ones at my golf courses. They're tremendous workers. Legal? Don't ask.", likes: "678K", retweets: "145K" }
        ],
        news: [
            { user: "@FoxNotNews", verified: true, text: "BREAKING: Caravan of 50 million immigrants spotted heading toward border. Sources say they have SPACE LASERS.", likes: "45K", retweets: "23K" },
            { user: "@CNN_Breaking", verified: true, text: "Fact check: Trump claims he never met Pestein. Photos show them together at 47 events.", likes: "89K", retweets: "67K" },
            { user: "@MSNBC", verified: true, text: "Economy adds 200K jobs. Economists credit immigrant labor. Republicans credit tax cuts.", likes: "34K", retweets: "12K" },
            { user: "@Newsmax", verified: false, text: "EXCLUSIVE: Immigrants spotted using WIFI! Are they sending signals to their home countries?!", likes: "12K", retweets: "45K" },
            { user: "@AP", verified: true, text: "ICE conducts largest raid in history. 500 detained at poultry plant. Company executives face no charges.", likes: "56K", retweets: "34K" },
            { user: "@Reuters", verified: true, text: "Study: Immigrants commit fewer crimes than native-born citizens. Comment section proves otherwise.", likes: "78K", retweets: "23K" }
        ],
        conspiracies: [
            { user: "@TruthSeeker1776", verified: false, text: "THREAD: The Deep State is using immigrants to replace REAL Americans. Here's proof: 🧵1/47", likes: "23K", retweets: "12K" },
            { user: "@QTrumpPatriot", verified: false, text: "Trump is secretly fighting a cabal of elites... by being a billionaire elite. 5D chess! Trust the plan!", likes: "45K", retweets: "34K" },
            { user: "@WakeUpSheeple", verified: false, text: "Pestein didn't kill himself. Cameras malfunctioned. Guards asleep. Nothing suspicious here!", likes: "234K", retweets: "189K" },
            { user: "@FlatBorderSociety", verified: false, text: "The border is FLAT! If you walk far enough you can just go around the wall! They don't want you to know!", likes: "5K", retweets: "12K" },
            { user: "@ChemtrailChad", verified: false, text: "The chemicals are turning the frogs into immigrants! Also the frogs are gay! WAKE UP!", likes: "8K", retweets: "15K" },
            { user: "@BirdsArentReal", verified: false, text: "Birds are government drones. They sit on power lines to recharge. That's why they target your car.", likes: "67K", retweets: "45K" }
        ],
        communityPosts: [
            { user: "@ImmigrantRights", verified: true, text: "Know your rights! ICE cannot enter your home without a warrant signed by a JUDGE. Share this!", likes: "123K", retweets: "89K" },
            { user: "@SanctuaryCityNow", verified: false, text: "Community meal tonight at St. Mary's. All are welcome. Bring your appetite and your hope.", likes: "2.3K", retweets: "456" },
            { user: "@DREAMerStories", verified: true, text: "I came here at 3 years old. I'm a nurse now. I save American lives every day. But I'm not 'American' enough.", likes: "234K", retweets: "156K" },
            { user: "@UnitedWeFight", verified: false, text: "My neighbor reported my family to ICE. The same neighbor whose lawn I mowed for free for 5 years.", likes: "45K", retweets: "23K" },
            { user: "@BorderAngels", verified: true, text: "Water stations saved 3 lives this week. The desert doesn't care about your politics.", likes: "67K", retweets: "34K" },
            { user: "@ImmigrantSuccess", verified: false, text: "Started with nothing. Now I own a restaurant. 12 employees. All legal. The American dream is real.", likes: "89K", retweets: "45K" }
        ],
        memes: [
            { user: "@DankImmigrantMemes", verified: false, text: "[Image: Trump building a wall around his golf course to keep out the immigrants he hired]", likes: "234K", retweets: "178K" },
            { user: "@PoliticalHumor", verified: false, text: "'Immigrants are lazy AND stealing all our jobs' - make it make sense", likes: "456K", retweets: "234K" },
            { user: "@MemeLord2024", verified: false, text: "[Image: ICE agent arresting lettuce because it's 'undocumented produce']", likes: "123K", retweets: "89K" },
            { user: "@SatireDaily", verified: false, text: "Americans: 'They took our jobs!' Also Americans: 'I'm not doing THAT job.'", likes: "567K", retweets: "345K" },
            { user: "@DarkHumorDaily", verified: false, text: "'Go back to your country!' Sir, this is a Taco Bell.", likes: "789K", retweets: "456K" },
            { user: "@IronicAmerican", verified: false, text: "Complaining about immigrants on a phone made in China, wearing clothes from Bangladesh, eating Mexican food", likes: "345K", retweets: "234K" }
        ],
        randomPosts: [
            { user: "@JustSomeGuy", verified: false, text: "My uber driver was an immigrant. He was a surgeon in his country. Now he drives me to Wendy's at 2am.", likes: "45K", retweets: "23K" },
            { user: "@SuburbanMom", verified: false, text: "The 'illegal' family next door brought us tamales. Best neighbors we've ever had.", likes: "78K", retweets: "34K" },
            { user: "@AngryBoomer", verified: false, text: "IN MY DAY we didn't have these problems! *ignores entire history of immigration*", likes: "12K", retweets: "45K" },
            { user: "@RealistRick", verified: false, text: "Maybe if we paid living wages, we wouldn't 'need' to exploit immigrant labor? Just a thought.", likes: "89K", retweets: "56K" },
            { user: "@ConfusedCarl", verified: false, text: "Wait, if they deport all the immigrants, who's gonna build the wall?", likes: "234K", retweets: "189K" },
            { user: "@TiredTeacher", verified: false, text: "Half my students are immigrants. They work twice as hard. They're not the problem.", likes: "123K", retweets: "78K" }
        ]
    },

    conspiracies: [
        {
            id: "deep_state",
            name: "The Deep State",
            description: "Shadow government controls everything. Trump is either fighting it or leading it, depending on who you ask.",
            effect: { paranoia: 10 }
        },
        {
            id: "replacement",
            name: "The Great Replacement",
            description: "They think you're part of a plot to replace them. Meanwhile, they can't find workers for their farms...",
            effect: { hostility: 10 }
        },
        {
            id: "qtrump",
            name: "QTrump",
            description: "Trump is secretly fighting a cabal of elites... despite being a billionaire elite himself. Trust the plan!",
            effect: { confusion: 10 }
        },
        {
            id: "flat_border",
            name: "Flat Border Theory",
            description: "The border is flat and you can just walk around the wall if you go far enough. Wake up sheeple!",
            effect: { absurdity: 10 }
        },
        {
            id: "immigrant_lasers",
            name: "Space Immigrant Lasers",
            description: "Apparently immigrants have access to space lasers. Still can't afford healthcare though.",
            effect: { ridiculousness: 100 }
        },
        {
            id: "pestein_alive",
            name: "Pestein Didn't Kill Himself",
            description: "Everyone agrees on this one actually. Cameras malfunctioned, guards were asleep. Very convenient.",
            effect: { suspicion: 50 }
        },
        {
            id: "pestein_island",
            name: "The Island Client List",
            description: "The full client list includes presidents, princes, and billionaires. Trump's name appears... frequently.",
            effect: { knowledge: 20 }
        },
        {
            id: "birds_arent_real",
            name: "Birds Aren't Real",
            description: "Birds are government drones. They sit on power lines to recharge. That's why they target your car.",
            effect: { absurdity: 50 }
        },
        {
            id: "simulation",
            name: "We Live in a Simulation",
            description: "This explains why reality has gotten so absurd. Someone's playing a very weird game.",
            effect: { existential: 100 }
        },
        {
            id: "chemtrails",
            name: "Chemtrails Turn the Frogs Immigrant",
            description: "The chemicals in the water are turning the frogs into immigrants! Also, the frogs are gay.",
            effect: { insanity: 75 }
        },
        {
            id: "pizza_gate",
            name: "Pizza Gate 2.0",
            description: "There's a pizza place in the capital that's DEFINITELY a front for something. No basement though.",
            effect: { delusion: 60 }
        },
        {
            id: "trickle_down",
            name: "Trickle-Down Economics Actually Works",
            description: "The wildest conspiracy theory of all. Billionaires promise it'll work... eventually.",
            effect: { poverty: 100 }
        }
    ],

    // Housing options
    housing: {
        homeless: {
            id: "homeless",
            name: "Homeless",
            icon: "🏚️",
            description: "Sleeping rough on the streets or in shelters",
            rent: 0,
            deposit: 0,
            effects: {
                healthDrain: 5,        // Lose 5 health per week
                energyRecovery: 0.5,   // 50% energy recovery when resting
                heatGain: 10,          // More visible to ICE
                jobPenalty: ['tech', 'political'], // Can't do these job types
                maxEnergy: 80          // Cap energy at 80
            },
            evictable: false
        },
        shelter: {
            id: "shelter",
            name: "Homeless Shelter",
            icon: "🛏️",
            description: "A bed and a meal, but no privacy. Curfews and rules.",
            rent: 0,
            deposit: 0,
            effects: {
                healthDrain: 2,
                energyRecovery: 0.7,
                heatGain: 5,
                jobPenalty: ['tech'],
                maxEnergy: 90
            },
            evictable: false,
            requiresKarma: 0  // Can be denied if karma too low
        },
        shared_room: {
            id: "shared_room",
            name: "Shared Room",
            icon: "🚪",
            description: "A mattress in a room with 5 other workers. Better than nothing.",
            rent: 50,
            deposit: 50,
            effects: {
                healthDrain: 0,
                energyRecovery: 0.8,
                heatGain: 0,
                maxEnergy: 100
            },
            evictable: true
        },
        studio: {
            id: "studio",
            name: "Studio Apartment",
            icon: "🏠",
            description: "Your own small space. A bed, kitchenette, and bathroom.",
            rent: 150,
            deposit: 300,
            effects: {
                healthDrain: 0,
                energyRecovery: 1.0,
                heatGain: -5,
                maxEnergy: 100,
                foodSavings: 0.2  // 20% savings on food costs
            },
            evictable: true
        },
        apartment: {
            id: "apartment",
            name: "One Bedroom Apartment",
            icon: "🏢",
            description: "A proper apartment with separate rooms. Finally some dignity.",
            rent: 300,
            deposit: 600,
            effects: {
                healthDrain: 0,
                energyRecovery: 1.1,  // 10% bonus recovery
                heatGain: -10,
                maxEnergy: 100,
                foodSavings: 0.3,
                healthRegen: 2  // Gain 2 health per week
            },
            evictable: true,
            requiresStatus: ['visa', 'greencard', 'citizen'] // Need legal status
        },
        nice_apartment: {
            id: "nice_apartment",
            name: "Nice Apartment",
            icon: "🏙️",
            description: "Upscale living. Doorman, gym, the works.",
            rent: 500,
            deposit: 1000,
            effects: {
                healthDrain: 0,
                energyRecovery: 1.2,
                heatGain: -15,
                maxEnergy: 110,  // Bonus max energy
                foodSavings: 0.4,
                healthRegen: 5,
                charismaBonus: 1  // Networking opportunities
            },
            evictable: true,
            requiresStatus: ['greencard', 'citizen']
        },
        house: {
            id: "house",
            name: "Own House",
            icon: "🏡",
            description: "The American Dream realized. Your own home.",
            rent: 0,  // No rent - you own it
            purchasePrice: 50000,
            mortgage: 800,  // Monthly mortgage payment
            effects: {
                healthDrain: 0,
                energyRecovery: 1.3,
                heatGain: -20,
                maxEnergy: 120,
                foodSavings: 0.5,
                healthRegen: 10,
                charismaBonus: 2,
                influenceBonus: 5  // Gain influence weekly
            },
            evictable: false,  // Can't be evicted from your own home
            requiresStatus: ['citizen'],
            requiresMoney: 10000  // Down payment
        }
    },

    // Factions - Groups you can build reputation with
    factions: {
        community: {
            id: "community",
            name: "Immigrant Community",
            icon: "👥",
            description: "Fellow immigrants, community centers, mutual aid networks",
            benefits: {
                10: "Word spreads you're trustworthy. Occasional small gifts from neighbors.",
                25: "Community members offer job tips. +10% chance for better paying jobs.",
                50: "You're a respected member. Can access safe houses during ICE raids.",
                75: "You're a community leader. People come to you for advice. +2 influence/week.",
                100: "You ARE the community. Legendary status. Major help in times of need."
            },
            penalties: {
                "-25": "People avoid you. Harder to find work through community connections.",
                "-50": "You're seen as a traitor or snitch. Some shops refuse to serve you.",
                "-75": "Actively shunned. No community assistance available."
            }
        },
        business: {
            id: "business",
            name: "Business Owners",
            icon: "💼",
            description: "Employers, shop owners, restaurant managers",
            benefits: {
                10: "Employers remember you're reliable. Slightly better job offers.",
                25: "Known as a hard worker. +15% pay bonus on all jobs.",
                50: "Business owners trust you. Access to better positions and tips.",
                75: "You're recommended by name. First pick for high-paying jobs.",
                100: "Legendary worker. Business owners compete to hire you. +30% pay."
            },
            penalties: {
                "-25": "Word spreads you're unreliable. Some jobs become unavailable.",
                "-50": "Bad reputation. Significant pay cuts on available jobs.",
                "-75": "Blacklisted. Very limited job options."
            }
        },
        underground: {
            id: "underground",
            name: "Underground Network",
            icon: "🌑",
            description: "Criminal organizations, black market dealers, document forgers",
            benefits: {
                10: "You know a guy. Access to basic underground services.",
                25: "Trusted enough for real work. Better criminal job payouts.",
                50: "Made your bones. Access to high-tier criminal jobs.",
                75: "A respected figure. Protection from rival criminals.",
                100: "Underground royalty. You run things now. Massive criminal income."
            },
            penalties: {
                "-25": "Not trusted. Higher prices for underground services.",
                "-50": "Seen as a liability or snitch. Dangerous to visit underground.",
                "-75": "Marked. Underground figures actively hostile."
            }
        },
        officials: {
            id: "officials",
            name: "Government Officials",
            icon: "🏛️",
            description: "Immigration officers, politicians, bureaucrats, lawyers",
            benefits: {
                10: "A few friendly faces in the system. Slightly faster paperwork.",
                25: "Some officials willing to help. -10% citizenship costs.",
                50: "Friends in useful places. Warnings about ICE activity.",
                75: "Well-connected. Significant advantages in legal processes.",
                100: "The system works FOR you. Major citizenship path bonuses."
            },
            penalties: {
                "-25": "Extra scrutiny on all paperwork. Slower processes.",
                "-50": "Flagged in the system. Higher heat from legal activities.",
                "-75": "Actively targeted. Very difficult to pursue legal paths."
            }
        },
        media: {
            id: "media",
            name: "Media & Activists",
            icon: "📰",
            description: "Journalists, activists, social media influencers, NGOs",
            benefits: {
                10: "A few contacts who might share your story.",
                25: "Media friends who can help spread awareness. +influence gain.",
                50: "Your story matters. Can leverage media for protection.",
                75: "A voice for the voiceless. Significant influence in public opinion.",
                100: "National figure. Your story is THE story. Massive influence."
            },
            penalties: {
                "-25": "Bad press. Some negative coverage affects reputation.",
                "-50": "Portrayed negatively. Public opinion against you.",
                "-75": "Media pariah. No journalist will help you."
            }
        }
    },

    // NPCs - Named characters you can build relationships with
    npcs: {
        // Community NPCs
        maria_santos: {
            id: "maria_santos",
            name: "Maria Santos",
            icon: "👩‍🦱",
            title: "Community Organizer",
            faction: "community",
            location: "sanctuary_city",
            description: "A tireless advocate who runs the local community center. Always fighting for immigrant rights.",
            personality: "warm, passionate, protective",
            canRomance: true,
            romanceRequirements: { relationshipLevel: 50, karma: 20 },
            gifts: ["communityCard", "firstAidKit"],
            dialogueTopics: ["rights", "community", "hope"],
            benefits: {
                friend: { heatReduction: 5 },
                close: { heatReduction: 10, communityRepBonus: 5 },
                romantic: { heatReduction: 15, communityRepBonus: 10, marriagePath: true }
            }
        },
        carlos_mendez: {
            id: "carlos_mendez",
            name: "Carlos Mendez",
            icon: "👨‍🔧",
            title: "Construction Foreman",
            faction: "business",
            location: "industrial_zone",
            description: "Started as a day laborer, now runs crews. Knows everyone in the trades.",
            personality: "gruff, fair, hardworking",
            canRomance: false,
            gifts: ["workBoots", "energyDrink"],
            dialogueTopics: ["work", "money", "respect"],
            benefits: {
                friend: { laborPayBonus: 0.1 },
                close: { laborPayBonus: 0.2, jobReferrals: true }
            }
        },
        jenny_chen: {
            id: "jenny_chen",
            name: "Jenny Chen",
            icon: "👩‍💻",
            title: "Tech Startup Founder",
            faction: "business",
            location: "tech_hub",
            description: "Immigrated as a student, built a company. Believes in giving back.",
            personality: "ambitious, generous, busy",
            canRomance: true,
            romanceRequirements: { relationshipLevel: 60, intelligence: 5 },
            gifts: ["laptop"],
            dialogueTopics: ["tech", "dreams", "success"],
            benefits: {
                friend: { techPayBonus: 0.15 },
                close: { techPayBonus: 0.25, hasLaptop: true },
                romantic: { techPayBonus: 0.3, hasLaptop: true, marriagePath: true }
            }
        },
        diego_shadow: {
            id: "diego_shadow",
            name: "Diego 'Shadow'",
            icon: "🕶️",
            title: "Fixer",
            faction: "underground",
            location: "underground",
            description: "Nobody knows his real name. He can get you anything... for a price.",
            personality: "mysterious, calculating, loyal to those who earn it",
            canRomance: false,
            gifts: ["fakeID", "burnerPhone"],
            dialogueTopics: ["deals", "survival", "trust"],
            benefits: {
                friend: { undergroundDiscount: 0.1, criminalPayBonus: 0.1 },
                close: { undergroundDiscount: 0.25, criminalPayBonus: 0.2, safeFromGangs: true }
            }
        },
        ana_reyes: {
            id: "ana_reyes",
            name: "Ana Reyes",
            icon: "👩‍⚖️",
            title: "Immigration Lawyer",
            faction: "officials",
            location: "sanctuary_city",
            description: "Pro-bono lawyer who's helped hundreds get their papers. Overworked but dedicated.",
            personality: "professional, compassionate, stressed",
            canRomance: true,
            romanceRequirements: { relationshipLevel: 50, charisma: 4, karma: 30 },
            gifts: ["lawyerCard", "legalRetainer"],
            dialogueTopics: ["law", "justice", "patience"],
            benefits: {
                friend: { legalCostReduction: 0.1 },
                close: { legalCostReduction: 0.2, fasterPaperwork: true },
                romantic: { legalCostReduction: 0.3, fasterPaperwork: true, marriagePath: true }
            }
        },
        mike_torres: {
            id: "mike_torres",
            name: "Mike Torres",
            icon: "📸",
            title: "Investigative Journalist",
            faction: "media",
            location: "coastal_city",
            description: "Second-generation immigrant covering immigration stories. Has sources everywhere.",
            personality: "curious, persistent, idealistic",
            canRomance: false,
            gifts: ["mediaContacts"],
            dialogueTopics: ["truth", "stories", "justice"],
            benefits: {
                friend: { influenceBonus: 5 },
                close: { influenceBonus: 10, peasteinBonus: true, mediaProtection: true }
            }
        },
        grandmother_liu: {
            id: "grandmother_liu",
            name: "Grandmother Liu",
            icon: "👵",
            title: "Neighborhood Elder",
            faction: "community",
            location: "sanctuary_city",
            description: "Been in America 40 years. Knows everything about everyone. Gives the best advice.",
            personality: "wise, nosy, caring",
            canRomance: false,
            gifts: ["firstAidKit"],
            dialogueTopics: ["wisdom", "family", "patience"],
            benefits: {
                friend: { karmaBonus: 2 },
                close: { karmaBonus: 5, wisdomTips: true }
            }
        },
        officer_johnson: {
            id: "officer_johnson",
            name: "Officer Johnson",
            icon: "👮",
            title: "Sympathetic ICE Agent",
            faction: "officials",
            location: "border_town",
            description: "Not all agents are the same. This one has doubts about what he's doing.",
            personality: "conflicted, quiet, helpful when no one's looking",
            canRomance: false,
            gifts: [],
            dialogueTopics: ["system", "doubt", "humanity"],
            benefits: {
                friend: { iceWarning: true },
                close: { iceWarning: true, arrestProtection: 0.2 }
            }
        },
        rosa_delgado: {
            id: "rosa_delgado",
            name: "Rosa Delgado",
            icon: "👩‍🍳",
            title: "Restaurant Owner",
            faction: "business",
            location: "little_havana",
            description: "Runs the best Cuban restaurant in town. Treats her workers like family.",
            personality: "motherly, fiery, generous",
            canRomance: false,
            gifts: ["energyDrink"],
            dialogueTopics: ["food", "family", "dreams"],
            benefits: {
                friend: { servicePayBonus: 0.1, freeFood: true },
                close: { servicePayBonus: 0.2, freeFood: true, housingHelp: true }
            }
        },
        alex_rivera: {
            id: "alex_rivera",
            name: "Alex Rivera",
            icon: "🧑‍🎤",
            title: "Street Performer",
            faction: "community",
            location: "coastal_city",
            description: "Came here chasing the dream of making it in music. Still chasing, but never gives up.",
            personality: "optimistic, creative, struggling",
            canRomance: true,
            romanceRequirements: { relationshipLevel: 40, charisma: 3 },
            gifts: [],
            dialogueTopics: ["music", "dreams", "struggle"],
            benefits: {
                friend: { streetPayBonus: 0.15 },
                close: { streetPayBonus: 0.25, charismaBonus: 1 },
                romantic: { streetPayBonus: 0.3, charismaBonus: 2, marriagePath: true }
            }
        },

        // === MENTOR NPCs (assigned based on origin) ===
        mentor_latino: {
            id: "mentor_latino",
            name: "Tío Ramon",
            icon: "👴",
            title: "Veteran Immigrant (30 years)",
            faction: "community",
            location: "sanctuary_city",
            isMentor: true,
            forOrigins: ["mexico", "guatemala"],
            description: "Crossed the border in '94. Seen everything, survived everything. Now he helps others make it.",
            personality: "wise, patient, protective, sometimes stern",
            canRomance: false,
            gifts: ["firstAidKit", "energyDrink"],
            dialogueTopics: ["survival", "patience", "family", "homeland"],
            mentorAdvice: {
                lowMoney: "Mijo, I've eaten nothing but beans and rice for weeks. You survive. Work comes, work goes. Save when you can.",
                highHeat: "Keep your head down, stay off the main streets. I know a safe church - they don't ask questions.",
                lowHealth: "Your body is your only real asset here. Rest. The work will wait, but your health won't.",
                newGame: "Listen to me carefully. Trust slowly, work hard, and never forget why you came here. Your family is counting on you.",
                beforeArrest: "If they catch you, say nothing. Demand a lawyer. They count on your fear - don't give it to them."
            },
            benefits: {
                friend: { heatReduction: 5, mentorTips: true },
                close: { heatReduction: 10, mentorTips: true, survivalBonus: true }
            }
        },
        mentor_asian: {
            id: "mentor_asian",
            name: "Auntie Wei",
            icon: "👵",
            title: "Chinatown Matriarch",
            faction: "community",
            location: "coastal_city",
            isMentor: true,
            forOrigins: ["china", "philippines"],
            description: "Came with nothing in '85, now owns three restaurants. Knows everyone, remembers everything.",
            personality: "shrewd, generous to those who earn it, sharp tongue",
            canRomance: false,
            gifts: ["energyDrink"],
            dialogueTopics: ["business", "hard work", "saving", "community"],
            mentorAdvice: {
                lowMoney: "Save every penny. Americans waste money like water. That's why they're always broke. Not us.",
                highHeat: "Disappear into the community. We protect our own. No one saw you, no one knows you.",
                lowHealth: "I'll make you soup. Real soup, not that American garbage. You'll be strong again.",
                newGame: "Work twice as hard, be twice as good. That's how we succeed. No shortcuts, no excuses.",
                beforeArrest: "The community has lawyers. We take care of our own. Don't panic."
            },
            benefits: {
                friend: { servicePayBonus: 0.1, mentorTips: true },
                close: { servicePayBonus: 0.2, mentorTips: true, communityProtection: true }
            }
        },
        mentor_african: {
            id: "mentor_african",
            name: "Uncle Kwame",
            icon: "👨‍🦳",
            title: "Community Elder",
            faction: "community",
            location: "sanctuary_city",
            isMentor: true,
            forOrigins: ["nigeria", "haiti"],
            description: "A professor back home, now drives a taxi. His wisdom is worth more than any degree.",
            personality: "dignified, philosophical, resilient, proud",
            canRomance: false,
            gifts: ["firstAidKit"],
            dialogueTopics: ["dignity", "education", "perseverance", "home"],
            mentorAdvice: {
                lowMoney: "Money comes and goes. Your dignity, your integrity - these are what matter. Hold onto them.",
                highHeat: "They see our skin and make assumptions. Be careful, but don't let them take your pride.",
                lowHealth: "Rest, my friend. Even the lion must rest. You cannot fight battles if you are broken.",
                newGame: "They will try to make you feel small. Remember who you are. Remember where you come from. You are more than they see.",
                beforeArrest: "Stay calm. Stay dignified. Do not give them the satisfaction of seeing your fear."
            },
            benefits: {
                friend: { karmaBonus: 3, mentorTips: true },
                close: { karmaBonus: 5, mentorTips: true, dignityBonus: true }
            }
        },
        mentor_south_asian: {
            id: "mentor_south_asian",
            name: "Sharma Uncle",
            icon: "👨‍🔬",
            title: "Former Engineer",
            faction: "business",
            location: "tech_hub",
            isMentor: true,
            forOrigins: ["india"],
            description: "PhD in engineering, spent 5 years as a gas station clerk before getting back to tech. Knows the system.",
            personality: "analytical, strategic, patient, networking master",
            canRomance: false,
            gifts: ["laptop"],
            dialogueTopics: ["visa system", "networking", "tech", "patience"],
            mentorAdvice: {
                lowMoney: "The visa system is expensive. Save aggressively. Every dollar is a step toward your papers.",
                highHeat: "Keep documentation of everything. The legal path is long but it's the safest.",
                lowHealth: "Don't let the stress kill you. I've seen too many of us burn out. Take care of yourself.",
                newGame: "The H1B system is a maze. I can help you navigate it. But first, build your skills - they can't take those away.",
                beforeArrest: "Document everything. Times, names, badge numbers. The system has rules - make them follow them."
            },
            benefits: {
                friend: { techPayBonus: 0.15, mentorTips: true },
                close: { techPayBonus: 0.25, mentorTips: true, visaAdvice: true }
            }
        },
        mentor_middle_east: {
            id: "mentor_middle_east",
            name: "Amira Khalil",
            icon: "🧕",
            title: "Refugee Advocate",
            faction: "media",
            location: "sanctuary_city",
            isMentor: true,
            forOrigins: ["syria"],
            description: "Fled the war, rebuilt her life, now helps others do the same. Featured in documentaries about refugees.",
            personality: "resilient, outspoken, protective, media-savvy",
            canRomance: false,
            gifts: ["mediaContacts"],
            dialogueTopics: ["asylum", "media", "storytelling", "hope"],
            mentorAdvice: {
                lowMoney: "The NGOs can help with immediate needs. Don't be too proud to ask - that's what they're there for.",
                highHeat: "Your story is your protection. The media can be a shield. Let me help you tell it.",
                lowHealth: "The trauma follows us. Find people to talk to. There's no shame in needing help.",
                newGame: "You survived war. You can survive this. But here, the battles are different. Learn the rules.",
                beforeArrest: "Claim asylum immediately. Say the word 'asylum' clearly. It triggers legal protections."
            },
            benefits: {
                friend: { influenceBonus: 5, mentorTips: true },
                close: { influenceBonus: 10, mentorTips: true, asylumHelp: true }
            }
        },

        // === RIVAL NPC ===
        rival_victor: {
            id: "rival_victor",
            name: "Victor Cruz",
            icon: "😤",
            title: "Ambitious Immigrant",
            faction: "business",
            location: null,  // Appears at player's location
            isRival: true,
            description: "Same dreams, same struggles, but he's willing to step on others to get ahead. Your paths keep crossing.",
            personality: "competitive, ruthless, charming when needed, bitter",
            canRomance: false,
            gifts: [],
            dialogueTopics: ["competition", "success", "shortcuts"],
            rivalActions: {
                stealJob: "Victor smooth-talks the employer and takes the job you were going for.",
                sabotage: "You notice Victor whispering to your employer. Your next paycheck is short.",
                oneUp: "Victor flashes a wad of cash. 'Doing better than you, I see.'",
                challenge: "Victor challenges you to see who can earn more this week.",
                grudgingRespect: "Victor nods at you. 'You're tougher than I thought. But I'm still winning.'"
            },
            benefits: {
                // No benefits - he's a rival
            }
        }
    },

    // Relationship levels and their thresholds
    relationshipLevels: {
        stranger: { min: 0, max: 9, label: "Stranger", color: "#9ca3af" },
        acquaintance: { min: 10, max: 29, label: "Acquaintance", color: "#60a5fa" },
        friend: { min: 30, max: 59, label: "Friend", color: "#4ade80" },
        close: { min: 60, max: 89, label: "Close Friend", color: "#a78bfa" },
        romantic: { min: 90, max: 100, label: "Romantic Partner", color: "#f472b6" }
    },

    // Items that can be obtained
    items: {
        fakeID: {
            name: "Fake ID",
            icon: "🪪",
            description: "Reduces heat from jobs by 30%. Not foolproof, but helps you blend in.",
            useEffect: { tempHeatReduction: 20, heatReduction: 0.3 }
        },
        burnerPhone: {
            name: "Burner Phone",
            icon: "📱",
            description: "Reduces job heat by 20%, lowers ICE encounters by 25%, and sometimes warns you about ICE activity.",
            useEffect: { contactBonus: true, heatReduction: 0.2, iceWarning: true }
        },
        firstAidKit: {
            name: "First Aid Kit",
            icon: "🩹",
            description: "Heals 30 health",
            useEffect: { health: 30 },
            consumable: true
        },
        energyDrink: {
            name: "Energy Drink",
            icon: "⚡",
            description: "Restores 40 energy",
            useEffect: { energy: 40 },
            consumable: true
        },
        wig: {
            name: "Disguise Wig",
            icon: "💇",
            description: "A convincing wig to change your appearance. Essential if ICE knows your face.",
            price: 150,
            useEffect: { isDisguised: true, heatReduction: 15 }
        },
        fakeMoustache: {
            name: "Fake Moustache Kit",
            icon: "🥸",
            description: "A theatrical-quality fake moustache. Surprisingly effective disguise.",
            price: 100,
            useEffect: { isDisguised: true, heatReduction: 10 }
        },
        sunglasses: {
            name: "Dark Sunglasses",
            icon: "🕶️",
            description: "Hide your eyes, hide your identity. Partial disguise.",
            price: 50,
            useEffect: { partialDisguise: true, heatReduction: 5 }
        },
        communityCard: {
            name: "Community Network Card",
            icon: "🤝",
            description: "Reduces heat by 5%/day. 20% chance community saves you from arrest. Random help with money, health, or tips.",
            price: 75,
            useEffect: { dailyHeatReduction: 5, communityAccess: true, arrestProtection: 0.2 }
        },
        sanctuaryBlessing: {
            name: "Sanctuary Church Card",
            icon: "⛪",
            description: "50% chance the church hides you during ICE arrests! Also reduces heat by 10 when you get it.",
            price: 50,
            useEffect: { sanctuaryAccess: true, heat: -10, arrestProtection: 0.5 },
            consumable: false
        },
        legalRetainer: {
            name: "Legal Retainer Receipt",
            icon: "📋",
            description: "45% chance your lawyer gets you released (costs $300). Also reduces heat by 3%/day.",
            price: 200,
            useEffect: { hasLawyer: true, dailyHeatReduction: 3, arrestProtection: 0.45 }
        },
        prepaidVisa: {
            name: "Prepaid Visa Card",
            icon: "💳",
            description: "One-time emergency fund of $100 when you're broke. Untraceable.",
            price: 25,
            useEffect: { emergencyFunds: 100 }
        },
        lawyerCard: {
            name: "Lawyer's Card",
            icon: "📇",
            description: "30% chance your lawyer gets you out of arrest (costs $500). Know your rights!",
            useEffect: { arrestProtection: 0.3 }
        },
        workBoots: {
            name: "Work Boots",
            icon: "👢",
            description: "+20% pay for all labor jobs. Essential for construction and farm work.",
            useEffect: { laborPayBonus: 0.2 }
        },
        oldCar: {
            name: "Old Car",
            icon: "🚗",
            description: "Freedom of movement, unlocks delivery jobs",
            useEffect: { hasCar: true }
        },
        laptop: {
            name: "Laptop",
            icon: "💻",
            description: "Unlocks tech jobs",
            useEffect: { hasLaptop: true }
        },
        socialSecurityCard: {
            name: "Social Security Card",
            icon: "🔢",
            description: "Real or fake? Only you know",
            useEffect: { hasSSN: true }
        },
        birthCertificate: {
            name: "Birth Certificate",
            icon: "📜",
            description: "Required for running for president",
            useEffect: { canRunForPresident: true }
        },
        greenCard: {
            name: "Green Card",
            icon: "💚",
            description: "Permanent resident status. Heat from jobs reduced by 50%!",
            useEffect: { isResident: true, heatMultiplier: 0.5 }
        },
        citizenshipCertificate: {
            name: "Citizenship Certificate",
            icon: "🏆",
            description: "You made it! You're an American!",
            useEffect: { isCitizen: true, heatMultiplier: 0 }
        },
        peasteinFiles: {
            name: "Pestein Files",
            icon: "📁",
            description: "Explosive evidence linking Trump to Dr. Pestein's island. Flight logs, photos, witness statements.",
            useEffect: { hasPeasteinEvidence: true }
        },
        campaignFunds: {
            name: "Campaign War Chest",
            icon: "💰",
            description: "A substantial amount of money for your political campaign",
            useEffect: { campaignBonus: true }
        },
        megaphone: {
            name: "Megaphone",
            icon: "📢",
            description: "+50% influence gain from political jobs. Make your voice heard!",
            useEffect: { influenceBonus: 0.5 }
        },
        disguise: {
            name: "Disguise Kit",
            icon: "🥸",
            description: "Change your appearance to avoid detection",
            useEffect: { heatReduction: 15 },
            consumable: true
        },
        mediaContacts: {
            name: "Media Contact List",
            icon: "📰",
            description: "Journalists who'll cover your story. Boosts Pestein investigation and provides scandal opportunities.",
            useEffect: { canLeakStories: true, peasteinBonus: true }
        }
    },

    // Dr. Pestein scandal data
    peasteinScandal: {
        description: "Dr. Jeffrey Pestein ran an exclusive island resort for the rich and powerful. The flight logs and photos tell a dark story...",
        stages: [
            {
                id: 1,
                name: "Rumors",
                description: "You've heard whispers about Trump's visits to Pestein Island...",
                evidence: null
            },
            {
                id: 2,
                name: "Source Found",
                description: "A mysterious source offers to sell you the flight logs for $2000",
                evidence: "flight_logs"
            },
            {
                id: 3,
                name: "Documents Acquired",
                description: "The logs show Trump visited Pestein Island 26 times. Photos show them together at 'private parties'.",
                evidence: "photos"
            },
            {
                id: 4,
                name: "Verified Evidence",
                description: "Documents verified by experts. This is explosive material that could end Trump's career.",
                evidence: "verified_package"
            }
        ],
        trumpConnections: [
            "Flight log entry: 'TD + 2 guests' to Pestein Island - March 2003",
            "Photo: Trump and Pestein at Mar-a-Lago party with young 'models'",
            "Quote from Trump in 2002: 'Pestein is a terrific guy. He likes beautiful women as much as I do, and many of them are on the younger side.'",
            "Phone records: 47 calls between Trump Tower and Pestein residence in 1998",
            "Witness testimony: Former staff member recalls 'uncomfortable' interactions",
            "Flight manifest: Return trip from Pestein Island with Trump and unnamed female guests"
        ],
        usageEffects: {
            election: {
                influenceGain: 50,
                pollBoost: 30,
                trumpResponse: "FAKE NEWS! I barely knew the guy! Many people visited that island, very fine people!"
            },
            scandal: {
                mediaFrenzy: true,
                trumpDamage: 40,
                backlash: "Trump's base claims it's a 'deep state' conspiracy"
            }
        }
    },

    // Trump quotes and behaviors
    trumpQuotes: [
        "We're going to build a wall, and make the immigrants pay for it!",
        "I know more about immigration than anyone. Believe me.",
        "These are bad hombres, folks. Very bad.",
        "We're going to have the biggest, most beautiful deportations.",
        "Nobody respects immigrants more than me. But they have to go.",
        "I'm the least racist person you've ever met. Now deport them all.",
        "We're going to make America great again by removing everyone who made it great.",
        "The fake news won't report on all the crimes! Sad!",
        "I could deport someone on Fifth Avenue and not lose any voters.",
        "Dr. Pestein? Never met him. Maybe a photo, many photos exist. Fake news!",
        "The Pestein thing is a total witch hunt! Very unfair!",
        "I wish Pestein well, actually. Very complicated situation.",
        "Those flight logs are doctored! AI! Very sophisticated!"
    ],

    // Achievement system
    achievements: {
        first_day: { name: "Day One", description: "Survive your first day in America", icon: "🌅" },
        first_job: { name: "Working Class Hero", description: "Complete your first job", icon: "💪" },
        first_100: { name: "Benjamin", description: "Earn your first $100", icon: "💵" },
        close_call: { name: "Close Call", description: "Escape an ICE encounter", icon: "😰" },
        citizen: { name: "American Dream", description: "Become a US citizen", icon: "🇺🇸" },
        president: { name: "Yes We Can", description: "Become president", icon: "🎖️" },
        trump_defeated: { name: "The Apprentice is Fired", description: "Defeat Trump", icon: "🏆" },
        underground_king: { name: "Underworld", description: "Master the black market", icon: "👑" },
        lover: { name: "Love Conquers All", description: "Find true love", icon: "❤️" },
        millionaire: { name: "Capitalist Dream", description: "Earn $1,000,000", icon: "🤑" },
        pestein_truth: { name: "Truth Seeker", description: "Uncover the Pestein files", icon: "🔍" },
        pestein_released: { name: "Whistleblower", description: "Release the Pestein evidence to the public", icon: "📰" },
        scandal_master: { name: "Scandal Master", description: "Use the Pestein files to damage Trump in an election", icon: "💥" },
        survivor_100: { name: "Centurion", description: "Survive 100 days in America", icon: "📅" },
        escape_artist: { name: "Escape Artist", description: "Escape ICE 10 times", icon: "🏃" },
        forger: { name: "Paper Trail", description: "Obtain citizenship through forgery", icon: "📝" },
        briber: { name: "Money Talks", description: "Bribe your way to citizenship", icon: "💸" },
        revolutionary: { name: "Viva la Revolution", description: "Lead a people's revolution", icon: "✊" },
        infiltrator: { name: "Inside Man", description: "Infiltrate Trump's inner circle", icon: "🕵️" },
        debate_winner: { name: "Debate Champion", description: "Destroy Trump in a debate", icon: "🎤" },
        capitalist: { name: "Late Stage", description: "Witness the absurdity of American capitalism", icon: "📈" }
    },

    // Election campaign mechanics
    electionMechanics: {
        pollModifiers: {
            base: 30, // Base support
            peasteinEvidence: 20, // Boost from using Pestein files
            charismaBonus: 2, // Per point of charisma
            influenceBonus: 0.1, // Per point of influence
            moneyBonus: 0.001, // Per dollar spent
            debateWin: 15, // Winning the debate
            scandalBackfire: -10 // If scandal is seen as "dirty politics"
        },
        trumpBase: 40, // Trump's loyal base that never changes
        swingVoters: 20, // Voters that can be swayed
        events: [
            { name: "Trump makes gaffe", effect: -5 },
            { name: "Economy does well", effect: 3 },
            { name: "New scandal emerges", effect: -8 },
            { name: "Celebrity endorsement", effect: 2 },
            { name: "Fake news attack", effect: -3 },
            { name: "Viral campaign moment", effect: 5 }
        ]
    }
};

// Make it available globally
if (typeof window !== 'undefined') {
    window.GAME_DATA = GAME_DATA;
}

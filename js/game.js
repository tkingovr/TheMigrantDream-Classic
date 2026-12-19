// Core Game Engine - Migrant Mania

class MigrantManiaGame {
    constructor() {
        this.state = null;
        this.eventQueue = [];
        this.newsQueue = [];
        this.saveKey = 'migrantmania_save';
    }

    // Initialize new game
    newGame(characterData) {
        const origin = GAME_DATA.origins[characterData.origin];
        const background = GAME_DATA.backgrounds[characterData.background];

        this.state = {
            // Character info
            name: characterData.name,
            origin: characterData.origin,
            background: characterData.background,

            // Core stats
            money: 50,
            health: 100,
            energy: 100,
            heat: 0, // ICE attention level

            // Skills (base 1, modified by background)
            skills: {
                strength: 1 + (background.stats.strength || 0),
                intelligence: 1 + (background.stats.intelligence || 0),
                charisma: 1 + (background.stats.charisma || 0),
                stealth: 1 + (background.stats.stealth || 0),
                luck: 1 + (background.stats.luck || 0),
                endurance: 1 + (background.stats.endurance || 0)
            },

            // Progress
            day: 1,
            currentLocation: origin.startLocation,
            unlockedLocations: ['border_town', 'sanctuary_city', 'industrial_zone', 'farm_country'],

            // Status
            status: 'undocumented', // undocumented, working_visa, resident, citizen
            hasWorkVisa: false,
            hasGreenCard: false,
            hasCitizenship: false,
            hasBirthCertificate: false,
            isPresident: false,

            // Inventory
            inventory: [],

            // Quest progress
            activeQuests: [],
            completedQuests: [],
            citizenshipPath: null,
            citizenshipProgress: {},

            // Endgame
            endgamePath: null,
            endgameProgress: {},
            trumpDefeated: false,

            // Faction Reputation (-100 to 100)
            factionRep: {
                community: 0,
                business: 0,
                underground: 0,
                officials: 0,
                media: 0
            },

            // NPC Relationships (0 to 100)
            npcRelationships: {},
            metNPCs: [],        // NPCs the player has encountered
            romanticPartner: null,  // Current romantic partner NPC id
            marriedTo: null,    // Spouse NPC id (for marriage path)

            // NPC Memory System - tracks interactions
            npcMemory: {},      // { npcId: { lastInteraction: day, helpedCount: n, timesIgnored: n, etc } }
            mentorId: null,     // Assigned mentor based on origin
            rivalId: null,      // Rival immigrant NPC
            rivalWins: 0,       // Times you beat the rival
            rivalLosses: 0,     // Times rival beat you

            // Encounter cooldown tracking
            lastMentorEncounter: 0,
            lastRivalEncounter: 0,
            lastRandomEncounter: 0,

            // Victor's story progression
            victorStory: {
                stage: 0,           // 0=not met, 1=first meeting, 2=competing, 3=mid-game, 4=late-game, 5=resolution
                relationship: 'stranger',  // stranger, rival, grudging_respect, friend, enemy
                lastChoice: null,   // What player chose in last encounter
                victorProgress: 0,  // Victor's progress toward citizenship (0-100)
                sharedMoments: 0,   // Times you've had positive interactions
                conflicts: 0,       // Times you've had negative interactions
                victorHasJob: false,
                victorHousing: 'homeless',
                victorMoney: 50     // Track Victor's progress
            },

            // Legacy (kept for compatibility)
            relationships: {},
            marriageProgress: 0,
            spouse: null,

            // Stats tracking
            influence: 0,
            reputation: 0,
            karma: 0,
            jobsCompleted: 0,
            moneyEarned: 0,
            timesArrested: 0,
            escapedICE: 0,

            // Special flags
            hasCar: false,
            hasLaptop: false,
            hasSSN: false,
            hasFakeID: false,

            // Housing
            housing: 'homeless',
            housingPaidUntil: 1,  // Day rent is paid until
            rentOverdue: 0,       // Days of overdue rent
            ownedHouse: false,    // True if you bought a house

            // Scandal progress (Dr. Pestein files)
            peasteinProgress: 0,
            hasPeasteinEvidence: false,
            peasteinContacts: [],

            // Achievements
            achievements: [],

            // Game settings
            difficulty: 'normal',
            globalHeatModifier: 0,

            // Timestamp
            startTime: Date.now(),
            lastPlayed: Date.now()
        };

        // Assign mentor based on origin
        this.assignMentor();

        // Assign rival
        this.state.rivalId = 'rival_victor';

        this.save();
        return this.state;
    }

    // Save game
    save() {
        if (this.state) {
            this.state.lastPlayed = Date.now();
            localStorage.setItem(this.saveKey, JSON.stringify(this.state));
        }
    }

    // Load game
    load() {
        const saved = localStorage.getItem(this.saveKey);
        if (saved) {
            this.state = JSON.parse(saved);
            return this.state;
        }
        return null;
    }

    // Check if save exists
    hasSave() {
        return localStorage.getItem(this.saveKey) !== null;
    }

    // Delete save
    deleteSave() {
        localStorage.removeItem(this.saveKey);
        this.state = null;
    }

    // Advance time by one day
    advanceDay() {
        this.state.day++;

        // Check for 100-day survivor achievement
        if (this.state.day >= 100 && !this.hasAchievement('survivor_100')) {
            this.unlockAchievement('survivor_100');
        }

        // Housing effects
        const housing = GAME_DATA.housing[this.state.housing];
        const housingEffects = housing ? housing.effects : GAME_DATA.housing.homeless.effects;

        // Energy recovery modified by housing
        const energyRecovery = Math.floor(30 * (housingEffects.energyRecovery || 1));
        const maxEnergy = housingEffects.maxEnergy || 100;
        this.state.energy = Math.min(maxEnergy, this.state.energy + energyRecovery);

        // Heat naturally decreases, modified by housing
        let heatReduction = 2 + (housingEffects.heatGain < 0 ? Math.abs(housingEffects.heatGain) / 5 : 0);
        this.state.heat = Math.max(0, this.state.heat - heatReduction);

        // Weekly effects (every 7 days)
        if (this.state.day % 7 === 0) {
            // Health drain from bad housing
            if (housingEffects.healthDrain) {
                this.state.health = Math.max(1, this.state.health - housingEffects.healthDrain);
            }
            // Health regen from good housing
            if (housingEffects.healthRegen) {
                this.state.health = Math.min(100, this.state.health + housingEffects.healthRegen);
            }
            // Influence bonus from nice housing
            if (housingEffects.influenceBonus) {
                this.state.influence += housingEffects.influenceBonus;
            }

            // Check rent payment
            const rentResult = this.checkRent();
            if (rentResult.message) {
                this.newsQueue.push(rentResult.message);
            }
            // Store eviction for return
            this._pendingEviction = rentResult.evicted || false;
        }

        // Daily heat reduction from items (community card, legal retainer, etc.)
        let dailyHeatReduction = 0;
        for (const itemId of this.state.inventory) {
            const item = GAME_DATA.items[itemId];
            if (item && item.useEffect && item.useEffect.dailyHeatReduction) {
                dailyHeatReduction += item.useEffect.dailyHeatReduction;
            }
        }
        if (dailyHeatReduction > 0) {
            this.state.heat = Math.max(0, this.state.heat - dailyHeatReduction);
        }

        // Karma effects - good karma attracts help, bad karma attracts trouble
        if (this.state.karma >= 50 && Math.random() < 0.1) {
            // High karma: chance of random help from community
            this.triggerKarmaEvent('good');
        } else if (this.state.karma <= -30 && Math.random() < 0.1) {
            // Low karma: chance of bad luck
            this.triggerKarmaEvent('bad');
        }

        // Community card random assistance
        const communityHelp = this.getCommunityAssistance();
        if (communityHelp) {
            if (communityHelp.type === 'money') {
                this.state.money += communityHelp.amount;
            } else if (communityHelp.type === 'health') {
                this.state.health = Math.min(100, this.state.health + communityHelp.amount);
            } else if (communityHelp.type === 'heat') {
                this.state.heat = Math.max(0, this.state.heat + communityHelp.amount);
            }
            // Queue community help message as an event
            this.newsQueue.push(communityHelp.message);
        }

        // === ENCOUNTER SYSTEM - Only ONE special encounter per day ===
        // Priority: ICE (if high heat) > Mentor (if struggling) > Rival (rare) > Random
        // This prevents encounter spam and makes the game more coherent

        let hadEncounterToday = false;

        // ICE encounters - highest priority if heat is dangerous
        // Check for ICE activity based on heat
        let iceChance = this.state.heat / 200;
        if (this.state.needsDisguise && !this.hasDisguise()) {
            iceChance = 0.6; // 60% chance each day without disguise!
        }
        // Burner phone reduces ICE encounter chance by 25%
        if (this.hasItem('burnerPhone')) {
            iceChance *= 0.75;
            const warning = this.getBurnerPhoneWarning();
            if (warning && this.state.heat > 30) {
                this.newsQueue.push(warning);
            }
        }
        if (this.state.heat > 50 && Math.random() < iceChance) {
            this.triggerICEEncounter();
            hadEncounterToday = true;
        }

        // Mentor encounters - only when struggling AND no other encounter
        if (!hadEncounterToday && this.state.mentorId) {
            const lastMentorDay = this.state.lastMentorEncounter || 0;
            const daysSinceMentor = this.state.day - lastMentorDay;
            const isStruggling = this.state.money < 20 || this.state.heat >= 70 || this.state.health < 30;
            const isNewGame = this.state.day <= 3;

            // Mentor shows up when struggling, but with cooldown (at least 7 days between encounters)
            if ((isStruggling || isNewGame) && daysSinceMentor >= 7 && Math.random() < 0.3) {
                const mentorEvent = this.triggerMentorEncounter();
                if (mentorEvent) {
                    this.state.lastMentorEncounter = this.state.day;
                    hadEncounterToday = true;
                }
            }
        }

        // Rival encounters - rare and progressive, only if no other encounter
        if (!hadEncounterToday && this.state.rivalId && this.state.day > 10) {
            const lastRivalDay = this.state.lastRivalEncounter || 0;
            const daysSinceRival = this.state.day - lastRivalDay;

            // Rival appears rarely - minimum 14 days between encounters, 15% chance
            if (daysSinceRival >= 14 && Math.random() < 0.15) {
                const rivalEvent = this.triggerRivalEncounter();
                if (rivalEvent) {
                    this.state.lastRivalEncounter = this.state.day;
                    hadEncounterToday = true;
                }
            }
        }

        // Random events - only if no special encounter happened
        if (!hadEncounterToday && Math.random() < 0.25) {
            this.triggerRandomEvent();
            hadEncounterToday = true;
        }

        // Police profiling - only if absolutely no other encounter and not a citizen
        if (!hadEncounterToday && !this.state.hasCitizenship && this.eventQueue.length === 0) {
            this.triggerPoliceStop();
        }

        // Random news (this is fine to happen alongside events - it's just news ticker)
        if (Math.random() < 0.4) {
            this.showFakeNews();
        }

        // Check quest timers
        this.updateQuestTimers();

        // Dr. Pestein news occasionally
        if (this.state.day % 10 === 0 && Math.random() < 0.3) {
            this.triggerPeasteinNews();
        }

        this.save();

        // Return day and any pending events
        const result = {
            day: this.state.day,
            evicted: this._pendingEviction || false
        };
        this._pendingEviction = false;
        return result;
    }

    // Work a job
    doJob(jobId, jobType) {
        const jobCategory = GAME_DATA.jobs[jobType];
        const job = jobCategory.find(j => j.id === jobId);

        if (!job) return { success: false, message: "Job not found" };

        // Check requirements
        if (job.requires) {
            for (const [req, value] of Object.entries(job.requires)) {
                if (req === 'hasCar' && !this.state.hasCar) {
                    return { success: false, message: "You need a car for this job" };
                }
                if (req === 'hasLaptop' && !this.state.hasLaptop) {
                    return { success: false, message: "You need a laptop for this job" };
                }
                if (this.state.skills[req] && this.state.skills[req] < value) {
                    return { success: false, message: `Requires ${req} level ${value}` };
                }
            }
        }

        // Check energy
        if (this.state.energy < job.energyCost) {
            return { success: false, message: "Not enough energy" };
        }

        // Deduct energy
        this.state.energy -= job.energyCost;

        // Calculate pay with luck modifier
        const luckBonus = this.state.skills.luck * 0.1;
        const basePay = job.pay.min + Math.random() * (job.pay.max - job.pay.min);
        let pay = Math.floor(basePay * (1 + luckBonus));

        // Apply item bonuses
        if (jobType === 'labor' && this.hasItem('workBoots')) {
            pay = Math.floor(pay * 1.2);
        }

        // Apply relationship bonuses
        const relationshipBonuses = this.getRelationshipBonuses();
        if (relationshipBonuses.payBonus[jobType]) {
            pay = Math.floor(pay * (1 + relationshipBonuses.payBonus[jobType]));
        }

        // Apply faction reputation bonus (business faction)
        const businessRep = this.state.factionRep.business || 0;
        if (businessRep >= 75) {
            pay = Math.floor(pay * 1.3);
        } else if (businessRep >= 50) {
            pay = Math.floor(pay * 1.2);
        } else if (businessRep >= 25) {
            pay = Math.floor(pay * 1.15);
        } else if (businessRep <= -50) {
            pay = Math.floor(pay * 0.8);
        } else if (businessRep <= -25) {
            pay = Math.floor(pay * 0.9);
        }

        // Handle gambling (can lose money)
        if (job.id === 'gambling' && pay < 0) {
            if (this.state.money < Math.abs(pay)) {
                pay = -this.state.money; // Can only lose what you have
            }
        }

        // Add money
        this.state.money += pay;
        this.state.moneyEarned += Math.max(0, pay);

        // Calculate heat gain with modifiers
        let heatGain = job.heatGain * (1 + this.state.globalHeatModifier);

        // Green card reduces heat gain by 50%
        if (this.hasItem('greenCard')) {
            heatGain *= 0.5;
        }
        // Citizenship eliminates heat from jobs
        if (this.state.hasCitizenship) {
            heatGain = 0;
        }
        // Burner phone reduces heat from jobs by 20% (harder to trace)
        if (this.hasItem('burnerPhone')) {
            heatGain *= 0.8;
        }
        // Fake ID provides 30% heat reduction
        if (this.hasItem('fakeID')) {
            heatGain *= 0.7;
        }

        // Relationship heat reduction
        if (relationshipBonuses.heatReduction > 0) {
            heatGain = Math.max(0, heatGain - relationshipBonuses.heatReduction);
        }

        // Community faction reputation heat reduction
        const communityRep = this.state.factionRep.community || 0;
        if (communityRep >= 50) {
            heatGain *= 0.8; // Community protects you
        }

        this.state.heat = Math.min(100, this.state.heat + heatGain);

        // Health risk for dangerous jobs
        if (job.healthRisk && Math.random() < 0.2) {
            this.state.health -= job.healthRisk;
        }

        // Influence for political jobs
        if (job.givesInfluence) {
            let influenceGain = 5;
            // Megaphone boosts influence gain by 50%
            if (this.hasItem('megaphone')) {
                influenceGain = Math.floor(influenceGain * 1.5);
            }
            this.state.influence += influenceGain;
        }

        // Job completion
        this.state.jobsCompleted++;

        // Skill progression - gain skill points from jobs
        let skillGained = null;
        if (job.skillUsed && job.skillGain) {
            const skill = job.skillUsed;
            const maxSkill = 10; // Cap skills at 10
            if (this.state.skills[skill] !== undefined && this.state.skills[skill] < maxSkill) {
                const oldSkill = this.state.skills[skill];
                // Higher skill = slower gain (diminishing returns)
                const diminishingFactor = 1 - (oldSkill / maxSkill) * 0.5;
                const actualGain = job.skillGain * diminishingFactor;
                this.state.skills[skill] = Math.min(maxSkill, this.state.skills[skill] + actualGain);

                const newSkill = this.state.skills[skill];
                const leveledUp = Math.floor(newSkill) > Math.floor(oldSkill);

                // Always report skill progress so the player sees feedback
                skillGained = {
                    skill: skill,
                    oldValue: oldSkill,
                    newValue: newSkill,
                    gain: actualGain,
                    leveledUp: leveledUp,
                    newLevel: Math.floor(newSkill),
                    progress: Math.round((newSkill - Math.floor(newSkill)) * 100)
                };
            }
        }

        // Faction reputation from jobs
        const jobFactionMap = {
            labor: { business: 1 },
            service: { business: 1 },
            agriculture: { business: 1 },
            factory: { business: 1 },
            street: { community: 1 },
            tech: { business: 2 },
            hustle: { underground: 1 },
            criminal: { underground: 2, community: -1, officials: -1 },
            political: { officials: 1, media: 1 }
        };
        if (jobFactionMap[jobType]) {
            for (const [faction, change] of Object.entries(jobFactionMap[jobType])) {
                this.changeFactionRep(faction, change);
            }
        }

        // Check for first job achievement
        if (this.state.jobsCompleted === 1) {
            this.unlockAchievement('first_job');
        }

        // Check for first $100
        if (this.state.money >= 100 && !this.hasAchievement('first_100')) {
            this.unlockAchievement('first_100');
        }

        // Check for millionaire achievement
        if (this.state.moneyEarned >= 1000000 && !this.hasAchievement('millionaire')) {
            this.unlockAchievement('millionaire');
        }

        // Check for underground king (10+ criminal jobs)
        if (jobType === 'criminal') {
            this.state.criminalJobsCompleted = (this.state.criminalJobsCompleted || 0) + 1;
            if (this.state.criminalJobsCompleted >= 10 && !this.hasAchievement('underground_king')) {
                this.unlockAchievement('underground_king');
            }

            // Criminal jobs have chance of job-specific events (25% chance)
            if (Math.random() < 0.25) {
                const criminalEvent = this.triggerCriminalJobEvent(job.id);
                if (criminalEvent) {
                    this.save();
                    return {
                        success: true,
                        pay,
                        message: `Earned $${pay}`,
                        triggeredEvent: criminalEvent.id,
                        skillGained
                    };
                }
            }
        }

        // Check for capitalist (witness absurdity - earned over $10k but still undocumented)
        if (this.state.moneyEarned >= 10000 && !this.state.hasCitizenship && !this.hasAchievement('capitalist')) {
            this.unlockAchievement('capitalist');
        }

        // Risk of encounter based on job risk level
        const encounterRisk = job.riskLevel * 0.05 * (this.state.heat / 50);
        if (Math.random() < encounterRisk) {
            this.save();
            return {
                success: true,
                pay,
                message: `Earned $${pay}`,
                triggeredEvent: 'iceRaid',
                skillGained
            };
        }

        this.save();
        return { success: true, pay, message: `Earned $${pay}`, skillGained };
    }

    // Travel to location
    travel(locationId) {
        const location = GAME_DATA.locations[locationId];

        if (!location) return { success: false, message: "Location not found" };

        // Check if unlocked
        if (!this.state.unlockedLocations.includes(locationId)) {
            if (location.unlockCost && this.state.money >= location.unlockCost) {
                // Can unlock by paying
                return {
                    success: false,
                    message: `Unlock ${location.name} for $${location.unlockCost}?`,
                    canUnlock: true,
                    cost: location.unlockCost
                };
            }
            if (location.requiresCitizenship && !this.state.hasCitizenship) {
                return { success: false, message: "Requires citizenship" };
            }
            if (location.requiresVisa && !this.state.hasWorkVisa && !this.state.hasCitizenship) {
                return { success: false, message: "Requires work visa" };
            }
            return { success: false, message: "Location locked" };
        }

        // Travel costs money based on destination (bus/transit fare)
        const travelCost = location.travelCost || 10; // Default $10 if not specified
        if (this.state.money < travelCost) {
            // Check for prepaid visa emergency funds
            if (this.hasItem('prepaidVisa')) {
                const emergency = this.useEmergencyFunds(travelCost);
                if (emergency.success) {
                    // Continue with travel using emergency funds
                    return { success: false, message: emergency.message, usedEmergencyFunds: true };
                }
            }
            return { success: false, message: `Need $${travelCost} for transit to ${location.name}` };
        }
        this.state.money -= travelCost;
        this.state.energy = Math.max(0, this.state.energy - 10);
        this.state.currentLocation = locationId;

        // Chance of encounter while traveling if high heat
        if (location.hasICE && this.state.heat > 30 && Math.random() < 0.15) {
            this.save();
            return {
                success: true,
                message: `Arrived at ${location.name}`,
                triggeredEvent: 'iceRaid'
            };
        }

        this.save();
        return { success: true, message: `Arrived at ${location.name}` };
    }

    // Unlock a location
    unlockLocation(locationId) {
        const location = GAME_DATA.locations[locationId];

        if (!location || !location.unlockCost) {
            return { success: false, message: "Cannot unlock" };
        }

        if (this.state.money < location.unlockCost) {
            return { success: false, message: "Not enough money" };
        }

        this.state.money -= location.unlockCost;
        this.state.unlockedLocations.push(locationId);

        this.save();
        return { success: true, message: `Unlocked ${location.name}` };
    }

    // Start a citizenship path
    startCitizenshipPath(pathId) {
        const path = GAME_DATA.citizenshipPaths[pathId];
        if (!path) return { success: false, message: "Path not found" };

        this.state.citizenshipPath = pathId;
        this.state.citizenshipProgress = {
            currentStep: 0,
            stepsCompleted: [],
            daysRemaining: {}
        };

        // Add as active quest
        this.state.activeQuests.push({
            type: 'citizenship',
            pathId: pathId,
            name: path.name
        });

        this.save();
        return { success: true, message: `Started: ${path.name}` };
    }

    // Progress citizenship quest
    progressCitizenship(stepId) {
        if (!this.state.citizenshipPath) {
            return { success: false, message: "No citizenship path active" };
        }

        const path = GAME_DATA.citizenshipPaths[this.state.citizenshipPath];
        const stepIndex = path.steps.findIndex(s => s.id === stepId);
        const step = path.steps[stepIndex];

        if (!step) return { success: false, message: "Step not found" };

        // Check if previous steps completed
        if (step.requirement) {
            if (!this.state.citizenshipProgress.stepsCompleted.includes(step.requirement)) {
                return { success: false, message: "Complete previous steps first" };
            }
        }

        // Check cost
        if (step.cost && this.state.money < step.cost) {
            return { success: false, message: `Requires $${step.cost}` };
        }

        // Check days needed
        if (step.daysNeeded) {
            if (this.state.citizenshipProgress.daysRemaining[stepId] === undefined) {
                // Start timer (only if not already started)
                this.state.citizenshipProgress.daysRemaining[stepId] = step.daysNeeded;
                if (step.cost) this.state.money -= step.cost;
                this.save();
                return { success: true, message: `Started. ${step.daysNeeded} days remaining.`, waiting: true };
            }
            if (this.state.citizenshipProgress.daysRemaining[stepId] > 0) {
                return { success: false, message: `${this.state.citizenshipProgress.daysRemaining[stepId]} days remaining`, waiting: true };
            }
        }

        // Skill check if needed
        if (step.skillCheck) {
            const skillValue = this.state.skills[step.skillCheck];
            const karmaBonus = this.getKarmaBonus(); // Good karma helps, bad karma hurts
            const difficulty = 3 + stepIndex; // Gets harder with each step
            const roll = Math.random() * 10;
            const effectiveSkill = skillValue + karmaBonus;
            const skillLevel = Math.floor(skillValue);

            // Need effective skill + 2 > roll to succeed (same formula as event skill checks)
            if (roll > effectiveSkill + 2) {
                // Add consequences for forgery path
                if (this.state.citizenshipPath === 'forgery') {
                    this.state.heat += 30;
                }
                const capitalizedSkill = step.skillCheck.charAt(0).toUpperCase() + step.skillCheck.slice(1);
                const suggestion = skillLevel < difficulty ? ` Try raising your ${capitalizedSkill} to level ${difficulty} for better odds.` : ' Bad luck - try again.';
                return { success: false, message: `Failed ${capitalizedSkill} check (your level: ${skillLevel}).${suggestion}` };
            }
        }

        // Pay cost
        if (step.cost && !this.state.citizenshipProgress.daysRemaining[stepId]) {
            this.state.money -= step.cost;
        }

        // Check for scam (bribery path risk) - karma affects scam chance!
        // Good karma reduces scam chance, bad karma increases it
        let scamChance = step.scamChance || 0;
        if (this.state.karma >= 30) scamChance *= 0.7;      // 30% less likely to be scammed
        else if (this.state.karma <= -20) scamChance *= 1.3; // 30% more likely to be scammed

        if (scamChance > 0 && Math.random() < scamChance) {
            // You got scammed! Handle different scam types
            const scamType = step.scamType || 'generic';

            switch (scamType) {
                case 'ghosted':
                    // Official stops responding - lose money, can retry step
                    this.save();
                    return {
                        success: false,
                        scammed: true,
                        scamType: 'ghosted',
                        message: `The official stopped responding to your messages. Your $${step.cost} is gone. You'll need to find someone else.`
                    };

                case 'ranaway':
                    // Official takes the big bribe and disappears - path fails
                    this.state.citizenshipPath = null;
                    this.state.citizenshipProgress = { stepsCompleted: [], currentStep: 0, daysRemaining: {} };
                    this.state.activeQuests = this.state.activeQuests.filter(q => q.type !== 'citizenship');
                    this.save();
                    return {
                        success: false,
                        scammed: true,
                        scamType: 'ranaway',
                        message: `The official took your $${step.cost} and vanished. Phone disconnected. Office "never heard of them." You've been conned. You can't report it—you'd be arrested for bribery. Your money is gone and so is your path to citizenship.`
                    };

                case 'fake':
                    // You receive fake/useless documents - path fails, heat increases
                    this.state.heat = Math.min(100, this.state.heat + 25);
                    this.state.citizenshipPath = null;
                    this.state.citizenshipProgress = { stepsCompleted: [], currentStep: 0, daysRemaining: {} };
                    this.state.activeQuests = this.state.activeQuests.filter(q => q.type !== 'citizenship');
                    this.save();
                    return {
                        success: false,
                        scammed: true,
                        scamType: 'fake',
                        message: `The documents arrive... but they're obviously fake. Printed on regular paper, wrong seals, misspelled words. You've been scammed. Worse, someone reported the forgery attempt—your heat just increased. All that money, all that time, wasted.`
                    };

                default:
                    this.save();
                    return {
                        success: false,
                        scammed: true,
                        message: `Something went wrong with the deal. You lost your money.`
                    };
            }
        }

        // Mark complete
        this.state.citizenshipProgress.stepsCompleted.push(stepId);
        this.state.citizenshipProgress.currentStep = stepIndex + 1;

        // Check if path complete
        if (this.state.citizenshipProgress.currentStep >= path.steps.length) {
            return this.completeCitizenshipPath();
        }

        // Apply consequences for risky paths
        if (path.consequences && step.riskLevel) {
            if (path.consequences.heat) {
                this.state.heat += path.consequences.heat * (step.riskLevel / 5);
            }
        }

        this.save();
        return { success: true, message: `Completed: ${step.name}` };
    }

    // Complete citizenship path
    completeCitizenshipPath() {
        const path = GAME_DATA.citizenshipPaths[this.state.citizenshipPath];

        // Grant citizenship (or fake version)
        if (this.state.citizenshipPath === 'forgery') {
            this.state.hasFakeID = true;
            this.state.hasSSN = true;
            this.addItem('socialSecurityCard');
            // Fake citizenship - can be discovered
            this.state.status = 'citizen'; // Appears as citizen
            this.state.hasCitizenship = true;
            this.state.fakeCitizenship = true;
        } else {
            this.state.status = 'citizen';
            this.state.hasCitizenship = true;
            this.addItem('citizenshipCertificate');
        }

        // Marriage path gives spouse
        if (this.state.citizenshipPath === 'marriage') {
            this.state.spouse = this.generateSpouse();
            this.unlockAchievement('lover');
        }

        // Bribery path - can be blackmailed
        if (this.state.citizenshipPath === 'bribery') {
            this.state.canBeBlackmailed = true;
            this.unlockAchievement('briber');
        }

        // Forgery path achievement
        if (this.state.citizenshipPath === 'forgery') {
            this.unlockAchievement('forger');
        }

        // Move quest to completed
        this.state.activeQuests = this.state.activeQuests.filter(q => q.type !== 'citizenship');
        this.state.completedQuests.push({
            type: 'citizenship',
            pathId: this.state.citizenshipPath,
            completedDay: this.state.day
        });

        // Unlock capital
        if (!this.state.unlockedLocations.includes('capital_city')) {
            this.state.unlockedLocations.push('capital_city');
        }

        // Achievement
        this.unlockAchievement('citizen');

        this.save();
        return {
            success: true,
            message: `Congratulations! You are now a US Citizen!`,
            citizenshipGranted: true
        };
    }

    // Start endgame path
    startEndgamePath(pathId) {
        const path = GAME_DATA.endgamePaths[pathId];
        if (!path) return { success: false, message: "Path not found" };

        // Check requirements
        if (path.requirements) {
            if (path.requirements.citizenship && !this.state.hasCitizenship) {
                return { success: false, message: "Requires citizenship" };
            }
            if (path.requirements.birthCertificate && !this.state.hasBirthCertificate) {
                return { success: false, message: "Requires birth certificate" };
            }
            if (path.requirements.money && this.state.money < path.requirements.money) {
                return { success: false, message: `Requires $${path.requirements.money}` };
            }
            if (path.requirements.influence && this.state.influence < path.requirements.influence) {
                return { success: false, message: `Requires ${path.requirements.influence} influence` };
            }
            // Check skill requirements
            for (const [skill, value] of Object.entries(path.requirements)) {
                if (this.state.skills[skill] && this.state.skills[skill] < value) {
                    return { success: false, message: `Requires ${skill} level ${value}` };
                }
            }
        }

        this.state.endgamePath = pathId;
        this.state.endgameProgress = {
            currentStep: 0,
            stepsCompleted: []
        };

        this.state.activeQuests.push({
            type: 'endgame',
            pathId: pathId,
            name: path.name
        });

        this.save();
        return { success: true, message: `The final chapter begins: ${path.name}` };
    }

    // Dr. Pestein scandal system
    investigatePestein() {
        // Media contacts provide bonus to investigation
        const hasMediaContacts = this.hasItem('mediaContacts');
        const mediaBonus = hasMediaContacts ? 3 : 0;

        if (this.state.peasteinProgress === 0) {
            // First investigation - hear rumors
            this.state.peasteinProgress = 1;
            this.save();
            const extraMsg = hasMediaContacts ? " Your journalist contacts have been digging too..." : "";
            return {
                success: true,
                message: "You've heard whispers about Dr. Pestein's island and some very powerful people who visited..." + extraMsg,
                progress: 1
            };
        }

        if (this.state.peasteinProgress === 1) {
            // Find a source - media contacts make this much easier
            const skillCheck = this.state.skills.intelligence + this.state.skills.luck + mediaBonus;
            if (Math.random() * 10 < skillCheck) {
                this.state.peasteinProgress = 2;
                this.state.peasteinContacts.push('mysterious_source');
                this.save();
                const sourceMsg = hasMediaContacts
                    ? "Your journalist contact introduces you to a source. They have documents. Flight logs. Photos."
                    : "A mysterious source reaches out. They have documents. Flight logs. Photos.";
                return {
                    success: true,
                    message: sourceMsg,
                    progress: 2
                };
            }
            return { success: false, message: "You dig but find nothing concrete... yet." };
        }

        if (this.state.peasteinProgress === 2) {
            // Need money for documents - media contacts get a discount
            const cost = hasMediaContacts ? 1500 : 2000;
            if (this.state.money < cost) {
                return { success: false, message: `The source wants $${cost} for the files.${hasMediaContacts ? ' (Discounted via media contacts!)' : ''}` };
            }
            this.state.money -= cost;
            this.state.peasteinProgress = 3;
            this.save();
            return {
                success: true,
                message: "You pay for the documents. Flight logs show Trump visited Pestein's island 26 times...",
                progress: 3
            };
        }

        if (this.state.peasteinProgress === 3) {
            // Verify documents - media contacts help with verification
            const skillCheck = this.state.skills.intelligence + mediaBonus;
            if (Math.random() * 10 < skillCheck + 3) {
                this.state.peasteinProgress = 4;
                this.state.hasPeasteinEvidence = true;
                // Achievement for uncovering Pestein files
                this.unlockAchievement('pestein_truth');
                this.save();
                const verifyMsg = hasMediaContacts
                    ? "Your journalist contacts help verify the documents! Photos show Trump with Pestein at private parties. This is explosive."
                    : "Documents verified! Photos show Trump with Pestein at private parties. This is explosive.";
                return {
                    success: true,
                    message: verifyMsg,
                    progress: 4,
                    evidenceAcquired: true
                };
            }
            return { success: false, message: "Need more verification. Some documents seem tampered..." };
        }

        return { success: true, message: "You have the Pestein evidence. Use it wisely.", hasEvidence: true };
    }

    // Use Pestein evidence in campaign/scandal
    usePeasteinEvidence(context) {
        if (!this.state.hasPeasteinEvidence) {
            return { success: false, message: "You don't have the evidence" };
        }

        if (context === 'election') {
            // Massive boost in election
            this.state.influence += 50;
            this.state.peasteinUsed = true;
            // Achievements for using Pestein evidence
            this.unlockAchievement('pestein_released');
            this.unlockAchievement('scandal_master');
            this.save();
            return {
                success: true,
                message: "The Pestein files leak! Trump's approval plummets. His base... doesn't care. But independents are horrified!",
                effectOnPolls: 30
            };
        }

        if (context === 'scandal') {
            this.state.peasteinUsed = true;
            this.save();
            return {
                success: true,
                message: "You release the files to multiple news outlets. The scandal dominates the news cycle!",
                trumpDamage: 40
            };
        }

        return { success: false, message: "Invalid context" };
    }

    // Trigger random event
    triggerRandomEvent() {
        const eventKeys = Object.keys(GAME_DATA.events);
        const randomEvent = eventKeys[Math.floor(Math.random() * eventKeys.length)];
        this.eventQueue.push(GAME_DATA.events[randomEvent]);
        return GAME_DATA.events[randomEvent];
    }

    // Trigger karma-based events
    triggerKarmaEvent(type) {
        if (type === 'good') {
            // Good karma rewards - community helps you
            const goodEvents = ['community_solidarity', 'unexpected_ally', 'community_support', 'generous_tip'];
            const eventId = goodEvents[Math.floor(Math.random() * goodEvents.length)];
            if (GAME_DATA.events[eventId]) {
                this.eventQueue.push(GAME_DATA.events[eventId]);
                return GAME_DATA.events[eventId];
            }
        } else if (type === 'bad') {
            // Bad karma consequences - bad luck finds you
            const badEvents = ['drunk_patriot', 'stranger_offer', 'police_stop'];
            const eventId = badEvents[Math.floor(Math.random() * badEvents.length)];
            if (GAME_DATA.events[eventId]) {
                this.eventQueue.push(GAME_DATA.events[eventId]);
                return GAME_DATA.events[eventId];
            }
        }
        return null;
    }

    // Get karma bonus for skill checks (good karma helps, bad karma hurts)
    getKarmaBonus() {
        if (this.state.karma >= 50) return 1;      // +1 to rolls
        if (this.state.karma >= 25) return 0.5;    // +0.5 to rolls
        if (this.state.karma <= -30) return -1;    // -1 to rolls
        if (this.state.karma <= -15) return -0.5;  // -0.5 to rolls
        return 0;
    }

    // Trigger ICE encounter
    triggerICEEncounter() {
        this.eventQueue.push(GAME_DATA.events.iceRaid);
        return GAME_DATA.events.iceRaid;
    }

    // Trigger criminal job-specific event
    triggerCriminalJobEvent(jobId) {
        // Map job IDs to their specific events
        const jobEventMap = {
            'smuggling': 'package_bust',
            'forgery': 'forgery_traced',
            'chop_shop': 'chop_shop_raid',
            'gambling_den': 'gambling_den_robbery',
            'drug_runner': 'drug_deal_gone_wrong',
            'gang_enforcer': 'gang_shakedown',
            'fence_goods': 'protection_money',
            'hitman': 'undercover_cop'
        };

        // Get job-specific event or random underground event
        let eventId = jobEventMap[jobId];

        // If no specific event or 50% chance, pick a random underground event
        if (!eventId || Math.random() < 0.5) {
            const undergroundEvents = ['gang_shakedown', 'drug_deal_gone_wrong', 'undercover_cop', 'rival_gang_war', 'protection_money'];
            eventId = undergroundEvents[Math.floor(Math.random() * undergroundEvents.length)];
        }

        const event = GAME_DATA.events[eventId];
        if (event) {
            this.eventQueue.push(event);
            return event;
        }
        return null;
    }

    // Trigger police profiling stop based on player's origin
    triggerPoliceStop() {
        const origin = GAME_DATA.origins[this.state.origin];
        if (!origin) return null;

        const profilingLevel = origin.policeProfilingLevel || 0;
        // Higher profiling level = more likely to be stopped
        // Level 0: 5% chance, Level 1: 10%, Level 2: 15%, Level 3: 20%
        const stopChance = 0.05 + (profilingLevel * 0.05);

        if (Math.random() < stopChance) {
            const event = GAME_DATA.events.police_stop;
            if (event) {
                this.eventQueue.push(event);
                return event;
            }
        }
        return null;
    }

    // Check if player has a disguise item
    hasDisguise() {
        const disguiseItems = ['wig', 'fakeMoustache', 'sunglasses'];
        return disguiseItems.some(item => this.state.inventory.includes(item));
    }

    // Trigger Pestein news
    triggerPeasteinNews() {
        const peasteinNews = [
            "BREAKING: More names from Dr. Pestein's flight logs to be released",
            "Pestein case: High-profile figure rumored to be implicated",
            "Unsealed documents reveal shocking new details about Pestein Island",
            "Anonymous source claims major political figure in Pestein files",
            "Dr. Pestein case takes new turn as documents go missing from evidence room"
        ];
        this.newsQueue.push(peasteinNews[Math.floor(Math.random() * peasteinNews.length)]);
    }

    // Handle event choice
    handleEventChoice(eventId, choiceIndex) {
        const event = GAME_DATA.events[eventId];
        if (!event) return { success: false };

        const choice = event.choices[choiceIndex];
        if (!choice) return { success: false };

        // Check requirements
        if (choice.requires) {
            if (typeof choice.requires === 'string') {
                if (!this.hasItem(choice.requires) && !this.state[choice.requires]) {
                    return { success: false, message: `Requires ${choice.requires}` };
                }
            } else if (typeof choice.requires === 'object') {
                if (choice.requires.money && this.state.money < choice.requires.money) {
                    return { success: false, message: `Requires $${choice.requires.money}` };
                }
            }
        }

        // Check cost
        if (choice.cost && this.state.money < choice.cost) {
            return { success: false, message: `Requires $${choice.cost}` };
        }

        // Skill check (karma affects your luck!)
        if (choice.skill) {
            const skillValue = this.state.skills[choice.skill] || 0;
            const karmaBonus = this.getKarmaBonus(); // Good karma helps, bad karma hurts
            const roll = Math.random() * 10;

            // Grant small skill experience from using skill in events (success or fail)
            const eventSkillGain = this.grantEventSkillGain(choice.skill, 0.1);

            if (roll < skillValue + 2 + karmaBonus) {
                // Success - grant bonus skill experience
                if (eventSkillGain) {
                    this.grantEventSkillGain(choice.skill, 0.05); // Bonus for success
                }

                const effects = choice.successEffect || choice.effect || {};
                this.applyEffects(effects);
                if (choice.cost) this.state.money -= choice.cost;

                // Merge skill gain info into effects for UI display
                const returnEffects = { ...effects };
                if (eventSkillGain) {
                    returnEffects[choice.skill] = (returnEffects[choice.skill] || 0) + eventSkillGain.totalGain;
                }

                // Achievement for escaping ICE
                if (eventId === 'ice_raid' || eventId === 'last_chance') {
                    this.state.escapedICE++;
                    if (!this.hasAchievement('close_call')) {
                        this.unlockAchievement('close_call');
                    }
                    // Escape artist - escape 10 times
                    if (this.state.escapedICE >= 10 && !this.hasAchievement('escape_artist')) {
                        this.unlockAchievement('escape_artist');
                    }
                }

                this.save();
                return { success: true, message: "Success!", effects: returnEffects };
            } else {
                // Failure - still get the base skill experience for trying
                const effects = choice.failEffect || {};
                const returnEffects = { ...effects };
                if (eventSkillGain) {
                    returnEffects[choice.skill] = (returnEffects[choice.skill] || 0) + eventSkillGain.totalGain;
                }
                this.applyEffects(choice.failEffect);
                this.save();
                return { success: false, message: "Failed!", effects: returnEffects };
            }
        }

        // No skill check - direct effect
        if (choice.cost) this.state.money -= choice.cost;
        this.applyEffects(choice.effect);

        // Special handling for eviction event
        if (eventId === 'evicted') {
            // Handle eviction - player becomes homeless unless community helped
            if (choice.requires === 'communityCard' && choice.successEffect) {
                // Community helped - move to shared room
                this.state.housing = 'shared_room';
                this.state.housingPaidUntil = this.state.day + 7;
            } else {
                this.handleEviction();
            }
        }

        this.save();
        return { success: true, effects: choice.effect };
    }

    // Apply effects from events/choices
    applyEffects(effects) {
        if (!effects) return;

        for (const [key, value] of Object.entries(effects)) {
            switch (key) {
                case 'money':
                    this.state.money += value;
                    break;
                case 'health':
                    this.state.health = Math.max(0, Math.min(100, this.state.health + value));
                    break;
                case 'energy':
                    this.state.energy = Math.max(0, Math.min(100, this.state.energy + value));
                    break;
                case 'heat':
                    this.state.heat = Math.max(0, Math.min(100, this.state.heat + value));
                    break;
                case 'reputation':
                    this.state.reputation += value;
                    break;
                case 'karma':
                    this.state.karma += value;
                    break;
                case 'influence':
                    this.state.influence += value;
                    break;
                case 'globalHeat':
                    this.state.globalHeatModifier += value / 100;
                    break;
                case 'arrested':
                    // Don't process arrest here - let the UI handle it
                    // This allows for "last chance" escape events
                    break;
                case 'moneyPercent':
                    // Take a percentage of player's money (negative value = lose money)
                    const percentLoss = Math.abs(value);
                    const amountLost = Math.floor(this.state.money * (percentLoss / 100));
                    this.state.money = Math.max(0, this.state.money - amountLost);
                    break;
                case 'item':
                    this.addItem(value);
                    break;
                case 'marriageProgress':
                    this.state.marriageProgress += value;
                    break;
                case 'contacts':
                    this.state.peasteinContacts.push('new_contact');
                    break;
                case 'citizenshipBonus':
                    // Bonus progress toward citizenship (reduces days needed on active timers)
                    if (this.state.citizenshipProgress && this.state.citizenshipProgress.daysRemaining) {
                        for (const stepId in this.state.citizenshipProgress.daysRemaining) {
                            if (this.state.citizenshipProgress.daysRemaining[stepId] > 0) {
                                const reduction = Math.floor(value / 5); // 5 bonus = 1 day reduction
                                this.state.citizenshipProgress.daysRemaining[stepId] =
                                    Math.max(0, this.state.citizenshipProgress.daysRemaining[stepId] - reduction);
                            }
                        }
                    }
                    break;
                case 'citizenshipPenalty':
                    // Penalty to citizenship progress (adds days to active timers)
                    if (this.state.citizenshipProgress && this.state.citizenshipProgress.daysRemaining) {
                        for (const stepId in this.state.citizenshipProgress.daysRemaining) {
                            if (this.state.citizenshipProgress.daysRemaining[stepId] !== undefined) {
                                this.state.citizenshipProgress.daysRemaining[stepId] += Math.floor(value / 3);
                            }
                        }
                    }
                    break;
                // Handle skill gains from events
                default:
                    if (this.state.skills[key] !== undefined && typeof value === 'number') {
                        const maxSkill = 10;
                        this.state.skills[key] = Math.min(maxSkill, Math.max(0, this.state.skills[key] + value));
                    }
                    break;
            }
        }
    }

    // Grant skill experience from event interactions (with diminishing returns)
    grantEventSkillGain(skill, baseGain) {
        if (!this.state.skills[skill] && this.state.skills[skill] !== 0) return null;
        const maxSkill = 10;
        const oldSkill = this.state.skills[skill];
        if (oldSkill >= maxSkill) return null;

        const diminishingFactor = 1 - (oldSkill / maxSkill) * 0.5;
        const actualGain = baseGain * diminishingFactor;
        this.state.skills[skill] = Math.min(maxSkill, oldSkill + actualGain);

        return {
            skill: skill,
            totalGain: actualGain,
            leveledUp: Math.floor(this.state.skills[skill]) > Math.floor(oldSkill),
            newLevel: Math.floor(this.state.skills[skill])
        };
    }

    // Handle arrest
    handleArrest() {
        this.state.timesArrested++;

        // Sanctuary church protection - highest priority escape
        if (this.hasItem('sanctuaryBlessing') && Math.random() < 0.5) {
            this.state.heat = Math.max(0, this.state.heat - 10);
            return {
                released: true,
                message: "The sanctuary church hid you! ICE couldn't enter the holy ground. Heat reduced.",
                sanctuarySaved: true
            };
        }

        // Legal retainer provides better protection than just a lawyer's card
        if (this.hasItem('legalRetainer') && Math.random() < 0.45) {
            this.state.money = Math.max(0, this.state.money - 300);
            return { released: true, message: "Your retained lawyer invoked your rights and got you released! Cost: $300" };
        }

        // Check for lawyer card protection (lower chance than retainer)
        if (this.hasItem('lawyerCard') && Math.random() < 0.3) {
            this.state.money = Math.max(0, this.state.money - 500);
            return { released: true, message: "Your lawyer got you out! Cost: $500" };
        }

        // Community network can sometimes help
        if (this.hasItem('communityCard') && Math.random() < 0.2) {
            return {
                released: true,
                message: "The immigrant community network rallied to your defense! Witnesses came forward and ICE had to release you.",
                communitySaved: true
            };
        }

        // If fake citizenship, it gets discovered
        if (this.state.fakeCitizenship && Math.random() < 0.4) {
            this.state.hasCitizenship = false;
            this.state.fakeCitizenship = false;
            this.state.status = 'undocumented';
            return {
                released: false,
                message: "Your fake documents were discovered!",
                gameOver: true,
                ending: 'deported_fraud'
            };
        }

        // Regular arrest
        if (this.state.hasCitizenship) {
            // Citizens can't be deported
            this.state.money = Math.max(0, this.state.money - 200);
            return { released: true, message: "Released after paying $200 fine" };
        }

        // Game over - deportation
        return {
            released: false,
            message: "You've been detained by ICE and face deportation.",
            gameOver: true,
            ending: 'deported'
        };
    }

    // Update quest timers
    updateQuestTimers() {
        if (this.state.citizenshipProgress.daysRemaining) {
            for (const stepId in this.state.citizenshipProgress.daysRemaining) {
                if (this.state.citizenshipProgress.daysRemaining[stepId] > 0) {
                    this.state.citizenshipProgress.daysRemaining[stepId]--;
                }
            }
        }
    }

    // Show fake news
    showFakeNews() {
        const news = GAME_DATA.fakeNews[Math.floor(Math.random() * GAME_DATA.fakeNews.length)];
        this.newsQueue.push(news);
        return news;
    }

    // Get next event from queue
    getNextEvent() {
        return this.eventQueue.shift();
    }

    // Get next news from queue
    getNextNews() {
        return this.newsQueue.shift();
    }

    // Add item to inventory
    addItem(itemId) {
        if (!this.state.inventory.includes(itemId)) {
            this.state.inventory.push(itemId);

            // Apply passive effects
            const item = GAME_DATA.items[itemId];
            if (item && item.useEffect) {
                for (const [key, value] of Object.entries(item.useEffect)) {
                    if (typeof value === 'boolean') {
                        this.state[key] = value;
                    }
                }
            }
        }
    }

    // Check if has item
    hasItem(itemId) {
        return this.state.inventory.includes(itemId);
    }

    // Check for emergency funds from prepaid visa (one-time use)
    useEmergencyFunds(amountNeeded) {
        if (!this.hasItem('prepaidVisa')) {
            return { success: false };
        }
        // Prepaid visa provides up to $100 emergency funds
        const available = Math.min(100, amountNeeded);
        // Remove the prepaid visa after use (one-time emergency card)
        this.state.inventory = this.state.inventory.filter(i => i !== 'prepaidVisa');
        this.state.money += available;
        this.save();
        return {
            success: true,
            amount: available,
            message: `Used prepaid visa for $${available} emergency funds!`
        };
    }

    // Burner phone ICE warning system - reduces chance of surprise ICE encounters
    getBurnerPhoneWarning() {
        if (!this.hasItem('burnerPhone')) {
            return null;
        }
        // 60% chance the burner phone network warns you about ICE activity
        if (Math.random() < 0.6) {
            return "📱 Your burner phone buzzes: 'ICE spotted in the area. Be careful!'";
        }
        return null;
    }

    // Check if community network provides assistance
    getCommunityAssistance() {
        if (!this.hasItem('communityCard')) {
            return null;
        }
        // 30% chance community helps with various situations
        if (Math.random() < 0.3) {
            const helpTypes = [
                { type: 'money', amount: 20, message: 'Community members pooled together $20 to help you!' },
                { type: 'health', amount: 15, message: 'A community nurse treated your injuries for free.' },
                { type: 'tip', message: 'A community member shared info about a safe job opportunity.' },
                { type: 'heat', amount: -5, message: 'Community members created a distraction, helping you avoid ICE.' }
            ];
            return helpTypes[Math.floor(Math.random() * helpTypes.length)];
        }
        return null;
    }

    // Use consumable item
    useItem(itemId) {
        const item = GAME_DATA.items[itemId];
        if (!item) return { success: false, message: "Item not found" };

        if (!this.hasItem(itemId)) {
            return { success: false, message: "You don't have this item" };
        }

        if (item.consumable) {
            // Remove from inventory
            this.state.inventory = this.state.inventory.filter(i => i !== itemId);
        }

        // Apply effects
        this.applyEffects(item.useEffect);

        this.save();
        return { success: true, message: `Used ${item.name}` };
    }

    // Buy item (for shop system)
    buyItem(itemId, price) {
        if (this.state.money < price) {
            return { success: false, message: "Not enough money" };
        }

        this.state.money -= price;
        this.addItem(itemId);

        this.save();
        return { success: true, message: `Bought ${GAME_DATA.items[itemId].name}` };
    }

    // Generate spouse for marriage path
    generateSpouse() {
        const names = ['Alex', 'Jordan', 'Taylor', 'Casey', 'Morgan', 'Riley', 'Jamie', 'Sam'];
        return {
            name: names[Math.floor(Math.random() * names.length)],
            relationship: 50,
            isCitizen: true
        };
    }

    // Check achievement
    hasAchievement(achievementId) {
        return this.state.achievements.includes(achievementId);
    }

    // Unlock achievement
    unlockAchievement(achievementId) {
        if (!this.hasAchievement(achievementId)) {
            this.state.achievements.push(achievementId);
            this.save();
            return GAME_DATA.achievements[achievementId];
        }
        return null;
    }

    // === HOUSING SYSTEM ===

    // Check and process rent payment
    checkRent() {
        const housing = GAME_DATA.housing[this.state.housing];
        if (!housing) return { success: true };

        // No rent for homeless, shelter, or owned house
        if (!housing.rent && !housing.mortgage) {
            return { success: true };
        }

        const payment = housing.mortgage || housing.rent;
        const paymentType = housing.mortgage ? 'mortgage' : 'rent';

        // Check if rent is due (every 7 days)
        if (this.state.day > this.state.housingPaidUntil) {
            // Try to pay automatically
            if (this.state.money >= payment) {
                this.state.money -= payment;
                this.state.housingPaidUntil = this.state.day + 7;
                this.state.rentOverdue = 0;
                return {
                    success: true,
                    paid: payment,
                    message: `📫 ${paymentType === 'mortgage' ? 'Mortgage' : 'Rent'} paid: -$${payment}`
                };
            } else {
                // Can't afford rent
                this.state.rentOverdue++;

                if (this.state.rentOverdue >= 3 && housing.evictable) {
                    // Eviction after 3 weeks of non-payment
                    return {
                        success: false,
                        evicted: true,
                        message: `🚪 EVICTED! You couldn't pay rent for 3 weeks.`
                    };
                } else {
                    const weeksLeft = 3 - this.state.rentOverdue;
                    return {
                        success: false,
                        overdue: this.state.rentOverdue,
                        message: `⚠️ Rent overdue! $${payment} needed. ${weeksLeft} week${weeksLeft !== 1 ? 's' : ''} until eviction.`
                    };
                }
            }
        }

        return { success: true };
    }

    // Get available housing options
    getAvailableHousing() {
        const available = [];
        const currentHousing = GAME_DATA.housing[this.state.housing];

        for (const [housingId, housing] of Object.entries(GAME_DATA.housing)) {
            let canGet = true;
            let reason = '';

            // Check status requirements
            if (housing.requiresStatus) {
                const hasStatus = housing.requiresStatus.some(s => {
                    if (s === 'visa') return this.state.hasWorkVisa;
                    if (s === 'greencard') return this.state.hasGreenCard;
                    if (s === 'citizen') return this.state.hasCitizenship;
                    return false;
                });
                if (!hasStatus) {
                    canGet = false;
                    reason = 'Requires legal status';
                }
            }

            // Check karma for shelter
            if (housing.requiresKarma !== undefined && this.state.karma < housing.requiresKarma) {
                canGet = false;
                reason = 'Karma too low';
            }

            // Check money for purchase
            if (housing.purchasePrice) {
                if (this.state.money < housing.requiresMoney) {
                    canGet = false;
                    reason = `Need $${housing.requiresMoney} down payment`;
                }
            } else if (housing.deposit && housingId !== this.state.housing) {
                // Need deposit for new housing (not current)
                if (this.state.money < housing.deposit) {
                    canGet = false;
                    reason = `Need $${housing.deposit} deposit`;
                }
            }

            available.push({
                ...housing,
                id: housingId,
                canGet,
                unavailableReason: reason,
                isCurrent: housingId === this.state.housing
            });
        }

        return available;
    }

    // Change housing
    changeHousing(housingId) {
        const housing = GAME_DATA.housing[housingId];
        if (!housing) return { success: false, message: "Housing not found" };

        const available = this.getAvailableHousing();
        const housingOption = available.find(h => h.id === housingId);

        if (!housingOption.canGet) {
            return { success: false, message: housingOption.unavailableReason };
        }

        // Handle house purchase
        if (housing.purchasePrice) {
            if (this.state.money < housing.requiresMoney) {
                return { success: false, message: `Need $${housing.requiresMoney} down payment` };
            }
            this.state.money -= housing.requiresMoney;
            this.state.ownedHouse = true;
            this.state.housing = housingId;
            this.state.housingPaidUntil = this.state.day + 7;
            this.state.rentOverdue = 0;
            this.save();
            return {
                success: true,
                message: `🏡 Congratulations! You bought a house for $${housing.requiresMoney} down!`,
                cost: housing.requiresMoney
            };
        }

        // Handle rental housing
        const currentHousing = GAME_DATA.housing[this.state.housing];
        let cost = housing.deposit || 0;

        // Refund deposit from current housing if applicable
        let refund = 0;
        if (currentHousing && currentHousing.deposit && this.state.rentOverdue === 0) {
            refund = currentHousing.deposit;
        }

        const netCost = cost - refund;

        if (this.state.money < netCost) {
            return { success: false, message: `Need $${netCost} (deposit minus refund)` };
        }

        this.state.money -= netCost;
        this.state.housing = housingId;
        this.state.housingPaidUntil = this.state.day + 7;
        this.state.rentOverdue = 0;
        this.save();

        let message = `🏠 Moved to ${housing.name}!`;
        if (cost > 0) message += ` Deposit: $${cost}.`;
        if (refund > 0) message += ` Previous deposit refunded: $${refund}.`;

        return { success: true, message, cost: netCost };
    }

    // Handle eviction
    handleEviction() {
        const oldHousing = GAME_DATA.housing[this.state.housing];
        this.state.housing = 'homeless';
        this.state.housingPaidUntil = this.state.day;
        this.state.rentOverdue = 0;
        // Lose deposit
        this.state.karma -= 5; // Eviction affects reputation
        this.save();
        return {
            success: true,
            message: `You've been evicted from your ${oldHousing.name}. You lost your deposit and are now homeless.`
        };
    }

    // Get current housing info
    getCurrentHousing() {
        const housing = GAME_DATA.housing[this.state.housing];
        if (!housing) return GAME_DATA.housing.homeless;
        return {
            ...housing,
            daysUntilRent: Math.max(0, this.state.housingPaidUntil - this.state.day),
            rentOverdue: this.state.rentOverdue
        };
    }

    // === REPUTATION & RELATIONSHIP SYSTEM ===

    // Change faction reputation
    changeFactionRep(factionId, amount) {
        if (!this.state.factionRep[factionId]) return;

        const oldRep = this.state.factionRep[factionId];
        this.state.factionRep[factionId] = Math.max(-100, Math.min(100, oldRep + amount));
        this.save();

        return {
            faction: factionId,
            oldRep,
            newRep: this.state.factionRep[factionId],
            change: amount
        };
    }

    // Get faction reputation level and benefits
    getFactionStatus(factionId) {
        const faction = GAME_DATA.factions[factionId];
        if (!faction) return null;

        const rep = this.state.factionRep[factionId] || 0;

        // Find applicable benefits or penalties
        let activeEffect = null;
        let effectLevel = null;

        if (rep >= 0) {
            // Check benefits (highest applicable)
            const thresholds = [100, 75, 50, 25, 10];
            for (const threshold of thresholds) {
                if (rep >= threshold && faction.benefits[threshold]) {
                    activeEffect = faction.benefits[threshold];
                    effectLevel = threshold;
                    break;
                }
            }
        } else {
            // Check penalties (most severe applicable)
            const thresholds = ["-75", "-50", "-25"];
            for (const threshold of thresholds) {
                if (rep <= parseInt(threshold) && faction.penalties[threshold]) {
                    activeEffect = faction.penalties[threshold];
                    effectLevel = parseInt(threshold);
                    break;
                }
            }
        }

        return {
            ...faction,
            reputation: rep,
            activeEffect,
            effectLevel
        };
    }

    // Get all faction statuses
    getAllFactionStatuses() {
        const statuses = {};
        for (const factionId of Object.keys(GAME_DATA.factions)) {
            statuses[factionId] = this.getFactionStatus(factionId);
        }
        return statuses;
    }

    // Meet an NPC for the first time
    meetNPC(npcId) {
        const npc = GAME_DATA.npcs[npcId];
        if (!npc) return { success: false, message: "NPC not found" };

        if (!this.state.metNPCs.includes(npcId)) {
            this.state.metNPCs.push(npcId);
            this.state.npcRelationships[npcId] = 0;
            this.save();
            return { success: true, firstMeeting: true, npc };
        }

        return { success: true, firstMeeting: false, npc };
    }

    // Change relationship with NPC
    changeNPCRelationship(npcId, amount) {
        const npc = GAME_DATA.npcs[npcId];
        if (!npc) return { success: false, message: "NPC not found" };

        // Auto-meet if not met
        if (!this.state.metNPCs.includes(npcId)) {
            this.meetNPC(npcId);
        }

        const oldRel = this.state.npcRelationships[npcId] || 0;
        this.state.npcRelationships[npcId] = Math.max(0, Math.min(100, oldRel + amount));

        // Also affect faction reputation slightly
        if (npc.faction && amount !== 0) {
            this.changeFactionRep(npc.faction, Math.floor(amount / 3));
        }

        this.save();

        const newRel = this.state.npcRelationships[npcId];
        const oldLevel = this.getRelationshipLevel(oldRel);
        const newLevel = this.getRelationshipLevel(newRel);

        return {
            success: true,
            npcId,
            oldRel,
            newRel,
            change: amount,
            levelUp: newLevel.label !== oldLevel.label && newRel > oldRel,
            newLevel
        };
    }

    // Get relationship level from value
    getRelationshipLevel(value) {
        for (const [levelId, level] of Object.entries(GAME_DATA.relationshipLevels)) {
            if (value >= level.min && value <= level.max) {
                return { id: levelId, ...level };
            }
        }
        return GAME_DATA.relationshipLevels.stranger;
    }

    // Get NPC relationship status
    getNPCStatus(npcId) {
        const npc = GAME_DATA.npcs[npcId];
        if (!npc) return null;

        const hasMet = this.state.metNPCs.includes(npcId);
        const relationship = this.state.npcRelationships[npcId] || 0;
        const level = this.getRelationshipLevel(relationship);

        // Check if can romance
        let canRomance = false;
        let romanceBlocked = null;
        if (npc.canRomance && npc.romanceRequirements) {
            canRomance = true;
            const reqs = npc.romanceRequirements;

            if (reqs.relationshipLevel && relationship < reqs.relationshipLevel) {
                canRomance = false;
                romanceBlocked = `Need ${reqs.relationshipLevel} relationship`;
            }
            if (reqs.karma && this.state.karma < reqs.karma) {
                canRomance = false;
                romanceBlocked = `Need ${reqs.karma} karma`;
            }
            for (const [skill, value] of Object.entries(reqs)) {
                if (this.state.skills[skill] && this.state.skills[skill] < value) {
                    canRomance = false;
                    romanceBlocked = `Need ${skill} ${value}`;
                }
            }
        }

        // Get active benefits based on level
        let benefits = null;
        if (npc.benefits) {
            if (level.id === 'romantic' && npc.benefits.romantic) {
                benefits = npc.benefits.romantic;
            } else if ((level.id === 'close' || level.id === 'romantic') && npc.benefits.close) {
                benefits = npc.benefits.close;
            } else if ((level.id === 'friend' || level.id === 'close' || level.id === 'romantic') && npc.benefits.friend) {
                benefits = npc.benefits.friend;
            }
        }

        return {
            ...npc,
            hasMet,
            relationship,
            level,
            canRomance: npc.canRomance,
            romanceAvailable: canRomance,
            romanceBlocked,
            benefits,
            isRomantic: this.state.romanticPartner === npcId,
            isMarried: this.state.marriedTo === npcId
        };
    }

    // Get NPCs at current location
    getNPCsAtLocation(locationId = null) {
        const location = locationId || this.state.currentLocation;
        const npcs = [];

        for (const [npcId, npc] of Object.entries(GAME_DATA.npcs)) {
            if (npc.location === location) {
                npcs.push(this.getNPCStatus(npcId));
            }
        }

        return npcs;
    }

    // Get all met NPCs
    getMetNPCs() {
        return this.state.metNPCs.map(npcId => this.getNPCStatus(npcId));
    }

    // Start romance with NPC
    startRomance(npcId) {
        const status = this.getNPCStatus(npcId);
        if (!status) return { success: false, message: "NPC not found" };
        if (!status.canRomance) return { success: false, message: "Cannot romance this person" };
        if (!status.romanceAvailable) return { success: false, message: status.romanceBlocked };
        if (this.state.romanticPartner && this.state.romanticPartner !== npcId) {
            return { success: false, message: "You're already in a relationship" };
        }

        this.state.romanticPartner = npcId;
        this.state.npcRelationships[npcId] = Math.max(90, this.state.npcRelationships[npcId]);
        this.save();

        return {
            success: true,
            message: `You've started a romantic relationship with ${status.name}!`,
            npc: status
        };
    }

    // Marry NPC (for citizenship path)
    marryNPC(npcId) {
        const status = this.getNPCStatus(npcId);
        if (!status) return { success: false, message: "NPC not found" };
        if (!status.benefits?.marriagePath) return { success: false, message: "Cannot marry this person" };
        if (this.state.romanticPartner !== npcId) return { success: false, message: "Must be in a romantic relationship first" };

        this.state.marriedTo = npcId;
        this.state.npcRelationships[npcId] = 100;

        // Unlock marriage citizenship path benefits
        if (this.state.citizenshipPath === 'marriage') {
            // Accelerate marriage path progress
        }

        this.save();

        return {
            success: true,
            message: `Congratulations! You married ${status.name}!`,
            npc: status
        };
    }

    // Gift item to NPC
    giftToNPC(npcId, itemId) {
        const npc = GAME_DATA.npcs[npcId];
        if (!npc) return { success: false, message: "NPC not found" };
        if (!this.hasItem(itemId)) return { success: false, message: "You don't have that item" };

        // Check if NPC likes this gift
        const isLikedGift = npc.gifts && npc.gifts.includes(itemId);
        const relationshipGain = isLikedGift ? 15 : 5;

        // Remove item from inventory
        this.removeItem(itemId);

        // Increase relationship
        const result = this.changeNPCRelationship(npcId, relationshipGain);

        return {
            success: true,
            liked: isLikedGift,
            relationshipGain,
            message: isLikedGift
                ? `${npc.name} loved the gift! (+${relationshipGain} relationship)`
                : `${npc.name} appreciated the gift. (+${relationshipGain} relationship)`,
            ...result
        };
    }

    // Calculate total bonuses from relationships
    getRelationshipBonuses() {
        const bonuses = {
            payBonus: {},        // Job type pay bonuses
            heatReduction: 0,
            legalCostReduction: 0,
            communityRepBonus: 0,
            undergroundDiscount: 0,
            influenceBonus: 0,
            karmaBonus: 0,
            hasLaptop: false,
            freeFood: false,
            iceWarning: false,
            arrestProtection: 0,
            charismaBonus: 0,
            safeFromGangs: false,
            mediaProtection: false,
            peasteinBonus: false
        };

        // Sum up benefits from all NPCs
        for (const npcId of this.state.metNPCs) {
            const status = this.getNPCStatus(npcId);
            if (!status || !status.benefits) continue;

            const benefits = status.benefits;

            // Pay bonuses
            if (benefits.laborPayBonus) bonuses.payBonus.labor = (bonuses.payBonus.labor || 0) + benefits.laborPayBonus;
            if (benefits.techPayBonus) bonuses.payBonus.tech = (bonuses.payBonus.tech || 0) + benefits.techPayBonus;
            if (benefits.servicePayBonus) bonuses.payBonus.service = (bonuses.payBonus.service || 0) + benefits.servicePayBonus;
            if (benefits.streetPayBonus) bonuses.payBonus.street = (bonuses.payBonus.street || 0) + benefits.streetPayBonus;
            if (benefits.criminalPayBonus) bonuses.payBonus.criminal = (bonuses.payBonus.criminal || 0) + benefits.criminalPayBonus;

            // Other bonuses
            if (benefits.heatReduction) bonuses.heatReduction += benefits.heatReduction;
            if (benefits.legalCostReduction) bonuses.legalCostReduction += benefits.legalCostReduction;
            if (benefits.communityRepBonus) bonuses.communityRepBonus += benefits.communityRepBonus;
            if (benefits.undergroundDiscount) bonuses.undergroundDiscount += benefits.undergroundDiscount;
            if (benefits.influenceBonus) bonuses.influenceBonus += benefits.influenceBonus;
            if (benefits.karmaBonus) bonuses.karmaBonus += benefits.karmaBonus;
            if (benefits.charismaBonus) bonuses.charismaBonus += benefits.charismaBonus;
            if (benefits.arrestProtection) bonuses.arrestProtection += benefits.arrestProtection;

            // Boolean benefits
            if (benefits.hasLaptop) bonuses.hasLaptop = true;
            if (benefits.freeFood) bonuses.freeFood = true;
            if (benefits.iceWarning) bonuses.iceWarning = true;
            if (benefits.safeFromGangs) bonuses.safeFromGangs = true;
            if (benefits.mediaProtection) bonuses.mediaProtection = true;
            if (benefits.peasteinBonus) bonuses.peasteinBonus = true;
        }

        return bonuses;
    }

    // Trigger random NPC encounter at current location
    triggerNPCEncounter() {
        const npcsHere = this.getNPCsAtLocation();
        if (npcsHere.length === 0) return null;

        // 20% chance of NPC encounter
        if (Math.random() > 0.2) return null;

        // Pick a random NPC from this location
        const npc = npcsHere[Math.floor(Math.random() * npcsHere.length)];

        // Determine encounter type based on relationship
        let eventType = 'npc_encounter';
        const relationship = npc.relationship || 0;

        if (relationship >= 60 && npc.canRomance && !this.state.romanticPartner && Math.random() < 0.3) {
            eventType = 'npc_romance';
        } else if (relationship >= 30 && Math.random() < 0.4) {
            // Friend-level encounters
            const friendEvents = ['npc_opportunity', 'npc_gift', 'npc_help_request'];
            eventType = friendEvents[Math.floor(Math.random() * friendEvents.length)];
        }

        // First meeting
        if (!npc.hasMet) {
            this.meetNPC(npc.id);
            eventType = 'npc_encounter';
        }

        return {
            eventType,
            npcId: npc.id,
            npc
        };
    }

    // Handle NPC event choice result
    handleNPCEventChoice(npcId, effects) {
        if (!effects) return;

        if (effects.npcRelationship) {
            this.changeNPCRelationship(npcId, effects.npcRelationship);
        }

        if (effects.startRomance) {
            this.startRomance(npcId);
        }

        if (effects.randomItem) {
            // Give a random useful item
            const possibleItems = ['firstAidKit', 'energyDrink', 'prepaidVisa'];
            const item = possibleItems[Math.floor(Math.random() * possibleItems.length)];
            this.addItem(item);
        }
    }

    // === MENTOR & RIVAL SYSTEM ===

    // Assign mentor based on player's origin
    assignMentor() {
        const origin = this.state.origin;
        const mentors = Object.values(GAME_DATA.npcs).filter(npc => npc.isMentor);

        for (const mentor of mentors) {
            if (mentor.forOrigins && mentor.forOrigins.includes(origin)) {
                this.state.mentorId = mentor.id;
                // Auto-meet the mentor
                if (!this.state.metNPCs.includes(mentor.id)) {
                    this.state.metNPCs.push(mentor.id);
                    this.state.npcRelationships[mentor.id] = 15; // Start as acquaintance
                }
                break;
            }
        }
    }

    // Get mentor NPC data
    getMentor() {
        if (!this.state.mentorId) return null;
        const npc = GAME_DATA.npcs[this.state.mentorId];
        if (!npc) return null;
        return this.getNPCStatus(this.state.mentorId);
    }

    // Get mentor advice based on current game state
    getMentorAdvice() {
        const mentor = this.getMentor();
        if (!mentor || !mentor.mentorAdvice) return null;

        // Determine which advice to give based on state
        if (this.state.day <= 3) {
            return { type: 'newGame', message: mentor.mentorAdvice.newGame };
        }
        if (this.state.heat >= 70) {
            return { type: 'highHeat', message: mentor.mentorAdvice.highHeat };
        }
        if (this.state.money < 20) {
            return { type: 'lowMoney', message: mentor.mentorAdvice.lowMoney };
        }
        if (this.state.health < 30) {
            return { type: 'lowHealth', message: mentor.mentorAdvice.lowHealth };
        }
        return null;
    }

    // Get rival NPC data
    getRival() {
        if (!this.state.rivalId) return null;
        const npc = GAME_DATA.npcs[this.state.rivalId];
        if (!npc) return null;
        return { ...npc, wins: this.state.rivalWins, losses: this.state.rivalLosses };
    }

    // Update NPC memory after interaction
    updateNPCMemory(npcId, interactionType, outcome = null) {
        if (!this.state.npcMemory[npcId]) {
            this.state.npcMemory[npcId] = {
                firstMet: this.state.day,
                lastInteraction: this.state.day,
                helpedYou: 0,
                youHelped: 0,
                ignored: 0,
                betrayed: 0,
                gifts: 0,
                conversations: 0
            };
        }

        const memory = this.state.npcMemory[npcId];
        memory.lastInteraction = this.state.day;

        switch (interactionType) {
            case 'helped':
                memory.helpedYou++;
                break;
            case 'youHelped':
                memory.youHelped++;
                break;
            case 'ignored':
                memory.ignored++;
                break;
            case 'betrayed':
                memory.betrayed++;
                break;
            case 'gift':
                memory.gifts++;
                break;
            case 'talk':
                memory.conversations++;
                break;
        }

        if (outcome) {
            memory.lastOutcome = outcome;
        }

        this.save();
        return memory;
    }

    // Get NPC memory
    getNPCMemory(npcId) {
        return this.state.npcMemory[npcId] || null;
    }

    // Trigger mentor encounter
    triggerMentorEncounter() {
        const mentor = this.getMentor();
        if (!mentor) return null;

        // Check cooldown - mentor encounters at most every 5 days
        const memory = this.getNPCMemory(mentor.id);
        if (memory && (this.state.day - memory.lastInteraction) < 5) {
            return null;
        }

        const advice = this.getMentorAdvice();
        if (!advice) return null;

        // Create mentor event based on situation
        const mentorEvent = {
            id: `mentor_${advice.type}`,
            title: `${mentor.name} Finds You`,
            icon: mentor.icon,
            isMentorEvent: true,
            mentorId: mentor.id,
            text: advice.message,
            choices: [
                {
                    text: "Thank them",
                    effect: { karma: 3 },
                    npcEffect: { npcRelationship: 5 },
                    outcomeMessage: `${mentor.name} smiles. "That's what I'm here for. We look out for each other."`
                },
                {
                    text: "Ask for more help",
                    effect: {},
                    npcEffect: { npcRelationship: 2 },
                    outcomeMessage: this.getMentorExtraHelp(mentor, advice.type)
                },
                {
                    text: "Ignore the advice",
                    effect: { karma: -2 },
                    npcEffect: { npcRelationship: -3, ignored: true },
                    outcomeMessage: `${mentor.name} looks disappointed. "Pride will get you killed here. Remember that."`
                }
            ]
        };

        this.eventQueue.push(mentorEvent);
        this.updateNPCMemory(mentor.id, 'helped');
        return mentorEvent;
    }

    // Get mentor's extra help based on situation
    getMentorExtraHelp(mentor, adviceType) {
        switch (adviceType) {
            case 'lowMoney':
                this.state.money += 25;
                return `${mentor.name} slips you $25. "It's not much, but it'll keep you fed. Pay it forward someday."`;
            case 'highHeat':
                this.state.heat = Math.max(0, this.state.heat - 10);
                return `${mentor.name} takes you through back alleys, showing you safe routes. Your heat drops as you learn the hidden paths.`;
            case 'lowHealth':
                this.state.health = Math.min(100, this.state.health + 20);
                return `${mentor.name} takes you to a community clinic. No questions asked. The care is basic but effective.`;
            case 'newGame':
                this.state.energy = Math.min(100, this.state.energy + 30);
                return `${mentor.name} shares a meal with you and tells stories of the journey. You feel energized and ready to face this new life.`;
            default:
                return `${mentor.name} offers practical guidance that makes you feel more prepared.`;
        }
    }

    // Trigger rival encounter - progressive story-based system
    triggerRivalEncounter() {
        const rival = this.getRival();
        if (!rival) return null;

        // Initialize victor story if needed
        if (!this.state.victorStory) {
            this.state.victorStory = {
                stage: 0, relationship: 'stranger', lastChoice: null,
                victorProgress: 0, sharedMoments: 0, conflicts: 0,
                victorHasJob: false, victorHousing: 'homeless', victorMoney: 50
            };
        }

        // Progress Victor's own journey each time we check
        this.progressVictorStory();

        // Create story-appropriate encounter based on stage
        const rivalEvent = this.createProgressiveRivalEvent(rival);
        if (rivalEvent) {
            this.eventQueue.push(rivalEvent);
            this.updateNPCMemory(rival.id, 'talk');
        }
        return rivalEvent;
    }

    // Progress Victor's story independently (he's also surviving)
    progressVictorStory() {
        const vs = this.state.victorStory;
        const daysPassed = this.state.day - (this.state.lastRivalEncounter || 0);

        // Victor earns money and progresses while you don't see him
        vs.victorMoney += Math.floor(daysPassed * (15 + Math.random() * 20));
        vs.victorProgress = Math.min(100, vs.victorProgress + Math.floor(daysPassed * 0.5));

        // Victor upgrades his situation over time
        if (vs.victorMoney > 500 && vs.victorHousing === 'homeless') {
            vs.victorHousing = 'shared_room';
        } else if (vs.victorMoney > 2000 && vs.victorHousing === 'shared_room') {
            vs.victorHousing = 'apartment';
        }

        // Victor gets jobs
        if (this.state.day > 20 && !vs.victorHasJob) {
            vs.victorHasJob = Math.random() < 0.3;
        }
    }

    // Create progressive rival event based on story stage and relationship
    createProgressiveRivalEvent(rival) {
        const vs = this.state.victorStory;
        const playerMoney = this.state.money;
        const playerProgress = this.state.hasCitizenship ? 100 : (this.state.citizenshipProgress?.currentStep || 0) * 20;

        // Determine who's winning the race
        const playerAhead = playerMoney > vs.victorMoney && playerProgress > vs.victorProgress;
        const victorAhead = vs.victorMoney > playerMoney && vs.victorProgress > playerProgress;

        // Build context-aware event based on story stage
        switch (vs.stage) {
            case 0: // First meeting
                vs.stage = 1;
                return this.createFirstMeetingEvent(rival);

            case 1: // Early rivalry - establishing the dynamic
                vs.stage = 2;
                return this.createEarlyRivalryEvent(rival, vs);

            case 2: // Mid-game - checking in on progress
                vs.stage = 3;
                return this.createProgressCheckEvent(rival, vs, playerAhead, victorAhead);

            case 3: // Late game - relationship evolution based on history
                vs.stage = 4;
                return this.createRelationshipEvolutionEvent(rival, vs, playerAhead);

            case 4: // Resolution approaching
                vs.stage = 5;
                return this.createResolutionEvent(rival, vs, playerAhead);

            default: // Post-resolution - rare callbacks
                return this.createCallbackEvent(rival, vs);
        }
    }

    createFirstMeetingEvent(rival) {
        return {
            id: 'rival_first_meeting',
            title: "A Familiar Struggle",
            icon: rival.icon,
            isRivalEvent: true,
            rivalId: rival.id,
            text: `You notice another immigrant watching you at the day labor spot. He walks over - same worn clothes, same hungry look, same desperate hope in his eyes. "I'm Victor," he says. "Crossed the border three weeks ago. You?" His tone is wary but not hostile. You're both in the same boat.`,
            choices: [
                {
                    text: "Share your story",
                    effect: { karma: 3 },
                    storyEffect: { relationship: 'cautious_friend', sharedMoments: 1 },
                    outcomeMessage: `You exchange stories - the journey, the fears, the dreams. Victor nods slowly. "Maybe we can look out for each other. This place is hard enough without making enemies." You part ways with a tentative understanding.`
                },
                {
                    text: "Keep it professional",
                    effect: {},
                    storyEffect: { relationship: 'rival' },
                    outcomeMessage: `"Just trying to survive like everyone else." Victor studies you. "Fair enough. But know this - there's only so many jobs to go around. May the better man win." He walks away. The competition has begun.`
                },
                {
                    text: "Brush him off",
                    effect: { karma: -2 },
                    storyEffect: { relationship: 'enemy', conflicts: 1 },
                    outcomeMessage: `"I work alone." Victor's expression hardens. "Your choice. But remember - I tried to be friendly." He stalks off. Something tells you that you've made a mistake.`
                }
            ]
        };
    }

    createEarlyRivalryEvent(rival, vs) {
        const relationshipText = vs.relationship === 'cautious_friend'
            ? `Victor spots you and walks over. "Hey, how's it going? Found any good work lately?"`
            : vs.relationship === 'enemy'
                ? `Victor appears, blocking your path. "Well, well. Still here? I'm surprised you've lasted this long."`
                : `You run into Victor at a job site. He sizes you up, comparing your progress to his.`;

        const victorUpdate = vs.victorHasJob
            ? `He mentions he found steady work at a warehouse.`
            : `He's still hustling day labor like you.`;

        return {
            id: 'rival_early_update',
            title: "Crossing Paths",
            icon: rival.icon,
            isRivalEvent: true,
            rivalId: rival.id,
            text: `${relationshipText} ${victorUpdate} "So," he asks, "how much have you saved up? I've got $${vs.victorMoney} now."`,
            choices: [
                {
                    text: `Tell the truth ($${this.state.money})`,
                    effect: { karma: 2 },
                    storyEffect: { sharedMoments: 1 },
                    outcomeMessage: this.state.money > vs.victorMoney
                        ? `Victor whistles. "Not bad. You're doing better than me." For once, there's respect in his voice instead of competition.`
                        : `Victor smirks. "I'm ahead then. But hey, we're both still in the game. That counts for something."`
                },
                {
                    text: "Exaggerate your success",
                    effect: { karma: -3 },
                    storyEffect: { conflicts: 1 },
                    outcomeMessage: `Victor narrows his eyes. "Really? That much?" He doesn't believe you, and now he trusts you even less.`
                },
                {
                    text: "Change the subject",
                    effect: {},
                    outcomeMessage: `You deflect the question. Victor shrugs. "Playing it close to the chest. Smart, I guess." The conversation moves on to safer topics - weather, work conditions, ICE sightings.`
                }
            ]
        };
    }

    createProgressCheckEvent(rival, vs, playerAhead, victorAhead) {
        let situationText = '';
        let victorMood = '';

        if (victorAhead) {
            victorMood = 'confident';
            situationText = `Victor looks good - new clothes, confident stride. He's clearly doing well. "Got myself a ${vs.victorHousing === 'apartment' ? 'real apartment' : 'room'}," he brags. "Working on my papers too. How about you?"`;
        } else if (playerAhead) {
            victorMood = 'envious';
            situationText = `Victor looks tired, worn down. He eyes your condition with poorly-hidden envy. "Heard you're doing well," he says flatly. "Must be nice."`;
        } else {
            victorMood = 'neutral';
            situationText = `You and Victor are in similar shape - both struggling, both surviving. "Still here," he says with a tired smile. "That's something, right?"`;
        }

        const choices = victorMood === 'envious' ? [
            {
                text: "Offer to help him",
                effect: { karma: 5, money: -50 },
                storyEffect: { relationship: 'cautious_friend', sharedMoments: 2 },
                outcomeMessage: `You slip Victor $50. "We're both fighting the same fight." His eyes widen in surprise, then soften. "I... thanks. I won't forget this." Something shifts between you.`
            },
            {
                text: "Give him advice",
                effect: { karma: 2 },
                storyEffect: { sharedMoments: 1 },
                outcomeMessage: `You share tips about jobs and safe areas. Victor listens intently. "Maybe you're not so bad after all," he admits.`
            },
            {
                text: "Enjoy your advantage",
                effect: { karma: -3 },
                storyEffect: { relationship: 'enemy', conflicts: 1 },
                outcomeMessage: `"Maybe you should work harder." Victor's face hardens. "I'll remember that when our positions are reversed." He walks away, bitter.`
            }
        ] : [
            {
                text: "Acknowledge his success",
                effect: { karma: 2 },
                storyEffect: { sharedMoments: 1 },
                outcomeMessage: victorAhead
                    ? `"You're doing well. Good for you." Victor seems surprised by the sincerity. "Thanks. You'll get there too. Keep grinding."`
                    : `You both acknowledge the struggle. There's a moment of solidarity between fellow survivors.`
            },
            {
                text: "Ask for tips",
                effect: {},
                storyEffect: { sharedMoments: 1 },
                outcomeMessage: victorAhead
                    ? `Victor, flattered, shares some of his strategies. "Don't tell anyone I helped you," he jokes. But he means it.`
                    : `You exchange survival tips. Two immigrants helping each other, despite everything.`
            },
            {
                text: "Maintain distance",
                effect: {},
                outcomeMessage: `You keep the conversation brief and move on. Victor watches you go, expression unreadable.`
            }
        ];

        return {
            id: 'rival_progress_check',
            title: victorAhead ? "Victor's Rise" : playerAhead ? "Roles Reversed" : "Parallel Paths",
            icon: rival.icon,
            isRivalEvent: true,
            rivalId: rival.id,
            text: situationText,
            choices
        };
    }

    createRelationshipEvolutionEvent(rival, vs, playerAhead) {
        // Relationship evolves based on accumulated choices
        const isFriendly = vs.sharedMoments > vs.conflicts;
        const isHostile = vs.conflicts > vs.sharedMoments + 1;

        if (isFriendly) {
            vs.relationship = 'grudging_respect';
            return {
                id: 'rival_friendship',
                title: "Unexpected Alliance",
                icon: rival.icon,
                isRivalEvent: true,
                rivalId: rival.id,
                text: `Victor finds you in a quiet moment. "Look, I've been thinking. We started as competitors, but... you've been decent to me. More than most." He pauses awkwardly. "If you ever need backup - with ICE, with anything - you can count on me."`,
                choices: [
                    {
                        text: "Accept his friendship",
                        effect: { karma: 5 },
                        storyEffect: { relationship: 'friend', sharedMoments: 2 },
                        outcomeMessage: `You shake hands firmly. "Same goes for you, Victor." For the first time, it feels like you have a real ally in this country.`
                    },
                    {
                        text: "Appreciate it, but stay cautious",
                        effect: { karma: 1 },
                        storyEffect: { relationship: 'grudging_respect' },
                        outcomeMessage: `"I appreciate that, Victor. Let's just take it one day at a time." He nods, understanding. Trust is earned slowly here.`
                    }
                ]
            };
        } else if (isHostile) {
            vs.relationship = 'enemy';
            return {
                id: 'rival_confrontation',
                title: "Bad Blood",
                icon: rival.icon,
                isRivalEvent: true,
                rivalId: rival.id,
                text: `Victor confronts you, anger barely contained. "I've tried to be civil, but you keep pushing. Every chance you get, you make things harder for me." His fists are clenched. "This ends now. One way or another."`,
                choices: [
                    {
                        text: "Try to defuse",
                        effect: { karma: 3 },
                        skill: "charisma",
                        successEffect: { karma: 5 },
                        failEffect: { health: -10 },
                        successMessage: `Your calm words cut through his anger. Victor exhales slowly. "Maybe I overreacted. But stay out of my way." He leaves, but the immediate danger passes.`,
                        failMessage: `Victor doesn't listen. A shove turns into a fight. You both end up bruised. The enmity between you is now permanent.`
                    },
                    {
                        text: "Stand your ground",
                        effect: {},
                        skill: "strength",
                        successEffect: { reputation: 5 },
                        failEffect: { health: -15, reputation: -5 },
                        successMessage: `You don't back down. Victor sees the steel in your eyes and reconsiders. "Fine. We'll settle this another way." He backs off, but respects your strength.`,
                        failMessage: `Victor is stronger than he looks. You lose the fight and your dignity. Word spreads that Victor got the better of you.`
                    },
                    {
                        text: "Apologize sincerely",
                        effect: { karma: 5 },
                        storyEffect: { relationship: 'rival', conflicts: -1 },
                        outcomeMessage: `"You're right. I've been unfair." The apology catches Victor off guard. "I... didn't expect that." He walks away, confused but no longer hostile.`
                    }
                ]
            };
        } else {
            // Neutral - competitive but respectful
            return {
                id: 'rival_respect',
                title: "Worthy Opponents",
                icon: rival.icon,
                isRivalEvent: true,
                rivalId: rival.id,
                text: `You and Victor cross paths again. Neither of you has a clear advantage - you're both survivors. "You know," Victor says, "in another life, we might have been friends. But here..." He shrugs. "May the best immigrant win."`,
                choices: [
                    {
                        text: "Agree to fair competition",
                        effect: { karma: 2 },
                        storyEffect: { relationship: 'rival' },
                        outcomeMessage: `You shake on it. Competition, but honorable. "No dirty tricks," Victor agrees. "Just hard work." It's the immigrant's code.`
                    },
                    {
                        text: "Suggest you're both winners just for surviving",
                        effect: { karma: 3 },
                        storyEffect: { sharedMoments: 1 },
                        outcomeMessage: `Victor considers this and laughs - a real laugh. "You know what? You're right. We're both still here. That's the real victory."`
                    }
                ]
            };
        }
    }

    createResolutionEvent(rival, vs, playerAhead) {
        const isFriend = vs.relationship === 'friend' || vs.relationship === 'cautious_friend';
        const isEnemy = vs.relationship === 'enemy';

        if (this.state.hasCitizenship && vs.victorProgress < 50) {
            // Player won the race
            return {
                id: 'rival_you_won',
                title: "The Finish Line",
                icon: rival.icon,
                isRivalEvent: true,
                rivalId: rival.id,
                text: `Victor hears about your citizenship. He finds you, expression complex. "${isFriend ? 'Congratulations, friend. You made it.' : isEnemy ? 'So you won. Enjoy it.' : 'You did it. You actually did it.'}" His own papers are still years away.`,
                choices: isFriend ? [
                    {
                        text: "Offer to help with his application",
                        effect: { karma: 10, money: -200 },
                        outcomeMessage: `"Let me help you with lawyer fees." Victor's eyes water. "I'll never forget this. Never." You've gained a friend for life.`
                    },
                    {
                        text: "Encourage him to keep fighting",
                        effect: { karma: 5 },
                        outcomeMessage: `"Your turn is coming, Victor. Don't give up." He nods, renewed determination in his eyes. "I won't. Thanks to you, I know it's possible."`
                    }
                ] : [
                    {
                        text: "Wish him luck",
                        effect: { karma: 2 },
                        outcomeMessage: `"Good luck with yours, Victor." He nods stiffly. ${isEnemy ? '"Don\'t need your luck."' : '"Thanks. Maybe I\'ll get there someday."'}`
                    },
                    {
                        text: "Say nothing",
                        effect: {},
                        outcomeMessage: `You simply nod. There's nothing left to say. The competition is over.`
                    }
                ]
            };
        } else if (vs.victorProgress >= 80) {
            // Victor is close to winning
            return {
                id: 'rival_victor_winning',
                title: "Victor's Triumph",
                icon: rival.icon,
                isRivalEvent: true,
                rivalId: rival.id,
                text: `Victor finds you, beaming. "My lawyer says my green card is almost approved! After everything..." He pauses, looking at you. "${isFriend ? 'I couldn\'t have done it without the hope you gave me.' : 'I told you I\'d win.'}"`,
                choices: isFriend ? [
                    {
                        text: "Celebrate with him",
                        effect: { karma: 5, energy: -10 },
                        outcomeMessage: `You share a drink and stories. Victor promises to help you once he's settled. "We immigrants stick together," he says. "Always."`
                    },
                    {
                        text: "Congratulate him sincerely",
                        effect: { karma: 3 },
                        outcomeMessage: `"You earned it, Victor. Every bit of it." He grins. "You'll be next. I know it."`
                    }
                ] : [
                    {
                        text: "Congratulate him",
                        effect: { karma: 2 },
                        outcomeMessage: isEnemy
                            ? `The words taste bitter, but you say them anyway. Victor smirks but accepts. "Thanks. Better luck next time."`
                            : `"Well done, Victor." He nods respectfully. "The race isn't over for you yet."`
                    },
                    {
                        text: "Walk away",
                        effect: { karma: -1 },
                        outcomeMessage: `You can't face his victory. Victor calls after you: "${isEnemy ? 'Sore loser!' : 'Hey - don\'t give up!'}"`
                    }
                ]
            };
        }

        // Neither has won yet - mutual encouragement
        return {
            id: 'rival_still_fighting',
            title: "Still in the Fight",
            icon: rival.icon,
            isRivalEvent: true,
            rivalId: rival.id,
            text: `You and Victor meet again. Neither of you has reached citizenship yet, but you're both still here, still fighting. "Funny," Victor says, "we've been at this for a while now. ${isFriend ? 'Glad you\'re still around.' : 'Still my competition, I guess.'}"`,
            choices: [
                {
                    text: "Share your hopes for the future",
                    effect: { karma: 2 },
                    storyEffect: { sharedMoments: 1 },
                    outcomeMessage: `You talk about what citizenship would mean - safety, stability, finally belonging. Victor listens, shares his own dreams. For a moment, you're not rivals. Just two people with the same hope.`
                },
                {
                    text: "Focus on the present",
                    effect: {},
                    outcomeMessage: `"One day at a time," you agree. Victor nods. "That's all any of us can do."`
                }
            ]
        };
    }

    createCallbackEvent(rival, vs) {
        // Post-resolution occasional check-ins
        const isFriend = vs.relationship === 'friend';
        return {
            id: 'rival_callback',
            title: "Old Acquaintance",
            icon: rival.icon,
            isRivalEvent: true,
            rivalId: rival.id,
            text: isFriend
                ? `Victor calls you out of the blue. "Hey! Just checking in. How's life treating you? We should grab a beer sometime - compare battle scars."`
                : `You spot Victor across the street. He's changed - looks more settled. He notices you too and gives a ${vs.relationship === 'enemy' ? 'curt nod before walking away' : 'small wave'}.`,
            choices: isFriend ? [
                {
                    text: "Catch up with him",
                    effect: { karma: 2, energy: -5 },
                    outcomeMessage: `You spend an hour reminiscing. The struggle bonded you in ways neither expected. "To surviving," Victor toasts.`
                },
                {
                    text: "Rain check",
                    effect: {},
                    outcomeMessage: `"Busy right now, but soon." Victor understands. "No worries. The offer stands."`
                }
            ] : [
                {
                    text: "Acknowledge him",
                    effect: {},
                    outcomeMessage: `A brief nod passes between you. The history is there, but it's in the past now.`
                }
            ]
        };
    }

    // Legacy function - keeping for compatibility but redirecting to new system
    createRivalEvent(rival, encounterType) {
        // Redirect old calls to new progressive system
        return this.createProgressiveRivalEvent(rival);
    }

    // Handle rival event outcome
    handleRivalEventOutcome(eventId, won) {
        if (won) {
            this.state.rivalWins = (this.state.rivalWins || 0) + 1;
        } else {
            this.state.rivalLosses = (this.state.rivalLosses || 0) + 1;
        }
        this.save();
    }

    // Remove item from inventory (for gifting)
    removeItem(itemId) {
        const index = this.state.inventory.indexOf(itemId);
        if (index > -1) {
            this.state.inventory.splice(index, 1);
            this.save();
            return true;
        }
        return false;
    }

    // Get available jobs for current location
    getAvailableJobs() {
        const location = GAME_DATA.locations[this.state.currentLocation];
        if (!location) return [];

        // Get housing restrictions
        const housing = GAME_DATA.housing[this.state.housing];
        const housingEffects = housing ? housing.effects : {};
        const jobPenalty = housingEffects.jobPenalty || [];

        const jobs = [];
        for (const jobType of location.jobTypes) {
            if (GAME_DATA.jobs[jobType]) {
                for (const job of GAME_DATA.jobs[jobType]) {
                    // Check requirements
                    let available = true;
                    let reason = '';

                    // Check housing restrictions on job types
                    if (jobPenalty.includes(jobType)) {
                        available = false;
                        reason = `Needs better housing`;
                    }

                    if (job.requires) {
                        for (const [req, value] of Object.entries(job.requires)) {
                            if (req === 'hasCar' && !this.state.hasCar) {
                                available = false;
                                reason = 'Needs car';
                            } else if (req === 'hasLaptop' && !this.state.hasLaptop) {
                                available = false;
                                reason = 'Needs laptop';
                            } else if (req === 'hasCitizenship' && !this.state.hasCitizenship) {
                                available = false;
                                reason = 'Needs citizenship';
                            } else if (this.state.skills[req] !== undefined && this.state.skills[req] < value) {
                                available = false;
                                const currentSkill = Math.floor(this.state.skills[req]);
                                reason = `Needs ${req} ${value} (you: ${currentSkill})`;
                            }
                        }
                    }

                    jobs.push({
                        ...job,
                        type: jobType,
                        available,
                        unavailableReason: reason
                    });
                }
            }
        }

        return jobs;
    }

    // Get game stats for endgame
    getGameStats() {
        return {
            daysPlayed: this.state.day,
            moneyEarned: this.state.moneyEarned,
            jobsCompleted: this.state.jobsCompleted,
            timesArrested: this.state.timesArrested,
            escapedICE: this.state.escapedICE,
            achievements: this.state.achievements.length
        };
    }

    // Check win condition
    checkWinCondition() {
        if (this.state.trumpDefeated) {
            return { won: true, ending: this.state.endgamePath };
        }
        if (this.state.isPresident) {
            return { won: true, ending: 'president' };
        }
        return { won: false };
    }

    // Handle death
    handleDeath() {
        return {
            gameOver: true,
            ending: 'death',
            message: "Your journey ends here. America wasn't kind to you.",
            stats: this.getGameStats()
        };
    }

    // Rest action
    rest() {
        // Apply housing energy recovery bonus
        const housing = GAME_DATA.housing[this.state.housing];
        const energyRecovery = housing ? (housing.effects.energyRecovery || 1) : 1;
        const maxEnergy = housing ? (housing.effects.maxEnergy || 100) : 100;

        this.state.energy = Math.min(maxEnergy, this.state.energy + Math.floor(50 * energyRecovery));
        this.state.health = Math.min(100, this.state.health + 10);

        const dayResult = this.advanceDay();
        return {
            success: true,
            message: "You rest and recover.",
            evicted: dayResult.evicted
        };
    }
}

// Make it available globally
if (typeof window !== 'undefined') {
    window.MigrantManiaGame = MigrantManiaGame;
}

// =====================================================================
//  CRP:NG - ILLEGAL CIVILIAN RULES OF ENGAGEMENT
//  Edit everything on the page here. Save, then refresh the page.
// =====================================================================
//
//  HOW IT WORKS
//  - Each section in "sections" is one big card on the page (01, 02, 03...).
//    Add, remove or move a section and the numbers and "Jump to" menu update by themselves.
//  - A section has a "title", optional "content" and optional "subsections".
//  - A subsection has a "title", an optional "badge" (small tag next to the title) and "content".
//
//  WHAT CAN GO IN "content" (in any order):
//    "Some text"                                   -> a paragraph
//    { rules: ["Rule one", "Rule two"] }           -> a list of rules
//    { rules: [{ text: "Rule", sub: ["a", "b"] }] } -> a rule with smaller points under it
//    { note: "Examples", rules: ["...", "..."] }   -> a grey box with a label and a list
//    { note: "Restriction", text: "...", warn: true } -> a highlighted warning box
//    { jumpLinks: true }                           -> buttons that jump to this section's subsections
//    { badges: ["24-hour deadline"] }              -> small tags
//
//  TEXT TIPS
//  - Put **double stars** around words to make them bold.
//  - Links: [text to show](https://example.com)
//  - Every piece of text needs "quotes" around it and a comma after it.
//    If your text has a " inside it, write it as \"  (example: "Using \"he killed my friend\" as a reason")
// =====================================================================

window.ROE = {
  // ----- Background -----
  backgroundImage: "banner.jpg",
  backgroundVideo: "",      // or put an .mp4 here (next to index.html) to use a video instead
  backgroundBlur: 22,       // how blurry: 0 = sharp, 20 = soft, 40 = very blurry
  backgroundDarkness: 0.6,  // how dark: 0 = full brightness, 0.6 = dim, 0.9 = almost black
  snow: true,               // slow falling snow: true or false

  // ----- Top of the page -----
  pageTitle: "CRP:NG | Illegal Civilian ROE",
  kicker: "CRP:NG · ILLEGAL CIVILIANS",
  title: "Illegal Civilian ROE",
  tagline: "Chicago Roleplay · New Generation",
  subtitle: "Requirements, guidelines and rules of engagement for the CRP:NG Illegal Civilian Scheme.",

  // Small facts under the title. Delete them all (stats: []) to hide this row.
  stats: [
    { value: "4 / 7", label: "attacks per week (T1 / T2)" },
    { value: "12h", label: "player cooldown" },
    { value: "3 min", label: "clips" },
  ],

  // ----- Bottom of the page -----
  footerNote: "Chicago Roleplay: New Generation · Illegal Civilian Management has final discretion.",
  footerLinks: [
    { label: "Server Guidelines", url: "https://pxckdev.github.io/chicago-server-guidelines/" },
    { label: "Faction ROE", url: "https://pxckdev.github.io/chicago-faction-roe/" },
  ],

  // ----- The rules -----
  sections: [
    {
      title: "Scheme Requirements & Guidelines",
      content: [
        { note: "Warning", text: "Abuse of the Illegal Civilian Scheme will result in immediate removal and a **permanent blacklist** from the program.", warn: true },
        {
          rules: [
            "You must have a thread posted showcasing the background history of your character or group, with up-to-date information on how you will roleplay this character or illegal group.",
            "Decide the type of character you plan to portray within this scheme and include it in your background explanation. Some examples: Fraud Specialist, Ammunitions & Arms Expert / Dealer, Street Racer or Illegal Vehicle Technician, Narcotics Smuggler, Natural Kingpin, One Man Army, Loyal Soldier, Brotherhood, etc. The possibilities are endless. Your roleplay creativity should have no limits as long as it stays within server rules.",
            "You need at least **20 validated interactions** (positive or negative) logged with clips on the forums for your character or illegal group to be eligible to officially join the scheme. This does not mean you will automatically be accepted. We prefer everything posted as clips, **at least 3 minutes long**. Your thread should be made up of clips showing your positive and negative interactions, along with your character's development.",
            "Repeated low-effort or poor-quality roleplay interactions may result in removal from the scheme at the discretion of Illegal Civilian Management.",
            "When logging an interaction, the clip must be **no less than 3 minutes** long, or a detailed screenshot with a brief explanation of the interaction (**80 words minimum**) must be included in the post. Posted interactions that don't follow these guidelines will be deleted by Illegal Civilian Management.",
            "After **7 days** of inactivity, you will be contacted by Illegal Civilian Management. After **14 days** of inactivity, your thread will be locked and archived permanently.",
            "Illegal Civilians and members of Illegal Civilian Groups may not have another character in the Police Department or Department of Justice. Another character in Emergency Medical Services (EMS) is fine.",
            "An individual illegal civilian accepted into the CRP:NG Individual Illegal Civilian Scheme cannot also roleplay being in an illegal civilian group.",
            "Scheme drops happen **every two weeks on Friday only**. If you don't contact Illegal Civilian Management to get your drop on the set day, you missed that drop.",
            "All interactions with and without a weapon must be clipped and logged on your thread. Failing to do so will result in removal from the scheme, your character being killed and your weapons removed. This includes all attacks and robberies you carry out on this character or within this group. All individual character threads stay private; group threads are visible to the community.",
            "Any weapons / ammo bought or sold must be logged for CRP:NG Illegal Civilian Management to monitor. If you lose a firearm provided by the scheme, it will be replaced on the next drop date. All weapon losses must be verifiable with a **3-minute clip**. Suspicious losses may be denied. Sold weapons will not be replaced. Faking a weapon loss to get extra weapons will result in punishment.",
            "Illegal Civilians and Illegal Civilian Groups may purchase a maximum of **four firearms per week** before reaching their purchase limit.",
            "After a trade or sale with a specific faction, Illegal Civilian or Illegal Civilian Group, you must wait **7 days** before another trade or sale with that same party. Breaching this will result in **punishment**.",
            "Illegal Civilians may roleplay being from a \"hood\" of an official faction, but if you want to take part in that faction's beef(s), you will be removed from the scheme and told to join that faction. You shouldn't be sitting on the block all day and night gangbanging with a faction while roleplaying as an illegal civ. You are an illegal civilian with your own storyline, beefs and interactions.",
            "Illegal Civilian Groups must have their own \"territory\" where they reside. It can be a small residential space; it doesn't have to be a whole neighborhood like a faction's turf. Entire groups should not roleplay on an official faction's turf. The Chicago Roleplay map is very large, so you should have your own area where most of your roleplay happens. Choose carefully: if a faction picks your location, Illegal Civilian Management may ask you to relocate. We've added many smaller Chicago-style areas to prevent this. You do **not** have to roleplay in a low-income environment.",
            "**All attacks must be logged on your thread. Failing to do so will result in punishment.**",
            "You must stay in the server **30 minutes** after initiating an attack. The same applies for defense. An attack is initiated once the first shot is fired or a weapon is used offensively toward another player.",
            "Illegal Civilians and Illegal Civilian Groups are limited to **4 deathmatching attacks per week**. Firing a weapon anywhere in the server automatically puts you on a universal **Player Cooldown**: you must wait **12 hours** before another shootout, unless you are on defense. Once an Illegal Civilian or Illegal Civilian Group reaches **Tier 2**, they may do up to **7 deathmatching attacks per week**. The 12-hour cooldown between attacks still applies. All of these must be logged in your illegal character or group thread.",
            "You may rebrand your Illegal Civilian Group **one time**. After one complete rebrand you're locked into that concept until L&A'd. (A rebrand does not reset tier progress.)",
            "Weekly limits for attacks, purchases, trades and sales **reset every Sunday**.",
          ],
        },
      ],
    },
    {
      title: "Gunplay",
      content: [
        "Gunplay is any roleplay interaction involving a firearm where a player draws, aims, points, threatens, fires or otherwise uses a gun against another player. Gunplay must be supported by proper roleplay and follow all applicable server rules, including these Rules of Engagement.",
        {
          note: "Examples of gunplay",
          rules: [
            "Drawing a firearm during a confrontation.",
            "Pointing a gun at another player.",
            "Threatening someone with a firearm drawn.",
            "Firing shots at another player.",
            "Using a firearm during an active conflict.",
            "Shooting from a vehicle or while being pursued.",
          ],
        },
      ],
    },
    {
      title: "Attack Definitions & General Rules",
      content: [
        "An **Attack** is any situation where a firearm or weapon is used offensively toward another player with the intent to harm, threaten or kill. Firing a weapon toward another player counts as an Attack, even if nobody is killed.",
        {
          rules: [
            "Shooting for roleplay purposes counts as an Attack.",
            "Every Attack must be properly logged and clipped on the right Illegal Civilian or Illegal Civilian Group thread.",
            "The maximum number of people intentionally killed during an Attack is **4**.",
            "If more than 4 people are unintentionally killed, the last user will be revived. No refund is given for the extra death.",
            "If both sides (Group vs. Faction) actively engage in a shootout, the normal 4-kill limit does not apply.",
            "You may not Attack a faction on **probation**, unless the probationary faction / group brings it on itself, such as by disrespecting deceased members.",
            "All Attacks must have sufficient, realistic and developed roleplay behind them.",
            "Poor escalation, unrealistic roleplay or insufficient reasoning may result in punishment, removal from the Illegal Civilian Scheme or other administrative action.",
          ],
        },
      ],
    },
    {
      title: "Pinpointing",
      content: [
        "Pinpointing is getting legitimate IC information about the specific person, faction, location, vehicle, clothing or other identifying information connected to a potential target.",
        {
          rules: [
            { text: "Pinpointing must be based only on in-character knowledge.", sub: ["Known hangout locations, apartments, vehicles, outfits, descriptions and identifiable individuals may count as legitimate pinpointing."] },
            "Nametags may be used as a form of pinpointing.",
            "The Masked Identity skill stops the nametag from being roleplayed when it applies.",
            "Illegal Civilians and Illegal Civilian Groups must pinpoint the **exact individual** they intend to Attack if there are fewer than 6 present.",
            "If **6 or more** members of a group / faction are actively on their turf, the attacking group may attack without pinpointing a specific person.",
            "If a group has established IC knowledge that opposing members are inside a specific location, they may act on it without repeatedly pinpointing the location.",
            "OOC information, Discord, streams, reports or other non-IC sources may **not** be used as the basis for pinpointing.",
          ],
        },
      ],
    },
    {
      title: "Negative Interactions & Escalation",
      content: [
        "Illegal Civilians and Illegal Civilian Groups must have at least **5 meaningful negative interactions** before a shootout with another faction, Illegal Civilian or Illegal Civilian Group.",
        {
          rules: [
            "Simple arguments don't automatically count as meaningful negative interactions.",
            "The 5-interaction requirement is void if established gunplay has already happened between the parties.",
            "Directly disrespecting, dissing or intentionally provoking a deceased character linked to another group makes you liable for an Attack without needing 5 interactions.",
            "Revenge, conflict and hostile actions must be based on meaningful IC reasoning and development.",
            "One-line reasons like \"he killed my best friend\" are not enough without proper IC development, investigation, evidence or a meaningful connection.",
            "**Poor Escalation** is any Attack without enough buildup, reasoning or meaningful roleplay.",
            "All Attacks must have realistic, developed roleplay leading into them.",
          ],
        },
      ],
    },
    {
      title: "Attacks & Cooldowns",
      content: [
        { badges: ["4 per week at Tier 1", "7 per week at Tier 2", "12-hour cooldown"] },
        "Illegal Civilians and Illegal Civilian Groups are limited to **4 Deathmatching Attacks per week at Tier 1**, and **7 per week once they reach Tier 2**.",
        {
          rules: [
            "There is a **12-hour cooldown** between Deathmatching Attacks.",
            "Firing a weapon offensively puts you on a universal **12-hour Player Cooldown** before another shootout.",
            "The cooldown applies whether the Attack was against a faction, Illegal Civilian or Illegal Civilian Group.",
            "Legitimate self-defense is exempt from the cooldown when responding to an immediate threat.",
            "If the opposing group hasn't retaliated, an Illegal Civilian or Illegal Civilian Group may do a **double Attack after 72 hours** (3 calendar days).",
            "You may not repeatedly Attack the same opposing party before the 72 hours have passed. You will be punished if this is reported.",
            "The 72-hour double-Attack rule only applies to Deathmatching Attacks, not Robberies.",
            "Weekly Attack limits **reset every Sunday**.",
            "All Attacks must be logged on the right Illegal Civilian character or group thread.",
          ],
        },
      ],
    },
    {
      title: "Attack Participation & Group Limits",
      content: [
        {
          rules: [
            "A maximum of **4 participants** may intentionally take part in an Attack, unless an approved exception applies (such as legitimate defense or mutual combat).",
            "Only Illegal Civilians accepted into the Illegal Civilian Scheme may join faction members in faction-related Attacks.",
            "If an Illegal Civilian joins an Attack with faction members, it counts toward the Illegal Civilian's weekly Attack limit.",
            "Illegal Civilian Groups may play defense, attack and act as a formal ally for a faction in the Business Ties Faction Scheme. Allies must be approved by both ICM and Faction Management before any defense or attacking happens with the group and faction.",
            "Illegal Civilians may not sit on, patrol, scout or position themselves around faction turf to gather information or prepare for an incoming Attack.",
            "Illegal Civilians may roleplay or associate with factions, but may not essentially act as faction members while staying in the Illegal Civilian Scheme.",
            "If an Illegal Civilian's main roleplay becomes taking part in a faction's ongoing beefs, Illegal Civilian Management may remove them from the Scheme and tell them to join the faction.",
          ],
        },
      ],
    },
    {
      title: "Faction Participation & Backdoor RP",
      content: [
        {
          rules: [
            "Only faction members may take part in faction Attacks, unless the participant is an Illegal Civilian accepted into the Illegal Civilian Scheme.",
            "Illegal Civilians joining faction members count that Attack toward their weekly Attacks.",
            "Illegal Civilians must have sufficient evidence and legitimate IC development to join faction Attacks through Backdoor RP.",
            "Backdoor RP must have legitimate IC development leading into the action.",
            "Backdoor RP does not count toward the 4-person Attack limit, unless the person doing the Backdoor RP uses or fires a weapon.",
            "Illegal Civilians may not use Backdoor RP as a loophole to get around faction limits, cooldowns, escalation requirements or any other Rules of Engagement.",
          ],
        },
      ],
    },
    {
      title: "Hostile Environment & Mutual Combat",
      content: [
        "A **Hostile Environment** happens when a group deliberately enters another group's established area or faction turf to create hostility, provoke a reaction or escalate an existing conflict.",
        {
          note: "Hostile actions may include",
          rules: [
            "Putting an opposing member into death mode.",
            "Chasing opposing members on foot or in vehicles.",
            "Verbally dissing or provoking an opposing group.",
            "Repeatedly spinning opposing turf after the faction / group reacts.",
            "Entering opposing turf specifically to instigate or provoke a reaction.",
            "Heavily trooping through opposing turf where an established beef already exists.",
            "Deliberately provoking another group into Attacking just to get around escalation requirements.",
          ],
        },
        "The group that creates the Hostile Environment may be placed under the applicable **72-hour cooldown**.",
        {
          rules: [
            "Members not taking part in an Attack may not deliberately scout, spin or gather information from an opposing faction / group's turf.",
            "Turf camping is prohibited.",
            "Members may not linger on opposing turf after an Attack or situation to create more interactions.",
            "Defense of a group's turf must stay realistic and reasonable.",
            "Roadblocks, constant patrols, roof camping or other excessive defensive tactics are prohibited.",
            "Illegal Civilian Groups may not purposely sit on a faction's turf after learning that an opposing party plans to Attack that faction.",
          ],
        },
      ],
      subsections: [
        {
          title: "Mutual Combat",
          content: [
            "Mutual Combat happens when both sides are actively in the same area and an organically developed hostile interaction leads to a shootout.",
            {
              rules: [
                "Mutual Combat must still be backed by sufficient IC roleplay and escalation.",
                "Mutual Combat may not be used to get around pinpointing, escalation requirements, Attack limits or cooldowns.",
              ],
            },
          ],
        },
      ],
    },
    {
      title: "Robbery, Kidnapping & Torture",
      content: [
        "A **Robbery** is an interaction where a faction / group member tries to rob another player.",
        {
          rules: [
            "Robberies must follow all server-wide robbery rules and cooldowns.",
            "Robberies don't count toward the Deathmatching Attack limit unless gunfire is used offensively.",
            "Showing or pointing a firearm during a Robbery doesn't automatically make it a Deathmatching Attack.",
            "If a weapon is fired offensively toward another player, it becomes a Deathmatching Attack.",
            "A Robbery inside another established SET turf may count as a Hostile Environment and put the attacking group under the applicable Deathmatching cooldown.",
            "Kidnapping is part of Robbery. You may kidnap and rob a player, but you may **not** kidnap someone just to execute or kill them.",
            "**Torture roleplay** falls under Obscene Roleplay and cannot be done at all.",
            "Players may not take inventory items from an unconscious player after knocking them out. Only appropriate physical items, such as shoes or clothing, may be taken, and this must be properly roleplayed with /me and /do.",
            "Every Robbery involving an Illegal Civilian or Illegal Civilian Group must be properly logged and clipped.",
          ],
        },
      ],
    },
    {
      title: "Weapon, Vehicle & Loot Restrictions",
      content: [
        {
          rules: [
            "Attacking from exotic vehicles, motorcycles, mopeds, electric vehicles or other prohibited vehicles is **forbidden**.",
            "Sports and muscle vehicles are only allowed when otherwise eligible for Illegal Civilian or faction-related roleplay.",
            "Illegal Civilians must do weapon interactions and Attacks realistically.",
            "Subpar weapon roleplay, playing to win, avoiding roleplay, unrealistic positioning or other behavior that's an unrealistic representation of Illegal Civilian roleplay may result in punishment.",
            "You may not use water to evade another faction, Illegal Civilian or law enforcement.",
            "**Tier 2 loot** may only be used during an Attack against factions, Illegal Civilians or Illegal Civilian Groups that are Tier 1 or higher.",
            "Tier 2 weapons are limited to **2** against non-tiered factions.",
          ],
        },
      ],
    },
    {
      title: "Defense, Life Value & Server Presence",
      content: [
        {
          rules: [
            "You must stay in the server for **30 minutes** after initiating an Attack. The same applies to players actively taking part in defense.",
            { text: "You may act in legitimate self-defense when in imminent danger, including when:", sub: ["A firearm is actively aimed at you.", "A weapon is being used against you.", "Another player is actively trying to seriously harm you."] },
            "Whether an interaction counts as legitimate self-defense is up to Illegal Civilian Management.",
            "If a player is surrounded, cornered or heavily outnumbered, they must value their life and show fear, whether or not they have a firearm.",
            "Groups may not use police baiting or distractions to avoid consequences such as arrest.",
            "Members may not go into Local OOC just because they are losing or unhappy with a situation. Let the RP develop and handle disputes afterward.",
          ],
        },
      ],
    },
    {
      title: "Open Reports",
      content: [
        "If you have an active report against another Illegal Civilian, Illegal Civilian Group or faction:",
        {
          rules: [
            "Neither side may take part in further negative interactions involving the reported incident or opposing party until a verdict has been issued.",
            "Reporting another group or character for revenge because a situation didn't go your way is prohibited.",
            "Reports may not be used as retaliation or to create an OOC conflict.",
          ],
        },
      ],
    },
    {
      title: "Public Events & Protected Areas",
      content: [
        {
          rules: [
            "Public events and gatherings officially advertised by the server are protected from faction conflict.",
            "Groups may be punished for repeatedly Playing to Win, Avoiding Roleplay or provoking situations in inappropriate areas.",
            "Green-zone provocation may result in strikes, closure or other disciplinary action depending on severity and frequency.",
          ],
        },
      ],
    },
    {
      title: "Roleplay Quality & Illegal Civilian Representation",
      content: [
        "All Illegal Civilians are expected to keep their roleplay realistic, developed and high quality.",
        {
          rules: [
            "Anything considered a poor representation of Illegal Civilian roleplay may result in disciplinary action.",
            "Playing to Win, avoiding roleplay, unrealistic positioning, poor weapon interactions or deliberately abusing mechanics may result in punishment.",
            "Illegal Civilians may not abuse the Scheme to get around faction limits, faction cooldowns, escalation requirements or any other Rules of Engagement.",
            "Anything Illegal Civilian Management considers a poor representation of Illegal Civilian roleplay may result in punishment, removal from the Scheme, loss of weapons or character consequences.",
          ],
        },
      ],
    },
    {
      title: "Injury & Death Roleplay",
      content: [
        {
          rules: [
            "A member may only roleplay injuries if they were shot but **did not enter the death script**.",
            "Players are expected to properly roleplay their character's injuries after an Attack.",
            "Server-side issues that cause a death script may be reviewed by an administrator at their discretion.",
            "All kills, shootings, Robberies and weapon-related Attacks must be properly clipped and logged.",
          ],
        },
      ],
    },
    {
      title: "Player Kills (PK)",
      content: [
        "Player Kills (PKs) only apply to qualifying users **Level 10 or below** who have not provoked or disrespected the groups that attacked them.",
        {
          rules: [
            "A PK lets the character keep roleplaying after surviving their injuries and stay involved in the storyline.",
            "If a Level 10 or below player provokes or commits a faction Attack against a faction, they may lose PK protection and become subject to CK.",
            "PK protection doesn't excuse a player from taking part in RP or following server rules.",
          ],
        },
      ],
    },
    {
      title: "Documentation & Shooter POV",
      content: [
        "Every Attack, Robbery and weapon interaction must be properly documented.",
        {
          rules: [
            "All required interactions must be logged on the right Illegal Civilian character or group thread.",
            "Every kill, Robbery, shooting and weapon-related Attack must be clipped.",
            "A **Shooter POV** must be provided when requested.",
            { text: "The Shooter POV must:", sub: ["Include sound.", "Be recorded with approved software such as GeForce Experience or AMD recording software.", "Be at least 3 minutes long when requested."] },
            "Failing to provide a required POV may result in the situation being voided or disciplinary action.",
          ],
        },
        { note: "Warning", text: "Failing to properly document required interactions may result in punishment, removal from the Scheme, loss of weapons or character consequences.", warn: true },
      ],
    },
    {
      title: "Administrative Discretion",
      content: [
        {
          note: "Illegal Civilian Management has final discretion over",
          rules: [
            "Punishment.",
            "Escalation.",
            "Pinpointing.",
            "Hostile Environments.",
            "Mutual Combat.",
            "Backdoor RP.",
            "Playing to Win.",
            "Avoiding Roleplay.",
            "Poor faction or Illegal Civilian representation.",
            "Self-defense.",
            "Server-side issues.",
            "Any other situation that needs administrative review.",
          ],
        },
        "Illegal Civilian Management may take action when behavior undermines the purpose of the Illegal Civilian Scheme or gets around the intended Rules of Engagement.",
        "These Rules of Engagement exist to keep roleplay realistic, developed and fair, while preventing deathmatching, abuse of the Illegal Civilian Scheme, OOC coordination and loophole-based gameplay.",
      ],
    },
    {
      title: "Threads",
      content: [
        {
          rules: [
            // Put your forum links in the square-bracket format, e.g. "[Illegal Civilian Character Stories](https://your-forum.com/...)"
            "**Illegal Civilian Character Threads** are posted in the Illegal Civilian Character Stories forum.",
            "**Illegal Civilian Group Threads** are posted in the Illegal Civilian Groups forum.",
            "Groups must have **at least 5 members** and **no more than 20**.",
          ],
        },
      ],
    },
    {
      title: "Weapon & Ammo Transaction Limits",
      content: [
        "Limits for trading, selling and purchasing, per week. Weekly limits reset every Sunday.",
      ],
      subsections: [
        {
          title: "Weapons (trade, sell & purchase)",
          content: [
            {
              rules: [
                "**Tier 1:** a maximum of **3 firearms** per week.",
                "**Tier 2:** a maximum of **5 firearms** per week.",
                "**Tier 3:** a maximum of **7 firearms** per week.",
              ],
            },
          ],
        },
        {
          title: "Ammo",
          content: [
            {
              rules: [
                "**Tier 1:** a maximum of **40 total rounds** per week.",
                "**Tier 2:** a maximum of **60 total rounds** per week.",
                "**Tier 3:** a maximum of **80 total rounds** per week.",
              ],
            },
          ],
        },
      ],
    },
    {
      title: "Illegal Civilian Progression",
      content: [
        {
          rules: [
            "**Probation:** the first **14 days** after being approved. No weapon access. Receiving a strike during probation will result in closure.",
            "**Test Drops:** available after 14 days. No access to weapon refills.",
            "**Official / Tiered Status:** groups can move up through the tier system by meeting the requirements below.",
          ],
        },
      ],
    },
    {
      title: "Gun Limits",
      content: [{ jumpLinks: true }],
      subsections: [
        {
          title: "Drug & Weapon-Based Groups",
          content: [
            {
              rules: [
                "**Test Drops:** gun limit 2 (no refills).",
                "**Tier 1:** gun limit 4.",
                "**Tier 2:** gun limit 7.",
                "**Tier 3:** gun limit 10.",
              ],
            },
          ],
        },
        {
          title: "Car Theft & Fraud-Based Groups",
          content: [
            {
              rules: [
                "**Test Drops:** gun limit 1 (no refills).",
                "**Tier 1:** gun limit 2.",
                "**Tier 2:** gun limit 5.",
                "**Tier 3:** gun limit 7.",
              ],
            },
          ],
        },
      ],
    },
    {
      title: "Tier Requirements",
      content: [{ jumpLinks: true }],
      subsections: [
        {
          title: "Individual Schemes",
          content: [
            {
              rules: [
                "**Tier 1:** 30 logged interactions, no strikes in the past 14 days, high in-game activity, clean admin record, and open for at least 21 days.",
                "**Tier 2:** 60 logged interactions, no strikes in the past 21 days, high in-game activity, clean admin record, and open for at least 60 days.",
                "**Tier 3:** 120 logged interactions, no strikes in the past 30 days, high in-game activity, clean admin record, and open for at least 90 days.",
              ],
            },
          ],
        },
        {
          title: "Group Schemes",
          content: [
            {
              rules: [
                "**Tier 1:** 50 logged interactions, no strikes in the past 14 days, high in-game activity, clean admin record, and open for at least 21 days.",
                "**Tier 2:** 120 logged interactions, no strikes in the past 21 days, high in-game activity, clean admin record, and open for at least 60 days.",
                "**Tier 3:** 200 logged interactions, no strikes in the past 30 days, high in-game activity, clean admin record, and open for at least 90 days.",
              ],
            },
          ],
        },
      ],
    },
  ],
};

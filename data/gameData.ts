export type Answer = { rank: number; text: string; points: number };
export type Question = { theme: string; question: string; answers: Answer[] };
export type FastMoneyQ = { question: string; answers: Answer[] };

export type GameSet = {
  id: string;
  title: string;
  subtitle: string;
  questions: Question[];
  fastMoney: FastMoneyQ[];
  tieBreaker: string;
  hostNotes: string[];
  prizes: string[];
  icebreaker: string;
  closing: string;
};

const mk = (arr: [string, number][]): Answer[] =>
  arr.map(([text, points], i) => ({ rank: i + 1, text, points }));

export const gameSets: GameSet[] = [
  {
    id: 'set-1',
    title: 'The Office Avengers',
    subtitle: 'Set 1 — Workplace heroes, assemble!',
    questions: [
      {
        theme: 'Workplace',
        question: 'Name a reason employees give for being late to work.',
        answers: mk([
          ['Traffic', 28],
          ['Overslept', 20],
          ["Alarm didn't ring", 14],
          ['Commute broke down (jeep/train/bus)', 12],
          ['Forgot something at home', 10],
          ['Stuck in the bathroom', 9],
          ['Family emergency', 7],
        ]),
      },
      {
        theme: 'Teamwork',
        question: 'Name something a team needs to succeed on a group project.',
        answers: mk([
          ['Communication', 26],
          ['Trust', 18],
          ['Clear roles', 16],
          ['Deadlines', 14],
          ['Patience', 12],
          ['Coffee', 8],
          ['A good leader', 6],
        ]),
      },
      {
        theme: 'Office Life',
        question: "Name something you'll find on a messy office desk.",
        answers: mk([
          ['Coffee mugs', 24],
          ['Sticky notes', 20],
          ['Cables/chargers', 16],
          ['Snacks', 14],
          ['Papers', 12],
          ['A half-dead plant', 8],
          ['Old receipts', 6],
        ]),
      },
      {
        theme: 'Filipino Culture',
        question: 'Name something Filipinos always bring to a potluck.',
        answers: mk([
          ['Lechon or lumpia', 26],
          ['Pancit', 20],
          ['Extra rice', 16],
          ['Tupperware (para sa take-home!)', 14],
          ['Spoon and fork set', 12],
          ['Soft drinks', 7],
          ['Dessert / leche flan', 5],
        ]),
      },
      {
        theme: 'Food',
        question: 'Name a food Filipinos can eat every single day.',
        answers: mk([
          ['Rice', 32],
          ['Adobo', 20],
          ['Instant noodles', 14],
          ['Eggs', 12],
          ['Fish', 10],
          ['Sisig / pork', 8],
          ['Vegetables', 4],
        ]),
      },
      {
        theme: 'Technology',
        question: 'Name something people do on their phones during a boring meeting.',
        answers: mk([
          ['Check social media', 28],
          ['Text/chat', 22],
          ['Play games', 16],
          ['Online shopping', 14],
          ['Check email', 10],
          ['Pretend to take notes', 6],
          ['Watch videos', 4],
        ]),
      },
      {
        theme: 'Travel',
        question: 'Name something you must pack before a beach trip.',
        answers: mk([
          ['Sunblock', 26],
          ['Swimsuit', 22],
          ['Towel', 16],
          ['Sunglasses', 12],
          ['Phone/camera', 10],
          ['Slippers', 8],
          ['Snacks', 6],
        ]),
      },
      {
        theme: 'Holidays',
        question: 'Name something Filipino families do during Christmas.',
        answers: mk([
          ['Noche Buena / family dinner', 28],
          ['Attend Simbang Gabi', 20],
          ['Exchange gifts', 16],
          ['Sing karaoke', 14],
          ['Decorate the house', 12],
          ['Visit relatives', 6],
          ['Watch fireworks', 4],
        ]),
      },
      {
        theme: 'General Knowledge',
        question: 'Name a country that starts with the letter "P".',
        answers: mk([
          ['Philippines', 34],
          ['Portugal', 20],
          ['Poland', 16],
          ['Peru', 12],
          ['Pakistan', 10],
          ['Panama', 5],
          ['Palau', 3],
        ]),
      },
      {
        theme: 'Fun & Humorous',
        question: 'Name a reason your co-worker pretends to be busy.',
        answers: mk([
          ['Avoiding extra work', 30],
          ['Hiding from the boss', 22],
          ['Scrolling on phone', 18],
          ['Taking a long bathroom break', 14],
          ['Online shopping', 8],
          ['Sleeping with eyes open', 5],
          ['Secretly eating snacks', 3],
        ]),
      },
    ],
    fastMoney: [
      {
        question: 'Name a Filipino dish made with rice.',
        answers: mk([
          ['Sinangag (fried rice)', 35],
          ['Biko', 25],
          ['Champorado', 20],
          ['Bibingka', 12],
          ['Suman', 8],
        ]),
      },
      {
        question: 'Name something you do to stay awake at work.',
        answers: mk([
          ['Drink coffee', 40],
          ['Wash your face', 20],
          ['Walk around', 15],
          ['Eat snacks', 15],
          ['Listen to music', 10],
        ]),
      },
      {
        question: 'Name a popular karaoke song at office parties.',
        answers: mk([
          ['My Way', 30],
          ["Tonight's the Night", 25],
          ['Total Eclipse of the Heart', 20],
          ['An OPM classic', 15],
          ['Friday', 10],
        ]),
      },
      {
        question: 'Name something people forget to bring to the office.',
        answers: mk([
          ['ID/badge', 35],
          ['Charger', 25],
          ['Umbrella', 20],
          ['Lunch', 12],
          ['Face mask', 8],
        ]),
      },
      {
        question: 'Name a popular Filipino fast food chain.',
        answers: mk([
          ['Jollibee', 45],
          ["McDonald's", 25],
          ['Chowking', 15],
          ['Mang Inasal', 10],
          ['KFC', 5],
        ]),
      },
    ],
    tieBreaker:
      'On average, how many minutes does it take this team to decide where to eat lunch? (Closest guess wins.)',
    hostNotes: [
      'Open energetic — treat the Face-Off like a boxing match introduction. Big voice, big pause before revealing the #1 answer.',
      'Encourage cross-department teams (mix departments per team) to spark new conversations.',
      'If a team gives an answer not on the board, exaggerate the "wrong answer" buzzer sound and the strike X for comedic effect.',
      'Keep a visible scoreboard (whiteboard, slide, or app) so both teams can track the race to 300.',
      'Coach the steal: huddle teams for 10 seconds max before they must commit to one answer.',
    ],
    prizes: [
      'Grand prize: Team lunch/treat budget or half-day off',
      'Runner-up: Branded mugs or tumblers',
      'Fast Money winners (200+ pts): Gift certificates or a small cash bonus',
      'Most enthusiastic team: "Bayanihan Award" trophy (recycled trophy passed around each event)',
    ],
    icebreaker:
      "Good morning, Team! Welcome to TEAM FEUD — the game where 100 of your office-mates already answered some... very interesting questions, and YOUR job is to guess what they said! We've got two teams ready to battle it out for company glory, bragging rights, and a shot at the Fast Money jackpot. Remember: there are no wrong answers here, only... well, actually there ARE wrong answers, and they come with a loud, embarrassing buzzer. So let's bring up our first two players — give it up for our brave Face-Off contestants!",
    closing:
      "And that's a wrap, Team! Whether you walked away with the trophy or just a new appreciation for how weird your office-mates' brains work, give yourselves a round of applause — that's what team building is all about. Huge thanks to everyone who played, everyone who survived a strike, and everyone who almost stole the win. See you at the next Team Feud — same office, same chaos, more points to fight for!",
  },
  {
    id: 'set-2',
    title: 'Bayanihan Bash',
    subtitle: 'Set 2 — Stronger together',
    questions: [
      {
        theme: 'Workplace',
        question: 'Name something people do right before a big presentation.',
        answers: mk([
          ['Practice/rehearse', 28],
          ['Pray', 20],
          ['Drink water or coffee', 16],
          ['Check slides one more time', 14],
          ['Get nervous/sweat', 12],
          ['Eat something light', 6],
          ['Take a deep breath', 4],
        ]),
      },
      {
        theme: 'Teamwork',
        question: 'Name an excuse for missing a team deadline.',
        answers: mk([
          ['Internet/system issue', 26],
          ['Waiting for approval', 22],
          ['Got sick', 16],
          ['Too much workload', 14],
          ['Forgot', 12],
          ['Family matters', 6],
          ['Power outage', 4],
        ]),
      },
      {
        theme: 'Office Life',
        question: 'Name something employees complain about in the office.',
        answers: mk([
          ['Aircon too cold/hot', 24],
          ['Slow internet/wifi', 22],
          ['Noisy co-workers', 16],
          ['Traffic/commute', 14],
          ['Low salary', 12],
          ['Too many meetings', 8],
          ['Office politics', 4],
        ]),
      },
      {
        theme: 'Filipino Culture',
        question: 'Name a Filipino superstition about luck.',
        answers: mk([
          ['Round fruits on New Year', 26],
          ['Wearing polka dots', 20],
          ['Jumping at midnight (for height)', 16],
          ["Don't sweep at night", 14],
          ['Wear new clothes on New Year', 12],
          ['Money in pockets at midnight', 8],
          ['Lighting firecrackers', 4],
        ]),
      },
      {
        theme: 'Food',
        question: 'Name a Filipino merienda (afternoon snack).',
        answers: mk([
          ['Banana cue', 24],
          ['Turon', 22],
          ['Halo-halo', 18],
          ['Pancit canton', 14],
          ['Kwek-kwek', 12],
          ['Taho', 6],
          ['Suman', 4],
        ]),
      },
      {
        theme: 'Technology',
        question: 'Name an app people use every day.',
        answers: mk([
          ['Facebook', 26],
          ['Messenger', 20],
          ['TikTok', 18],
          ['YouTube', 14],
          ['Gmail/Email', 12],
          ['Instagram', 6],
          ['Spotify', 4],
        ]),
      },
      {
        theme: 'Travel',
        question: 'Name a popular tourist destination in the Philippines.',
        answers: mk([
          ['Boracay', 28],
          ['Palawan', 22],
          ['Baguio', 18],
          ['Cebu', 14],
          ['Siargao', 10],
          ['Tagaytay', 5],
          ['Bohol', 3],
        ]),
      },
      {
        theme: 'Holidays',
        question: 'Name something Filipinos do during Holy Week.',
        answers: mk([
          ['Visit churches / Visita Iglesia', 28],
          ['Go on vacation/beach', 22],
          ['Fast / abstain from meat', 16],
          ['Watch the Senakulo (Passion of Christ)', 14],
          ['Family bonding', 12],
          ['Eat seafood', 5],
          ['Rest at home', 3],
        ]),
      },
      {
        theme: 'General Knowledge',
        question: "Name something you'd find in a kitchen.",
        answers: mk([
          ['Stove', 24],
          ['Refrigerator', 20],
          ['Knife', 16],
          ['Plates/utensils', 13],
          ['Sink', 13],
          ['Microwave', 8],
          ['Pots and pans', 6],
        ]),
      },
      {
        theme: 'Fun & Humorous',
        question: 'Name a reason someone would scream in the office.',
        answers: mk([
          ['Cockroach/insect sighting', 30],
          ['Computer crashed / lost work', 24],
          ['Got scared by a prank', 18],
          ['Won something / raffle', 14],
          ['Spilled hot coffee', 8],
          ['Boss suddenly appeared', 4],
          ['Surprise party', 2],
        ]),
      },
    ],
    fastMoney: [
      {
        question: 'Name a Filipino value taught at home.',
        answers: mk([
          ['Respect for elders', 35],
          ['Bayanihan / helping others', 25],
          ['Hospitality', 20],
          ['Hard work', 12],
          ['Honesty', 8],
        ]),
      },
      {
        question: 'Name something you bring on a business trip.',
        answers: mk([
          ['Laptop', 35],
          ['Clothes', 25],
          ['Phone charger', 20],
          ['ID/passport', 12],
          ['Toiletries', 8],
        ]),
      },
      {
        question: 'Name a common Filipino term of endearment.',
        answers: mk([
          ['Mahal', 35],
          ['Love', 25],
          ['Bes/Beshie', 20],
          ['Honey', 12],
          ['Babe', 8],
        ]),
      },
      {
        question: 'Name something people do during their lunch break.',
        answers: mk([
          ['Eat', 40],
          ['Nap', 25],
          ['Scroll on phone', 15],
          ['Chat with co-workers', 12],
          ['Run errands', 8],
        ]),
      },
      {
        question: 'Name a holiday Filipinos celebrate.',
        answers: mk([
          ['Christmas', 40],
          ['New Year', 25],
          ['Holy Week/Easter', 15],
          ["All Saints' Day", 12],
          ['Independence Day', 8],
        ]),
      },
    ],
    tieBreaker:
      'How many cups of rice does the average Filipino eat per meal? (Closest guess wins.)',
    hostNotes: [
      'Lean into the "Bayanihan" theme — remind teams that even losing teams contribute to the bonding goal of the event.',
      'For the superstition and Holy Week questions, invite quick personal anecdotes from the crowd between rounds for extra laughs.',
      'Time the steal discussion strictly — use a visible countdown (phone timer projected) to build tension.',
      'Rotate the "Face-Off" pair each round so quieter employees also get a turn at the buzzer.',
    ],
    prizes: [
      'Grand prize: Half-day off or team outing fund',
      'Runner-up: Filipino snack gift boxes (turon, biko, etc. — on theme!)',
      'Fast Money winners (200+ pts): Gift certificates',
      'Loudest/most bayanihan team: Custom sash or banner for the rest of the event',
    ],
    icebreaker:
      "Maligayang pagdating, Team! Welcome to Round Two of Team Feud — Bayanihan Bash edition! In the spirit of bayanihan, we're putting two teams together not to carry a house, but to carry the WEIGHT of victory. A hundred of your kababayans in this company already shared their honest answers — now it's your turn to read their minds. Whoever guesses best wins glory, bragging rights, and maybe a little bit of cash. Let's bring up our next set of brave souls to the buzzer!",
    closing:
      "Salamat, Team! That's what bayanihan really looks like — everyone pitching in, even when the answers make zero sense. Whether you scored big or got triple-struck out, you showed up and you showed heart. Let's give a big round of applause to both teams, and get ready, because the Fast Money round is calling — and so is that grand prize!",
  },
  {
    id: 'set-3',
    title: 'Feud Fiesta',
    subtitle: 'Set 3 — The grand finale showdown',
    questions: [
      {
        theme: 'Workplace',
        question: 'Name something people do to look busy in front of the boss.',
        answers: mk([
          ['Type fast on the keyboard', 28],
          ['Open spreadsheets/work files', 22],
          ['Hold a phone and talk', 16],
          ['Carry papers and walk around', 14],
          ['Frown and look serious', 10],
          ['Stack books/files', 6],
          ['Stare at the screen', 4],
        ]),
      },
      {
        theme: 'Teamwork',
        question: 'Name something a good teammate always does.',
        answers: mk([
          ['Helps others', 26],
          ['Listens', 20],
          ['Shares credit', 16],
          ['Communicates well', 14],
          ['Shows up on time', 12],
          ['Stays positive', 8],
          ['Volunteers for tasks', 4],
        ]),
      },
      {
        theme: 'Office Life',
        question: 'Name something found in the office pantry or break room.',
        answers: mk([
          ['Coffee maker', 26],
          ['Microwave', 20],
          ['Refrigerator', 18],
          ['Snacks/biscuits', 14],
          ['Water dispenser', 12],
          ['Mugs/utensils', 6],
          ['Unclaimed leftover food', 4],
        ]),
      },
      {
        theme: 'Filipino Culture',
        question: 'Name something you do when greeting elders (mano po culture).',
        answers: mk([
          ['Mano / kiss the hand', 30],
          ['Say "Mano po"', 22],
          ['Pagmamano (press hand to forehead)', 16],
          ['Bow slightly', 14],
          ['Greet "Magandang araw"', 10],
          ['Smile and hug', 5],
          ['Ask for a blessing', 3],
        ]),
      },
      {
        theme: 'Food',
        question: 'Name something Filipinos put on rice.',
        answers: mk([
          ['Soy sauce (toyo)', 24],
          ['Egg', 20],
          ['Banana ketchup', 18],
          ['Adobo sauce', 14],
          ['Vinegar', 12],
          ['Bagoong', 8],
          ['Butter', 4],
        ]),
      },
      {
        theme: 'Technology',
        question: 'Name a reason the internet connection fails during a video call.',
        answers: mk([
          ['Weak wifi signal', 28],
          ['Too many connected devices', 22],
          ['Power interruption', 18],
          ['ISP outage', 14],
          ['Overloaded bandwidth', 10],
          ['Old router', 5],
          ['Bad weather', 3],
        ]),
      },
      {
        theme: 'Travel',
        question: 'Name something people do to pass time on a long flight or road trip.',
        answers: mk([
          ['Sleep', 28],
          ['Watch movies/shows', 22],
          ['Listen to music', 16],
          ['Eat snacks', 14],
          ['Scroll on phone', 12],
          ['Read a book', 5],
          ['Chat with seatmate', 3],
        ]),
      },
      {
        theme: 'Holidays',
        question: 'Name something families argue about during holiday gatherings.',
        answers: mk([
          ['Politics', 26],
          ['Old family issues', 20],
          ["Who's hosting next", 16],
          ['Money/inheritance', 14],
          ['Food preferences', 12],
          ['Seating arrangement', 8],
          ["Who's bringing what", 4],
        ]),
      },
      {
        theme: 'General Knowledge',
        question: 'Name a continent.',
        answers: mk([
          ['Asia', 26],
          ['Europe', 20],
          ['Africa', 18],
          ['North America', 14],
          ['South America', 12],
          ['Australia/Oceania', 6],
          ['Antarctica', 4],
        ]),
      },
      {
        theme: 'Fun & Humorous',
        question: 'Name a reason your team chat group is always noisy.',
        answers: mk([
          ['Memes/funny photos', 30],
          ['Office gossip', 22],
          ['Food/lunch plans', 18],
          ['Birthday greetings', 14],
          ['Work updates', 8],
          ['Random rants', 5],
          ['GIFs/stickers', 3],
        ]),
      },
    ],
    fastMoney: [
      {
        question: "Name something you do when you can't sleep.",
        answers: mk([
          ['Scroll on phone', 35],
          ['Watch TV/Netflix', 25],
          ['Count sheep/pray', 20],
          ['Drink milk or water', 12],
          ['Read', 8],
        ]),
      },
      {
        question: 'Name a popular Filipino merienda drink.',
        answers: mk([
          ['Taho', 35],
          ["Sago't gulaman", 25],
          ['Iced tea', 20],
          ['Buko juice', 12],
          ['Coffee', 8],
        ]),
      },
      {
        question: 'Name something employees look forward to every payday.',
        answers: mk([
          ['Shopping', 35],
          ['Paying bills', 25],
          ['Eating out', 20],
          ['Saving money', 12],
          ['Treating family', 8],
        ]),
      },
      {
        question: 'Name a reason employees check their phones during work.',
        answers: mk([
          ['New messages', 35],
          ['Social media notification', 25],
          ['Checking the time', 20],
          ['Boredom', 12],
          ['Emails', 8],
        ]),
      },
      {
        question: 'Name something every Filipino household has in the living room.',
        answers: mk([
          ['TV', 40],
          ['Sofa', 25],
          ['Family pictures', 15],
          ['Electric fan or aircon', 12],
          ['Religious image/altar', 8],
        ]),
      },
    ],
    tieBreaker:
      'How many group chats is the average employee a member of? (Closest guess wins.)',
    hostNotes: [
      'This is the grand finale — raise the stakes verbally ("This is IT, folks!") and slow your pacing for dramatic reveals.',
      'If earlier sets were played, recap the leaderboard before starting Set 3 to build excitement.',
      'Save your loudest buzzer/air-horn sound effect for this set\'s steals.',
      'Have the Fast Money pair from the winning team step up immediately after Set 3 finishes — keep momentum high.',
    ],
    prizes: [
      'Grand prize: Cash bonus or paid day off for the whole winning team',
      'Runner-up: Movie tickets or e-gift cards',
      'Fast Money winners (200+ pts): Grand jackpot prize (e.g., gadget, travel voucher)',
      'Special "MVP Buzzer" award for the most Face-Off wins across all three sets',
    ],
    icebreaker:
      "Alright, Team — this is it, the GRAND FINALE! Feud Fiesta! Everything you've fought for across this event comes down to THIS set of questions. Somewhere out there, 100 people already answered honestly — some answers will surprise you, some will make you say 'who answered that?!' Let's bring up our finalists, because this is where legends are made and trophies are won!",
    closing:
      "Ladies and gentlemen, THAT is how you finish a Team Feud! Whatever the final score says, every single one of you showed up, laughed, argued about rice toppings, and bonded like true office family. Let's hear one final round of applause for our champions, our underdogs, and everyone who got triple-struck and lived to tell the tale. Until next time — keep feuding, keep bonding, and see you at the next team building day!",
  },
];


// ============================================================
// MI ANALYSIS - Complete Data File
// Copyright © Raj Designing. All Rights Reserved.
// ============================================================

const MI_DATA = {

  // ── Franchise Info ─────────────────────────────────────────
  franchise: {
    name: "Mumbai Indians",
    shortName: "MI",
    founded: 2008,
    homeGround: "Wankhede Stadium, Mumbai",
    capacity: "33,108",
    owner: "Reliance Industries (Nita Ambani & Akash Ambani)",
    coach: "Mark Boucher",
    captain: "Hardik Pandya",
    primaryColor: "#004BA0",
    secondaryColor: "#FFFFFF",
    titles: 5,
    titleYears: [2013, 2015, 2017, 2019, 2020],
    website: "www.mumbaiindians.com",
    nickname: "Paltan",
    logo: "https://documents.iplt20.com/ipl/MI/Logos/Logooutline/MIoutline.png",
    bio: "Mumbai Indians are the most successful franchise in the history of the Indian Premier League. Founded in 2008 and owned by Reliance Industries under the leadership of Nita Ambani, MI have won the IPL title a record five times — in 2013, 2015, 2017, 2019, and 2020. Playing their home matches at the iconic Wankhede Stadium in Mumbai, the franchise is synonymous with big-match temperament, last-over finishes, and a culture of excellence.",
    socialMedia: {
      twitter: "@mipaltan",
      instagram: "@mumbaiindians",
      facebook: "MumbaiIndians"
    }
  },

  // ── Trophies ───────────────────────────────────────────────
  trophies: [
    { year: 2013, title: "IPL Champion", opponent: "Chennai Super Kings", venue: "Eden Gardens, Kolkata", result: "Won by 23 runs", momFinal: "Kieron Pollard", highlights: "MI defended 148 after Pollard's blazing cameo of 60 off 32 balls. Malinga defended 13 runs in the final over to seal the title." },
    { year: 2015, title: "IPL Champion", opponent: "Chennai Super Kings", venue: "Eden Gardens, Kolkata", result: "Won by 41 runs", momFinal: "Rohit Sharma", highlights: "Rohit Sharma's 50 and Lendl Simmons' 68 powered MI to 202/5. CSK were bowled out for 161. Malinga took 4 wickets." },
    { year: 2017, title: "IPL Champion", opponent: "Rising Pune Supergiant", venue: "Rajiv Gandhi Intl. Cricket Stadium, Hyderabad", result: "Won by 1 run", momFinal: "Krunal Pandya", highlights: "In one of the most thrilling IPL finals ever, MI defended 129/8 to beat RPS by just 1 run. Krunal Pandya scored 47* and Bumrah defended in the death." },
    { year: 2019, title: "IPL Champion", opponent: "Chennai Super Kings", venue: "Rajiv Gandhi Intl. Cricket Stadium, Hyderabad", result: "Won by 1 run", momFinal: "Jasprit Bumrah", highlights: "Consecutive back-to-back finals against CSK. Bumrah's final over was pure class as MI defended 11 runs to win their 4th title." },
    { year: 2020, title: "IPL Champion", opponent: "Delhi Capitals", venue: "Dubai International Cricket Stadium, UAE", result: "Won by 5 wickets", momFinal: "Trent Boult", highlights: "MI became the 1st team to win 5 IPL titles. Boult's hat-trick in the power play set the tone. Rohit Sharma (68) and Ishan Kishan sealed it." },
    { year: 2010, title: "Champions League T20", opponent: "CSK", venue: "Chennai", result: "Won by 33 runs", momFinal: "Sachin Tendulkar", highlights: "MI's first major title. Sachin top-scored and set the platform." }
  ],

  // ── All-Time Top Batsmen ───────────────────────────────────
  allTimeRunscorers: [
    { rank: 1, name: "Rohit Sharma", matches: 213, innings: 206, runs: 5879, avg: 30.46, sr: 130.0, hs: "109*", fifties: 39, hundreds: 1, sixes: 213, fours: 466, image: "https://documents.iplt20.com/ipl/MI/Logos/Logooutline/MIoutline.png" },
    { rank: 2, name: "Kieron Pollard", matches: 189, innings: 162, runs: 3412, avg: 28.43, sr: 147.0, hs: "83", fifties: 12, hundreds: 0, sixes: 182, fours: 198, image: "" },
    { rank: 3, name: "Sachin Tendulkar", matches: 100, innings: 97, runs: 2334, avg: 34.32, sr: 119.8, hs: "100*", fifties: 13, hundreds: 1, sixes: 73, fours: 270, image: "" },
    { rank: 4, name: "Suryakumar Yadav", matches: 115, innings: 112, runs: 2644, avg: 32.7, sr: 145.0, hs: "79", fifties: 21, hundreds: 0, sixes: 142, fours: 243, image: "" },
    { rank: 5, name: "Ambati Rayudu", matches: 99, innings: 88, runs: 2049, avg: 28.45, sr: 131.0, hs: "100*", fifties: 11, hundreds: 1, sixes: 66, fours: 221, image: "" },
    { rank: 6, name: "Hardik Pandya", matches: 115, innings: 92, runs: 1476, avg: 28.3, sr: 153.0, hs: "91*", fifties: 8, hundreds: 0, sixes: 88, fours: 95, image: "" },
    { rank: 7, name: "Dinesh Karthik", matches: 50, innings: 47, runs: 1033, avg: 27.1, sr: 136.0, hs: "79", fifties: 5, hundreds: 0, sixes: 43, fours: 98, image: "" },
    { rank: 8, name: "Ishan Kishan", matches: 80, innings: 77, runs: 1859, avg: 29.8, sr: 136.5, hs: "99", fifties: 11, hundreds: 0, sixes: 78, fours: 197, image: "" },
    { rank: 9, name: "Lendl Simmons", matches: 52, innings: 48, runs: 1155, avg: 26.9, sr: 130.5, hs: "100*", fifties: 6, hundreds: 1, sixes: 51, fours: 109, image: "" },
    { rank: 10, name: "Quinton de Kock", matches: 50, innings: 49, runs: 1173, avg: 25.5, sr: 133.8, hs: "140*", fifties: 6, hundreds: 1, sixes: 55, fours: 119, image: "" },
    { rank: 11, name: "Krunal Pandya", matches: 95, innings: 73, runs: 1094, avg: 22.3, sr: 128.0, hs: "86*", fifties: 7, hundreds: 0, sixes: 49, fours: 76, image: "" },
    { rank: 12, name: "Aditya Tare", matches: 65, innings: 50, runs: 762, avg: 19.4, sr: 114.0, hs: "54", fifties: 3, hundreds: 0, sixes: 12, fours: 78, image: "" },
  ],

  // ── All-Time Top Wicket-Takers ─────────────────────────────
  allTimeWicketTakers: [
    { rank: 1, name: "Lasith Malinga", matches: 122, innings: 122, wickets: 170, avg: 19.8, economy: 7.14, sr: 17.0, bbi: "5/13", fiveWickets: 1, image: "" },
    { rank: 2, name: "Jasprit Bumrah", matches: 122, innings: 122, wickets: 145, avg: 23.2, economy: 7.41, sr: 18.8, bbi: "5/10", fiveWickets: 1, image: "" },
    { rank: 3, name: "Harbhajan Singh", matches: 95, innings: 95, wickets: 105, avg: 26.5, economy: 7.09, sr: 22.4, bbi: "4/22", fiveWickets: 0, image: "" },
    { rank: 4, name: "Kieron Pollard", matches: 189, innings: 120, wickets: 69, avg: 32.1, economy: 9.23, sr: 20.8, bbi: "3/6", fiveWickets: 0, image: "" },
    { rank: 5, name: "Hardik Pandya", matches: 115, innings: 90, wickets: 62, avg: 28.7, economy: 8.78, sr: 19.6, bbi: "3/20", fiveWickets: 0, image: "" },
    { rank: 6, name: "Krunal Pandya", matches: 95, innings: 90, wickets: 59, avg: 30.2, economy: 8.12, sr: 22.3, bbi: "3/20", fiveWickets: 0, image: "" },
    { rank: 7, name: "Rahul Chahar", matches: 70, innings: 70, wickets: 70, avg: 26.3, economy: 8.24, sr: 19.1, bbi: "4/27", fiveWickets: 0, image: "" },
    { rank: 8, name: "Mitchell McClenaghan", matches: 45, innings: 45, wickets: 51, avg: 25.1, economy: 8.86, sr: 17.0, bbi: "4/21", fiveWickets: 0, image: "" },
    { rank: 9, name: "Zaheer Khan", matches: 44, innings: 44, wickets: 39, avg: 27.5, economy: 8.15, sr: 20.2, bbi: "3/19", fiveWickets: 0, image: "" },
    { rank: 10, name: "Sri Lankan Muralitharan", matches: 22, innings: 22, wickets: 24, avg: 25.6, economy: 7.45, sr: 20.6, bbi: "3/10", fiveWickets: 0, image: "" },
  ],

  // ── Six Hitters ────────────────────────────────────────────
  sixHitters: [
    { rank: 1, name: "Rohit Sharma", sixes: 213, matches: 213 },
    { rank: 2, name: "Kieron Pollard", sixes: 182, matches: 189 },
    { rank: 3, name: "Hardik Pandya", sixes: 88, matches: 115 },
    { rank: 4, name: "Suryakumar Yadav", sixes: 142, matches: 115 },
    { rank: 5, name: "Sachin Tendulkar", sixes: 73, matches: 100 },
    { rank: 6, name: "Quinton de Kock", sixes: 55, matches: 50 },
    { rank: 7, name: "Ambati Rayudu", sixes: 66, matches: 99 },
    { rank: 8, name: "Ishan Kishan", sixes: 78, matches: 80 },
    { rank: 9, name: "Lendl Simmons", sixes: 51, matches: 52 },
    { rank: 10, name: "Krunal Pandya", sixes: 49, matches: 95 },
  ],

  // ── Four Hitters ───────────────────────────────────────────
  fourHitters: [
    { rank: 1, name: "Rohit Sharma", fours: 466, matches: 213 },
    { rank: 2, name: "Sachin Tendulkar", fours: 270, matches: 100 },
    { rank: 3, name: "Suryakumar Yadav", fours: 243, matches: 115 },
    { rank: 4, name: "Kieron Pollard", fours: 198, matches: 189 },
    { rank: 5, name: "Ishan Kishan", fours: 197, matches: 80 },
    { rank: 6, name: "Ambati Rayudu", fours: 221, matches: 99 },
    { rank: 7, name: "Quinton de Kock", fours: 119, matches: 50 },
    { rank: 8, name: "Lendl Simmons", fours: 109, matches: 52 },
    { rank: 9, name: "Hardik Pandya", fours: 95, matches: 115 },
    { rank: 10, name: "Dinesh Karthik", fours: 98, matches: 50 },
  ],

  // ── Season Records ─────────────────────────────────────────
  seasonRecords: [
    {
      year: 2008, winner: "Rajasthan Royals", miResult: "4th Place",
      topBatsman: { name: "Sachin Tendulkar", runs: 372 },
      topBowler: { name: "Zaheer Khan", wickets: 11 },
      topSixer: { name: "Sachin Tendulkar", sixes: 14 },
      matches: 14, wins: 7, losses: 7, points: 14,
      notable: "MI's debut season. Sachin Tendulkar led the side as captain and scored 372 runs."
    },
    {
      year: 2009, winner: "Deccan Chargers", miResult: "7th Place",
      topBatsman: { name: "Sachin Tendulkar", runs: 474 },
      topBowler: { name: "Zaheer Khan", wickets: 13 },
      topSixer: { name: "Kieron Pollard", sixes: 18 },
      matches: 14, wins: 6, losses: 8, points: 12,
      notable: "Tournament held in South Africa. Sachin top-scored despite MI's poor campaign."
    },
    {
      year: 2010, winner: "Chennai Super Kings", miResult: "Runner-Up",
      topBatsman: { name: "Sachin Tendulkar", runs: 618 },
      topBowler: { name: "Lasith Malinga", wickets: 23 },
      topSixer: { name: "Kieron Pollard", sixes: 24 },
      matches: 16, wins: 10, losses: 6, points: 20,
      notable: "Sachin scored 618 runs including a century. Malinga emerged as a death bowling specialist."
    },
    {
      year: 2011, winner: "Chennai Super Kings", miResult: "3rd Place",
      topBatsman: { name: "Rohit Sharma", runs: 372 },
      topBowler: { name: "Lasith Malinga", wickets: 28 },
      topSixer: { name: "Kieron Pollard", sixes: 22 },
      matches: 16, wins: 9, losses: 7, points: 18,
      notable: "Malinga's 28 wickets were most in the tournament. Rohit emerged as a key batsman."
    },
    {
      year: 2012, winner: "Kolkata Knight Riders", miResult: "Finalist",
      topBatsman: { name: "Rohit Sharma", runs: 474 },
      topBowler: { name: "Lasith Malinga", wickets: 28 },
      topSixer: { name: "Kieron Pollard", sixes: 20 },
      matches: 17, wins: 10, losses: 7, points: 20,
      notable: "MI reached the final but lost to KKR. Malinga again led the bowling attack."
    },
    {
      year: 2013, winner: "Mumbai Indians ✓", miResult: "CHAMPIONS 🏆",
      topBatsman: { name: "Rohit Sharma", runs: 538 },
      topBowler: { name: "Lasith Malinga", wickets: 23 },
      topSixer: { name: "Kieron Pollard", sixes: 26 },
      matches: 17, wins: 12, losses: 5, points: 24,
      notable: "MI's first IPL title! Rohit Sharma, who took captaincy, led from the front. Malinga was brilliant in the final."
    },
    {
      year: 2014, winner: "Kolkata Knight Riders", miResult: "5th Place",
      topBatsman: { name: "Rohit Sharma", runs: 342 },
      topBowler: { name: "Lasith Malinga", wickets: 16 },
      topSixer: { name: "Kieron Pollard", sixes: 16 },
      matches: 14, wins: 7, losses: 7, points: 14,
      notable: "MI had a forgettable season failing to qualify from the group stage."
    },
    {
      year: 2015, winner: "Mumbai Indians ✓", miResult: "CHAMPIONS 🏆",
      topBatsman: { name: "Lendl Simmons", runs: 540 },
      topBowler: { name: "Lasith Malinga", wickets: 24 },
      topSixer: { name: "Kieron Pollard", sixes: 24 },
      matches: 17, wins: 12, losses: 5, points: 24,
      notable: "Lendl Simmons was MI's top scorer. MI crushed CSK in the final at Eden Gardens by 41 runs."
    },
    {
      year: 2016, winner: "Sunrisers Hyderabad", miResult: "5th Place",
      topBatsman: { name: "Rohit Sharma", runs: 489 },
      topBowler: { name: "Hardik Pandya", wickets: 8 },
      topSixer: { name: "Rohit Sharma", sixes: 22 },
      matches: 14, wins: 7, losses: 7, points: 14,
      notable: "Rohit scored two half-centuries in big chases. MI missed out on playoffs by a whisker."
    },
    {
      year: 2017, winner: "Mumbai Indians ✓", miResult: "CHAMPIONS 🏆",
      topBatsman: { name: "Rohit Sharma", runs: 378 },
      topBowler: { name: "Jasprit Bumrah", wickets: 20 },
      topSixer: { name: "Kieron Pollard", sixes: 20 },
      matches: 17, wins: 10, losses: 7, points: 20,
      notable: "Won the title by just 1 run against RPS. Krunal Pandya starred with bat in the final. Bumrah's death bowling was exceptional."
    },
    {
      year: 2018, winner: "Chennai Super Kings", miResult: "5th Place",
      topBatsman: { name: "Suryakumar Yadav", runs: 512 },
      topBowler: { name: "Jasprit Bumrah", wickets: 17 },
      topSixer: { name: "Hardik Pandya", sixes: 18 },
      matches: 14, wins: 6, losses: 8, points: 12,
      notable: "Suryakumar Yadav broke out with 512 runs. MI missed the playoffs despite good individual performances."
    },
    {
      year: 2019, winner: "Mumbai Indians ✓", miResult: "CHAMPIONS 🏆",
      topBatsman: { name: "Quinton de Kock", runs: 529 },
      topBowler: { name: "Jasprit Bumrah", wickets: 19 },
      topSixer: { name: "Kieron Pollard", sixes: 31 },
      matches: 17, wins: 11, losses: 6, points: 22,
      notable: "Pollard hit most sixes in a season for MI – 31! De Kock scored 529 runs. Won a thriller vs CSK by 1 run in the final."
    },
    {
      year: 2020, winner: "Mumbai Indians ✓", miResult: "CHAMPIONS 🏆",
      topBatsman: { name: "Quinton de Kock", runs: 503 },
      topBowler: { name: "Jasprit Bumrah", wickets: 27 },
      topSixer: { name: "Ishan Kishan", sixes: 20 },
      matches: 17, wins: 12, losses: 5, points: 24,
      notable: "MI won a 5th record title in UAE. Bumrah's 27 wickets were a tournament-high. Trent Boult's hat-trick in the final was iconic."
    },
    {
      year: 2021, winner: "Chennai Super Kings", miResult: "5th Place",
      topBatsman: { name: "Suryakumar Yadav", runs: 479 },
      topBowler: { name: "Jasprit Bumrah", wickets: 21 },
      topSixer: { name: "Kieron Pollard", sixes: 19 },
      matches: 14, wins: 7, losses: 7, points: 14,
      notable: "MI lost their title defence. SKY burst onto the international scene. Bumrah took a hat-trick vs KKR."
    },
    {
      year: 2022, winner: "Gujarat Titans", miResult: "Last Place (10th)",
      topBatsman: { name: "Tilak Varma", runs: 397 },
      topBowler: { name: "Jasprit Bumrah", wickets: 15 },
      topSixer: { name: "Kieron Pollard", sixes: 12 },
      matches: 14, wins: 4, losses: 10, points: 8,
      notable: "MI's worst IPL season. Finished last after 10 losses. Rohit's form dipped. Tilak Varma impressed on debut."
    },
    {
      year: 2023, winner: "Chennai Super Kings", miResult: "5th Place",
      topBatsman: { name: "Rohit Sharma", runs: 531 },
      topBowler: { name: "Piyush Chawla", wickets: 22 },
      topSixer: { name: "Rohit Sharma", sixes: 28 },
      matches: 14, wins: 8, losses: 6, points: 16,
      notable: "Rohit's stunning comeback – 531 runs. Piyush Chawla's 22 wickets at 40+ was the talk of the season."
    },
    {
      year: 2024, winner: "Kolkata Knight Riders", miResult: "5th Place",
      topBatsman: { name: "Rohit Sharma", runs: 417 },
      topBowler: { name: "Jasprit Bumrah", wickets: 15 },
      topSixer: { name: "Hardik Pandya", sixes: 14 },
      matches: 14, wins: 7, losses: 7, points: 14,
      notable: "Hardik took over captaincy from Rohit. Mixed campaign ended with a playoff miss."
    },
  ],

  // ── Player Profiles ────────────────────────────────────────
  players: [
    {
      id: 1, name: "Rohit Sharma", role: "Batsman / Captain",
      dob: "30 April 1987", birthplace: "Bansod, Nagpur, Maharashtra",
      nationality: "Indian", battingStyle: "Right-hand bat",
      bowlingStyle: "Right-arm off-break",
      miSince: 2011, miUntil: "Present",
      image: "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/MI/Logos/Logooutline/MIoutline.png",
      jerseyNo: 45,
      miStats: { matches: 213, runs: 5879, avg: 30.46, sr: 130.0, hs: "109*", fifties: 39, hundreds: 1, sixes: 213, fours: 466, wickets: 2 },
      bio: "Rohit Sharma, nicknamed 'Hitman', is the face of Mumbai Indians and the franchise's all-time leading run-scorer. He took over as MI captain in 2013 and led them to five IPL titles — the most by any captain in IPL history. A supreme timer of the ball, Rohit is one of the greatest white-ball batsmen ever.",
      achievements: ["5x IPL Champion as Captain", "MI All-Time Leading Run-scorer (5879)", "India T20I captain", "3x ODI World Cup winner", "ICCWorld Cup 2023 winner as captain"],
      funFact: "Rohit scored a century (109*) against KKR at Eden Gardens in IPL 2012 – still MI's highest individual score in the playoffs.",
      seasonBestRuns: 538,
      seasonBestYear: 2013,
      category: "legend"
    },
    {
      id: 2, name: "Sachin Tendulkar", role: "Batsman (Icon Player)",
      dob: "24 April 1973", birthplace: "Dadar, Mumbai, Maharashtra",
      nationality: "Indian", battingStyle: "Right-hand bat",
      bowlingStyle: "Right-arm medium / leg-break",
      miSince: 2008, miUntil: 2013,
      jerseyNo: 10,
      miStats: { matches: 100, runs: 2334, avg: 34.32, sr: 119.8, hs: "100*", fifties: 13, hundreds: 1, sixes: 73, fours: 270, wickets: 0 },
      bio: "Sachin Tendulkar was the original MI icon player and first captain. 'The Master Blaster' was the most beloved cricketer in the world and brought incredible star power to the franchise. He played for MI in the first six seasons, scoring 2334 runs with the iconic calm elegance only Sachin could bring.",
      achievements: ["MI's First Captain (2008–2010)", "Only Indian to score 100 international centuries", "Wisden Cricketer of the Year", "Padma Vibhushan awardee"],
      funFact: "Sachin scored the only IPL century for MI in a losing cause – 100* against Kochi Tuskers in 2011. He also scored 89* off 55 balls vs Rajasthan in 2012.",
      seasonBestRuns: 618,
      seasonBestYear: 2010,
      category: "legend"
    },
    {
      id: 3, name: "Lasith Malinga", role: "Fast Bowler (Specialist)",
      dob: "28 August 1983", birthplace: "Rathgama, Galle, Sri Lanka",
      nationality: "Sri Lankan", battingStyle: "Right-hand bat",
      bowlingStyle: "Right-arm fast (Round Arm)",
      miSince: 2009, miUntil: 2022,
      jerseyNo: 14,
      miStats: { matches: 122, runs: 95, avg: 8.1, sr: 115.0, hs: "20", fifties: 0, hundreds: 0, sixes: 5, fours: 7, wickets: 170, economy: 7.14, bbi: "5/13" },
      bio: "Lasith Malinga is arguably the greatest death bowler in T20 cricket history and MI's all-time leading wicket-taker with 170 wickets. His round-arm slinging action made him nearly unplayable at the death. His iconic yorkers have won MI countless matches in final overs.",
      achievements: ["MI All-Time Leading Wicket-Taker (170 wickets)", "4x IPL Champion with MI", "Best IPL bowling figures: 5/13 vs Delhi", "Four wickets in four balls (World T20 2007)"],
      funFact: "Malinga defended 11 runs in the final over of the 2013 IPL Final against CSK to win MI's maiden title – one of cricket's most dramatic moments.",
      seasonBestWickets: 28,
      seasonBestYear: 2011,
      category: "legend"
    },
    {
      id: 4, name: "Jasprit Bumrah", role: "Fast Bowler",
      dob: "6 December 1993", birthplace: "Ahmedabad, Gujarat",
      nationality: "Indian", battingStyle: "Right-hand bat",
      bowlingStyle: "Right-arm fast",
      miSince: 2013, miUntil: "Present",
      jerseyNo: 93,
      miStats: { matches: 122, runs: 68, avg: 5.2, sr: 80.0, hs: "10*", fifties: 0, hundreds: 0, sixes: 0, fours: 3, wickets: 145, economy: 7.41, bbi: "5/10" },
      bio: "Jasprit Bumrah is India's premier fast bowler and one of the best death bowlers in the world. Discovered by MI in 2013, Bumrah's unorthodox action and lethal yorkers make him a nightmare for batsmen at any stage of the innings. He has won MI multiple matches with last-over magic.",
      achievements: ["145 MI wickets (2nd all-time)", "India's leading Test wicket-taker", "ICC Cricketer of the Year 2023", "ICC Test Player of the Year 2023", "Hat-trick vs KKR in IPL 2021"],
      funFact: "Bumrah's famous slowball bouncer that dismissed MS Dhoni in the 2019 IPL Final — a delivery that secured MI their 4th title — is now part of cricket folklore.",
      seasonBestWickets: 27,
      seasonBestYear: 2020,
      category: "current"
    },
    {
      id: 5, name: "Kieron Pollard", role: "All-rounder",
      dob: "12 May 1987", birthplace: "Tacarigua, Trinidad and Tobago",
      nationality: "West Indian", battingStyle: "Right-hand bat",
      bowlingStyle: "Right-arm medium",
      miSince: 2010, miUntil: 2022,
      jerseyNo: 55,
      miStats: { matches: 189, runs: 3412, avg: 28.43, sr: 147.0, hs: "83", fifties: 12, hundreds: 0, sixes: 182, fours: 198, wickets: 69, economy: 9.23, bbi: "3/6" },
      bio: "Kieron Pollard is one of the greatest IPL all-rounders ever and a Mumbai Indians legend. 'Polly' played 189 games for MI — the most by any player — and smashed 182 sixes. He was the ultimate finisher and a crucial cog in all 5 MI title campaigns.",
      achievements: ["Most matches for MI (189)", "2nd highest run-scorer for MI (3412)", "Most sixes in MI history tied with Rohit", "5x IPL Champion with MI", "Scored 31 sixes in IPL 2019 alone"],
      funFact: "Pollard hit 6 sixes in an over off Akila Dananjaya in a T20I for West Indies — one of the rarest feats in cricket history.",
      seasonBestRuns: 584,
      seasonBestYear: 2019,
      category: "legend"
    },
    {
      id: 6, name: "Hardik Pandya", role: "All-rounder / Captain",
      dob: "11 October 1993", birthplace: "Surat, Gujarat",
      nationality: "Indian", battingStyle: "Right-hand bat",
      bowlingStyle: "Right-arm medium-fast",
      miSince: 2015, miUntil: "Present",
      jerseyNo: 33,
      miStats: { matches: 115, runs: 1476, avg: 28.3, sr: 153.0, hs: "91*", fifties: 8, hundreds: 0, sixes: 88, fours: 95, wickets: 62, economy: 8.78, bbi: "3/20" },
      bio: "Hardik Pandya is MI's current captain and one of India's best all-rounders. Known for his explosive batting in the death and crucial wickets in the middle overs, Hardik is a match-winner on any given day.",
      achievements: ["Current MI Captain (2024)", "ICC Men's T20 World Cup Winner 2024", "3x IPL Champion with MI", "Most sixes by an Indian all-rounder in IPL"],
      funFact: "Hardik won India the T20 World Cup 2024 with a stunning last-over against South Africa — the most dramatic finish in T20 World Cup history.",
      seasonBestRuns: 402,
      seasonBestYear: 2021,
      category: "current"
    },
    {
      id: 7, name: "Suryakumar Yadav", role: "Batsman",
      dob: "22 September 1990", birthplace: "Mumbai, Maharashtra",
      nationality: "Indian", battingStyle: "Right-hand bat",
      bowlingStyle: "Right-arm medium",
      miSince: 2018, miUntil: "Present",
      jerseyNo: 63,
      miStats: { matches: 115, runs: 2644, avg: 32.7, sr: 145.0, hs: "79", fifties: 21, hundreds: 0, sixes: 142, fours: 243, wickets: 0 },
      bio: "Suryakumar Yadav — SKY — is India's batting phenomenon and No. 1 ranked T20I batter in the world. His 360-degree batting, switch hits, and ability to play in any situation make him one of the most exciting players in the game. He has been a mainstay at No. 4 for MI.",
      achievements: ["ICC Men's T20I Cricketer of the Year (2022, 2023)", "ICC World No. 1 T20I Batter", "T20 World Cup 2024 Champion", "IPL 2022: 2nd highest scorer in tournament"],
      funFact: "SKY hit a 360-degree ramp shot off Pat Cummins in an IPL match — the kind of shot that no batting manual describes.",
      seasonBestRuns: 512,
      seasonBestYear: 2018,
      category: "current"
    },
    {
      id: 8, name: "Krunal Pandya", role: "All-rounder",
      dob: "24 March 1991", birthplace: "Surat, Gujarat",
      nationality: "Indian", battingStyle: "Left-hand bat",
      bowlingStyle: "Left-arm orthodox",
      miSince: 2016, miUntil: 2021,
      jerseyNo: 24,
      miStats: { matches: 95, runs: 1094, avg: 22.3, sr: 128.0, hs: "86*", fifties: 7, hundreds: 0, sixes: 49, fours: 76, wickets: 59, economy: 8.12, bbi: "3/20" },
      bio: "Krunal Pandya, Hardik's elder brother, was a key MI all-rounder. His 47* in the 2017 IPL Final is one of the most iconic innings in MI history, rescuing MI from a precarious position to set a competitive total.",
      achievements: ["Man of the Match in 2017 IPL Final (47*, 1 wicket)", "3x IPL Champion with MI", "Scored 37 off 8 balls on IPL debut vs SRH (2016)"],
      funFact: "Krunal's 37 off 8 balls on his IPL debut remains one of the most explosive debuts in IPL history.",
      seasonBestRuns: 320,
      seasonBestYear: 2017,
      category: "legend"
    },
    {
      id: 9, name: "Ishan Kishan", role: "Wicketkeeper-Batsman",
      dob: "18 July 1998", birthplace: "Patna, Bihar",
      nationality: "Indian", battingStyle: "Left-hand bat",
      bowlingStyle: "N/A",
      miSince: 2018, miUntil: 2023,
      jerseyNo: 32,
      miStats: { matches: 80, runs: 1859, avg: 29.8, sr: 136.5, hs: "99", fifties: 11, hundreds: 0, sixes: 78, fours: 197, wickets: 0 },
      bio: "Ishan Kishan is a dynamic wicketkeeper-batsman known for his explosive left-hand batting and sharp glovework behind the stumps. He was a crucial part of MI's 2020 title-winning campaign and is one of the most destructive openers in T20 cricket.",
      achievements: ["Top scorer in IPL 2021 season for a couple of matches", "India T20 debut 2021", "Scored fastest 100 in ODI history (2022)"],
      funFact: "Ishan scored 99 off 58 balls in an IPL match vs RCB — missing a century by just one run.",
      seasonBestRuns: 516,
      seasonBestYear: 2021,
      category: "legend"
    },
    {
      id: 10, name: "Quinton de Kock", role: "Wicketkeeper-Batsman",
      dob: "17 December 1992", birthplace: "Johannesburg, South Africa",
      nationality: "South African", battingStyle: "Left-hand bat",
      bowlingStyle: "N/A",
      miSince: 2019, miUntil: 2021,
      jerseyNo: 21,
      miStats: { matches: 50, runs: 1173, avg: 25.5, sr: 133.8, hs: "140*", fifties: 6, hundreds: 1, sixes: 55, fours: 119, wickets: 0 },
      bio: "Quinton de Kock was MI's devastating opener from South Africa. His best IPL innings — 140* vs SRH in 2021 — is the highest score by any overseas player for MI. His aggressive batting in the powerplay set the tone for MI in multiple crucial victories.",
      achievements: ["Scored 140* (highest MI score by an overseas player)", "2x IPL Champion with MI (2019, 2020)", "Top scorer for MI in 2019 season (529 runs)"],
      funFact: "De Kock's 140* off 70 balls vs SRH in 2021 is the highest score ever at the Wankhede Stadium in IPL.",
      seasonBestRuns: 529,
      seasonBestYear: 2019,
      category: "legend"
    },
    {
      id: 11, name: "Ambati Rayudu", role: "Batsman",
      dob: "23 September 1985", birthplace: "Guntur, Andhra Pradesh",
      nationality: "Indian", battingStyle: "Right-hand bat",
      bowlingStyle: "Right-arm medium / Off-break",
      miSince: 2010, miUntil: 2017,
      jerseyNo: 6,
      miStats: { matches: 99, runs: 2049, avg: 28.45, sr: 131.0, hs: "100*", fifties: 11, hundreds: 1, sixes: 66, fours: 221, wickets: 4 },
      bio: "Ambati Rayudu was a reliable and classy middle-order batsman for MI. His 100* vs CSK in 2012 is one of MI's greatest individual innings. He was a key part of MI's title wins in 2013 and 2015.",
      achievements: ["Scored 100* for MI vs CSK (2012)", "2x IPL Champion with MI (2013, 2015)"],
      funFact: "Rayudu was MI's most consistent middle-order batsman for 7 seasons before moving to CSK.",
      seasonBestRuns: 424,
      seasonBestYear: 2013,
      category: "legend"
    },
    {
      id: 12, name: "Harbhajan Singh", role: "Off-Spin Bowler",
      dob: "3 July 1980", birthplace: "Jalandhar, Punjab",
      nationality: "Indian", battingStyle: "Right-hand bat",
      bowlingStyle: "Right-arm off-break",
      miSince: 2008, miUntil: 2017,
      jerseyNo: 3,
      miStats: { matches: 95, runs: 428, avg: 12.1, sr: 120.0, hs: "47*", fifties: 0, hundreds: 0, sixes: 18, fours: 28, wickets: 105, economy: 7.09, bbi: "4/22" },
      bio: "Harbhajan Singh 'Bhajji' was the mystery spinner of MI for a decade. His 105 wickets make him the 3rd highest wicket-taker for the franchise. Famous for the 'Slap-Gate' incident — and for taking MI's most important wickets in pressure situations.",
      achievements: ["105 wickets for MI (3rd highest)", "3x IPL Champion with MI", "ICC Hall of Famer"],
      funFact: "Harbhajan took a hat-trick in IPL 2008 vs Deccan Chargers — the very first hat-trick in Indian Premier League history.",
      seasonBestWickets: 17,
      seasonBestYear: 2010,
      category: "legend"
    },
    {
      id: 13, name: "Tilak Varma", role: "Batsman",
      dob: "8 November 2002", birthplace: "Hyderabad, Telangana",
      nationality: "Indian", battingStyle: "Left-hand bat",
      bowlingStyle: "Left-arm orthodox",
      miSince: 2022, miUntil: "Present",
      jerseyNo: 9,
      miStats: { matches: 42, runs: 1022, avg: 34.7, sr: 142.0, hs: "84*", fifties: 9, hundreds: 0, sixes: 48, fours: 92, wickets: 2 },
      bio: "Tilak Varma is MI's brightest young star — a composed left-handed batsman who plays with maturity beyond his years. His debut season (2022) with 397 runs in MI's worst-ever campaign earned him rave reviews. He has since become a mainstay in the Indian T20I side.",
      achievements: ["India T20I debut 2023", "Youngest MI player to score 1000 IPL runs", "IPL 2022 debut: 397 runs in awful MI team"],
      funFact: "Tilak scored his 1st T20I fifty for India on debut at just 20 years old.",
      seasonBestRuns: 484,
      seasonBestYear: 2023,
      category: "current"
    },
    {
      id: 14, name: "Rahul Chahar", role: "Leg-Spin Bowler",
      dob: "30 April 1999", birthplace: "Agra, Uttar Pradesh",
      nationality: "Indian", battingStyle: "Right-hand bat",
      bowlingStyle: "Right-arm leg-break",
      miSince: 2018, miUntil: 2022,
      jerseyNo: 13,
      miStats: { matches: 70, runs: 52, avg: 5.8, sr: 88.0, hs: "12", fifties: 0, hundreds: 0, sixes: 2, fours: 3, wickets: 70, economy: 8.24, bbi: "4/27" },
      bio: "Rahul Chahar was MI's go-to spinner in the middle overs. A classical leg-spinner with a good googly, he played a key role in MI's 2020 title win taking crucial wickets through the tournament.",
      achievements: ["70 wickets for MI", "IPL 2020 Champion with MI", "India T20I debut 2021"],
      funFact: "Chahar had the most wickets (70) taken by a leg-spinner for a single franchise at the time of his departure from MI.",
      seasonBestWickets: 15,
      seasonBestYear: 2020,
      category: "legend"
    },
    {
      id: 15, name: "Trent Boult", role: "Fast Bowler",
      dob: "22 July 1989", birthplace: "Rotorua, New Zealand",
      nationality: "New Zealand", battingStyle: "Right-hand bat",
      bowlingStyle: "Left-arm fast-medium",
      miSince: 2020, miUntil: 2022,
      jerseyNo: 7,
      miStats: { matches: 38, runs: 15, avg: 5.0, sr: 75.0, hs: "6", fifties: 0, hundreds: 0, sixes: 0, fours: 2, wickets: 52, economy: 8.12, bbi: "4/18" },
      bio: "Trent Boult was arguably MI's most impactful overseas fast bowler in powerplays. His hat-trick in the 2020 IPL final vs Delhi Capitals — dismissing three opener — fundamentally changed the match and set MI on their path to a historic 5th title.",
      achievements: ["Hat-trick in 2020 IPL Final vs DC (most iconic moment)", "52 wickets for MI in 38 matches", "IPL 2020 Champion with MI"],
      funFact: "Boult's hat-trick in the IPL 2020 Final — Shikhar Dhawan, Steve Smith, Shreyas Iyer — in the powerplay is the greatest opening spell in an IPL final.",
      seasonBestWickets: 25,
      seasonBestYear: 2020,
      category: "legend"
    },
  ],

  // ── Iconic Matches ─────────────────────────────────────────
  iconicMatches: [
    {
      id: 1,
      title: "IPL 2013 Final – MI's First Title",
      date: "26 May 2013",
      venue: "Eden Gardens, Kolkata",
      opponent: "Chennai Super Kings",
      result: "MI won by 23 runs",
      miScore: "148/9",
      opponentScore: "125/9",
      momPlayer: "Kieron Pollard",
      momScore: "60 off 32 balls (4x6, 6x6)",
      heroesOfMatch: ["Kieron Pollard (60)", "Lasith Malinga (2/23)", "Rohit Sharma (27)"],
      description: "In the inaugural MI final, facing CSK in the title decider, MI posted 148/9. Kieron Pollard's blistering 60 off 32 balls saved MI from a collapse. Lasith Malinga then defended 13 runs in the final over to seal MI's maiden IPL title.",
      type: "final",
      emoji: "🏆"
    },
    {
      id: 2,
      title: "IPL 2015 Final – Crushing CSK Again",
      date: "24 May 2015",
      venue: "Eden Gardens, Kolkata",
      opponent: "Chennai Super Kings",
      result: "MI won by 41 runs",
      miScore: "202/5",
      opponentScore: "161/8",
      momPlayer: "Rohit Sharma",
      momScore: "50 off 26 balls",
      heroesOfMatch: ["Lendl Simmons (68 off 45)", "Rohit Sharma (50 off 26)", "Lasith Malinga (4/?)"],
      description: "MI smashed 202/5 — a commanding total in a final. Lendl Simmons top-scored with 68 and Rohit hit a critical 50. Malinga then destroyed CSK's chase with a match-winning 4-wicket haul. A dominant 41-run victory.",
      type: "final",
      emoji: "🏆"
    },
    {
      id: 3,
      title: "IPL 2017 Final – The 1-Run Thriller",
      date: "21 May 2017",
      venue: "Rajiv Gandhi Intl. Cricket Stadium, Hyderabad",
      opponent: "Rising Pune Supergiant",
      result: "MI won by 1 run",
      miScore: "129/8",
      opponentScore: "128/9",
      momPlayer: "Krunal Pandya",
      momScore: "47* off 38 balls + 1 wicket",
      heroesOfMatch: ["Krunal Pandya (47*)", "Jasprit Bumrah (2/25)", "Mitchell Johnson (2/?)"],
      description: "The most nail-biting IPL final in history. RPS needed 6 off the last over. Bumrah conceded only 4 with a length delivery to MS Dhoni. RPS fell 1 run short. Krunal's 47* had rescued MI from 33/3. Pure drama from start to finish.",
      type: "final",
      emoji: "🏆"
    },
    {
      id: 4,
      title: "IPL 2019 Final – Back-to-Back vs CSK",
      date: "12 May 2019",
      venue: "Rajiv Gandhi Intl. Cricket Stadium, Hyderabad",
      opponent: "Chennai Super Kings",
      result: "MI won by 1 run",
      miScore: "149/8",
      opponentScore: "148/7",
      momPlayer: "Jasprit Bumrah",
      momScore: "2/14 (defended 11 in the last over)",
      heroesOfMatch: ["Jasprit Bumrah (2/14)", "Kieron Pollard (41*)", "Lasith Malinga (2/10)"],
      description: "CSK needed 11 off the last over with MS Dhoni on strike. Bumrah bowled a yorker first, then conceded just 9 more — Shardul Thakur's last-ball shot went to the boundary but didn't clear it. MI won their 4th IPL title by the smallest possible margin — just 1 run.",
      type: "final",
      emoji: "🏆"
    },
    {
      id: 5,
      title: "IPL 2020 Final – Historic 5th Title in UAE",
      date: "10 November 2020",
      venue: "Dubai International Cricket Stadium, UAE",
      opponent: "Delhi Capitals",
      result: "MI won by 5 wickets",
      miScore: "157/5",
      opponentScore: "156/7",
      momPlayer: "Trent Boult",
      momScore: "Hat-trick (3/28)",
      heroesOfMatch: ["Trent Boult (hat-trick, 3/28)", "Rohit Sharma (68)", "Ishan Kishan (27*)"],
      description: "Trent Boult's stunning hat-trick — Dhawan, Steve Smith, Shreyas Iyer in successive balls — reduced DC to 3/3 in the powerplay. DC recovered to post 156. Rohit then anchored the chase with 68 before Ishan Kishan sealed it. MI became the first franchise to win 5 IPL titles.",
      type: "final",
      emoji: "🏆"
    },
    {
      id: 6,
      title: "MI vs RCB – Pollard's 24-Ball 87",
      date: "5 May 2012",
      venue: "Wankhede Stadium, Mumbai",
      opponent: "Royal Challengers Bangalore",
      result: "MI won by 3 wickets",
      miScore: "212/7",
      opponentScore: "211/3",
      momPlayer: "Kieron Pollard",
      momScore: "87 off 24 balls",
      heroesOfMatch: ["Kieron Pollard (87 off 24 balls)", "Chris Gayle (75 for RCB)"],
      description: "RCB posted 211/3 with Chris Gayle in full flow. MI needed 7 an over. Kieron Pollard then walked in and hit 87 off 24 balls — one of the greatest batting displays in IPL history — to take MI home in a stunning chase.",
      type: "thriller",
      emoji: "⚡"
    },
    {
      id: 7,
      title: "Malinga's Last Over Magic – MI vs DC 2017",
      date: "14 May 2017",
      venue: "Wankhede Stadium, Mumbai",
      opponent: "Delhi Daredevils",
      result: "MI won by 1 run",
      miScore: "166/7",
      opponentScore: "165/8",
      momPlayer: "Lasith Malinga",
      momScore: "2/23 (Last over: defended 9 runs)",
      heroesOfMatch: ["Lasith Malinga (2/23)", "Rohit Sharma (55)"],
      description: "Delhi needed 10 off the last over and looked set to steal the match. Malinga, in his element, defended 9 runs in the final over to win MI the match by 1 run. Pure death bowling mastery.",
      type: "thriller",
      emoji: "💫"
    },
    {
      id: 8,
      title: "MI vs SRH – QdK's 140* Record Blitz",
      date: "4 October 2021",
      venue: "Wankhede Stadium, Mumbai",
      opponent: "Sunrisers Hyderabad",
      result: "MI won by 42 runs",
      miScore: "235/9",
      opponentScore: "193/6",
      momPlayer: "Quinton de Kock",
      momScore: "140* off 70 balls",
      heroesOfMatch: ["Quinton de Kock (140* off 70)", "Kieron Pollard (35*)", "Bumrah (3/30)"],
      description: "Quinton de Kock unleashed the highest individual score ever at Wankhede Stadium in IPL — an incredible 140* off just 70 balls, complete with 12 fours and 8 sixes. MI posted 235/9 and then bowled SRH out for 193.",
      type: "record",
      emoji: "🌟"
    },
    {
      id: 9,
      title: "Bumrah's Hat-Trick vs KKR – IPL 2021",
      date: "16 September 2021",
      venue: "MA Chidambaram Stadium, Chennai",
      opponent: "Kolkata Knight Riders",
      result: "MI won by 7 wickets",
      miScore: "108/3",
      opponentScore: "107",
      momPlayer: "Jasprit Bumrah",
      momScore: "4/14 including hat-trick",
      heroesOfMatch: ["Jasprit Bumrah (4/14, hat-trick)", "Ishan Kishan (50)"],
      description: "Jasprit Bumrah took a hat-trick — Karun Nair, Prasidh Krishna, Lockie Ferguson in 3 successive deliveries — in an absolute disciplined bowling masterclass. He finished with 4/14 and MI bowled KKR out for 107.",
      type: "record",
      emoji: "🎯"
    },
    {
      id: 10,
      title: "Sachin's 100* – MI's First Hundred",
      date: "4 May 2011",
      venue: "Wankhede Stadium, Mumbai",
      opponent: "Kochi Tuskers Kerala",
      result: "MI won by 7 wickets",
      miScore: "168/3",
      opponentScore: "164/6",
      momPlayer: "Sachin Tendulkar",
      momScore: "100* off 66 balls",
      heroesOfMatch: ["Sachin Tendulkar (100* off 66)", "Zaheer Khan (2/25)"],
      description: "Sachin Tendulkar scored his one and only IPL century — 100* off 66 balls — in front of his home crowd at Wankhede. An emotional moment for the Master Blaster and the entire MI faithful.",
      type: "record",
      emoji: "💯"
    },
    {
      id: 11,
      title: "2010 CLT20 Final – First Trophy for MI",
      date: "9 October 2010",
      venue: "Chinnaswamy Stadium, Bangalore",
      opponent: "Chennai Super Kings",
      result: "MI won by 33 runs",
      miScore: "183/6",
      opponentScore: "150/8",
      momPlayer: "Sachin Tendulkar",
      momScore: "30 + crucial contribution",
      heroesOfMatch: ["Rohit Sharma (60)", "Sachin Tendulkar (30)", "Lasith Malinga (3/20)"],
      description: "MI won their first ever major title — the Champions League T20 — defeating CSK by 33 runs. Rohit Sharma top-scored with 60 and Malinga took 3 wickets to dismiss CSK for 150.",
      type: "milestone",
      emoji: "🥇"
    },
    {
      id: 12,
      title: "MI vs KXIP – Last Ball 6 by Pollard",
      date: "19 October 2020",
      venue: "Sheikh Zayed Stadium, Abu Dhabi",
      opponent: "Kings XI Punjab",
      result: "MI won by 8 wickets (Super Over)",
      miScore: "S.O: 7/0",
      opponentScore: "S.O: 5/0",
      momPlayer: "Rohit Sharma",
      momScore: "Anchor during Super Over",
      heroesOfMatch: ["Chris Gayle (99 for KXIP)", "Ishan Kishan (55)", "Trent Boult (Super Over: 2 wickets)"],
      description: "In one of IPL's most dramatic matches, KXIP scored 185 with Chris Gayle's 99. MI tied the match off the last ball. In the Super Over, Trent Boult defended 5 runs brilliantly to hand MI a Super Over victory that kept their playoff hopes alive.",
      type: "thriller",
      emoji: "⚡"
    },
  ],

  // ── Squads by Season ───────────────────────────────────────
  squads: {
    2008: {
      captain: "Sachin Tendulkar",
      coach: "Lalchand Rajput",
      players: ["Sachin Tendulkar", "Sanath Jayasuriya", "Zaheer Khan", "Harbhajan Singh", "Dwayne Bravo", "Shaun Pollock", "JP Duminy", "Robin Uthappa", "Saurabh Tiwary", "Ajit Agarkar", "Amitkumar Mishra", "Glen McGrath"],
      foreignPlayers: ["Sanath Jayasuriya", "Shaun Pollock", "JP Duminy", "Glen McGrath"],
      playerCount: 22
    },
    2009: {
      captain: "Sachin Tendulkar",
      coach: "Lalchand Rajput",
      players: ["Sachin Tendulkar", "Sanath Jayasuriya", "Zaheer Khan", "Harbhajan Singh", "Dwayne Bravo", "Kieron Pollard", "Lasith Malinga", "Saurabh Tiwary", "Ambati Rayudu", "Amitkumar Mishra", "Andrew Symonds"],
      foreignPlayers: ["Kieron Pollard", "Lasith Malinga", "Andrew Symonds"],
      playerCount: 20
    },
    2010: {
      captain: "Sachin Tendulkar",
      coach: "Ricky Ponting",
      players: ["Sachin Tendulkar", "Zaheer Khan", "Harbhajan Singh", "Kieron Pollard", "Lasith Malinga", "Saurabh Tiwary", "Ambati Rayudu", "Rohit Sharma", "Dinesh Karthik", "Munaf Patel", "Amitkumar Mishra", "Lendl Simmons"],
      foreignPlayers: ["Kieron Pollard", "Lasith Malinga", "Lendl Simmons"],
      playerCount: 22
    },
    2011: {
      captain: "Harbhajan Singh",
      coach: "Ricky Ponting",
      players: ["Sachin Tendulkar", "Rohit Sharma", "Harbhajan Singh", "Kieron Pollard", "Lasith Malinga", "Saurabh Tiwary", "Ambati Rayudu", "Dinesh Karthik", "Munaf Patel", "Amitkumar Mishra", "James Franklin", "Dhawal Kulkarni"],
      foreignPlayers: ["Kieron Pollard", "Lasith Malinga", "James Franklin"],
      playerCount: 22
    },
    2012: {
      captain: "Ricky Ponting",
      coach: "Robin Singh",
      players: ["Sachin Tendulkar", "Rohit Sharma", "Ricky Ponting", "Harbhajan Singh", "Kieron Pollard", "Lasith Malinga", "Ambati Rayudu", "Dinesh Karthik", "Munaf Patel", "Dhawal Kulkarni", "Mitchell Johnson", "Ben Rohrer"],
      foreignPlayers: ["Ricky Ponting", "Kieron Pollard", "Lasith Malinga", "Mitchell Johnson"],
      playerCount: 22
    },
    2013: {
      captain: "Rohit Sharma",
      coach: "John Wright",
      players: ["Rohit Sharma", "Sachin Tendulkar", "Harbhajan Singh", "Kieron Pollard", "Lasith Malinga", "Ambati Rayudu", "Dinesh Karthik", "Munaf Patel", "Dhawal Kulkarni", "Amitkumar Mishra", "Lendl Simmons", "Ricky Ponting", "Pragyan Ojha"],
      foreignPlayers: ["Kieron Pollard", "Lasith Malinga", "Lendl Simmons", "Ricky Ponting"],
      playerCount: 24
    },
    2014: {
      captain: "Rohit Sharma",
      coach: "John Wright",
      players: ["Rohit Sharma", "Harbhajan Singh", "Kieron Pollard", "Lasith Malinga", "Ambati Rayudu", "Aditya Tare", "Munaf Patel", "Dhawal Kulkarni", "Corey Anderson", "Mitchell McClenaghan", "Michael Hussey"],
      foreignPlayers: ["Kieron Pollard", "Lasith Malinga", "Mitchell McClenaghan", "Corey Anderson"],
      playerCount: 22
    },
    2015: {
      captain: "Rohit Sharma",
      coach: "John Wright",
      players: ["Rohit Sharma", "Lendl Simmons", "Harbhajan Singh", "Kieron Pollard", "Lasith Malinga", "Ambati Rayudu", "Aditya Tare", "Mitchell McClenaghan", "Hardik Pandya", "Krunal Pandya", "Corey Anderson", "Pragyan Ojha"],
      foreignPlayers: ["Kieron Pollard", "Lasith Malinga", "Lendl Simmons", "Mitchell McClenaghan"],
      playerCount: 24
    },
    2016: {
      captain: "Rohit Sharma",
      coach: "Mahela Jayawardene",
      players: ["Rohit Sharma", "Lendl Simmons", "Harbhajan Singh", "Kieron Pollard", "Lasith Malinga", "Ambati Rayudu", "Hardik Pandya", "Krunal Pandya", "Jos Buttler", "Mitchell McClenaghan", "Jasprit Bumrah", "Nitish Rana"],
      foreignPlayers: ["Kieron Pollard", "Lasith Malinga", "Lendl Simmons", "Jos Buttler"],
      playerCount: 23
    },
    2017: {
      captain: "Rohit Sharma",
      coach: "Mahela Jayawardene",
      players: ["Rohit Sharma", "Parthiv Patel", "Harbhajan Singh", "Kieron Pollard", "Lasith Malinga", "Ambati Rayudu", "Hardik Pandya", "Krunal Pandya", "Jasprit Bumrah", "Mitchell Johnson", "Jos Buttler", "Mitchell McClenaghan", "Rahul Chahar"],
      foreignPlayers: ["Kieron Pollard", "Lasith Malinga", "Jos Buttler", "Mitchell Johnson"],
      playerCount: 24
    },
    2018: {
      captain: "Rohit Sharma",
      coach: "Mahela Jayawardene",
      players: ["Rohit Sharma", "Suryakumar Yadav", "Kieron Pollard", "Lasith Malinga", "Hardik Pandya", "Krunal Pandya", "Jasprit Bumrah", "Rahul Chahar", "Ishan Kishan", "Evin Lewis", "JPat Cummins", "Ben Cutting"],
      foreignPlayers: ["Kieron Pollard", "Lasith Malinga", "Evin Lewis", "Pat Cummins"],
      playerCount: 23
    },
    2019: {
      captain: "Rohit Sharma",
      coach: "Mahela Jayawardene",
      players: ["Rohit Sharma", "Quinton de Kock", "Kieron Pollard", "Lasith Malinga", "Hardik Pandya", "Krunal Pandya", "Jasprit Bumrah", "Rahul Chahar", "Ishan Kishan", "Suryakumar Yadav", "Yuvraj Singh", "Alzarri Joseph"],
      foreignPlayers: ["Quinton de Kock", "Kieron Pollard", "Lasith Malinga", "Alzarri Joseph"],
      playerCount: 24
    },
    2020: {
      captain: "Rohit Sharma",
      coach: "Mahela Jayawardene",
      players: ["Rohit Sharma", "Quinton de Kock", "Kieron Pollard", "Trent Boult", "Jasprit Bumrah", "Hardik Pandya", "Krunal Pandya", "Rahul Chahar", "Ishan Kishan", "Suryakumar Yadav", "James Pattinson", "Nathan Coulter-Nile", "Chris Lynn"],
      foreignPlayers: ["Quinton de Kock", "Kieron Pollard", "Trent Boult", "James Pattinson"],
      playerCount: 25
    },
    2021: {
      captain: "Rohit Sharma",
      coach: "Mahela Jayawardene",
      players: ["Rohit Sharma", "Quinton de Kock", "Kieron Pollard", "Trent Boult", "Jasprit Bumrah", "Hardik Pandya", "Krunal Pandya", "Rahul Chahar", "Ishan Kishan", "Suryakumar Yadav", "Piyush Chawla", "Marco Jansen"],
      foreignPlayers: ["Quinton de Kock", "Kieron Pollard", "Trent Boult", "Marco Jansen"],
      playerCount: 24
    },
    2022: {
      captain: "Rohit Sharma",
      coach: "Mahela Jayawardene",
      players: ["Rohit Sharma", "Ishan Kishan", "Jasprit Bumrah", "Suryakumar Yadav", "Tilak Varma", "Kieron Pollard", "Jofra Archer", "Daniel Sams", "Riley Meredith", "Tim David", "Dewald Brevis", "Murugan Ashwin"],
      foreignPlayers: ["Kieron Pollard", "Jofra Archer", "Tim David", "Dewald Brevis"],
      playerCount: 25
    },
    2023: {
      captain: "Rohit Sharma",
      coach: "Mark Boucher",
      players: ["Rohit Sharma", "Ishan Kishan", "Suryakumar Yadav", "Tilak Varma", "Jasprit Bumrah", "Cameron Green", "Tim David", "Jason Behrendorff", "Piyush Chawla", "Tristan Stubbs", "Shams Mulani", "Arjun Tendulkar"],
      foreignPlayers: ["Cameron Green", "Tim David", "Jason Behrendorff", "Tristan Stubbs"],
      playerCount: 25
    },
    2024: {
      captain: "Hardik Pandya",
      coach: "Mark Boucher",
      players: ["Hardik Pandya", "Rohit Sharma", "Suryakumar Yadav", "Tilak Varma", "Jasprit Bumrah", "Ishan Kishan", "Tim David", "Naman Dhir", "Piyush Chawla", "Nuwan Thushara", "Gerald Coetzee", "Romario Shepherd"],
      foreignPlayers: ["Tim David", "Nuwan Thushara", "Gerald Coetzee", "Romario Shepherd"],
      playerCount: 25
    },
  },

  // ── MI Records ─────────────────────────────────────────────
  records: {
    batting: [
      { record: "Highest Individual Score", value: "140*", player: "Quinton de Kock", vs: "vs SRH, 2021" },
      { record: "Highest Team Score", value: "235/9", player: "Team", vs: "vs SRH, 2021" },
      { record: "Lowest Successful Chase", value: "65/3", player: "Team", vs: "vs KKR, 2014" },
      { record: "Most Runs in a Season", value: "618", player: "Sachin Tendulkar", vs: "2010 Season" },
      { record: "Fastest Fifty for MI", value: "23 balls", player: "Kieron Pollard", vs: "vs RR, 2010" },
      { record: "Fastest Century for MI", value: "61 balls", player: "Quinton de Kock", vs: "vs SRH, 2021" },
      { record: "Most Sixes in an Innings", value: "8 sixes", player: "Quinton de Kock", vs: "vs SRH (140*), 2021" },
      { record: "Most Fours in an Innings", value: "15 fours", player: "Sachin Tendulkar", vs: "vs Kochi, 2011" },
      { record: "Most Partnerships", value: "172 runs", player: "de Kock & Rohit", vs: "vs SRH, 2021" },
    ],
    bowling: [
      { record: "Best Bowling Figures", value: "5/13", player: "Lasith Malinga", vs: "vs DD, 2011" },
      { record: "Most Wickets in a Season", value: "28", player: "Lasith Malinga", vs: "2011 Season" },
      { record: "Best Economy (min 50 wkts)", value: "7.09", player: "Harbhajan Singh", vs: "Overall" },
      { record: "Hat-trick in IPL", value: "3 wickets in 3 balls", player: "Harbhajan Singh", vs: "vs DC, 2008 (IPL's first ever)" },
      { record: "Most Wickets in an Over", value: "4 wickets (hat-trick + 1)", player: "Jasprit Bumrah", vs: "vs KKR, 2021" },
      { record: "Lowest Score Conceded in Final Over (Final)", value: "9 runs", player: "Lasith Malinga", vs: "vs CSK Final, 2013" },
    ],
    team: [
      { record: "Most IPL Titles", value: "5 titles", player: "Mumbai Indians", vs: "2013, 2015, 2017, 2019, 2020" },
      { record: "Most Finals Played", value: "7 finals", player: "Mumbai Indians", vs: "All-time record" },
      { record: "Most Wins in IPL History", value: "115+ wins", player: "Mumbai Indians", vs: "All-time" },
      { record: "Most Playoff Appearances", value: "10 times", player: "Mumbai Indians", vs: "All-time" },
      { record: "Most Trophies in a Franchise", value: "5 IPL + 1 CLT20", player: "Mumbai Indians", vs: "All-time" },
    ]
  },

  // ── Ownership & Management ─────────────────────────────────
  ownership: {
    owner: "Reliance Industries Limited",
    ownerPersons: [
      { name: "Nita Ambani", role: "Owner & Chairperson, MI", fact: "The driving force behind MI's culture and success. Nita Ambani's vision transformed MI into a global brand." },
      { name: "Akash Ambani", role: "Co-Owner, Mumbai Indians", fact: "Akash Ambani actively participates in MI's strategic decisions and is a passionate fan himself." },
    ],
    management: [
      { name: "Mahela Jayawardene", role: "Former Head Coach (2017–2023)", fact: "Led MI to 4 IPL titles as head coach; one of the greatest cricket minds." },
      { name: "Mark Boucher", role: "Head Coach (2024–Present)", fact: "Former South Africa coach; known for building strong team culture." },
      { name: "Zaheer Khan", role: "Director of Cricket", fact: "MI's bowling legend now leads cricket operations." },
      { name: "Hardik Pandya", role: "Captain (2024–Present)", fact: "Took over captaincy from Rohit Sharma after 11 years." },
      { name: "Robin Singh", role: "Fielding Coach", fact: "Former Indian cricketer; transformed MI's fielding unit." },
    ],
    netWorth: "~$1.3 Billion USD (Most Valuable IPL Franchise)",
    staffCount: "200+ employees across operations"
  },

  // ── Fun Facts & Trivia ─────────────────────────────────────
  funFacts: [
    "Mumbai Indians are the only franchise to win all 4 IPL finals played in Hyderabad.",
    "MI have won 3 IPL finals by just 1 run — 2017, 2019, and arguably one of the most dramatic finishes in 2013.",
    "Malinga's last delivery in the 2013 final was a full toss — and it was still only hit for a single!",
    "MI's home — Wankhede Stadium — has a capacity of 33,108 and is one of the world's most atmospheric cricket stadiums.",
    "Rohit Sharma has been captain of MI for 12 consecutive seasons (2013–2023) — the longest captaincy run in IPL history.",
    "The Mumbai Indians jersey blue has remained virtually unchanged since 2010 — a mark of brand consistency.",
    "Harbhajan Singh took the FIRST EVER hat-trick in the history of the IPL — against DC in 2008.",
    "Jasprit Bumrah was bought by MI for just ₹10 lakh in the 2013 IPL auction — widely considered the greatest auction value buy ever.",
    "Sachin Tendulkar's 100* in 2011 was the first IPL century scored by an Indian player.",
    "No team has ever won 3 consecutive IPL titles — MI came closest with back-to-back wins in 2015, 2017, and 2019.",
    "MI's fan base — known as 'Paltan' — is among the largest in the world, with 50 million+ followers on Social Media.",
    "Lasith Malinga took 5 wickets in a match for MI 3 times — the most by any bowler for a single IPL franchise."
  ],

  // ── Wankhede Stadium ──────────────────────────────────────
  stadium: {
    name: "Wankhede Stadium",
    location: "Marine Lines, South Mumbai, Maharashtra",
    capacity: 33108,
    established: 1974,
    surface: "Natural Grass",
    ends: ["Garware End", "Tata End"],
    highestScore: "235/9 by MI vs SRH (2021)",
    lowestScore: "79 by Deccan Chargers vs MI (2011)",
    avgFirstInningsScore: 168,
    pitchType: "Batting-friendly with bounce",
    description: "The Wankhede Stadium in Mumbai is one of cricket's most iconic venues. Located in Marine Lines, just a stone's throw from the Arabian Sea, it is MI's fortress and has witnessed some of the most dramatic moments in IPL history. The atmosphere during MI matches is electric, with 33,000+ passionate fans creating a cauldron of noise and color.",
    miRecord: "Won 62+ of 94 home matches",
    famousFor: ["2011 Cricket World Cup Final", "Sachin's retirement match", "Multiple IPL title celebrations"]
  }
};

// Export for use in other files
window.MI_DATA = MI_DATA;

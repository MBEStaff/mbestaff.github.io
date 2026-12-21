// Toolbox Shorts content (renamed from Safety Shorts, Shan 21/12/2026), shared by shorts.html and the hub (index.html).
// ===== Content (Claude keeps this up to date) =====
// One Toolbox Short a week. tag = Safety, HR, Wellbeing or News. A Short is a video (src) OR a quick-read card (read:[lines], no src; sec = seconds on screen before sign-off unlocks).
// The sign-off is the toolbox attendance record. drop = the Monday it goes live (shows from 7am Broken Hill time).
// due = sign off by this date (the Friday). Add the newest at the TOP.
// DEMO 19/12/2026 (Shan): #1 is live early as a demo (demo:1). RESET to drop '2027-01-04', due '2027-01-08' before launch.
// A push alert (hub alerts, once set up) should open shorts.html#<id>.
const SHORTS=[
 {id:'ladder',n:2,tag:'Safety',topic:'Heights',title:'Ladders: set it right',src:'shorts/ladder.mp4',poster:'shorts/ladder.jpg',sec:47,drop:'2027-02-01',due:'2027-02-05',
  q:'Sparky work nearby. Which ladder?',a:['Non-conductive, industrial rated',"Whatever's closest to the ute"],ok:0,why:'No metal ladders near electrical hazards. Non-conductive, industrial rated (120 kg or more).'},
 {id:'heat',n:3,tag:'Safety',topic:'Health and heat',title:'Heat: know the signs',src:'shorts/heat.mp4',poster:'shorts/heat.jpg',sec:47,drop:'2027-01-11',due:'2027-01-15',
  q:"Your mate's confused, with hot dry skin. What do you do?",a:['Call 000 and cool them down',"Chuck 'em an energy drink"],ok:0,why:"That's heat stroke, a medical emergency. Call 000 and cool them down while you wait."},
 {id:'isolation',n:1,tag:'Safety',topic:'Electrical',title:'Test before you touch',src:'shorts/isolation.mp4',poster:'shorts/isolation.jpg',sec:47,drop:'2026-12-19',due:'2026-12-24',demo:1,
  q:'When do you prove your tester?',a:['Before AND after you test dead',"Only if it's acting dodgy"],ok:0,why:'Prove it on a known live source before you test, and again after. A faulty tester reads dead on a live circuit.'}
];
// Leaderboard: updated each Monday from the sign-on register. [display name (first name + surname initial), points, weeks in a row]
// 1 point for each Toolbox Short signed off by its Friday. Leave someone off if they ask.
const BOARD=[];
const BOARD_UPDATED='';
// Full names of anyone who asked to be left off the leaderboard (still counted in Shan's report).
const OPTOUT=[];
const LAUNCH='2027-01-04';
// New starter pack: Shorts every new starter watches in their first week (any order shown here).
const STARTER=['isolation','ladder','heat'];
// ===== End of content =====

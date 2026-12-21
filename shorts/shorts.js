// Toolbox Shorts content (renamed from Safety Shorts, Shan 21/12/2026), shared by shorts.html and the hub (index.html).
// ===== Content (Claude keeps this up to date) =====
// One Toolbox Short a week. tag = Safety, HR, Wellbeing or News. A Short is a video (src) OR a quick-read card (read:[lines], no src; sec = seconds on screen before sign-off unlocks).
// The sign-off is the toolbox attendance record. drop = the Monday it goes live (shows from 7am Broken Hill time).
// due = sign off by this date (the Friday). Add the newest at the TOP.
// A push alert (hub alerts, once set up) should open shorts.html#<id>.
// #1 Heat drops WEDNESDAY 6 Jan (after the 4 Jan hub launch); weekly Monday drops from 11 Jan.
// PLAN JAN-MAR 2027 (DRAFT 21/12, awaiting Shan's OK): quick guides (guide:'<set id>', opens the guide cards, sign off at the end)
// plus HR / Wellbeing quick-reads (read:[...]). The 3 animated videos (shorts/*.mp4) are drafts being reworked, not scheduled.
const SHORTS=[
 {id:'silica',n:12,tag:'Safety',topic:'Health',title:'Dust and silica',guide:'silica',q:'Cutting concrete. How do you control the dust?',a:['Water or on-tool extraction, no dry cutting','Dry cut it, then sweep up','Blow it away with the air line'],ok:0,why:'Wet it or suck it up: water suppression or on-tool extraction. No dry cutting.',poster:'guides/silica/cover.svg',steps:5,drop:'2027-03-22',due:'2027-03-26'},
 {id:'tickets',n:11,tag:'HR',topic:'HR',title:'New ticket? Send us a photo',sec:15,poster:'shorts/read-hr.svg',drop:'2027-03-15',due:'2027-03-19',
  read:['Got a new or renewed licence, ticket or card? Driver\'s licence, electrical licence, White Card, first aid, CPR or LVR.','Email HR a clear photo. That\'s it.','Same for a new address, phone number or emergency contact. If it\'s not on file, some sites won\'t let you on.'],
  q:'Just renewed your first aid. What now?',a:['Email HR a photo of it','Keep it in the glovebox'],ok:0,why:'Email HR a clear photo so your record is up to date for site inductions.'},
 {id:'ceiling',n:10,tag:'Safety',topic:'Heights',title:'Ceiling and roof space entry',guide:'ceiling',q:'In a ceiling space, where do you step?',a:['Joists, beams or crawl boards only','On the ceiling sheet if you\'re quick','Anywhere that looks solid'],ok:0,why:'Joists, beams or crawl boards only. Never on the ceiling sheet itself.',poster:'guides/ceiling/cover.svg',steps:7,drop:'2027-03-08',due:'2027-03-12'},
 {id:'easter',n:9,tag:'HR',topic:'HR',title:'Leave over Easter? Get in early',sec:15,poster:'shorts/read-hr.svg',drop:'2027-03-01',due:'2027-03-05',
  read:['Easter is Good Friday 26 March to Easter Monday 29 March. Leave around it books out fast.','Put your request in on the hub (Request leave). Your manager approves it and you get the answer by email.','Give at least 2 weeks\' notice. Not sure how much leave you\'ve got? Check your latest payslip.'],
  q:'How do you book leave now?',a:['Request leave on the hub','Leave a note on the ute dash'],ok:0,why:'Request leave on the hub. It goes straight to your manager and you get the answer by email.'},
 {id:'leads',n:8,tag:'Safety',topic:'Electrical',title:'Leads, RCDs and test and tag',guide:'leads',q:'How high do extension leads go?',a:['At least 2 metres up, on insulated hooks','Just off the floor','Wherever they reach'],ok:0,why:'Raise extension leads at least 2 metres off the ground on insulated hooks.',poster:'guides/leads/cover.svg',steps:5,drop:'2027-02-22',due:'2027-02-26'},
 {id:'powertools',n:7,tag:'Safety',topic:'Tools',title:'Power tools and grinders',guide:'powertools',q:'Changing a grinder disc. What comes first?',a:['Pull the plug','Switch it off at the tool','Hold the trigger lock'],ok:0,why:'Unplug before you change discs or bits or adjust the guard.',poster:'guides/powertools/cover.svg',steps:6,drop:'2027-02-15',due:'2027-02-19'},
 {id:'ladder',n:6,tag:'Safety',topic:'Heights',title:'Ladder set-up',guide:'ladder',q:'Electrical work nearby. Which ladder?',a:['Non-conductive, industrial rated','A metal one, it\'s sturdier','Whatever\'s on the ute'],ok:0,why:'No metal ladders near electrical hazards. Non-conductive, industrial rated (120 kg or more).',poster:'guides/ladder/cover.svg',steps:6,drop:'2027-02-08',due:'2027-02-12'},
 {id:'testing',n:5,tag:'Safety',topic:'Electrical',title:'Testing in the right order',guide:'testing',q:'When do you switch the supply on?',a:['Only once steps 1 to 5 have passed','Straight away, it\'s quicker','After the RCD test'],ok:0,why:'Test it dead first. Switch on only once 1 to 5 have passed.',poster:'guides/testing/cover.svg',steps:8,drop:'2027-02-01',due:'2027-02-05'},
 {id:'talk',n:4,tag:'Wellbeing',topic:'Wellbeing',title:'Rough week? You\'ve got people',sec:15,poster:'shorts/read-wellbeing.svg',drop:'2027-01-25',due:'2027-01-29',
  read:['Work or home getting on top of you? Talk to Shan (HR) in confidence: 0480 322 801. Nothing goes further without your OK.','TIACS: free counselling for tradies, 0488 846 988, Mon to Fri 8am to 10pm (Sydney time).','MATES in Construction 1300 642 111 and Lifeline 13 11 14, any time. All the numbers are on the hub under Need to talk.'],
  q:'Your mate seems flat lately. What\'s a good start?',a:['Ask how they\'re going, and listen','Tell them to toughen up'],ok:0,why:'Ask, listen, and point them to someone who can help. The numbers are on the hub under Need to talk.'},
 {id:'ppe',n:3,tag:'Safety',topic:'PPE',title:'PPE: check it, wear it',guide:'ppe',q:'You\'re grinding. What eye protection?',a:['Safety glasses AND a face shield','Just safety glasses','Sunnies will do'],ok:0,why:'Grinding needs double eye protection: safety glasses and a face shield.',poster:'guides/ppe/cover.svg',steps:5,drop:'2027-01-18',due:'2027-01-22'},
 {id:'isolation',n:2,tag:'Safety',topic:'Electrical',title:'Isolation: lock, tag, test before touch',guide:'isolation',q:'When do you prove your tester?',a:['Before AND after you test dead','Only if it\'s acting dodgy','Once a year when it\'s calibrated'],ok:0,why:'On a known live source before you test, and again after. A faulty tester reads dead on a live circuit.',poster:'guides/isolation/cover.svg',steps:8,drop:'2027-01-11',due:'2027-01-15'},
 {id:'heat',n:1,tag:'Safety',topic:'Health and heat',title:'Heat: know the signs',guide:'heat',q:'Your mate\'s confused, with hot dry skin. What do you do?',a:['Call 000 and cool them down while you wait','Get them an energy drink and keep going','Let them sleep it off in the ute'],ok:0,why:'That\'s heat stroke, a medical emergency. Call 000 and cool them down while you wait.',poster:'guides/heat/cover.svg',steps:5,drop:'2027-01-06',due:'2027-01-08'},
];
// Leaderboard: updated each Monday from the sign-on register. [display name (first name + surname initial), points, weeks in a row]
// 1 point for each Toolbox Short signed off by its Friday. Leave someone off if they ask.
const BOARD=[];
const BOARD_UPDATED='';
// Full names of anyone who asked to be left off the leaderboard (still counted in Shan's report).
const OPTOUT=[];
const LAUNCH='2027-01-06'; // #1 drops Wed 6 Jan (hub launches Mon 4 Jan)
// New starter pack: Shorts every new starter watches in their first week (any order shown here).
const STARTER=['heat','isolation','ppe'];
// ===== End of content =====

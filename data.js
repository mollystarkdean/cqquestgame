
// Lesson content for CQ Quest. Edit freely: worlds -> levels -> cards + quiz.
const WORLDS = [
 {id:1, name:"License Land", color:"#88d800", blurb:"Know what your Technician ticket allows.",
  levels:[
   {id:"1-1", name:"Your Bands", cards:[
     {t:"VHF/UHF Playground", b:"Your main bands are 6 meters (50-54 MHz), 2 meters (144-148 MHz), and 70 centimeters (420-450 MHz). There is also a 1.25 meter (220 MHz) band."},
     {t:"Why it matters", b:"Many radios can transmit outside ham bands. You may only transmit where your license allows, so keep the band plan in mind."}],
    quiz:{q:"Which range is the 2 meter band?", o:["50-54 MHz","144-148 MHz","420-450 MHz"], a:1, why:"2 meters is 144-148 MHz. 146.52 MHz sits inside it."}},
   {id:"1-2", name:"Mode Limits & HF", cards:[
     {t:"CW-only slices", b:"Only CW (Morse) is allowed in the 50.0-50.1 MHz and 144.0-144.1 MHz sub-bands."},
     {t:"Your HF slice", b:"Technicians get voice on part of 10 meters (28.300-28.500 MHz) plus CW on 80, 40, 15 and 10 meters."},
     {t:"HF power", b:"HF power is limited to 200 watts PEP for Technicians. VHF/UHF has no special Technician limit."}],
    quiz:{q:"Where can a Technician use voice on HF?", o:["Any HF band","10 meters, 28.300-28.500 MHz","20 meters only"], a:1, why:"Voice on HF is limited to that 10 meter segment. Other HF slices are CW for Techs."}},
   {id:"1-3", name:"Space Bonus", cards:[
     {t:"Call the ISS", b:"Any Technician or higher can contact amateur stations on the International Space Station using 2 meters and 70 cm."},
     {t:"Satellites", b:"Amateur satellite contacts are possible with a handheld and the right antenna."}],
    quiz:{q:"Which bands can a Technician use to talk to the ISS?", o:["2 meters and 70 cm","10 meters and 80 meters","Only 6 meters"], a:0, why:"2 meters and 70 cm."}}
  ]},
 {id:2, name:"First Week Plains", color:"#58d854", blurb:"Get on the air without freezing up.",
  levels:[
   {id:"2-1", name:"Program & Listen", cards:[
     {t:"Program the radio", b:"Add local repeaters from RepeaterBook, the national simplex frequencies, and weather channels."},
     {t:"Listen first", b:"Spend a few evenings listening to repeaters to learn how people talk before you transmit."}],
    quiz:{q:"What should you do before your first call?", o:["Call CQ right away","Listen on local repeaters","Turn power to max"], a:1, why:"Listening teaches you local habits and etiquette."}},
   {id:"2-2", name:"Repeater Hello", cards:[
     {t:"Say your call", b:"On a repeater, give your call sign and say you are monitoring. Example: \"KE2JCA, listening.\""},
     {t:"Radio check", b:"Try: \"This is [call sign], first time on the air. Is anyone around for a radio check?\""},
     {t:"No CQ on repeaters", b:"Calling CQ on a repeater is considered poor etiquette. Save CQ for simplex or HF."}],
    quiz:{q:"On a repeater, a polite way to announce you are available is...", o:["CQ CQ CQ","Your call sign plus \"monitoring\"","Mayday"], a:1, why:"Call sign plus monitoring or listening."}},
   {id:"2-3", name:"Simplex Pipe", cards:[
     {t:"What is simplex?", b:"Two radios talking directly on one frequency, with no repeater."},
     {t:"Calling frequencies", b:"146.520 MHz is the 2 meter national calling frequency. 446.000 MHz is the 70 cm one."},
     {t:"Call, then move", b:"After you connect, move to another simplex frequency to free the calling channel. Example call: \"CQ 2 meters, this is [call sign] on 146.52.\""}],
    quiz:{q:"What is 146.520 MHz best used for?", o:["Long chats","Calling, then moving off","Digital repeaters"], a:1, why:"It is a calling frequency. Make contact, then move."}},
   {id:"2-4", name:"ID Castle", cards:[
     {t:"Identify yourself", b:"Give your call sign every 10 minutes during a conversation and at the end of it."},
     {t:"Speak clearly", b:"Learn the phonetic alphabet (Alfa, Bravo, Charlie...). A QSO is a contact, 73 means best regards, and a net is a scheduled group conversation."}],
    quiz:{q:"How often must you ID during a conversation?", o:["Every 10 minutes and at the end","Only at the start","Never on simplex"], a:0, why:"Every 10 minutes and at the end of the contact."}}
  ]},
 {id:3, name:"Gear Desert", color:"#fcd8a8", blurb:"Radios, antennas, and staying safe.",
  levels:[
   {id:"3-1", name:"Handheld & Antennas", cards:[
     {t:"Start with a handheld", b:"A handheld with the stock antenna covers local repeaters. For more range, add a roll-up J-pole or a mag-mount antenna."},
     {t:"Antennas matter", b:"One operator hit a 70 cm repeater 40-50 miles away with 5 watts and a tape-measure Yagi."}],
    quiz:{q:"Cheapest way to improve range?", o:["A better antenna","A louder speaker","A longer cable of any kind"], a:0, why:"Antenna upgrades usually beat extra power."}},
   {id:"3-2", name:"Programming", cards:[
     {t:"Software", b:"Use your radio's free CPS software or a tool like CHIRP."},
     {t:"Back up", b:"Save a backup of your radio's configuration before making big changes."}],
    quiz:{q:"Before big programming changes you should...", o:["Back up your config","Remove the battery","Disable the antenna"], a:0, why:"A backup lets you undo mistakes."}},
   {id:"3-3", name:"Digital Voice (DMR)", cards:[
     {t:"DMR ID", b:"If your radio supports DMR, register for a DMR ID at RadioID.net."},
     {t:"Program talkgroups", b:"Local clubs usually know which DMR systems are active near you."}],
    quiz:{q:"Where do you get a DMR ID?", o:["RadioID.net","A hardware store","Your local post office"], a:0, why:"Register at RadioID.net."}},
   {id:"3-4", name:"Safety Castle", cards:[
     {t:"Antenna first", b:"Never transmit without an antenna attached."},
     {t:"Stay clear", b:"Keep antennas away from your face and body, and take care around overhead power lines when setting up outdoors."}],
    quiz:{q:"Which is unsafe?", o:["Transmitting with no antenna","Listening on a repeater","Backing up your radio"], a:0, why:"Transmitting into no antenna can damage the radio and is unsafe."}}
  ]},
 {id:4, name:"Grow Mountain", color:"#a8d8f8", blurb:"Find your people and level up.",
  levels:[
   {id:"4-1", name:"Clubs & Nets", cards:[
     {t:"Join a club", b:"Clubs offer Elmers (mentors), exams, equipment loans, and nets. Search your city plus \"ham radio club.\""},
     {t:"Check into a net", b:"A weekly net is the easiest way to practice on the air."}],
    quiz:{q:"What is an Elmer?", o:["A mentor","A type of antenna","A band"], a:0, why:"An Elmer is an experienced ham who mentors newcomers."}},
   {id:"4-2", name:"Public Service", cards:[
     {t:"ARES and friends", b:"ARES and similar groups train volunteers to support emergency communications."}],
    quiz:{q:"ARES volunteers mainly help with...", o:["Emergency communications","Cable TV","Weather balloons only"], a:0, why:"Emergency and public-service communications."}},
   {id:"4-3", name:"Outdoor & Space", cards:[
     {t:"POTA and SOTA", b:"Parks on the Air and Summits on the Air operators set up outdoors and call for contacts. Most POTA activity is on HF, and your 10 meter voice slice counts. 2 meter FM simplex is more of a SOTA summit thing."},
     {t:"Find an activation", b:"Both programs post live spots online showing who is on the air and on what frequency. Check the spots, listen first, then call."},
     {t:"Satellites", b:"Try ISS and satellite passes with a handheld and a directional antenna."}],
    quiz:{q:"POTA and SOTA stand for...", o:["Parks/Summits on the Air","Power on the Air","Packets on the Air"], a:0, why:"Parks on the Air and Summits on the Air."}},
   {id:"4-4", name:"Upgrade Peak", cards:[
     {t:"Go General", b:"A General license opens far more HF spectrum for worldwide communication. Study, take practice tests, and find a volunteer exam session."}],
    quiz:{q:"Which upgrade opens much more HF?", o:["General","Another Technician","Novice"], a:0, why:"General."}}
  ]},
 {id:5, name:"Legal Fortress", color:"#d8a8f8", blurb:"Keep your license and your good name.",
  levels:[
   {id:"5-1", name:"Rules of the Road", cards:[
     {t:"Be courteous", b:"Listen before you transmit and never deliberately interfere with someone else's conversation."},
     {t:"Mind your bands", b:"Only transmit on frequencies your license allows, even if the radio can do more."}],
    quiz:{q:"A radio that can transmit outside ham bands means...", o:["You may use those frequencies","You must stay on ham bands you are licensed for","Anything goes with low power"], a:1, why:"Your license, not the radio, defines where you can transmit."}},
   {id:"5-2", name:"Renewal Keep", cards:[
     {t:"10-year license", b:"Your license lasts 10 years. File renewal in the FCC ULS up to 90 days before it expires."},
     {t:"Grace period", b:"After expiry you have a 2-year grace period to renew, but you may not transmit until it is granted. The renewal fee was $35 as of 2022."},
     {t:"Stay reachable", b:"Keep your address and email current in the FCC database so renewal notices reach you."}],
    quiz:{q:"Can you transmit during the 2-year grace period before renewal is granted?", o:["Yes","No","Only on 2 meters"], a:1, why:"No. You may not transmit until the renewal is granted."}},
   {id:"5-B", name:"FINAL BOSS", boss:true, cards:[
     {t:"The Interference Imp", b:"Answer five questions in a row to defeat the boss and clear the course."}],
    finalQuiz:true}
  ]},
 {id:6, name:"Secret Village", color:"#f8a8a8", blurb:"Bonus world: make radio weird.",
  levels:[
   {id:"6-1", name:"Can It Ham?", cards:[
     {t:"Experiment!", b:"Part 97 describes advancing skills in the technical and communication phases of the radio art. Experimentation is part of the hobby."},
     {t:"Build, measure, adjust", b:"A fun challenge is to build an antenna from unusual materials, measure it, tune it, and see whether you can make a contact. A bad antenna is data. A good antenna is data."},
     {t:"Stay compliant", b:"Read the rules, understand why they exist, and keep your experiments within your license privileges."}],
    quiz:{q:"After you build a weird antenna you should...", o:["Measure it and adjust","Ignore SWR","Add 10x power"], a:0, why:"Build, measure, fail, adjust, measure again."}}
  ]}
];

// Final boss pool: five are picked at random per fight. Keep these different from
// the level quizzes above, and answerable from cards in worlds 1-5.
const BOSS_QUESTIONS = [
 {q:"You tune to 144.050 MHz. Which mode is allowed there?", o:["FM voice","CW only","Any digital mode"], a:1, why:"144.0-144.1 MHz is set aside for CW."},
 {q:"What is the Technician power limit on HF?", o:["200 watts PEP","5 watts PEP","1,500 watts PEP"], a:0, why:"Technicians are limited to 200 watts PEP on their HF slices."},
 {q:"You want to try 40 meters with your Technician license. What can you use?", o:["Voice","FM repeaters","CW"], a:2, why:"Technician privileges on 80, 40 and 15 meters are CW only."},
 {q:"Your radio is set to 223.500 MHz. Which band is that?", o:["2 meters","1.25 meters","70 centimeters"], a:1, why:"The 220 MHz band is also called 1.25 meters."},
 {q:"Which is the national simplex calling frequency on 70 cm?", o:["446.000 MHz","146.520 MHz","420.000 MHz"], a:0, why:"446.000 MHz on 70 cm. 146.520 MHz is the 2 meter one."},
 {q:"Two handhelds talk directly on one frequency with no repeater. What is that called?", o:["Duplex","Crossband","Simplex"], a:2, why:"Simplex is radio to radio on a single frequency."},
 {q:"Where does calling \"CQ CQ CQ\" fit best?", o:["On the local repeater","On simplex or HF","On a weather channel"], a:1, why:"On a repeater, just give your call sign and say you are monitoring."},
 {q:"Someone ends a contact with \"73.\" What do they mean?", o:["Best regards","Please repeat","Change frequency"], a:0, why:"73 means best regards."},
 {q:"In your log you write down each QSO. What is a QSO?", o:["A confirmation card","A type of antenna","A contact"], a:2, why:"A QSO is a contact. The confirmation card is a QSL."},
 {q:"What is a net?", o:["A scheduled group conversation","A wire mesh antenna","A chain of linked batteries"], a:0, why:"Checking into a weekly net is easy on-air practice."},
 {q:"How would you spell \"ABC\" on the air?", o:["Apple, Boy, Cat","Alfa, Bravo, Charlie","Able, Baker, Candy"], a:1, why:"Alfa, Bravo, Charlie is the standard phonetic alphabet."},
 {q:"You are new in town. Where can you look up nearby repeaters?", o:["RadioID.net","The FCC ULS","RepeaterBook"], a:2, why:"RepeaterBook lists repeaters. RadioID.net is for DMR IDs and the ULS is for licenses."},
 {q:"You are hanging a wire antenna outside. What hazard do you check for first?", o:["Overhead power lines","Nearby Wi-Fi","Cloud cover"], a:0, why:"Contact with a power line can kill you. Keep antennas well clear."},
 {q:"How long does your license last before it needs renewing?", o:["2 years","10 years","It never expires"], a:1, why:"10 years. The 2-year figure is the grace period after it expires."},
 {q:"How early can you file your renewal?", o:["Up to 1 year before it expires","Only after it expires","Up to 90 days before it expires"], a:2, why:"The FCC ULS opens renewals 90 days before the expiration date."}
];

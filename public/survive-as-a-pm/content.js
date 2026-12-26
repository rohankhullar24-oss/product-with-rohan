/* Survive as a PM: every word in the game lives here.
   Event: {id, app, with, room, n: notification, m: messages, c: choices, d:[fromDay,toDay], w: weight, if, sec: timer, out: what happens if the timer runs out, night}
   Message: ['who','text'] or ['who',{v:'voice note words',s:seconds}]
   Choice: {t: button, say: words sent if different, fx:{u users in thousands, m money in lakhs, d team mood, b your battery, t tech debt, c CEO trust},
            r: how people feel about you, f: flags to set, k: counters to add to, later:[[event, days]], note:[days, who, text, fx],
            re: replies, shot: who takes a screenshot, cut: shortcut that can come back, log: line for the final review} */
const CAST = {
  raghav:{n:'Raghav', s:'Raghav (CEO) pls no call', role:'Founder and CEO'},
  meera:{n:'Meera', s:'Meera Backend', role:'Tech lead'},
  sunny:{n:'Sunny', s:'Sunny Frontend', role:'Engineer, 8 months in'},
  zoya:{n:'Zoya', s:'Zoya Design', role:'Designer'},
  pintu:{n:'Pintu', s:'Pintu Sales bhai', role:'Sales head'},
  nisha:{n:'Nisha', s:'Nisha HR', role:'Chief Happiness Officer'},
  nitin:{n:'Nitin', s:'Nitin Finance', role:'Finance'},
  golu:{n:'Golu', s:'Golu Intern', role:'Intern, week 2'},
  shankar:{n:'Shankar Bhaiya', s:'Shankar Bhaiya Chai', role:'Tea stall, ground floor'},
  aunty:{n:'Kusum Aunty', s:'Kusum Aunty (User no. 1)', role:'First customer ever'},
  mummy:{n:'Mummy', s:'Mummy', role:'Mummy'},
  ashwin:{n:'Ashwin', s:'Ashwin Investor', role:'Investor'},
  tara:{n:'Tara', s:'Tara (Pudinaah CEO)', role:'Rival CEO'},
  hr:{n:'Recruiter', s:'Unknown number', role:'Recruiter'},
  meera2:{n:'Meera (new)', s:'Meera (new one)', role:'Tech lead, also called Meera'},
  me:{n:'You', s:'You', role:'PM'}
};

const ALL = {t:'All Hands 🌿', who:'34 members'};
const TECH = {t:'Dev Team (no Raghav)', who:'Meera, Sunny, Zoya, Golu, you'};
const CORE = {t:'Core Team FINAL v2', who:'Raghav, Meera, Pintu, Nitin, you'};

/* ---------- the spine: happens in every run ---------- */
const SPINE = {
1:[{id:'welcome', app:'chat', with:'raghav', n:'🎤 Voice note (0:47)', m:[
    ['raghav','Welcome welcome!! Our first PM 🔥'],
    ['raghav',{v:'So basically everyone gets dhaniya free with sabzi. Hum usko 7 minute mein deliver karke PAISE lenge. Simple hai na? You have 30 days before the board meeting. No pressure. Actually, thoda pressure.',s:47}],
    ['raghav','What is your first move?']],
   c:[{t:'I’ll talk to some users first', fx:{u:1,c:-3,d:2}, f:{style:'users'}, re:[['raghav','Users? They will only tell you what they want 😅'],['raghav','But ok. Nice thinking.']], log:'Asked to meet users on day 1. Shocked everyone.'},
      {t:'Love it. Let’s move fast 🚀', fx:{c:8,d:-2,t:3}, f:{style:'fast'}, re:[['raghav','THIS is the energy'],['raghav','Adding you to 14 groups']], log:'Said “let’s move fast” before finding the washroom.'},
      {t:'How much money do we have?', fx:{c:-4,m:2}, f:{style:'money'}, r:{nitin:1}, re:[['raghav','Money is a mindset yaar'],['nitin','Kindly note: ₹60 lakh. Kindly do not tell anyone.']], log:'Asked about money on day 1. Nitin cried a little.'}]}],
2:[{id:'sprint1', app:'sprint', n:'Sprint planning starts now', with:'meera', cap:10, no:1, intro:'The team can finish 10 points. Raghav has asked for 41.'}],
4:[{id:'otp', app:'chat', with:'sunny', room:TECH, n:'Sunny: small problem. very small. tiny', m:[
    ['sunny','Login OTP is not coming 😬'],
    ['sunny','Raghav sir has a demo in 20 mins'],
    ['meera','Proper fix is 4 hours.'],
    ['sunny','Or… I can make OTP 1234 for everyone 🙈']], sec:20,
   c:[{t:'Do 1234. Only for today.', fx:{c:6,t:10,d:-2}, r:{meera:-1,sunny:1}, cut:'Login code is 1234 for everyone', later:[['otpback',15]], f:{otp:1}, re:[['sunny','Done from my side 🫡'],['meera','“Only for today.” Noted.']], shot:'meera', log:'Made the login code 1234 for every user. “Only for today.”'},
      {t:'Fix it properly. I’ll handle Raghav.', fx:{c:-7,t:-6,d:6,b:-4}, r:{meera:2}, re:[['meera','…'],['meera','I have never seen a PM do this before.']], log:'Stood between the CEO and the engineers. Lived.'},
      {t:'Remove login. Who needs it?', fx:{u:4,t:6,c:3}, cut:'There is no login at all', later:[['nologin',9]], f:{nologin:1}, re:[['sunny','GENIUS'],['meera','I need to lie down.']], log:'Deleted the login page to fix the login page.'}],
   out:{fx:{c:-5,t:8,d:-3}, cut:'Login code is 1234 for everyone', f:{otp:1}, later:[['otpback',15]], re:[['sunny','No reply so I did 1234 👍'],['meera','Silence is also a decision.']], log:'Went quiet, and the login code became 1234.'}}],
5:[{id:'friday', app:'micro', game:'deploy', n:'Sunny: PM ji can I deploy? its only 5:58', with:'sunny', time:'5:58 PM',
   title:'It is Friday, 5:58 PM', how:'Do not press Deploy. That’s it. That’s the game.',
   win:{fx:{d:8,t:-3,b:5}, r:{meera:1}, re:'Nobody deployed. The whole team left at 6 like normal people. Meera is telling her family about you.', log:'Did not deploy on a Friday. A statue is being discussed.'},
   lose:{fx:{d:-9,t:8,b:-12,u:-2}, r:{meera:-1}, re:'You pressed it. Checkout broke at 6:04. Everyone’s dinner plans broke at 6:05.', log:'Deployed at 5:58 PM on a Friday.'}}],
8:[{id:'aieverything', app:'chat', with:'raghav', n:'🎤 Voice note (1:32)', m:[
    ['raghav',{v:'I am at a conference, one panel just changed my life. AI. We need AI in EVERYTHING. AI dhaniya. AI rider. AI bunch. The man next to me sells socks and even HE has an agent.',s:92}],
    ['raghav','What can we put AI in by Friday?']],
   c:[{t:'A chatbot. “Dhaniya-GPT”.', fx:{c:10,t:7,d:-4,m:-3}, k:{ai:1}, f:{bot:1}, later:[['botrefund',5]], re:[['raghav','I have goosebumps'],['meera','I have a headache']], log:'Launched Dhaniya-GPT. Nobody had asked it anything yet.'},
      {t:'What problem would it solve?', fx:{c:-6,d:5}, r:{meera:1}, re:[['raghav','The problem of not having AI'],['raghav','Fine. Find me one real use.']], later:[['aiuse',4]], log:'Asked “what problem does it solve?” in front of people.'},
      {t:'Write “AI-powered” on the bag', fx:{c:7,u:2,m:-1}, k:{ai:1}, r:{zoya:-1}, re:[['raghav','It’s the same bag?'],['me','It’s a smarter bag.'],['raghav','You are a visionary']], log:'Added AI by printing “AI-powered” on the bag.'}]}],
9:[{id:'meeraoffer', app:'chat', with:'meera', n:'Meera: free for 5 mins?', m:s=>[
    ['meera','Free for 5 mins?'],
    ['meera','I got another offer.'],
    (s.rel.meera>=2?['meera','I haven’t signed. You’re the first PM who didn’t ask me for “just one small thing”.']:s.rel.meera<0?['meera','I have screenshots of every shortcut. It’s a big folder.']:['meera','It’s a good one. They have chairs that go up AND down.'])],
   c:[{t:'What would make you stay?', if:s=>s.rel.meera>=0, fx:{d:7,m:-2,b:-3}, r:{meera:2}, f:{meerastays:1}, re:[['meera','No calls after 8. One proper cleanup sprint.'],['meera','And that chair.'],['me','Done.']], log:'Kept Meera with a chair and a promise.'},
      {t:'Match the offer. Nitin will manage.', fx:{m:-7,d:2}, r:{meera:1,nitin:-2}, f:{meerastays:1}, re:[['nitin','Kindly explain ₹7 lakh.'],['meera','Ok. I’ll stay for now.']], log:'Paid ₹7 lakh to keep the only person who knows the server password.'},
      {t:'Honestly? Take it. You deserve it.', fx:{d:-6,t:12,c:-4}, r:{meera:3}, f:{meeragone:1}, note:[2,'nisha','New tech lead joined! 🎉 Name: also Meera. We kept the same email ID to save money.',{d:3,m:-2}], later:[['meerahelp',8]], re:[['meera','That’s the nicest thing anyone has said here.'],['meera','Password is on a yellow sticky note. Good luck.']], log:'Told your best engineer to take the better job.'},
      {t:'But… who will fix the server?', if:s=>s.rel.meera<0, fx:{d:-10,t:14}, r:{meera:-2}, f:{meeragone:1}, note:[2,'nisha','New tech lead joined! 🎉 Name: also Meera. We kept the same email ID to save money.',{d:3,m:-2}], re:[['meera','And that is why.'],['sys','Meera left the group']], log:'Meera resigned. Your first reaction was about the server.'}]}],
10:[{id:'sprint2', app:'sprint', n:'Sprint 2 planning. Bring snacks.', with:'meera', cap:11, no:2, intro:'Big Dhaniya Day is in 6 days. The server has heard, and it’s nervous.'}],
12:[{id:'quickcall', app:'call', with:'raghav', night:1, time:'11:04 PM', n:'Incoming call', sec:9, line:'quick call?',
    m:[['raghav','Two minutes only. I was in the shower and I got it.'],['raghav','What if… the dhaniya… is a SUBSCRIPTION?'],['raghav','Also a wearable. Also maybe a festival.']],
    c:[{t:'Subscription is actually good', fx:{c:8,b:-10}, f:{subidea:1}, re:[['raghav','You see it too!! Ok next idea'],['sys','Call duration: 1 hour 52 minutes']], log:'Took an 11 PM “2 minute” call. It ended at 12:56.'},
       {t:'Send it on mail, I’ll read at 10', fx:{c:-2,b:-3,d:2}, re:[['raghav','Mail? Like… writing it down?'],['raghav','Let me think about it. Good night.']], log:'Survived an 11 PM call in three minutes flat.'},
       {t:'*fake bad network noises*', fx:{b:-4,c:-1}, re:[['me','Raghav hel… awaaz… kat r…'],['raghav','You are on wifi. I can see your last seen.']], log:'Did network noises with your own mouth on an 11 PM call.'}],
    decline:{fx:{c:-6,b:6}, re:[['raghav','ok sleeping?'],['raghav','typed 9 messages so you see them in the morning 👍']], log:'Declined the 11 PM “quick call?”. Slept like a king.'},
    out:{fx:{c:-4,b:-2}, re:[['sys','4 missed calls from Raghav'],['raghav','?'],['raghav','??'],['raghav','Never mind. Discussed with myself.']]}}],
15:[{id:'eve', app:'chat', with:'meera', room:CORE, n:'Pintu: Tomorrow is the DAY 🔥🔥🔥', m:s=>[
    ['pintu','Tomorrow Big Dhaniya Day!! I told clients 1 lakh orders'],
    [s.f.meeragone?'sunny':'meera', s.debt>50?'The server is at 94% right now. With zero sale.':s.debt>30?'Server should hold. “Should.”':'Server is fine. I checked twice. I even slept.'],
    ['raghav','Push notification goes to EVERYONE at 10 AM sharp 🚀']],
   c:[{t:'Send it in batches, city by city', fx:{u:-1,t:-4,c:-3}, f:{batches:1}, re:[['raghav','Batches is not a “bang”'],['raghav','Fine. Small bangs.']], log:'Launched in batches like an adult.'},
      {t:'Everyone at 10 AM. Full bang.', fx:{c:8,d:-2}, f:{bang:1}, re:[['pintu','BHAI THIS IS WHY YOU ARE PM'],['sunny','🙏🙏🙏 (praying, not thanks)']], log:'Sent one notification to every user at 10:00:00 AM.'},
      {t:'Order pizza, everyone stays tonight', fx:{d:-3,m:-1,t:-9,b:-8}, f:{prep:1}, re:[['sunny','Extra cheese?'],['zoya','I’m a designer, why am I here'],['zoya','ok extra cheese']], log:'Fixed a server with 6 pizzas and one long night.'}]}],
16:[{id:'launch', app:'micro', game:'outage', big:1, with:'raghav', n:'🔴 Server alert: everything', time:'10:00 AM', title:'Big Dhaniya Day', how:'Tap the hot servers before they blow. Raghav will “help”. Close his messages.',
    win:{fx:{u:16,m:6,d:9,c:8,b:-6}, f:{launchwin:1}, re:'It held. 38,000 orders. A man in Nagpur ordered dhaniya eleven times just because he could.', log:'Kept the servers alive on Big Dhaniya Day.'},
    mid:{fx:{u:7,m:2,d:-2,c:-3,b:-10}, re:'It died twice and came back twice. Users think it was “dramatic sale effect”.', log:'Launch day: the server died twice and you told people it was a countdown.'},
    lose:{fx:{u:-6,m:-4,d:-10,c:-8,b:-14,t:4}, f:{launchfail:1}, re:'It’s down. The error page got more visitors than the app ever has. One user wrote “nice page, very fast”.', log:'The server died on launch day. The error page trended.'}}],
17:[{id:'postmortem', app:'chat', with:'nisha', room:ALL, n:'Raghav: so whose fault', if:s=>!s.f.launchwin, m:s=>[
    ['raghav','Not blaming anyone'],['raghav','But whose fault was it'],['pintu','Not sales. Sales was excellent.'],
    ['sunny','sir actually i pressed one butt'],['sunny','*deleted*']],
   c:[{t:'It’s on me. I planned the launch.', fx:{d:12,c:-5,b:-3}, r:{sunny:2,meera:1}, re:[['raghav','Ok. Respect.'],['sunny','🥹'],['nisha','This is SO our values wall']], shot:'sunny', log:'Took the blame in front of 34 people.'},
      {t:'Sunny pressed something', fx:{d:-13,c:3}, r:{sunny:-3,meera:-1}, re:[['sunny','…'],['sys','Sunny is updating his WorkGram profile']], shot:'sunny', log:'Pointed at the youngest person in the room.'},
      {t:'Root cause: DNS', fx:{d:3,c:2}, re:[['raghav','What is DNS'],['meera','Exactly.'],['raghav','Ok fix the DNS']], log:'Blamed DNS. Nobody can prove it wasn’t.'}]},
    {id:'party', app:'chat', with:'nisha', room:ALL, n:'Nisha: PARTY TIME 🎉🎉', if:s=>!!s.f.launchwin, m:[
    ['nisha','To celebrate the launch: PARTY 🎉 today 6 to 6:30!'],['nitin','Budget is ₹40 per person. Kindly enjoy responsibly.'],['raghav','Speech by me: 25 mins']],
   c:[{t:'Samosas from my side', fx:{d:9,b:3}, r:{sunny:1,shankar:1}, k:{samosa:1}, re:[['sunny','PM FOR PRIME MINISTER'],['shankar','40 samosa ready. Team se paise nahi loonga.']], log:'Bought 40 samosas. Highest-rated feature you shipped.'},
      {t:'Give everyone tomorrow off', fx:{d:13,c:-6,b:6}, re:[['meera','I’m already gone'],['raghav','Even me?'],['raghav','What do I do at home']], log:'Gave the team a day off and the CEO an identity crisis.'},
      {t:'Quick retro before cake?', fx:{d:-7,t:-5,c:4}, re:[['sunny','😐'],['zoya','😐'],['meera','…at least there’s an agenda']], log:'Scheduled a retro during the cake.'}]}],
18:[{id:'investor', app:'chat', with:'ashwin', n:'Ashwin: Just looping back on this 🙂', sec:16, m:s=>[
    ['ashwin','Quick one before the partner meeting'],['ashwin','What is your moat?']],
   c:[{t:'Our root network. Literally roots.', fx:{c:4,m:s=>s.u>30?6:2}, re:[['ashwin','😂'],['ashwin','Putting that on the slide']], log:'Told an investor the moat was “roots, literally”. It worked.'},
      {t:s=>s.k.ai>0?'We’re an AI company':'We could be an AI company', fx:{c:7,m:9,d:-4}, k:{ai:1}, re:[['ashwin','Sending ₹9 lakh more, don’t tell the other AI companies'],['ashwin','Do you still sell the… plant?']], log:'Raised ₹9 lakh by saying two letters.'},
      {t:'Honestly? 7 minutes and Kusum Aunty.', fx:{c:-2,m:s=>s.rel.aunty>=2?8:1,d:3}, re:s=>s.rel.aunty>=2?[['ashwin','I called her. She shouted at me for 20 mins about your packaging.'],['ashwin','I’m in. That’s love.']]:[['ashwin','Who is Kusum'],['ashwin','Circling back next quarter 🙂']], log:'Named one aunty as the entire business strategy.'}],
   out:{fx:{c:-6,m:-1}, re:[['ashwin','No worries! Will take that as “no moat” 🙂']], log:'Left the investor on read at “what is your moat”.'}}],
21:[{id:'sprint3', app:'sprint', n:'Last sprint before the board', with:'meera', cap:12, no:3, time:'8:40 PM', intro:'Sunday night planning. Nine days left. Choose who you want to be.'}],
23:[{id:'rivalcall', app:'call', with:'tara', n:'Incoming call', sec:10, line:'We should talk', m:s=>[
     ['tara',s.u>45?'You are eating our lunch. Well, our chutney.':'You are small, but you’re annoying. I like that.'],['tara','Dhaniya and pudina. One company. One chutney.'],['tara','Say yes and I’ll take it to my board.']],
    c:[{t:'Let’s make chutney.', fx:{c:-4,m:5}, f:{merge:1}, re:[['tara','I’ll send a term sheet and a mixer grinder.']], shot:'raghav', log:'Secretly agreed to become a chutney.'},
       {t:'We’ll beat you fair and square', fx:{c:8,d:6}, re:[['tara','Love it. See you in the fridge.']], log:'Told the rival CEO “see you in the fridge”.'},
       {t:'Let me ask my team first', fx:{d:7,c:-2}, f:{mergemaybe:1}, re:[['tara','A CEO would never say that.'],['me','I’m the PM.'],['tara','Ah. That explains why you know the numbers.']], log:'Asked the team before selling the team.'}],
    decline:{fx:{c:2,b:2}, re:[['tara','No problem. I’ll just poach your riders instead 🙂'],['sys','She did not. But you checked.']]},
    out:{fx:{b:-2}, re:[['sys','Missed call from the only person who understands your job.']]}}],
25:[{id:'salary', app:'chat', with:'nitin', n:'Nitin: Kindly speak privately.', m:s=>s.m<16?[
     ['nitin','Kindly speak privately.'],['nitin','Salary date is Friday. Money date is not Friday.']]:[
     ['nitin','Kindly sit down.'],['nitin','There is money left over. I checked four times. I don’t know the process for this.']],
    c:[{t:'Tell the team the truth', if:s=>s.m<16, fx:{d:-3,c:-4,m:3}, r:{meera:1,sunny:1}, re:[['nisha','I made a softer version with balloons'],['meera','No balloons. Thank you for telling us.'],['meera','We can wait a week.']], log:'Told the team salaries would be late. In plain words. No balloons.'},
       {t:'Skip my salary, pay them first', if:s=>s.m<16, fx:{d:13,b:-9,m:2}, r:{meera:2,sunny:2,nitin:2}, re:[['nitin','Kindly… sorry. Something in my eye.']], shot:'nitin', log:'Skipped your own salary so the team got theirs.'},
       {t:'“Exciting payroll update!” mail', if:s=>s.m<16, fx:{d:-15,m:4,c:4}, re:[['sunny','whats exciting about it'],['sunny','oh'],['sunny','OH']], log:'Announced late salaries as an “exciting payroll update”.'},
       {t:'Bonus for the team', if:s=>s.m>=16, fx:{d:15,m:-6}, r:{meera:1,sunny:1,nitin:-1}, re:[['nitin','Processing. With pain.'],['sunny','MUMMY I GOT BONUS (sorry wrong chat)']], log:'Gave the team a bonus. Nitin processed it with pain.'},
       {t:'Save it. Storms come.', if:s=>s.m>=16, fx:{m:3,d:-2}, r:{nitin:3}, re:[['nitin','I would like to adopt you.']], log:'Saved money at a startup. Nitin offered adoption.'},
       {t:'New chairs. All go up AND down.', if:s=>s.m>=16, fx:{d:10,m:-3}, r:{meera:2}, re:[['meera','I’m at eye level with the window. There’s a world outside.']], log:'Bought chairs that go up and down.'}]}],
26:[{id:'appraisal', app:'chat', with:'nisha', n:'Nisha: Appraisal bell curve time 🔔', m:s=>[
     ['nisha','Appraisals! 🌈 Rule: only ONE person can get 5 stars'],['nisha','It’s a bell curve. The bell is mandatory.'],['nisha','Who gets it?']],
    c:[{t:s=>s.f.meeragone?'Golu. Yes, the intern.':'Meera', fx:{d:-2,t:-4}, r:{meera:2,golu:1}, re:s=>s.f.meeragone?[['golu','sir/maam I am crying in the server room'],['nisha','Is he allowed in the server room']]:[['meera','Thank you. I’ll put it next to my chair.']], log:'Used your only 5-star rating wisely.'},
       {t:'Everyone gets 5. Arrest me.', fx:{d:12,c:-6}, r:{sunny:1,nisha:-1}, re:[['nisha','That’s not a bell. That’s a wall.'],['sunny','BEST WALL']], log:'Gave everyone 5 stars. Broke the bell curve, physically and emotionally.'},
       {t:'Shankar Bhaiya', fx:{d:6}, r:{shankar:2}, k:{chai:1}, re:[['nisha','He… does not work here'],['meera','He’s the only one who’s never missed a deadline.']], log:'Gave the only 5-star rating to the tea stall owner.'}]}],
28:[{id:'bigidea', app:'chat', with:'raghav', n:'🎤 Voice note (4:12)', time:'Sunday, 7:15 AM', m:[
     ['raghav',{v:'Sorry for Sunday. Not sorry. Board is on Tuesday. I will stand up and say ONE thing about our future. I have three slides, I can’t choose. You choose. Whatever you say, I will say it with full confidence.',s:252}]],
    c:[{t:'“We are now an AI company”', fx:{c:8,d:-6,m:4}, k:{ai:2}, f:{path:'ai'}, re:[['raghav','DHANNO.AI. I already own the domain.']], log:'Told the CEO to tell the board you’re an AI company.'},
       {t:'“We make more than we spend”', fx:{c:-3,d:4,m:3}, f:{path:'profit'}, r:{nitin:2}, re:[['raghav','Is that… allowed?'],['nitin','I have waited nine years for this slide.']], log:'Put the word “profit” on a startup slide.'},
       {t:'“One crore users by Diwali”', fx:{c:9,u:4,d:-4,t:5}, f:{path:'scale'}, re:[['raghav','Which Diwali?'],['me','Exactly.']], log:'Promised one crore users by an unnamed Diwali.'}]}],
29:[{id:'lastnight', app:'lastnight', n:'Tomorrow is the board meeting', with:'mummy', night:1, time:'11:48 PM'}],
30:[{id:'board', app:'chat', with:'raghav', room:{t:'Board Meeting (LIVE)', who:'Raghav, Ashwin, 5 serious people, you'}, n:'Board meeting is starting', m:s=>[
     ['ashwin','Let’s start with the PM. How were the 30 days?'],['sys','Everyone is looking at you. You are not on mute. You checked.']],
    c:[{t:'Show the real numbers', fx:{d:3}, f:{honest:1}, re:[['ashwin','…'],['ashwin','Finally, a chart where I can read the axis.']], log:'Showed the board real numbers with a real axis.'},
       {t:'Show only the arrows going up', fx:{c:5}, f:{arrows:1}, re:[['ashwin','Very green.'],['raghav','It’s dhaniya sir']], log:'Showed the board 11 arrows. All up. No labels.'},
       {t:'Hand the mic to the team', fx:{d:10,c:-3}, f:{mic:1}, r:{meera:1,sunny:1}, re:s=>[[s.f.meeragone?'zoya':'meera','We didn’t prepare anything.'],[s.f.meeragone?'zoya':'meera','But we’d do it again. Don’t tell Raghav.'],['raghav','I’m right here']], log:'Gave the board meeting mic to the team.'}]}]
};
/* the night before the board: everyone writes, and what they write depends on how you treated them */
function lastNight(s) {
  const R = n => s.rel[n] || 0, out = [];
  if (s.f.meeragone) out.push(['meera', R('meera') >= 2 ? 'I heard it’s tomorrow. You’ll be fine. If the server goes, it’s line 214.' : 'Good luck tomorrow. I kept the folder.']);
  else out.push(['meera', R('meera') >= 3 ? 'Whatever happens tomorrow, this was the first job where someone said no FOR me.' : R('meera') < 0 ? 'I’ll be there tomorrow. With the screenshots.' : 'Server is stable. I’ve asked it nicely. Good luck.']);
  out.push(['sunny', R('sunny') >= 2 ? 'boss I made a slide that says THANK YOU PM. can we put it first' : R('sunny') < 0 ? 'all the best 👍' : 'all the best!! i will not deploy anything tonight. promise']);
  if (s.k.chai >= 3) out.push(['shankar', 'I’m opening at 5 tomorrow. For you only. First chai free. Second also.']);
  else if (R('shankar') < 0) out.push(['shankar', 'Tomorrow big day, haan? Chai is ₹20.']);
  if (R('aunty') >= 3) out.push(['aunty', 'Beta, wear the ironed one. And tell them about the font.']);
  else if (R('aunty') < 0) out.push(['aunty', 'I have downloaded the pudina app also. Just looking.']);
  if (s.f.catfix || s.f.cat) out.push(['golu', 'sir Cache is sleeping on your chair. he is also ready']);
  else if (R('golu') >= 2) out.push(['golu', 'sir I learnt more here than in college. please don’t tell college']);
  out.push(['nitin', s.m > 40 ? 'Kindly sleep well. The numbers are good. I have also smiled today.' : 'Kindly don’t open slide 12 for too long.']);
  out.push(['raghav', s.ceo > 60 ? 'You’ve got this. I told the board you are my best hire. (Don’t ask how many I made.)' : 'Big day. Please don’t say “it depends” in front of them.']);
  out.push(['mummy', s.k.mum >= 2 ? 'Phone rakh do. So jao. I’m proud. ❤️' : 'You didn’t call this week. Sleep on time. ❤️']);
  return out;
}
const LAST_REPLY = [
  {t:'Reply to the team: “Same team tomorrow?”', fx:{d:8}, re:'34 thumbs up. One of them is from Cache.', log:'Asked the team “same team tomorrow?” 34 thumbs up.'},
  {t:'Reply to Mummy: “Going to sleep now”', fx:{b:12}, k:{mum:1}, re:'“Sent” at 11:51 PM. Asleep at 11:52 PM. A personal best.', log:'Went to sleep the night before the board meeting. Voluntarily.'},
  {t:'Reply to Raghav: “We’re ready”', fx:{c:9,b:-3}, re:'He replied with a voice note. It’s just him breathing out.', log:'Told Raghav “we’re ready”. He breathed out for 14 seconds.'}
];
if (typeof module !== 'undefined') Object.assign(globalThis, {CAST, SPINE, ALL, TECH, CORE, lastNight, LAST_REPLY});

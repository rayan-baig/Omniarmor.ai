# Changelog

What changed in OmniArmor (called Aegizyn in 1.24.0 and 1.25.0), in plain words, newest first. The version number
lives in `omniarmor_app/version.py`; the Settings page and `/healthz` show it.

## 1.30.0 (7 December 2026)

3D and moving graphics, the same craft as MTRX Horizyn's other apps. Words, names and prices are as they were.

- **The home page has OmniArmor's own shield, in 3D.** Beside the headline a faceted glass shield floats with
  check marks orbiting it; as the page opens they lock into its ring one by one, the ring fills, and the shield
  glows, then it idles slowly and leans a few degrees with the pointer. On a phone it sits small at the top
  right, beside the line above the headline, so the first screen still shows the app's Blocked and Warning rows.
  The app's picture beside the headline is now in a phone frame in front of it. The scene is drawn in code
  (`static/gx/shield3d.js`, hand-written WebGL: no library, no downloaded model or art), and the page first
  shows a picture of its first frame in the same place, so nothing jumps; the scene loads only after the page
  has painted and only near the screen, stops off screen or in a hidden tab, and is not loaded at all for anyone
  who asks for less motion (they see the shield with its checks locked in), with Save-Data, with less than 4 GB
  of memory or without WebGL.
- **Inside the app, on the home page:** the overview in a laptop, the inspection-ready summary in a window and
  an Academy lesson in a phone, real screens of the demo `flask seed-demo` makes (made-up names). They lean
  toward the pointer and drift a little with the scroll. How it works' pictures lift when pointed at.
- **The Academy's tracks are glass badges** in their own colours, pictures of the same 3D shield with each
  track's emblem on it, on the Academy page and the track picker. A ring round each learner's picture (and round
  a track already started) fills to the share of its lessons done, and the count counts up. Passing a lesson for
  the first time adds a short, calm moment to the celebration: the track's badge, its ring filling, and the
  lessons done on it.
- **Home moves once as it opens:** the totals count up, their bar grows, a ring beside Overview fills with the
  same totals, and the Needs attention and Coming due rows rise in. Cards have a little depth and rows lift when
  pointed at. Light CSS only on the working screens, and none of it with less motion.
- `tools/gx_render.py` makes the posters, the badges and the app's screens again, and measures frames per
  second, script bytes and overflow in a browser (Playwright, not needed to run the app).

## 1.29.0 (28 November 2026)

Fixes from a strict seventeenth review.

- **Pilot, with no AI key, answers more of what people type.** "How much
  is Plus?" (and a teacher's "How much is the classroom plan?") gets the
  prices. "Do I need a credit card?" says what Help says: no card for the
  free trial, a card only when a plan is chosen, on Stripe's page. "Do you
  offer refunds?" starts with the refund. "Which industries do you cover?"
  and "Does it work for a salon?" (a gym, a tattoo studio, a shop) give the
  trade pages, that trade's first. "How do I sign up?", "What is Armo?" and
  "How do I change my time zone?" have answers of their own, and so do a
  teacher's "Can I turn off the leaderboard?", "Can we pay by invoice?" (a
  school's plan can be; Pro and Plus are paid by card), "What should I do
  first?" and "How long is a lesson?". "Hi" and "Hello" get a hello, with
  the welcome's buttons under it. A question nothing answers still asks for
  a key, but offers the two closest built-in answers first among its
  buttons.
- **Pilot uses what it knows.** Signed in, "How many days left on my
  trial?" starts with this workspace's own days left (or the plan it is
  on). "Who gets the reminder emails?" and "Can I turn off reminder
  emails?" point to Settings, Your reminder emails: each person's own
  choice, on until they turn it off. A teacher's "Is my students' data
  safe?" says what is kept about a student (a first name or nickname, the
  picture they pick, lessons, scores and certificates) and that the class
  report shows totals only.
- **Home no longer contradicts itself.** With a dated item under Needs
  attention ("Due in 1 day"), Coming due says "Nothing else comes due in the
  next 60 days", as the summary does (it said "No tracked deadlines"), and
  so does Pilot's "What's overdue?" on Home.
- **On a phone, Pilot is in the menu** of every signed-in page ("Ask
  Pilot"), and while Armo steps away from the page's words his count shows
  on the Menu button, with a line at the top of the menu that opens his
  page. He comes back out only once the page has been still a moment, so he
  no longer blinks in and out while it scrolls.
- **Smaller things:** History says "Times are UTC" (it said "UTC (UTC)").
  A teacher's welcome no longer mentions due dates rolling over at midnight.
  A yes-or-no check's line under Needs attention (and on the summary) no
  longer repeats its title ("Premises free of pests: Call a licensed...").
  The salon, tattoo, gym and shop demos open with Getting started finished,
  as the business demo does. The home page's step pictures keep their 4:5 on
  a phone (they were cropped to squares), and the report picture was taken
  again with today's data. On a computer, Pilot's robot no longer sits on
  the footer's links at the foot of a short page.

## 1.28.0 (28 November 2026)

Fixes from a strict sixteenth review.

- **Settings says how it went where you are, in every section.** Saving
  "Your reminder emails" ("Saved: Daily digest on, time-limit alerts
  off.") now shows under that heading, where the page opens after Save, and
  so do the Connections notices (the Kryozyn key revoked or already made)
  and the Locations ones (a new location with no name). On a phone they
  showed at the top of the page, out of sight, as the password's did before
  1.27.0.
- **Pilot, with no AI key:** "Is there a yearly plan?" and "Can I pay
  yearly?" get the yearly answer (they found nothing). "What happens when
  my trial ends?" and "after the free trial?" get a new answer from the real
  plans: nothing is deleted or charged, the tracker is read-only until the
  owner picks a plan (for a school, the classes and their progress are kept).
  "Which check should I do first?", "Where do I start?" and "What's my
  priority?" name the check to do first. On Home, "What's overdue?" counts
  the items it lists ("Needs attention: 1 blocked, 2 warnings", one per food
  batch, as Home lists them; it gave the checks' totals, which didn't match
  the rows) and gives each its line beside its tag ("Blocked · 3 days
  overdue · made or opened 9 days ago (day 10)").
- **Armo keeps off the words on a phone.** Where even tucked into his corner
  he would sit on the page's words ("6 without a reading" on the summary at
  320 px), he steps away until the spot is free again, and he looks at the
  words inside a row too. His bubble always shows him.
- **Reminders, before the first email,** says when the first daily digest
  goes out once a check counted from a date has its date ("The first daily
  digest goes out on 2026-11-28 at about 05:00 (America/Chicago), for
  Ready-to-eat food 7-day limit in RestoArmor, due 2026-12-04"), from the
  daily job's own schedule. It said reminders start once a date is entered,
  even after one was. Paused without a plan, it says so.
- **Adding students** goes back to the class page, so a reload no longer
  lands on the form's address (it answered 405). The names to check wait
  there as before, and what couldn't be added comes back in the box once.
- **A new student's first map says "Welcome!"**, not "Welcome back,
  superstar!", until they have played.
- **The public home:** the overview picture and the reminder email under
  How it works were taken again, with today's words and room around the
  email (its left edge was cut off). The "Days, business days or hours" and
  "Everyone picks their emails" cards say what How it works doesn't (they
  repeated its first two steps). The pricing page's line about Help says
  "monthly or yearly billing" only where yearly prices are offered, as Help
  does.

## 1.27.0 (28 November 2026)

Fixes from a strict fifteenth review.

- **Change password says how it went where you are.** Settings opens at
  "Your password" after the button is pressed, and the result ("That isn't
  your current password. Nothing was changed.", "Your password is changed.
  ...") now shows under that heading. On a phone it showed at the top of the
  page, out of sight.
- **Home lists each item that needs attention**, as the summary does. A food
  batch on its last day (a warning, due today) was in neither of Home's lists
  while another batch made its check blocked; now Needs attention has a row
  for each batch or fridge that needs it, most urgent first. Armo's list and
  Pilot's do too.
- **Home says it in the summary's words:**
  "4 days overdue · last done 35 days ago", "Due today · made or opened 6 days
  ago (day 7)" (it said "35 days is over the 31-day limit"). The check itself
  still says the limit.
- **Pilot, with no AI key:** the cancel and refund answers mention a yearly
  plan only where one is offered, as "Is there a yearly discount?" says.
  "What's due this week?" lists what's overdue or blocked and what falls due
  in the next 7 days, each with its date (it listed every warning, even one
  41 days away). "What should I do first?" names the check to fix first, with
  its link, instead of "open the report". "Do you use cookies?" and "Where is
  my data kept?" get the safety answer, as similar questions did. Help says a
  yearly plan's rule only where yearly plans are offered.
- **First run:** the welcome's "Change it in Settings" is a link to the time
  zone there. The third Getting started step is "Enter your first date", what
  it checks (it said "Set your first reminder" and ticked when a food batch
  got its date). On a computer the public home's five feature cards sit three
  and two (the last sat alone on its row). On a phone, Pilot's robot keeps off
  the page's words on the public pages and the first screen after sign-up.

## 1.26.0 (25 November 2026)

Back to the name OmniArmor, and fixes from a strict fourteenth review.

- **Back to the name OmniArmor.** The app is OmniArmor (OmniArmor.ai) again,
  at `omniarmor.mtrxhorizyn.com`, and the checklists are RestoArmor,
  SalonArmor, SchoolSafetyArmor and the rest, at their old addresses
  (`/industries/restoarmor`). The 1.24.0 addresses keep working:
  `aegizyn.mtrxhorizyn.com` sends every page on to the same page here
  (Stripe's webhook, Kryozyn's report and the health checks are answered
  there as before), and `/industries/resto-aegizyn` and the others redirect.
  History written as "Resto Aegizyn" shows "RestoArmor" again (schema
  version 29). New backups are `omniarmor-*.db` again; `aegizyn-*.db` ones
  still count. The fridge app stays Kryozyn and the company MTRX Horizyn,
  each a line in `names.json`; the assistant is Pilot. The pictures on the
  public pages, the sharing picture and the Academy previews were taken
  again. `OMNIARMOR_ENV` is the setting's name (docs/OPERATIONS.md,
  "Upgrading to 1.26.0", has the owner's steps).
- **A food batch's days add up.** The 7-day rule counts the day food is made
  or opened as day 1, so food made 8 days ago is on day 9: the summary, the
  report and its CSV say "made or opened 8 days ago (day 9)" (it said "9
  days ago"), and Home, the check and Armo say "Day 9 (made or opened
  2026-11-16) is over the 7-day limit". Made today is "today (day 1)"; the
  last day says "is the last day of the 7-day limit".
- **"Is my data safe?" starts with "Yes."** Each safety question gets its own
  first words: "Do you sell my data?" still starts "No, we don't sell your
  data.", a question about cookies "No tracking cookies", where it's kept
  "With our hosting company".
- **Time zone:** the sign-up page still takes it from your device, and now
  the welcome says it ("Due dates roll over at midnight Chicago time
  (America/Chicago). Not where you are? Change it in Settings."). Settings
  explains what it changes, and History notes a new one. A workspace already
  on UTC stays on UTC until its owner changes it.
- **Change password in Settings** ("Your password"): the current password and
  a new one, the same 10-character rule and the same limit on tries as a
  reset. Every other device is signed out, an open reset link stops working,
  History says so and you get an email. Pilot's password answer points there
  when you're signed in.
- **The report and its CSV say what each reading is**, in the summary's
  words: "Last done 35 days ago", "41 days left", "Qualifying event 47 days
  ago", "44°F" (it said "35 days").
- **Copy:** "the 7-day limit", "the 3-business-day limit", "the 2-hour
  limit" everywhere, and under each box "31-day limit · warns from 25 days"
  (a deadline: "Due by its date · warns from 30 days left"). The plan page
  says the plan once ("You're on Plus", then "Billed monthly, renews ..."),
  and the free trial once. The summary says a reading once ("44°F is over
  the 41°F limit", with no "· last reading 44°F" after it). Pilot's "Explain
  this page" names the page once and doesn't link to the page you're on.
  Pilot answers "Do you have a free plan?" and "Is there a yearly discount?"
  from the real plans, with no key. "Time zone", not "Timezone".

## 1.25.0 (24 November 2026)

Fixes from a strict thirteenth review.

- **The summary says what each date is.** A check counted from something
  that happened says so: "hired 2 business days ago" (Form I-9), "qualifying
  event 47 days ago" (COBRA), "event 3 days ago", "made or opened 9 days ago"
  (a food batch). Only a duty that was done says "last done", so nothing not
  done yet is called done. A deadline or licence says its days once ("Due in
  41 days", not "Due in 41 days · 41 days left"). "Last checks recorded"
  labels the day each was recorded ("recorded 2026-09-25"). A check's page
  asks for "the date it happened" or "the date it was last done" to match.
- **The full report prints with every name whole** on Letter and A4: fixed
  column widths that fit the page, every cell wraps, and in Last updated the
  name sits under its date. A test opens the printed page in a real browser
  at both paper widths and checks no name is cut off.
- **Pilot:** "What's due this week?" (or soon, today, next month) gets
  What's due or overdue?; "How do I change my password?" (or reset, forgot)
  says how, with the reset link; "How do I export my data?" is the export
  answer. Pilot is now on the pricing, Help and security pages too, with
  questions for each. Price answers link to /pricing. "Can I get a refund?"
  starts with the answer (no refund for time already paid for, nothing more
  charged once you cancel), then how to cancel.
- **One set of status words:** the summary uses Home's and the Report's own
  words (blocked, warnings, cleared, without a reading), with one line saying
  what each means on paper. The Report's CSV gives Last updated in the
  workspace's time zone, named in its header, like History's.
- **Copy:** a student's pages have their own footer ("Learn how a business
  works, one lesson at a time"), with no slogan about fines or legal notes.
  The pricing page says what the Kitchen Safety Bundle is in one line.
  Deleting a workspace says "Download the report and History first".
- **Backups** are named `aegizyn-YYYYMMDD-HHMMSS-*.db` from now on, in the
  Autopilot email too. Backups named `omniarmor-...db` still count: as
  today's copy, as the newest copy, and pruned with the rest, oldest first.

## 1.24.0 (23 November 2026)

Renamed to Aegizyn. OmniArmor is now **Aegizyn**, and the fridge-alarm app
CyberLogix is now **Kryozyn**. Nothing else about the app changes: the same
checks, prices, plans, Academy and Armo.

- **The new address** is `aegizyn.mtrxhorizyn.com`. A page asked for at the
  old one, `omniarmor.mtrxhorizyn.com`, is sent on to the same page at the
  new one. Stripe's webhook, Kryozyn's daily report and the health checks are
  answered at the old address as before, so nothing breaks while settings
  move (docs/OPERATIONS.md, "Upgrading to 1.24.0", lists the owner's steps).
- **Checklist names** read "Resto Aegizyn", "Salon Aegizyn", "Pharmacy
  Aegizyn", "School Safety Aegizyn" and so on, one pattern for all 54. Their
  pages moved to addresses like `/industries/resto-aegizyn`; the old ones
  (`/industries/restoarmor`) redirect there.
- **Kryozyn:** every page, email, Pilot answer and the plan page say Kryozyn.
  Kryozyn's daily report has a new address, `/api/connect/kryozyn/daily`, and
  header, `X-Kryozyn-Signature`; the old address and header still work.
  Readings, notes and history the app wrote under the old names show the new
  ones (schema version 28).
- **One place for names that may change:** the company's name and domain,
  the help address, the assistant's name (Pilot, later Astroxy) and the other
  apps' names (RankUp, Genesis, Orbyt) live in `omniarmor_app/names.json`.
  Pages, emails, the legal pages and Pilot's answers read them from there.
  The company is still MTRX Horizyn for now.
- **Settings:** `AEGIZYN_ENV` replaces `OMNIARMOR_ENV` (both work; the new one
  wins). `OLD_HOSTS` lists the old addresses that redirect. Emails are signed
  "Aegizyn is a product of MTRX Horizyn." Downloads are named
  `aegizyn-compliance-report.csv` and `aegizyn-audit-trail.csv`.
- **Pictures:** the screenshots on the public pages, the sharing picture and
  the Academy previews in the docs were taken again with the new name.
- The "Future Owner Academy" and Armo keep their names. Folder, module,
  database and repository names (`omniarmor_app`, `omniarmor.db`) are
  historical and stay.

## 1.23.0 (23 November 2026)

Fixes from a strict twelfth review: one way of counting on Home, the Report
and the summary, a summary that prints on one page, more of Pilot's answers
with no AI key, History in your own time zone, ranks spread evenly, and a real
pricing page.

- **One counting rule.** Home, the Report, each industry page and the
  Inspection-ready summary all count checks the same way: a check that keeps
  food batches or fridges one by one counts once, as its worst item, and a line
  under the totals says so: "10 checks, 4 tracked items (food batches and
  fridges)". The summary said "2 of 12 checks current" where Home counted 10.
  A food batch coming due ("Ready-to-eat food 7-day limit · Chicken tinga, Due
  in 4 days") now shows in Home's "Coming due" too, even when another batch
  makes its check blocked.
- **The summary prints on one page,** Letter or A4: two columns on paper,
  smaller type, the six latest checks, and no empty last page (the room kept
  on screen for the tab bar, Armo and Pilot's robot made one; the full report
  lost its empty last page too). A deadline or licence reads "41 days left",
  not "last reading 41 days", and a check counted from when it was done reads
  "last done 35 days ago".
- **Pilot, with no AI key:** typing the header button's words ("Explain this
  page") gets its answer on every page. "Do you sell my data?" starts
  "No, we don't sell your data." and says where it's stored (one database on one
  server at our hosting company, copied daily, and the second storage company
  only when off-site backups are on), as the Security page does. New answers
  for Help's top how-tos: adding a teammate, reminder emails, adding an
  industry, and deleting the workspace ("How do I close my account?"), which
  says plainly that it isn't the same as cancelling the plan.
- **History and its CSV are in your workspace's time zone** (Settings), with
  the zone named ("When (Chicago time)", and "Time (America/Chicago)" in the
  CSV), like the summary. They were in UTC.
- **A family's ranks are spaced evenly** over the lessons its workspace has
  (Launchpad with one industry: every 14 or so lessons up to 100), instead of
  five ranks in the first 16 lessons and then a long wait. The Classroom track
  keeps its ladder. **The Future Owner certificate always comes first:** a
  lesson that earns two at once (passing the Owner's Challenge late, past
  Silver's goal) shows both, Future Owner then Silver, and the certificate page
  lists them in order.
- **/pricing is a page of plan cards:** Pro, Plus and the Academy's free part
  for a business, Classroom and Whole school for a school, with the same prices
  from the same plan data and a button on each to start the free trial. The menu
  for visitors has "Pricing". /prices goes there; Help's prices (/help#prices)
  stay.
- A student picks their picture from three a row (nine pictures in three rows,
  not five rows to scroll). On a computer the page's column keeps Pilot's
  corner free, so the robot shows whole instead of shrinking into the corner.
  "Which sentence uses ...?" only offers wrong answers that are real sentences
  with the wrong meaning ("Following every rule like that is invoice." is
  gone), and the quiz checker flags any that aren't. A teacher's "First name
  only?" card has one "Don't add" per name and one Save button (there was a
  second "Don't add it" button beside it).
- Adding a food batch says when its own reminder goes out ("Reminder set: ...
  4 days before it's due"), not "It's overdue" because another batch is. The
  Security page says to cancel a paid plan first before deleting the workspace,
  as Help and Settings do.
- Students' pages still have no Pilot and no Armo.

## 1.22.0 (23 November 2026)

Fixes from a strict eleventh review, and Pilot core 1.4.3: History that reads
on a phone, ranks a family can really reach, students who pick their own
picture, a one-page summary for an inspector, and Pilot staying in the chat
when it needs a key.

- **Pilot core 1.4.3.** A question Pilot can't answer without an AI key no
  longer jumps to key settings: Pilot says in the chat that it needs a key for
  that one, offers what it can do right now (this page's buttons that answer
  with no key) and an "Add my AI key" button, and keeps the typed words waiting
  in the box. Typing a button's own words always gets its answer. More of the
  ways people ask find OmniArmor's own answers with no key: "Do you sell my
  data?", "Where is my data stored?" and "privacy" (your data), "Can I get a
  refund?" and "How do I close my account?" (cancelling), "Does this guarantee
  I'm compliant?" (not legal advice), "billing" (the prices). The 13 core files
  are MTRX Horizyn's, byte for byte; a 1.20.0 workaround the core now covers is
  gone. Students' pages still have no Pilot and no Armo.
- **History on a phone is a list of cards.** Each change shows "Jules Marrow ·
  PharmacyArmor · 20 Nov 16:07" on top and the change in full under it, instead
  of four columns cut off at the side. A computer, printing and the CSV are
  unchanged.
- **Ranks a family can reach.** A family track's ranks and certificates were
  spread over every industry's Rule Quests (Launchpad ended at "Tycoon, at 630
  lessons" for a workspace with 100). They now count the track's lessons and
  the workspace's own industries' Rule Quests, as the Classroom track has since
  1.19.0, so every rank listed can be reached. The sixth rank is now
  **Chief Executive** (it was "Future Owner", the certificate's own name), and the top
  certificate is **Platinum Future Owner**, like the others. Silver and Gold are
  spread from the Owner's Challenge up to the last level, so passing the
  Challenge earns the Future Owner certificate first (on the Classroom track
  Silver used to come with the Class Challenge itself).
- **Students pick their own picture.** When a class's student joins on their
  own device, they first pick their picture from the Academy's preset pictures
  (no photos; nothing else is asked, first names only as before), and can change
  it from their class page. The pictures of the ranks to come on the map are
  twice as big, so the cap, the bow tie, the top hat, the crown and the wings
  show.
- **An Inspection-ready summary.** From the Report, one page to print or show
  an inspector, auditor or accountant: what's current, what needs action, what's
  due in the next 30 days, the last checks recorded, who recorded the current
  readings, and lines to sign. It comes only from your records and says so; it
  claims no inspection result or legal standing.
- **/pricing** (and /prices) goes to the prices instead of "page not found".
- **Home's "Coming due" says "Due in 5 days"**, so a rule with its own interval
  in its name ("Emergency C-II follow-up in 7 days") no longer reads "in 7 days
  · in 5 days".
- **One definition per word.** A lesson card named for a Business Words term
  ("Profit", "Markup", "Budget") and every "Profit: ..." line under an answer
  now use the Word Bank's own meaning, with their examples after it, and the
  quiz checker flags any that don't. The marketing lesson's "promotion" (a
  special deal) is now a "special offer", since a promotion in the Word Bank is
  a move up to a bigger job.
- On the schools pages, Pilot's cancel answer talks about the school plans only
  (yearly, no monthly plan or pause).

## 1.21.0 (23 November 2026)

Fixes from a strict tenth review: the logo's orange back on a computer,
Pilot's answers on every page, a class's picture that visibly grows, lessons
that don't repeat their words, Home in order of urgency, and nothing covering
the page's words.

- **The orange is back in the side bar.** On a computer the logo's ring and
  the active page's icon in the side bar lost their orange gradient: it lived
  inside the top bar's logo, which a computer hides. It now has its own tiny,
  never-hidden place on every page.
- **Pilot answers five questions on every page, with no AI key.** Typing "Is
  my data safe?" (a short version of the Security page), "How much does it
  cost?" (the real plans, names and prices), "Is this legal advice?" (why
  OmniArmor is not legal advice, and who to ask), "How do I cancel?" or "How
  do I export the report?" now gets OmniArmor's own answer on every page for
  grown-ups, the public pages too. A page's own buttons still answer first
  (on the classroom plans' page, the price question still gets "Classroom or
  Whole school?"). A visitor's "See the prices" button now shows the plans
  and their prices, then the link, instead of only a link.
- **A class's picture grows where you can see it.** Every rank now adds
  something new: Apprentice a bronze frame and a star badge, Team Captain a
  silver frame and a blue cap, Manager a gold frame and a bow tie, Executive a
  top hat and sparkles, then the crown, the wings and the glowing aura. "Your
  picture grew" shows the picture before and after, on clearing a world too.
- **A bigger moment for clearing a world**, on every track and for a class's
  students too: more sparks, and a dot for each of the track's worlds with
  the one just cleared popping in ("3 of 16 worlds cleared").
- **Lessons that don't repeat themselves.** The words in a lesson's matching
  game are no longer asked again, or offered as answers, in that lesson's
  other questions. Every answer to "Which sentence uses ...?" is now at most
  90 characters (38 scenes were rewritten shorter; a word whose scene is
  still long is asked as "Which word fills the gap?" instead), and each
  fill-the-gap scene has a small picture of where it happens (the stand, the
  bakery, the bank...), never of the answer. The quiz checker enforces both
  rules and still finds nothing to flag.
- **Home's "Needs attention" is in order of urgency**: by days left, the most
  overdue first, then whatever is due soonest. A warning that shows early
  because its warning window is a policy setting (an industry standard, not
  a law) now says so in one line, so 41 days left doesn't look like a
  mistake.
- **Nothing covers the words.** The quiz's pop-ups ("You're amazing!") show
  inside the bar, in the score line's place for a moment, instead of over the
  question's heading ("Match each word to its idea"). Pilot's robot, peeking
  in above the tab bar, keeps off a page's small notes (the class page's "A
  lesson is one level passed..."). The answer review no longer has a big
  empty gap above "Correct:", and "Add as Ava T" has one space, not two.
- Students' pages still have no Pilot and no Armo.

## 1.20.0 (22 November 2026)

Pilot moves to core 1.4.2: easier to find, and typed questions answered
before an AI key.

- **Pilot is always findable.** When the robot steps out of the way, a small
  slice of it now peeks in at the screen's edge after a moment, in a spot
  where it covers no link, button, box or label. Tap it to open Pilot. It
  goes away as soon as the page scrolls.
- **The robot stays above the tab bar.** On signed-in pages, tucked away, it
  now sits just above the bottom tab bar instead of being hidden on every
  scrolled page, and it still steps aside rather than cover anything.
- **Type a question, get an answer, no key needed.** A typed question that
  one of the page's own buttons or suggestions answers now gets OmniArmor's
  own answer straight away, marked "Here's what I can tell you without an AI
  key", on the pages that offer them: "What needs attention?" and "What does
  red mean?" on Home and a checklist, "How do I add students?" on a teacher's
  pages, "Is my data safe?" on the schools page, and "How much does it cost?"
  on the public pages (a link to the prices) and a teacher's Settings.
  Nothing is sent anywhere. Questions it can't answer on its own still ask
  for a key. (Corrected in 1.21.0: this line used to read as if those five
  worked on every page. From 1.21.0 the safety, price, legal-advice,
  cancelling and export questions do.)
- **"Explain this page" instead of "Summarise this".** The last suggestion in
  the chat is OmniArmor's own look at the page, so it works without a key.
- **No question shown twice** in the row of buttons under an answer.
- **Armo stays off the kids' join page** (and a student's class page) even
  when a grown-up is signed in on that device, the same as Pilot.
- The 13 Pilot core files are copied unchanged from MTRX Horizyn (core
  1.4.2), with the core's new tests. Students' pages still have no Pilot and
  no Armo.

## 1.19.0 (22 November 2026)

Fixes from a strict ninth review: clearer quiz answers, more kinds of
Business Words question, one helper per page, Pilot's due list on every page,
and an honest, optional second backup.

- **The matching game's answers read right.** A wrong pair now says "goes
  with: The latest date a job can be finished" (no number glued on), and
  after checking, each idea on the right takes the colour and number of the
  word it really goes with. Words stay whole on a phone: no more "Teamwor/k"
  or "Win-/win".
- **The quiz bar stays readable.** "Mistakes help us grow!" and the other
  pop-ups show just below the bar, never over "0 right · streak".
  "Check my matches" and "Check my sorting" are greyed out until every piece
  has a place.
- **One helper per page.** On a tablet or a computer, a page with Pilot no
  longer shows Armo as well: what Armo pointed at is in Pilot's "What's due
  or overdue?". Where there is no Pilot, Armo sits in the bottom-right corner,
  clear of the side bar.
- **Pilot's "What's due or overdue?" lists the real items on every page**,
  the report, History, Reminders and Settings too, each with a link to its
  check (an industry page also lists what needs attention on your other
  checklists). Visitors are never sent to Settings (a sign-in page): they get
  the public explanation in Help instead.
- **Words that read right.** History says "Workspace created with 1 industry"
  (not "1 industries"), in the demos too. A track's rank goals end at its last
  lesson: the Classroom track (107 lessons) now ends at "Tycoon, at 107
  lessons" instead of an unreachable 170. "What is a fine?" no longer ends
  with an unrelated "A thank-you is a tip.", and the quiz checker now flags a
  line like that (`stray-line`), so it can't come back.
- **Business Words is more than "What does X mean?".** Most words are now
  asked in a small scene ("Which word fills the gap?") or a sentence ("Which
  sentence uses "Invoice" the right way?"), so a lesson has at most two
  "What does X mean?" questions. A retry of a matching game pairs the word
  with different words, and Get the Word Out, Cyber Shield and Business
  Around the World have matching games of their own terms. Every world keeps
  its number of lessons, and the quiz checker finds nothing to flag.
- **The map's road goes behind the worlds.** The dotted road no longer shows
  through a locked world's picture, and on a computer the path swings further
  from side to side.
- **Your own picture on a passed stage.** The result shows the learner's
  picture (with Armo cheering beside it); when it grew, the old one stands
  small beside the new one, in the celebration too.
- **An optional second backup, off by default.** The owner can set
  `OFFSITE_BACKUP_COMMAND` to send each day's checked backup to a second
  storage company (docs/OPERATIONS.md, section 4). Only once a copy has gone
  through in the last two days do the security and privacy pages say so;
  until then they say, as before, that the backups stay with the hosting
  company. Autopilot emails the owner if the second copy stops going through.

## 1.18.0 (22 November 2026)

Fixes from a strict eighth review: Pilot answers every welcome button on its
own, the Academy's lessons have more kinds of question, and a parent's or
teacher's device keeps the child's map closed.

- **Every Pilot button works before an AI key.** Pressing any welcome button
  now answers at once, from the page and the site's own facts:
  - **Which checklist fits me?** asks what kind of business it is, with a
    link to each trade's page (and to every industry).
  - **Which plan fits me?** puts the plans side by side, with their real
    names and prices (for a class: Classroom or Whole school).
  - **Explain this page** says what the page is for and what is on it.
  - A teacher's **Add students** puts the cursor in the class page's Add
    students box (or links to it), and **Plan a week of lessons** gives five
    days of the Classroom track, a world a day, with its lessons, how long
    they take and a question to talk about.
  - **Summarise my report** counts every check and says what to fix first,
    with a link to each.
  - The page suggestions answer too (History, exporting, reminders,
    inviting a colleague, choosing your emails, the demos).
  - "Classroom ($299 a year a year)" now says "a year" once, and "Explain
    this check" no longer says the same sentence twice.
- **Pilot core 1.4.1**, the same core as the MTRX Horizyn site: the welcome's
  buttons come back as a small row under each answer (no more clearing the
  chat to ask the next question), a long answer opens at its first line, an
  answer built from the page is never sent to an AI company, and on a phone
  the robot fades out rather than cover a link or a box being typed in, and
  keeps to one bottom corner while the page scrolls. The robot is sharper on
  phones (pictures at the sizes it is drawn).
- **Pilot looks like OmniArmor:** its window is OmniArmor's warm black with
  the orange-to-red edge. On a phone the framed box behind the tucked robot
  is gone, so it no longer covers the end of the page ("Lost the slips?" on
  the join codes page); when its corner is busy the robot steps to the edge.
- **More kinds of question in the Academy.** Lessons now mix multiple
  choice, scenarios ("what would you do?"), true or false, a matching game
  (three business words to their ideas) and a sorting game (safe or unsafe,
  honest or not, safe online or risky). Each game is one question. The
  number of lessons is unchanged.
- **Quizzes ask the idea in other words.** The Business Words quiz no longer
  repeats its card word for word, and the quiz checker now flags any right
  answer copied from its own lesson's card.
- **The map is a path:** each world is a stop on a winding road, the stretch
  already walked drawn solid.
- **Clearing a world is a moment of its own:** a trophy with the learner's
  picture, the stars of every stage and the world's total, and what comes
  next. Beating a boss round is bigger again.
- **A child's map on a parent's or teacher's device** is the child's screen,
  like their lessons: no grown-up tab bar, menu or trial banner, and
  "Grown-up? Hold to exit" at the bottom (press and hold to go back).
- **A shorter first screen on a phone:** the home page's opening line is one
  short sentence, so the picture's Blocked and Warning rows show without
  scrolling.
- **Counts read right everywhere:** "1 warning", "at 1 lesson", "1 star",
  "1 day ago" (the reminder email's "1 warnings" and its picture too), and
  Home says "without a reading" instead of "unread".
- **New page: Security and your data** (`/security`): where the data lives,
  backups, who can see a student's name, how to delete it, and who to write
  to. It is linked from every page's footer, the Privacy and Help pages, and
  Pilot's "Is it safe for students?".

## 1.17.0 (22 November 2026)

Pilot, the helper, is useful before anyone adds an AI key.

- **Answers without an AI key.** Pilot now runs on Pilot core 1.4.0, the
  same core as the MTRX Horizyn site. The common questions are answered at
  once, from what the page already shows, with nothing sent anywhere:
  - **What's due or overdue?** lists what needs attention and what's
    coming due, each with a link straight to the check.
  - **Explain this check** shows the check you're looking at (or the one
    you followed a link to): what it asks, its limit, why it matters, and
    its rule and source.
  - **What does this colour mean?** explains Blocked, Warning, Cleared and
    No reading, with this page's own totals.
  - **How do join codes work?** says how a student joins on a school
    device and links to that class's join codes. It counts the students
    and the missing codes and never names a student.
  - **Print certificates** goes straight to the class's certificates.
  - Visitors get **What does OmniArmor do?**, **See the prices** (the
    prices on the help page), and on the schools pages **Is it safe for
    students?** and **How does the free trial work?**
  - Many page suggestions answer at once too (reminders, exporting the
    report, Classroom or Whole school, lesson length, the demo).
  Under each answer, "Want more? Add your AI key to ask anything." offers
  the key; open questions, summing up a report, adding students and
  planning lessons still use the AI.
- **The robot keeps lower on a phone.** On a phone it tries the bottom
  corners first and is never tucked over a link while a corner without one
  is free.
- **The business Academy page speaks to the grown-up:** its headline is
  now "Teach your kids the family business".
- A student's pages still never have Pilot.

## 1.16.0 (22 November 2026)

Fixes from a strict sixth review: sharper pictures that show sooner on a
phone, one grown-up look, kinder lessons with a real celebration, and
kids' screens with no way out to the grown-up pages.

- **See the app on the first screen of a phone.** On a phone the
  picture of the app now sits right under the buttons at the top, before
  the prices, and every picture is twice as sharp. A trade's picture
  shows that trade's own checks, the schools page shows the school
  safety checklist, and the third classroom step shows the one-page class
  report.
- **One look for grown-ups.** The classes page, a class, its join codes,
  certificates and report, and the Academy page for a business now look
  like the rest of the business pages. The playful look is only on the
  kid's own screens. On a computer the OmniArmor name sits at the top of
  the side bar.
- **The page stays centred on a phone.** Nothing is kept down the right
  of every page for Armo any more: the helper has its own small corner
  just above the tab bar.
- **Lessons give hints, not answers.** The first lesson no longer lists
  the quiz's answers before it starts; it gives a hint on how to think
  instead, and the fact still shows the moment you answer.
- **A celebration when a stage is passed,** with stars and the learner's
  picture, and a chime if Sound is switched on (it starts off). Less
  motion is respected.
- **The picture grows on the map.** It gets bigger at each rank, the
  forms still to come show in a row, and it is pinned on the world
  played next.
- **No way out of a kid's screen.** A lesson on a grown-up's device has
  only the OmniArmor name (not a link) and "Back to map": no checklist,
  menu or Sign out. A student who joined on their own device and opens a
  grown-up page goes back to their own map.
- **Smaller things.** Escape or a tap outside closes the phone's menu;
  the report has a Print button; the Kitchen Safety Bundle offer moved
  from a new user's first checklist to Settings, Connections; Pilot keeps
  off the "Select" boxes and the teacher guide's words.

## 1.15.0 (22 November 2026)

Fixes from a strict fifth review: pictures of the app, fair quizzes, the
helpers on a phone, a computer layout, a kid's lesson screen, plainer words,
and Pilot core 1.3.0.

- **See the app before you sign up.** The home page, the Academy for schools
  page and each trade page show a real screenshot of the demo beside the
  headline (the overview, or the class progress page for schools), and a
  three-step "How it works", each step with its own picture. A trade page
  shows its own demo: the gym page a gym's checklist.
- **A Menu button on a phone.** The links at the top fold into one Menu
  button, and "Start free" is a real button beside it.
- **Quizzes you can't pass by guessing from length.** Wrong answers are
  about as long as the right one, and in every world the right answer is
  the shortest, the longest or in between about equally often. About fifty
  answers were rewritten to match. The quiz checker now fails if the
  shortest or the longest answer is right more than 45% of the time in any
  world (a reviewer found the shortest right 10 times in 14).
- **Armo keeps clear of the page.** Where he would sit on a status tag, a
  button or the page's words, he shrinks into his corner, and on a phone the
  page leaves room at its right for him, so he no longer covers "BLOCKED" on
  the report.
- **Pilot is a tap away while Armo shows.** Armo's bubble has an "Ask Pilot"
  button.
- **Pilot on more teacher pages:** the class page, its join codes and the
  teacher guide. Students' names on those pages are never read by Pilot.
- **Visitors meet "Your OmniArmor helper".** Print certificates has a
  paper icon instead of a chart, and everything says "AI key".
- **Pilot core 1.3.0**, the same files as the MTRX Horizyn site. The welcome
  asks for the AI key once (the "Add my AI key" button), with a one-line
  note that AI keys are for grown-ups (18+). The robot's first look never
  sits on the page's words, and tucked away it is never smaller than a
  44-pixel tap target.
- **A computer layout.** On a wide screen the sections are a side bar on the
  left instead of the phone's tab bar, Armo sits at its foot, and the
  overview shows Needs attention and Coming due side by side.
- **A kid's lesson on a grown-up's device** has no Report, History,
  Reminders or Settings tabs under it, only "Back to map".
- **Plainer words.** The first join codes no longer say "the slips you
  already handed out still work". Names that look like a first and last
  name stay on the class page under "First name only?" until the teacher
  decides, even after leaving the page, and "Don't add any of them" clears
  them. Armo says what is blocked or overdue calmly, never as a joke,
  whatever his personality. The demo opens with "Update several at once"
  folded.

## 1.14.1 (22 November 2026)

- **Pilot core 1.2.1**, the same files as the MTRX Horizyn site. Opening
  Pilot in the first few seconds of a visit, while the robot is being
  shown off, no longer pulls the robot out of its corner. On a phone
  OmniArmor's own rule for that moment now uses the core's new name for
  it, so it still holds the robot whole there. Nothing else changes.

## 1.14.0 (21 November 2026)

Pilot core 1.2.0, and a Pilot welcome made for OmniArmor.

- **Pilot greets you with your own questions.** A business owner sees
  "Your checklist helper" and five buttons: What's due or overdue?,
  Explain this check, Summarise my report, What does this colour mean?
  and Add my AI key. A teacher sees "Your classroom helper" with Add
  students, How do join codes work?, Plan a week of lessons, Print
  certificates and Add my AI key. Visitors get the questions for the side
  of the site they are looking at: running a business, or schools.
- **Nothing you ask is lost before there is an AI key.** A question
  typed or pressed with no key yet stays in the box, the key settings
  open, and it is sent the moment a key is saved.
- **No buttons twice.** The page's suggestions under the welcome leave out
  any that asks what a button already asks; they all come back once you
  are chatting.
- **No picture or video key settings.** Pilot here answers in words and
  works your checklist, so only chat keys are offered.
- **The robot never hangs off the screen.** When it steps aside for the
  page, it shrinks into its corner, fully on the screen. On a phone it
  stays in its one corner, 3 pixels from the edge and above the tab bar,
  and the page's text leaves room beside it. On the first page of a visit
  it shows whole for a few seconds so you notice it.
- **The phone rules stay:** one helper in one corner, Armo first while his
  badge has a count, nothing while you type, and Pilot is never on a page
  a student uses.

## 1.13.0 (21 November 2026)

Fixes from a strict fourth review: codes for students added later, a
teacher's Settings without the business checklist, one lesson count, one
helper on a phone, and smaller things.

- **Students added after the codes were printed get a code.** The join
  codes page and the class page say "2 students have no code yet" with
  **Make codes for them**, which makes codes only for those students: the
  slips already handed out keep working. **Make new codes for everyone**
  is still there, apart, and says plainly that the old slips stop working.
  A student who has joined on a device doesn't need a code again.
- **One notice after adding students**, not three: what was added, what to
  check below and what wasn't added.
- **A teacher's Settings is a school's.** It says "School", not "Company",
  and has no Locations. On the free trial or Classroom it doesn't list the
  54 industries or reminder emails about checks and clocks (those come
  with Whole school, and saving keeps the school's checklist as it is). On
  Whole school it shows the school's own two checklists and the daily
  digest.
- **One lesson count per track.** The Academy home, the track picker, its
  detail, the learner's map and the progress report all count the business
  lessons only (Launchpad 90, Trailblazer 350), and show the workspace's
  Rule Quests apart as "+1 Rule Quest".
- **One helper in one corner on a phone.** Armo shows while his badge has a
  count (something needs doing, and he goes straight to it); Pilot shows
  the rest of the time. Either one sits whole in the bottom-right corner,
  above the tab bar, never half off the screen, and neither shows while
  you type. Pilot's own files are unchanged.
- **The report fits a phone:** each check is a card, with its status on
  top and every column labelled, the Due date among them.
- **A compact demo bar on a phone:** the step and the next page on one
  line, the rest folded under "About this demo".
- **The shop demo leads with ShopArmor**, in its menu and its tour, with
  PayArmor after it. On another checklist's page (HRArmor in the salon
  demo) the demo bar names that page's own checklist.
- **The daily goal counts passes only.** A failed try never says "Daily goal
  reached", and the result says "Not this time. Read the cards again, then
  try again".

## 1.12.0 (21 November 2026)

Fixes from a strict third review: the school checklist stays out of a
teacher's pages until Whole school, the helpers keep off the content, honest
Academy counts, full names checked with the teacher, and many smaller things.

- **A teacher on the free trial or Classroom no longer sees the school
  checklist anywhere.** Armo doesn't count its checks or offer "Fix it" for
  them, Reminders doesn't point at them, the Report isn't the school's
  compliance report, and Pilot doesn't know the checklist. Opening the
  checklist's page goes back to the classes, with a plain note that it comes
  with Whole school. On Whole school it all comes back, with any readings.
- **Armo talks like a teacher's helper on a teacher's pages:** add students,
  print the join codes, the teacher guide and the trial report.
- **Armo keeps out of the way.** His bubble opens when you tap him. By
  itself it opens at most once a day, and only on a screen wide enough for
  it to sit beside the page, never over it, so most days you see just his
  badge. A tap anywhere else closes it. On a phone he waits tucked at the
  left edge with his badge showing, and comes out when tapped.
- **Pilot's robot keeps clear of more.** It never sits on a status tag (No
  reading, Blocked and the rest), a Top 5 badge, the Kitchen Safety Bundle
  note, a check's message, a notice at the top, Armo's badge or bubble, or
  the "First name only?" card: it moves to a free corner or tucks half away
  until tapped. Pilot now uses Pilot core 1.1.1: it keeps off the page's
  words and buttons wherever you scroll, and off a box you're typing in. On
  a phone, when there's no free corner, it tucks away at the edge with a
  slice showing, and the page keeps a little room at the sides for it, so
  it no longer covers text on the home page or the "No reading" tags. Its
  18+ note now sits above the message box, so a phone's keyboard never
  hides it.
- **Pilot's own suggestions.** Once you're chatting, OmniArmor's own
  suggestions come first, on every page Pilot is on: for a teacher "Add
  students", "How do join codes work?" and "What's overdue?" (or "Plan a
  week" without the school checklist); for a business "What's overdue?" and
  the page's own. The window keeps the design's five buttons.
  Pilot's key settings now say in one sentence what an AI key is and where a
  grown-up gets one.
- **Honest Academy counts.** Each track leads with its business lessons:
  Launchpad 90, Trailblazer 350, Summit 296, Titan Mastery 224, and the
  Academy home says "Up to 350". A learner's count adds the Rule Quests of
  the workspace's own industries only; the other industries' Rule Quests are
  optional extras on the map, and aren't counted.
- **Every lesson teaches what it asks.** A lesson after the first starts with
  a short card for each of its questions, before the quiz, instead of one
  recap card. The first lesson stays short: anything its cards didn't cover
  is added to its last card.
- **No true "wrong" answers.** Rules nearly every business follows (keeping
  hours records, fire extinguisher checks, card payments, personal data) are
  never offered as the wrong answer to "which is your company's rule?", and
  "Who has to follow ...?" says "Any business with employees" for an
  employer's rule. A new script, tools/quiz_truth_review.py, checks every
  lesson for these patterns, and a test runs it.
- **Honest result headings.** "So close!" only when you were one short of a
  pass. Below that: "Good start", "Keep going" or "Not this time", and Armo
  doesn't say "so close" either.
- **Full names are checked with the teacher.** A name like "Ava Thompson"
  isn't added straight away: the class page asks "First name only?",
  suggests "Ava T", and keeps only what the teacher picks ("it's all first
  name", like Mary Jane, is there too, and so is "Don't add").
- **A demo for each trade.** "See a demo" on the salon, tattoo studio, gym
  and shop pages opens a pretend salon, studio, gym or shop with its own
  checklist, not the restaurant.
- **The right words on entries.** A food batch says "Made or opened", a
  pedicure tub "Cleaned", a sterilizer "Tested", an AED "Checked". Adding an
  entry with a name already in the list is refused with a friendly message.
- **Who each email went to.** Reminders shows "To you (the owner)" or "To a
  team member" beside each email, never an address.
- **Plain words for countdowns.** A license with 41 days left says "41 days
  left before the deadline", not "close to the 0 days minimum", and a late
  one "3 days past the deadline". Other warnings say where the warning
  starts.
- **Error reports read right with a virtual environment inside the project
  folder:** a library's file is still shown from the library, not as a
  project path.

## 1.11.1 (21 November 2026)

- **Pilot updated to the newest version: smaller on phones, steps aside for
  Armo, and comes to life with small moves.** Pilot's robot now uses Pilot
  core 1.1.0. It is smaller on phones. While Armo is talking, the robot moves
  to a free corner by itself, and it never sits on a Blocked status or
  Armo's "Fix it" bubble. Now and then it blinks, waves or takes a short walk
  near its corner, and it keeps still while its window is open. If your
  device is set to reduce motion, it stays still. It is still never on a
  page a student uses.

## 1.11.0 (20 November 2026)

Fixes from a strict second review: honest Academy lessons, harder quizzes,
deeper business checklists, three new trade starter lists, and a tidier
teacher side.

- **Every Academy world asks each question once.** The family tracks now work
  like the Classroom track: each world is a fixed set of questions cut into
  lessons, and no question comes back in a later lesson of that world. A
  retry asks the same lesson's questions with the answers in a new order.
  Fourteen lessons used to ask 16 different questions between them; now
  they ask 70.
- **Honest level counts.** A track's count is its real lessons: Launchpad
  630, Trailblazer 890, Summit 836 and Titan Mastery 764 (they used to say
  1,360 to 15,750, with the same few questions over and over). Summit and
  Titan have longer lessons, the hard questions first and higher pass marks,
  so they have fewer, bigger lessons. Each Rule Quest has one lesson per real
  rule, and the last lesson of a world is its boss round. Stages a world no
  longer has stay in the database but don't count.
- **New questions where a world was thin.** Meet Your Company, Why Rules
  Matter, Countdown Calendar, Money Smarts and Lead the Team got about 70 new
  business-basics questions and facts.
- **Quizzes that can't be guessed.** The wrong answers in the Classroom and
  family lessons were rewritten to be believable (no more "Inside a closet
  nobody opens"), answer lengths were balanced, and a new test checks across
  every question that the longest (or shortest) answer is right only as often
  as chance, and that always picking it passes no more lessons than guessing.
- **A grade band for classrooms.** The Classroom track says who it is written
  for, Grades 4–6 (ages 9 to 12), on /classrooms, in the teacher guide and in
  the classroom demo.
- **Checks with one entry per item.** The 7-day date marking holds one entry
  per food batch or container, and cold and hot holding one reading per unit,
  each with its own value and deadline; the check shows the worst one, and
  the report lists each entry. A value saved before stays, as the first
  entry ("Fridge 1").
- **An illness log.** "Sick employees kept off work" keeps its Yes-or-No
  answer (Yes is still the bad one, and a bulk update never answers Yes) and
  gains a dated log of who reported what and what was done, by first name or
  initials only. A report that means going home (vomiting, diarrhea,
  jaundice or a diagnosis) can't be marked "restricted".
- **Starter lists for salons, tattoo studios and gyms.** SalonArmor, InkArmor
  and GymArmor, ten checks each (licenses and permits, disinfecting and
  sterilizer logs, sharps, chemical safety, AEDs, pool chlorine and more),
  each citing its source and saying where local rules vary. Their trade
  pages lead with them. 54 industries and 540 checks in all.
- **Teacher side.** The Checklist tab and the school checklist's first steps
  (the cafeteria check among them) show only on Whole school. "Pilot" now
  means only the robot assistant: the classroom offer is the "free trial"
  everywhere, and its report the "Trial report". A classroom student's
  progress says "Class Challenge", never "Owner's Challenge". A new class
  starts with its leaderboard off; classes already made keep theirs.
- **Armo and Pilot keep apart.** Armo moved to the bottom-left corner, the
  page keeps room at the bottom for both helpers, and while Armo is talking
  Pilot's robot steps aside, so only one helper shows at a time.
- **Where student names go.** Before the Allow card for adding students,
  Pilot says the names go to the teacher's own AI provider, with a "Type them
  myself instead" link to the class page.

## 1.10.1 (20 November 2026)

- **Pilot core 1.0.1.** The shared core no longer writes the word "null" under Pilot's buttons
  once a key is set, so OmniArmor's own tidy-up for it is removed.

## 1.10.0 (20 November 2026)

Pilot, the MTRX Horizyn assistant, comes to OmniArmor. It runs on your own
AI key.

- **Pilot, for grown-ups.** The round robot in the corner opens Pilot's
  window, the same as on the MTRX Horizyn site: "Your AI copilot. Powered by
  you." It is on the public pages (the landing page, industries, the trade
  pages, the Academy for schools, the teacher guide and the demos), on a
  business's Home, Report, History, Reminders and Settings, and on a
  teacher's Home, Checklist, Reminders, History and Settings. It is never on
  a page a student uses: not the lessons, the map, the results or the kids'
  join page, and never on a kid's device.
- **Your own key, from your browser.** Add a key from Anthropic, OpenAI,
  Google Gemini or a compatible service under the gear. It stays in your
  browser and goes only to that company; OmniArmor never sees it or the
  chat, and your AI company bills your key. AI keys are for grown-ups.
- **It knows OmniArmor.** Ask how checks and reminders work, what each
  status and colour means, what a check's "Rule and source" says, what the
  plans include (with the app's real prices), or how a teacher signs up, adds
  students and runs the pilot. It says OmniArmor is decision support, not
  legal advice, and can say honestly what OmniArmor does well.
- **It can help, and asks first.** Signed in, it can tell you what's due or
  overdue, explain a check and its rule, and summarise your report. After you
  press Allow, it can mark a check done today, update a check, set a reminder
  date, answer several yes-or-no checks at once (never Yes where Yes means a
  problem) and, for a teacher, add students by first name. It never changes a
  plan, deletes anything, invites or removes people, or touches a student's
  account.
- **Privacy.** Pilot never reads people's names from your team list or the
  audit trail, and forgets the chat when someone else signs in or out in the
  tab. The privacy page and the terms describe Pilot.
- **Still nothing from other companies.** The fonts stay on OmniArmor's own
  server. The security policy adds only the AI companies' addresses, for the
  browser to reach the one you chose.

## 1.9.0 (19 November 2026)

Fixes from an honest product review: OmniArmor for a classroom feels made
for a classroom, and a small business finds its own trade first.

- **Lessons made for a class.** Students in a class learn on a new
  Classroom track, through a pretend class business, a lemonade stand
  called Sunny Cup Lemonade. They are never asked about "your family's
  company", a school is never a wrong answer, and nothing is about the app
  itself or a school's profit. The track leaves out the family worlds, the
  app's lights and reminders, hiring and firing, taxes, loans and the
  industry Rule Quests. Each world is a fixed set of questions in lessons of
  five, so no question comes back in a later lesson: 16 worlds and 107
  lessons, counted honestly. Families keep their own tracks as they were.
  Students already in a class move to the Classroom track; what they
  finished still counts in the class view and the pilot report.
- **A teacher guide** at /classrooms/guide, to read or print: what each
  world teaches, how long it takes, and questions to talk about.
- **A teacher's own sign-up.** Name, school email, password and school
  name: no list of industries. It says "30-day free pilot" and starts the
  pilot straight away, so there is one countdown.
- **A school's own workspace.** The top bar shows the school's name, not
  "SchoolSafetyArmor". The plan page shows only Classroom and Whole school
  with the pilot's days left, never Pro, Plus or the Kitchen Safety Bundle.
  Signing in lands on the classes page.
- **Two audiences kept apart.** "Schools" in the top menu leads to the
  Academy for schools, and the schools page leads to the classroom demo,
  with the school's own prices. The Kitchen Safety Bundle shows only on the
  restaurant pages and for workspaces CyberLogix can help. The landing
  page shows two prices instead of four.
- **Small businesses first.** The industries page and the sign-up start
  with restaurants, bars, salons, child care, dental offices, construction
  and shops; every other industry is still there, under "More industries
  (starter lists)".
- **No dead end without online payment.** "Contact us" is now an email
  link, to SUPPORT_EMAIL or help@mtrxhorizyn.com when it isn't set, and
  Help and Settings always give an address.
- **Adding students keeps what you typed.** The names that can be added
  are added; the others are listed with the reason and put back in the box.
  A name typed twice no longer says it is "already in this class".
- **Plain menu names:** Home, Report, History, Reminders, Academy and
  Settings (they were HQ, Intel, Vault, Radar and Armory).
- **Smaller fixes.** "Why it matters" appeared twice on a check: the
  second is now "Rule and source". Money shows its cents ($15.50, not
  $15.5). After "Done today" on a 7-day check, the message no longer
  promises a 30-day reminder. "Answer Yes" for several checks at once no
  longer gives Yes to a check where Yes is a problem (a sick employee
  working, signs of pests). The join page speaks to teachers too. The
  result screen no longer shows "0 of 5 right" while counting up. On a
  phone, Armo is smaller and slides out of the way while you scroll.
- **Students' privacy: fonts from our own server.** The pages no longer
  load fonts from Google, so no outside company sees a student's or anyone
  else's visit. Ten small font files (196 KB in all, only the weights the
  pages use; a browser loads only what a page needs), and the security
  policy now allows fonts from this site only.

## 1.8.0 (19 November 2026)

Fast and solid: lighter pages, and the app says quickly when something
stops working.

- **Smaller pages.** Pages, stylesheets and scripts are sent compressed:
  the landing page's first visit goes from 60 KB to 15 KB and the Academy
  map from 227 KB to 36 KB (4.5 seconds to 0.7 on a slow phone
  connection; docs/PERFORMANCE.md). The forms' hidden token now changes on
  every page, so compressed pages give nothing away.
- **Faster as it grows.** Three new indexes for queries that read whole
  tables: Radar (35 ms to 0.2 ms on a year of emails), Autopilot's check of
  failed emails and a workspace's team.
- **A readiness check, `/readyz`.** Besides `/healthz` (the site is up),
  it checks the database, the settings production needs, the two
  background timers, the last daily job, the newest backup and the disk,
  and answers 200 or 503 with only "ok" or "fail" per check.
  `flask --app wsgi ready` on the server says what's wrong and what to do.
- **Watchdogs for the timers.** Each timer writes "last ran at" every
  round. Autopilot emails the owner if the every-minute timer stops, and
  the every-minute timer emails if the 10-minute one (which runs
  Autopilot) stops.
- **Fail soft.** When the database can't be reached, pages say "That's
  unavailable for a moment" (a 503 that asks to retry in a minute) instead
  of "something went wrong". A connection to Stripe cut off half way now
  says "try again in a minute" instead of showing the error page, and a
  Stripe call that fails before Stripe answers is tried once more, safely
  (each one carries an idempotency key). Stripe and email each wait at most
  20 seconds.
- **Start-up checks.** In production the app refuses to start with
  `SECRET_KEY` or `BASE_URL` missing, or email or Stripe half set up, and
  the log lists each setting with what to put in it. A setting that should
  be a number, or a database that can't be opened, is said plainly too.
- **"If the app is down"** in docs/OPERATIONS.md: the two addresses to give
  a free uptime monitor, and what each alert means, step by step.

## 1.7.0 (17 November 2026)

The first five minutes, for a small business owner and for a teacher.

- **See a demo, no sign-up.** "See a demo" on the landing page and the
  trade pages opens a pretend restaurant: a few checks done, one overdue,
  this morning's reminder in Radar and a report ready to print. The
  Academy for schools page opens a classroom demo: a sample class with
  pretend first names, the class progress view, join codes and a sample
  lesson to try. A bar on every demo page says it is pretend data, walks
  through the pages in order and ends with "Start your free trial".
- **The demo keeps nothing and sends nothing.** Each page of a demo works
  on its own fresh copy of the demo data, made in memory and thrown away
  afterwards, so nothing reaches the real database. Forms say "nothing is
  saved in the demo" instead of saving (the sample lesson's quiz still
  gives its result). No email or reminder is ever sent from a demo. A demo
  lasts 30 minutes, its data is rebuilt every hour from today's date, and
  one address can open it 20 times an hour.
- **Getting started on HQ.** A short list replaces the first-day list:
  pick your checklists, complete your first check, set your first
  reminder, then invite a teammate or choose your reminder emails. Each
  step ticks itself from what is saved, has a button for the next action,
  and the list goes away when all four are done. Accounts made before this
  version don't get the last step back.
- **"Reminder set".** Saving a date on a check now says when the reminder
  emails go out (30, 7 and 1 day before the due date, and on the day), or
  that an overdue check is in the weekly reminder.
- **Getting started for teachers.** The classes page has its own list:
  start the free pilot, create a class, add students, share the join
  codes, and a student's first lesson. Signing up from the Academy for
  schools page now lands on the classes page, not the school checklist.
- **Sign-up is clearer.** "Business or school name" instead of "Company
  name", the free trial and "no card needed" said up front, a box to find
  your industry among the 51 by typing, and the industries you came with
  listed first. On a brand-new industry page, "Update several at once" is
  folded away and one line says where to start.
- **No blank screens.** Every screen a new workspace or class can open
  empty (HQ, Only problems, Radar, the report, the team, the Academy,
  classes, a class, join codes, certificates, the class report and a
  learner's progress) says in one sentence what will show there, with a
  button for the next step.
- **Phones.** A long reminder subject in Radar no longer pushes the page
  sideways, the first lesson's card no longer makes the page wider while it
  slides in, and the demo bar is shorter on a phone.
- **A stricter Content Security Policy.** The progress bars and meters now
  get their widths from classes, not style attributes, so the policy no
  longer allows any inline style.

## 1.6.2 (17 November 2026)

More from the pre-launch review: plans, pauses, locations and classrooms.

- **A pause with no end date.** A pause set in Stripe's dashboard without a
  day to start again used to leave the workspace fully on while nothing was
  charged. Now it is paused like any pause (read-only, no reminders) until
  the pause is lifted, and every screen says "paused, with no end date".
  Start again now still works.
- **Stripe's customer portal.** OPERATIONS.md now lists the exact portal
  settings: switching only between Pro and Plus monthly, never to yearly
  (the plan page does that, and refuses while the save offer's discount
  runs), never the bundle prices, Classroom or Whole school. If a switch to
  yearly still comes in from the portal while the discount runs, the yearly
  charge has already been made with it and the app can't take it back, so
  it writes it in the audit trail and the log for the operator to settle.
- **Certificates agree.** A class's certificates page shows every
  certificate each student has earned, on any track, the same ones the
  class view counts. A student who changed track no longer loses one.
- **At most 100 classes in a workspace**, and up to 20 added an hour.
- **One free trial and one classroom pilot per owner.** A location added in
  Settings starts without a trial: the owner chooses a plan for it, and the
  Add a location box says so. The pilot can be started once, in any one of
  the owner's locations, and deleting that location and adding another
  doesn't bring it back.
- **A plan set by hand with `--until` ends at 23:59:59 that day in the
  workspace's own timezone**, not in UTC (which ended a New York school's
  plan at 8 pm).
- **No plan set by hand over a running Stripe subscription.** The `plan`
  command (and the old `academy-plan`) refuses with a clear message unless
  `--force` is given: Stripe would go on charging, and its next update would
  replace the plan set by hand.
- **From invoice to card.** A school on an invoiced plan can set up its card
  for the same plan before the plan ends ("Pay by card from ..."): the first
  card charge is the day the invoiced plan ends, so it never pays twice. The
  old "Use Manage billing" message, which led nowhere for an invoiced plan,
  now says whom to write to.
- **Deleting one location keeps you signed in**, in another of your
  locations. Deleting your last one signs you out, as before.

## 1.6.1 (17 November 2026)

Fixes from a review of the plans, the pause, the save offer and the
classroom plans before launch.

- **Starting a paused plan again early now bills from that day when a
  renewal was skipped.** A pause cancels the renewals that fall inside it.
  Starting again by hand right after one of them used to run free until the
  next renewal, and pausing again just before it made every month free.
  Now, when a renewal fell inside the pause, starting again starts a new
  month of billing that day (nothing prorated). Starting again inside the
  month paid for before the pause still charges nothing extra.
- **No switch to yearly while the save offer's discount runs.** The discount
  is on the subscription for its months, and Stripe takes it off every
  invoice then, so switching to yearly took it off a whole year's charge.
  The yearly offer comes back when the discount's months are over. Moving
  up to Plus is unchanged.
- **Buying a plan after a plan set by hand has ended.** A plan set by hand
  stops on its end date (`--until`, or cancelled to its renewal date), but
  checkout still said "You already have a plan" for good. It now opens once
  the plan has ended, for Pro, Plus and the classroom plans.
- **A plan set by hand with an end date stops on that date even after an
  old card subscription.** A school that paid by card one year and by
  invoice the next kept the old, cancelled Stripe subscription's id, so the
  end date was never applied and the plan ran on. Setting a plan by hand
  now lets go of a subscription that is over (the Stripe customer is kept);
  a subscription still running is left alone.
- **A paused plan no longer tells the Academy "every track and every
  world".** Its paid worlds are locked while paused; the Academy now shows
  its free worlds, as without a plan.

## 1.6.0 (16 November 2026)

OmniArmor for schools: a school safety checklist, and the Academy for classrooms.

- **SchoolSafetyArmor**, industry 51: ten checks for a K-12 school's routines,
  each a reminder to do something and write it down: fire and lockdown drills
  (every 30 days), AED and first-aid kits (30), playground and gym equipment
  (30), the nurse's medication log and fridge (7), the cafeteria's
  food-safety check (7), bus and van pre-trip sheets (7), concussion forms and
  heat checks (yes or no, each season), the visitor sign-in log (7), science
  lab chemical storage (90) and staff background-check renewals (days until
  due, warning from 45). Every limit is a policy a school can set to its
  state's. It sits beside SchoolArmor (industry 8), a school's legal duties.
  51 industries and 510 checks now; the Academy gains a Rule Quest for it
  (Launchpad 1,360 levels, Trailblazer 2,710, Summit 5,420, Titan 15,750).
- **The Schools page** at `/for/schools`: both school checklists and the HR
  basics, which come with reminders, what OmniArmor doesn't cover, that
  CyberLogix AI can watch the nurse's office and cafeteria fridges 24/7, and
  the Academy for classrooms. It helps a school stay on top of its
  checklists; it doesn't promise compliance. In the sitemap and the "By
  trade" list.
- **The Academy for classrooms.** A teacher adds a class and its students by
  first name or nickname only: no email, birthdate or photo, and a name that
  looks like an email is refused. The class view shows each student's
  lessons done and the class total; one button makes join codes for the
  whole class to print. Students in a class have no friends or duels; they
  see their own class's leaderboard, which the teacher can switch off, and
  never another class.
- **Certificates of completion** with the student's first name or nickname,
  the class and the school, one or the whole class at once, each on its own
  landscape page.
- **A free 30-day classroom pilot**, once per workspace, no card
  (`CLASSROOM_PILOT_DAYS`), and a one-page **pilot report** for the school
  office: students, lessons finished and topics covered, totals only.
- **Classroom plans**, yearly: **Classroom, $299 a year** (one class of up to
  35 students, the whole Academy) and **Whole school, $1,490 a year** (every
  class, and the compliance tracker for the school). Classroom is the
  Academy's share of Plus for a year ($300), a dollar under, with no
  tracker; Whole school costs more than a year of Plus and less than five
  Classrooms. By card (`CLASSROOM_YEARLY_STRIPE_PRICE`,
  `SCHOOL_YEARLY_STRIPE_PRICE`) or by invoice (`SCHOOL_INVOICE_EMAIL`): the
  `plan` command takes `classroom` and `school`, and `--until` for the last
  day of a school year. A plan set by hand with an end date now stops on it.
- **The Academy for schools and teachers** at `/classrooms`, linked from the
  home page and the Schools page. Help has a short answer on classes.
- **Privacy:** two plain sentences on what a class keeps and who sees the
  class leaderboard (last changed 16 November 2026). Terms say 51 industries.
- **Usage counts** for the operator: classroom pilots started, students added
  to classes and pilot reports opened.
- **Schema version 21** adds the `classes` table, `learners.class_id`, and
  `orgs.pilot_started_at` and `pilot_ends_at`.
- **Set-up:** `.env.example`, `render.yaml`, the README, the handbook and
  OPERATIONS.md, section 7, "Upgrading to 1.6.0": create the two yearly
  prices in Stripe, or sell by invoice.

## 1.5.0 (15 November 2026)

Pause instead of cancel, upgrade offers, locations and trade pages.

- **Pause instead of cancel.** The plan page's "Cancel or pause your plan"
  opens a cancel screen for the owner. A plan paid monthly can be paused for
  1, 2 or 3 months, for a slow season or a renovation: Stripe stops charging
  (`pause_collection`, invoices voided until the chosen day), reminders and
  alerts stop, and the workspace is read-only like the no-plan mode, with
  everything kept. Every page, Settings (beside the reminder choices) and the
  plan page say so, with the date. It starts again by itself on that day;
  the daily job emails each owner 3 days before, and "Start again now" ends
  it early. Stripe's webhook keeps the pause in step both ways.
- **A one-time save offer** on the same screen: 25% off the next 2 months by
  default, at most once per workspace, ever. The coupon is a setting,
  `SAVE_OFFER_STRIPE_COUPON`, and the amount the screen promises is
  `SAVE_OFFER_PERCENT` and `SAVE_OFFER_MONTHS`; no coupon, no offer.
- **Cancel stays one click** ("Cancel my plan", in the same row as the
  offers): it cancels at the end of the time paid for, and "Keep my plan"
  takes it back before then. Stripe's portal still cancels too.
- **Switch to yearly, 2 months free:** monthly payers see the offer on the
  plan page (and a link in Settings) with what they save. A paid Pro can
  switch to Plus there too. Both use the existing Stripe prices; Stripe
  charges the difference at once and a declined card changes nothing.
- **Upgrade offers** (`nudges.py`), for owners only, at most one a week per
  person, and "No thanks" is for good: a workspace on Pro opening the
  Academy sees a peek at a lesson and "Plus includes the Academy", and
  tapping a locked world shows that world's first lesson; an owner who adds a
  second location sees what paying yearly saves for all their locations.
- **Locations:** an owner adds a location in Settings (a new workspace with
  the same industries and timezone, its own team, plan and trial) and
  switches between locations there.
- **Trade pages** at `/for/<trade>`: salons and barbershops, tattoo and
  piercing studios, gyms and fitness studios, and shops. Each names the
  OmniArmor checklists that fit, which checks have reminder emails, what
  OmniArmor doesn't cover for that trade, and the price, with a title and
  meta description, in the sitemap and on the industries page. Sign-up from a
  trade page picks its checklists.
- **Usage counts** for the operator: plans paused, save offers taken, plans
  cancelled, upgrade offers shown, plan switches and locations added.
- **Terms:** one sentence, a monthly plan can be paused for up to 3 months
  (last changed 15 November 2026). Privacy and Help say what pausing and the
  offers keep and do.
- **Schema version 20** adds `orgs.paused_until`, `paused_at`,
  `pause_reminded_at` and `save_offer_used_at`, and the `nudges` table.
- **Set-up:** `.env.example`, `render.yaml`, the README, the handbook, the
  staging guide and OPERATIONS.md, section 7, "Upgrading to 1.5.0": create
  the coupon in Stripe and set `SAVE_OFFER_STRIPE_COUPON`.

## 1.4.0 (14 November 2026)

Yearly plans: pay for 10 months, get 12.

- **The yearly prices** are worked out in `omniarmor_app/plans.py` from the
  monthly ones, `MONTHS_PAID_YEARLY` (10) months for a year: **Pro, $500 a
  year per location**; **Plus, $800 a year per location**; and Plus for a
  Kitchen Safety Bundle workspace, **$300 a year**, ten months of the
  difference. The pages call it "2 months free" (`free_label()`). Nothing
  types a yearly price: the plan page, Settings, Help, the Terms, the
  landing page and the industry pages read them from `plan_facts()`, and the
  test that bans typed prices still passes.
- **A Monthly / Yearly switch** on the plan page and on the landing and
  industry pages' plan summary: two radio buttons and CSS, no script, so the
  strict CSP is unchanged. `/app/plan?billing=yearly` opens it on Yearly, and
  so does the plan page of a workspace already paying yearly. Each card's
  button ("Choose Plus yearly") sends the interval to checkout.
- **Stripe:** three new settings, `PRO_YEARLY_STRIPE_PRICE`,
  `PLUS_YEARLY_STRIPE_PRICE` and `PLUS_BUNDLE_UPGRADE_YEARLY_STRIPE_PRICE`.
  Checkout sends the yearly price with the location count and writes the
  interval in the metadata beside the plan. The webhook works out the plan
  *and* the interval from the subscription's price (`academy_plan.plan_for`),
  else from the price's recurring interval or the metadata, so switching
  between monthly and yearly (or Pro and Plus) in Stripe's portal arrives by
  itself. A yearly setting left empty hides the yearly option for that plan;
  with none set, no page mentions yearly. A bundle workspace whose yearly
  upgrade price isn't set is offered Plus at the full yearly price, with a
  note.
- **Cancelling:** Stripe's portal handles it, as before. Help (under "What
  does it cost?") and the Terms say it plainly: a yearly plan stays on to
  the end of the year paid for, with no partial refund. Settings and the
  plan page say "billed yearly", and a cancelled yearly plan says when its
  year ends. When the plan ends, the compliance tracker is read-only as
  before.
- **Schema version 19** adds `orgs.plan_interval` (`month` or `year`); every
  subscription already there is monthly. `flask --app wsgi plan <id> plus
  --yearly` sets a yearly plan by hand.
- **Set-up:** `.env.example`, `render.yaml` (`sync: false`), the README,
  the handbook, the staging guide and OPERATIONS.md, section 7, "Upgrading to
  1.4.0": create 3 yearly prices in Stripe, put their ids in the settings,
  and let the customer portal switch between the monthly and yearly prices.

## 1.3.1 (14 November 2026)

- **The real address, omniarmor.mtrxhorizyn.com.** The README, the operations,
  staging, costs and CyberLogix connection guides, the handbook's sample emails,
  `.env.example` (`BASE_URL`, `DOMAIN`, `MAIL_FROM`) and the comments in
  `render.yaml` name it instead of a placeholder, with
  `help@omniarmor.mtrxhorizyn.com` suggested for `SUPPORT_EMAIL` and
  `no-reply@omniarmor.mtrxhorizyn.com` for sending. The app still reads every
  address from its settings; `BASE_URL` and `MAIL_FROM` stay dashboard settings
  in `render.yaml`, so a staging copy never inherits live's address.

## 1.3.0 (14 November 2026)

Paid plans: a free trial, then Pro or Plus per location, with the Kitchen
Safety Bundle's Pro included for CyberLogix customers.

- **The plans** (`omniarmor_app/plans.py`, the one place prices live):
  a free trial of everything in Plus for `ACADEMY_TRIAL_DAYS` days (14 by
  default) from sign-up, no card; **Pro, $50 a month per location**, the
  compliance tracker; **Plus, $80 a month per location**, everything in Pro
  and the whole Future Owner Academy. The Academy's first worlds stay free
  for everyone. The plan page (now `/app/plan`; the old address redirects),
  Help, Settings, the landing page, the industry pages and the Terms all
  read them from `plan_facts()`, and a test fails if any template types a
  price.
- **A location is a workspace.** A workspace holds one site (one timezone,
  one reading per check, one CyberLogix report a day), so each subscription
  bills `location_count()`, 1, as its quantity. A company with several sites
  makes a workspace for each.
- **Stripe:** the Academy plan's checkout, webhook, portal, past-due handling
  and replay guards now serve every plan. Checkout sends the plan's price
  (`PRO_STRIPE_PRICE`, `PLUS_STRIPE_PRICE`) with the location count, and
  writes the plan in the metadata. The webhook sets the workspace's plan from
  the subscription's price, so a switch between Pro and Plus in Stripe's
  portal arrives by itself; repeated and older events are still ignored.
  `ACADEMY_PRICE_LABEL` and `ACADEMY_STRIPE_PRICE` are no longer read.
- **Without a plan, read-only.** When the trial ends with no plan, every
  record can still be seen, printed and downloaded and nothing is deleted,
  but checks can't be saved (single, bulk, limits) and the industry pages
  show no Save buttons. Reminder digests and time-limit alerts pause; nothing
  is marked reminded, so they pick up when a plan starts. A banner on every
  page says why and links to the plans. Exporting and deleting the workspace
  always work. CyberLogix reports are still taken.
- **The Kitchen Safety Bundle includes Pro.** A workspace that received a
  validly signed CyberLogix report in the last 3 days gets Pro at no charge,
  and Settings says "Pro included with your Kitchen Safety Bundle". When the
  signed reports stop, a 7-day grace period follows with a banner, then the
  trial-ended rules. A covered workspace can add Plus for the difference,
  $30 a month per location (`PLUS_BUNDLE_UPGRADE_STRIPE_PRICE`); without
  that price set it is offered Plus at full price, with a note.
- **The signature:** CyberLogix signs bundle reports with
  `X-CyberLogix-Signature: t=<unix seconds>,v1=<hex HMAC-SHA256(secret,
  "<t>." + raw body)>` and the shared `KITCHEN_BUNDLE_SECRET`. OmniArmor
  checks it over the raw body bytes in constant time, refuses a `t` more than
  300 seconds off, and remembers each accepted signature for 10 minutes so a
  replay doesn't count. An unsigned, wrong, stale or replayed report, or any
  report while the secret is unset, is processed exactly as before and just
  doesn't count. The answer says which (`signature`, `bundle_counted`).
  docs/CYBERLOGIX-CONNECTION.md, section 3.5, is the spec.
- **The old Academy plan** is kept as it was: a workspace paying for it
  keeps the whole Academy and the compliance tracker at its old price until
  it changes plan or the subscription ends.
- **Schema version 18:** `orgs.plan` and `orgs.bundle_report_at`, and the
  `bundle_signatures` table. Workspaces paying for the Academy are marked as
  on the old plan; every other workspace gets the trial from the day of the
  upgrade (a later Academy trial end is kept). docs/OPERATIONS.md, section 7,
  lists the Stripe set-up to do before deploying.
- `flask --app wsgi plan <workspace id> pro|plus|none` sets a plan by hand;
  `academy-plan <id> active` now means Plus.
- The Privacy and Terms pages say how the plans, the read-only state and the
  bundle work, in plain words.

## 1.2.0 (13 November 2026)

The Kitchen Safety Bundle: CyberLogix, MTRX Horizyn's fridge and freezer
alarm app, fills in OmniArmor's temperature checks from its own readings.

- **Settings, Connections:** the workspace owner creates a CyberLogix
  connection key, shown once and stored only as a hash (like invite links),
  and can regenerate or revoke it. One active key per workspace. Everyone on
  the team sees the status; only the owner changes the key.
- **`POST /api/connect/cyberlogix/daily`:** CyberLogix sends each day's
  summary with the key as a Bearer token. Every field is checked, and
  breaches carry roles ("on-call staff"), never names. Rate-limited per key
  and per address, and wrong keys are limited harder. It is exempt from the
  form token only because the key, not the cookie, signs it in.
- **A clean day ticks the check:** every unit in range all day saves the
  day's warmest reading on the workspace's temperature-log check (RestoArmor's
  "Cold holding at 41°F or below") through the same code as a person's Save,
  shown in the audit trail as "From CyberLogix: 7 of 7 units in range all
  day". **A breach ticks nothing:** it adds a note to the check, such as
  "CyberLogix: 1 breach on Walk-in freezer, 02:10–02:45, peak 41°F",
  until someone marks it reviewed.
- Sending the same day twice changes nothing. A corrected report replaces
  the note, and never takes away or overwrites a reading someone on the team
  saved that day or later. A workspace with no temperature check gets
  `matched_checks: 0` and a hint.
- The temperature checks and Settings show "Kitchen Safety Bundle: let
  CyberLogix fill this in automatically" until connected, then "Connected to
  CyberLogix · last report <date>".
- **docs/CYBERLOGIX-CONNECTION.md:** the contract the CyberLogix side builds
  against: the key, the body with examples, responses and error codes,
  idempotency, rate limits, and what ticks versus what adds a note.
- Schema version 17 adds `connection_keys` and `connection_reports`. The
  upgrade needs no step.
- The Privacy page says what a connection sends: temperature summaries,
  unit names and roles, no names.

## 1.1.3 (3 November 2026)

A staging copy, and a setting that keeps it out of search results.

- **docs/STAGING.md:** how to run a second copy on Render at
  `staging.omniarmor.<domain>`, with its own disk, database and secrets, mail
  that reaches nobody, Stripe in test mode, the demo workspace seeded with
  its backups in a folder of its own, and a checklist for taking a tested
  commit to live. It is set up by hand, not in `render.yaml`, so syncing the
  live Blueprint never touches it.
- **`NOINDEX=1`**, for a copy that is not the live one: every address
  (public pages, files and robots.txt included) says
  `X-Robots-Tag: noindex, nofollow`, every page has the noindex tag and no
  share previews, robots.txt closes the whole site and the sitemap is empty.
  Unset, nothing changes. Leave it unset on live.
- A test of the workspace's dates failed on 3 November 2026 (UTC): the date
  fields' `max` is today, which matched the UTC date it checks is absent. It
  ignores that attribute now.

## 1.1.2 (3 November 2026)

A security fix: operator status comes from the server, not from an email
address.

- The operator's account (the one that sees the usage counts and the weekly
  Autopilot report's switch in Settings) was any account with the
  `OPERATOR_EMAIL` address. Sign-up doesn't verify addresses, so a stranger
  who registered that address first, say on a new deployment before the
  owner signed up, got the operator's view and could turn the weekly report
  off. Now it is a flag on the account that only
  `flask --app wsgi make-operator EMAIL` sets, run on the server. It refuses
  any address but `OPERATOR_EMAIL`, prints the account's creation date, name
  and workspace so the owner can check it is theirs, keeps one operator at a
  time, and `--revoke` takes it away. The flag counts only while the
  account's address is still `OPERATOR_EMAIL`.
- **One step after upgrading:** the upgrade (schema version 16) gives nobody
  the flag, not even an account that already has the operator's address,
  because the database can't tell who made it. Run
  `flask --app wsgi make-operator <the OPERATOR_EMAIL address>` once
  (docs/OPERATIONS.md, sections 5 and 7). Until then the usage counts and
  the weekly report's switch are hidden, and the weekly report goes out.
- Emails to `OPERATOR_EMAIL` (problems, the weekly report) go to that inbox
  as before: they need no account.
- Autopilot's "Bug:" emails carried the error's message and traceback as
  they were. They are now scrubbed like the error reports to `ERRORS_EMAIL`:
  email addresses, IP addresses, tokens, secrets and reset or invite links
  are replaced, and file paths are relative.

## 1.1.1 (3 November 2026)

Two fixes from a review of the last day's changes.

- The demo workspace keeps its backups in a folder of its own beside the
  demo file. Seeded next to the live database, as for production
  (`--force /data/omniarmor-demo.db`), its backup went into the live backup
  folder, where the live daily job took it for that day's backup and made
  none of its own, and the newest copy to restore was the demo.
- The built-in timer runs only in the server (gunicorn or `flask run`), never
  in a one-off command such as `flask --app wsgi backup`, `autopilot` or
  `seed-demo`. Those started it too, against the live database, and ended
  with its sweeps half done: a time-limit alert claimed and never sent, or a
  digest half sent and sent again later.
- A test of the workspace's dates used a join code that expired at a fixed
  moment (3 November 2026, 02:30 UTC) and failed from then on; it uses a
  code that is still valid.

## 1.1.0 (3 November 2026)

For selling it and running it: a demo workspace, error reports to one inbox,
privacy-friendly usage counts, and Settings that answer the basics.

- A demo workspace in one command: `flask --app wsgi seed-demo`. A made-up
  community pharmacy tracking Pharmacies and Employers & HR, with checks
  done, coming due and overdue, weeks of audit trail, two Academy learners
  partway through (one with a certificate) and a running Autopilot. It
  prints the sign-in details, and it refuses any database that holds an
  account, a workspace or a learner, and in production the app's own
  database altogether: `--force` names a new file instead.
- Error reports to one inbox: set `ERRORS_EMAIL` and each server error
  sends a short report (time, version, method, path without its query,
  error and a stack trace with relative paths) with no personal data, at
  most once an hour per error and 20 a day. It goes through the outbox, so
  Autopilot retries it when mail is down. Autopilot's own bug emails are
  unchanged.
- Usage counts: one total a day for checks updated, bulk updates, lessons
  started and passed, certificates, Help page views and sign-ups, with no
  cookie, no ids and no outside service. The operator sees the last 30 days
  in Settings, and MTRX Horizyn's console in `/api/stats` (schema version
  15). The Privacy page says so.
- Settings shows the Academy plan to everyone on the team, not only the
  owner, says the compliance tracker is free, and under About says where to
  get help: the Help page, and `SUPPORT_EMAIL` when it is set.

## 1.0.1 (3 November 2026)

Reliability under load. Measured in `docs/LOAD-TEST.md`.

- A load test (`tools/load_test.py`) of 500 workspaces using the app at once,
  against gunicorn as the Docker image runs it, and timings of the scheduled
  sweeps at 100, 500 and 2,000 workspaces. No errors, no lost changes and no
  locked database; one server process slows down past about 100 requests a
  second.
- No sweep runs twice at once. A daily run that took over an hour, or an
  Autopilot pass that ran past its 10 minutes, could be started again by a
  second server process beside it and send the same emails twice. Each sweep
  now holds a lock in the database while it runs (schema version 14).
- The time-limit alerts have a thread of their own, so a long daily run never
  holds up a 15-minute clock's alert.
- The daily backup is taken after the day's reminders. Restoring the morning's
  backup used to send everyone that day's digest again.
- A 10-minute restore checklist in docs/OPERATIONS.md, rehearsed end to end
  and by a test.
- The handbook is current: bulk entry, the Help page, the progress report,
  reminder choices, the plan page, `SUPPORT_EMAIL` and every web address.

## 1.0.0 (3 November 2026)

The first release for launch. It gathers the work of the last few days.

### Teams, families and answers

- Update several checks at once: tick Select on an industry page's checks,
  then mark them done today, answer Yes or No, or set one date. Each check
  gets the same checks and its own audit row as a single update, and if one
  can't take the change, nothing is saved.
- A kid's first lesson is shorter: the track is picked on the add form and
  Start the first lesson opens it, 13 steps from opening the Academy to the
  first results instead of 15. A kid joining on their own device with
  nothing played yet lands on the first lesson too.
- A progress report for the family's grown-ups: lessons played, best quiz
  scores, tries, stars and certificates on every track. A kid's device and
  other workspaces can't open it.
- Certificates print on one landscape page (A4 or US Letter) with nothing of
  the app around them.
- The quizzes can't be guessed from their shape: the right answer is no
  longer usually the longest option in the first worlds, true-or-false
  questions are true about half the time, and a test checks every track.
- The Academy plan page explains the compliance tracker, the free Academy
  and the Academy plan side by side, every number read from the code.
- A Help page (`/help`) with 15 questions, from the free trial and prices
  to reminder emails, the Autopilot, the Academy and your data. Every
  number on it comes from the code; an optional `SUPPORT_EMAIL` adds an
  address to write to. It is in the sitemap and linked from every footer,
  the landing page and Settings.

### Launch polish

- One version number, shown in Settings under About and in `/healthz`, and
  this changelog.
- Friendly "page not found" and "something went wrong" pages in the same look
  as the rest of the site, with a way back home. A server error never shows
  what went wrong inside; it is recorded for Autopilot instead, and if even
  the error page fails, a plain one takes its place.
- Icons for every browser and phone (a real `favicon.ico`, an Apple touch
  icon, and 192 and 512 icons in the app manifest), and share previews on the
  public pages: title, description and a picture when a link is shared.
- The sitemap lists every public page, sign up and sign in included.
  robots.txt keeps search engines out of the app, the Academy, Settings,
  password reset and invite links and the kids' join page, and every page
  that isn't public says `noindex`.
- Each person chooses their own reminder emails in Settings: the daily
  digest, the time-limit alerts, both or neither (people who had reminders
  off keep both off). The account that gets Autopilot's emails can also turn
  off the weekly Autopilot report. A clock already alerted about still
  reaches, in the digest, someone who turned the alerts off.
- Every email has one look: a 600-pixel column in the site's colors, beside
  a plain-text part with the same words, ending with "OmniArmor is a product
  of MTRX Horizyn." Reminders link to the page where you choose which
  reminder emails you get, and the password reset email has a clear button.
- An end-to-end test of the Academy plan against a fake Stripe server: free
  trial, trial over, paid, a failed payment, cancelled and paid again, with
  what the family sees checked at every step.

### Deadlines and clocks

- Business-day and working-day checks count business days from a date, and
  are overdue the day after the due date.
- "Hours since" and "minutes since" checks count from a date and time, both
  in the same way, and their emails go out when they reach the warning point
  and again when they are overdue.
- Checks that count months or years since a date, the 7-day ready-to-eat food
  limit (prep day is day 1), the FDA 5-day report, the waste accumulation
  clock and the PRN order clock all count from a date.
- A check saved as a number can switch to a date, and a typed number is kept
  on a check that already has a date.
- Every check's question is written in plain words, and every check is
  tested against the handbook, including its date edges.

### Accounts, teams and sign-in

- The first ten minutes: the price is up front, the top five checks for your
  industry come first, and there is a list for the first day.
- People invited with an email that already has an account are told what to
  do.
- The record keeps the name of whoever made a change, even after they leave
  the team.
- A password reset link that has expired is never sent again.
- Very large page numbers and member numbers get a page, not an error.

### Future Owner Academy

- The Academy plan turns on as soon as a family pays, shows as cancelled when
  it is cancelled, and keeps the way to past invoices after it ends.
- A checkout never brings an ended plan back, and a late checkout never hides
  a failed payment.
- Every question has one right answer and its own practice card, each
  practice answer is graded against its own question, money questions have no
  negative or impossible answers, and rule quizzes never mark a right industry
  as wrong.

### Running the service

- Autopilot checks backups, streams exports, stays quiet about problems that
  come and go, sends the Monday report once, and does not call a daily finding
  fixed ten minutes later.
- The audit trail has an index for its whole sort order (schema version 12).
- Logs hold no secrets and no full email addresses; Stripe checkout ids are
  hidden too, even when percent-encoded. Dates show in the workspace's time
  zone.
- OmniArmor runs on its own subdomain of MTRX Horizyn's domain and shares no
  cookies with the other apps there.
- User counts (numbers only) for the company's console.

### Security and upkeep

- Fixes from a security review, an upgrade of Flask past a published
  security hole, and quiz answers and one-time links kept where they belong.
- Every package is pinned and audited in CI; secrets and junk files are
  ignored by git. A newer push cancels the CI run it replaces, and every CI
  job has a time limit.
- The container starts on a host disk owned by root.

### Pages and documents

- Terms and Privacy pages in plain words that match what the code does,
  including logs, alerts, backups and clocks.
- The company is spelled MTRX Horizyn everywhere.
- The handbook and README carry the current test counts and the hour clocks.

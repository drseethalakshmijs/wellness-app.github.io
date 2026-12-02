# Wellness — personal health PWA

Warm earthy design. Diet chart generator · diet tracker · preferences · water tracker (in glasses) · medication tracker with reminder settings · exercise suggestions with guided timers · weekly plan · Mind (habits like meditation and me-time, mood tracker, journal, all with reminder times) · Insights dashboard · health-condition-aware diet and exercise guidance · AI dietician and fitness coach.
Plain HTML/CSS/JS — no build step, no server, no account. All data lives in your browser (localStorage).

## Run it
**Windows:** double-click `start.bat` (needs Python), or run `python -m http.server 8080` in this folder, then open http://localhost:8080.

**Use on your phone (recommended for reminders):** upload this folder to any free static host (GitHub Pages, Netlify Drop, Cloudflare Pages). Open the URL in Chrome on Android → menu → *Install app*. (iPhone: Safari → Share → *Add to Home Screen*; notifications need iOS 16.4+ and the installed app.)
Service workers/notifications require `https://` or `localhost`.

## First-time setup
1. **Me** tab → fill in profile (sex, age, height, weight, goal, activity) → targets are calculated (Mifflin-St Jeor).
2. **Diet → Preferences** → eating pattern, cuisines, allergies, dislikes → **Diet chart → Generate**.
3. **Me → AI settings** → paste your Anthropic API key (console.anthropic.com). Use a key with a spend limit.
4. Enable reminders (Water / Meds / Move) and allow notifications when asked.

## Reminders — important
Browsers can only fire notifications while the app is open or alive in the background. Android keeps an installed PWA alive reasonably well; iOS and battery savers may not. For critical alerts (medication) also tap **Export to calendar (.ics)** and open the file on your phone — calendar alarms are reliable.

## Privacy
Nothing is sent anywhere except AI chat: your messages plus a summary of your profile, targets, today's food and recent workouts go from your browser straight to Anthropic's API. Medication names are shared only if you tick the option. Use **Me → Export backup** to back up data (clearing browser data erases it).

## Files
`index.html` shell · `app.js` UI + reminders + timers + coach · `logic.js` targets/plan generator/ICS · `foods.js` food database (~60 items, editable) · `exercises.js` exercise guide and timed routines (editable) · `conditions.js` rules for health conditions (editable) · `sw.js` offline cache · `manifest.webmanifest` + `icons/` install info.

## Notes & limits
- Food values are approximate typical home portions; edit `foods.js` to add dishes.
- Not medical advice. Check diet plans with a doctor/dietitian if you have a medical condition, are pregnant, or take medication.

## Health conditions
Diet → Preferences lets you tick conditions (diabetes, hypertension, cholesterol, thyroid, PCOS, kidney, gout and more). The diet chart then skips unsuitable foods, favours helpful ones and adds fixed-portion items such as Brazil nuts for thyroid conditions. The exercise guide marks "Good fit" and "Check first" and shows precautions. This is general guidance only. Review it with your doctor or dietitian.

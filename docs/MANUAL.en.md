# Operating Manual — Routine Time Tracker

🇧🇷 [Português](./MANUAL.md) | 🇺🇸 **English**

This manual explains how to use every feature of the **Routine Time Tracker** (*Controle de Tempo da Rotina*) in your day-to-day.

---

## 1. Installing as an App (PWA)

You can use the app straight from the browser or install it on your phone's home screen as a native-like app:

- **Android (Chrome / Edge):** open the app link and tap the **Install app** prompt (or the `⋮` menu → **Add to Home screen**).
- **iPhone / iPad (Safari):** open the link in **Safari**, tap the **Share** button and choose **Add to Home Screen**.

> **Privacy:** all your data is stored only locally in your browser (`localStorage`) — nothing is sent to external servers.

---

## 2. Header, Language and Theme

At the top of the screen you will find:
- **Current clock (24H):** used to automatically identify which block of your routine is scheduled for the current time.
- **Language button (`EN` / `PT`):** switches the whole interface between **Portuguese (default)** and **English**. Your choice is remembered, and the footer **Manual** link points to the manual in the selected language. Your data is not changed by the language.
- **Theme button (Moon / Sun):** instantly toggles between **light** and **dark** mode.
- **Navigation tabs:** **Today**, **Routine** and **History**.

---

## 3. "Today" Tab (Daily Use)

### Date navigation
- Use the `<` and `>` arrows to browse previous or following days.
- When viewing another date, click **Back to Today** to return to the current day.

### Timer card
1. **Automatically detected block:** the top of the card shows the block scheduled for the current time (e.g. *Work — Block 1 (06:30 – 09:00)*).
2. **Switching blocks before starting:** to start earlier or later than planned, use the **`← Previous block`** and **`Next block →`** links below the main button. These links disappear as soon as the timer starts.
3. **Start:** click the main button (**Start \<Block Name\>**). The button and status colors follow the block category:
   - **Work** (indigo/green): counts toward the **Daily Work Goal**.
   - **Personal** (blue): timed and logged on the timeline, but not added to the work goal.
   - **Break** (amber): timed and logged on the timeline, but not added to the work goal.
4. **Pause (Interruption):** while a block is running, click **Pause (Interruption)**.
   - The segment performed so far is saved automatically.
   - You can enter the reason for the interruption by typing it or tapping a quick chip (*Teams / WhatsApp*, *Meeting*, *Personal matter*, *Coffee / Water*, *Unexpected issue*).
   - Click **Resume Work** to go back to focus, or **Stop without resuming** to end the pause without resuming.
5. **Stop:** ends the current block, saves the segment on the day's timeline and re-syncs the next block with the clock.

### Daily Summary
Shows in real time:
- **Goal progress:** percentage completed and how much is left (or how far over) your daily work goal.
- **Total Worked:** sum of every *Work* block of the day.
- **Longest Focus:** duration of your longest continuous work block.
- **Interruptions:** number of recorded pauses and total paused time.

### Segments & Interruptions (Timeline)
- Lists every block and interruption of the day in chronological order.
- **Add manually:** click **+ Add segment** to record a segment or interruption you forgot to time (times in **24H** format, e.g. `08:30`).
- **Edit or delete:** use the pencil (edit) or trash (delete) icons on each item.

---

## 4. "Routine" Tab (Planning)

### Daily Work Goal
- Enter your daily goal in **24H** format (default: `08:00`).
- Below the title the app shows the **planned total** of all *Work* blocks configured in the routine.

### Planned Blocks
- **Edit a block:** change the start time, end time (`HH:MM`), category (*Work*, *Personal* or *Break*) or the block name directly. Changes are saved automatically.
- **+ New block:** adds a new block to the list.
- **Remove block (`×`):** deletes the selected block.
- **Restore default:** resets the goal to **8h** and reloads the default routine blocks.

### Block start alerts
At the top of **Planned Blocks** there is a **switch** to turn alerts on (and a **`?`** button that opens an explanation):
- **On:** at the exact minute each planned block starts, your phone **vibrates** and shows a **notification** with the block name, and the **screen stays awake** while the app is open.
- The first time you turn it on, the browser asks for **notification permission** — tap *Allow*. Use **Test now** (inside the `?`) to check it works.
- **Limitations:** there is no server, so alerts only work while the app is open (preferably installed on your home screen). *Do Not Disturb* mode or system vibration turned off silences the alert; iPhone/iPad do not vibrate from the browser; keeping the screen on increases battery use.

---

## 5. "History" Tab and Backup

### Recorded Days
- Shows a summary of every day with records (total worked, goal reached and interruptions).
- Click any day in the list to open it in the **Today** tab and view or edit its segments.

### Local Backup (JSON)
Because data lives in the browser, it is recommended to back it up periodically (or use a backup to move your data between phone and computer):
- **Export Backup (JSON):** downloads a `.json` file with your goal, routine and the full history.
- **Import Backup (JSON):** restores the data from a previously exported `.json` file.

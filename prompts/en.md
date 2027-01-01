# Prompts for AI assistants

Change only the parts in [brackets]. These work with ChatGPT, Claude, Grok, Gemini and most other assistants.

## 1. Chat assistants: make the game, then upload it yourself

```text
Make a web game for children in Korea. I will upload it at www.acegames.kr/submit.

[Game idea] e.g. catch only the falling words that are spelled correctly
[Age group] e.g. 초등 저학년 (7-9세)

[Minimum] These games are the minimum. A game below their level cannot pass the review.
 - 2D: www.acegames.kr/games/thunder-squad (12+)
 - 2.5D: www.acegames.kr/games/tiny-blade-dungeon (9+)
 - 3D: www.acegames.kr/games/blitz-squad (7+)
 Learn the level from them, but do not copy pictures, names or rules, and do not put these addresses into the game.

Rules
1. One file, index.html, with all HTML, CSS and JS inside, written directly, without a game engine (Unity, Godot) or a library. Draw graphics with CSS, canvas or emoji.
2. All text on screen in natural Korean. Text 12px or larger, buttons 40px or larger, and a sound on/off button.
3. On the site the game runs in a frame of 822x620 (computer), 742x620 (tablet), 364x620 (phone) or 818x278 (phone held sideways). No clipping or scrolling at any of these four sizes. Support mouse and touch.
4. Include a start button, a score, an end screen and a replay button. No violence, ads or personal data fields. Polish the graphics (colour, light and shade, movement) so that it looks like a finished game. A game with rough or careless graphics, or one that is over after a few tries, cannot pass the review.
   Amount and growth: At least 5 minutes until the first clear, or endless play that really becomes harder and changes. At least 3 stages, each with a new place, opponent or way of playing (higher numbers alone do not count); puzzle, board and card games need at least 3 clearly different levels of difficulty instead. At least one kind of growth that is saved in localStorage: upgrades, unlocking, collecting or equipment.
5. Do not use external URLs, external fonts or libraries, fetch, XMLHttpRequest, WebSocket, eval, new Function, import(), document.write, window.open, window.top or any page navigation. These are rejected automatically. Also remove share-image addresses such as og:image.
6. The site reads the code as text. So do not write the forbidden words of rule 5 in comments or in texts on the screen either, and do not name a variable location or a function fetch.
7. When a round starts: window.parent.postMessage({ type: "ace-start" }, "*");
   When the score changes: window.parent.postMessage({ type: "ace-score", score: SCORE, final: false }, "*");
   Once when the round ends: window.parent.postMessage({ type: "ace-score", score: SCORE, final: true }, "*");
8. On the site alert(), confirm() and prompt() open no window. Build questions and messages into the game itself. What the game puts into localStorage stays in that browser (up to 200,000 characters), so save the progress there, but let the game also start without a save.
9. Do not copy characters, art, music or names from other games.

When you finish, check that the amount and growth of rule 4 are there, check the code against rules 5 and 6 and fix any problem.
If you can create files, give me index.html. If you cannot, show its complete code without leaving anything out, and explain how to save it as index.html.
Finally, write a Korean title (2-80 characters) and a Korean description (10-1000 characters) for the form.
```

Play the game on a computer and a phone, then upload it at <https://www.acegames.kr/submit>. Before you send it, the form asks you to agree that we may use and modify the game. The copyright stays with you.

## 2. Coding agents: from idea to submission

For tools that can send HTTP requests, such as Claude Code, Codex, Cursor or Gemini CLI. A tool that only has our MCP server connected can use `get_game_spec`, `issue_submit_token` and `submit_game` instead.

```text
Read https://www.acegames.kr/llms.txt first, then make a web game for Korean children that follows it.

[Game idea]
[Age group: 유아 (4-6세) / 초등 저학년 (7-9세) / 초등 고학년 (10-12세) / 청소년 (13세+) / 전체 이용가]
[Public nickname]
[Licence: OWN (nobody else may copy or change it without permission) / CC-BY-4.0 / MIT / CC0 (with these three anyone may copy, change and even sell it, and they cannot be taken back)]

Steps
1. Build the game as one index.html without a game engine or a library, and run it at 822x620, 742x620, 364x620 and 818x278.
   A game below the level of the minimum games named in llms.txt cannot pass. At least 5 minutes until the first clear, or endless play that really becomes harder and changes. At least 3 stages, each with a new place, opponent or way of playing (higher numbers alone do not count); puzzle, board and card games need at least 3 clearly different levels of difficulty instead. At least one kind of growth that is saved in localStorage: upgrades, unlocking, collecting or equipment.
2. Open it for me and wait until I have tried it.
3. Before submitting, show me the texts of the four agreements in llms.txt word for word and ask me about each one. Do not answer for me.
   - is_original: is the game original?
   - terms_agreed: do I agree that ACE GAMES may use and modify the game as it says?
   - age_14_plus_confirmed: am I 14 or over?
   - promo_rules_agreed: do I accept the promotion rules?
   Ask me about a contact email: it is optional when I only submit the game, and required to receive the reward voucher. Fill it in only if I want that.
4. If I agree to all four, get a token from POST /api/submit/token and save it in a private file on this computer. If I already have a token, use that one. Never put it in chat or in a public repository.
5. Submit index.html, or a ZIP with index.html at the top level, once to POST /api/submit. If the file is larger than 20 MB (up to 100 MB), first send only the file as it is to POST /api/submit/file (with the token in the X-Submit-Token header, for example curl -X POST -T game.zip), then put the file_id from the answer in the place of the file in POST /api/submit. A file_id works for 2 hours. If the answer is 429 or 503, wait as many seconds as Retry-After says before you try again.
6. If it is rejected automatically, show me the reasons, fix them, and ask before you submit again. The limit is 10 submissions a day.
7. Tell me the submission ID and status, and remind me to keep the ID. pending_review means a person still has to review it. It is not public yet.
```

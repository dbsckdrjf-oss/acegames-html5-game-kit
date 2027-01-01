# ACE GAMES HTML5 Game Kit

![Make a game, send a ZIP](images/banner-en.png)

[한국어 설명](README.ko.md) · [Full spec](SPEC.md) · [Prompts for AI assistants](prompts/)

[ACE GAMES](https://www.acegames.kr) is a small, new, free site of Korean learning and play web games for children. This repository has everything you need to make a static HTML5 game and send it to us, by hand or with an AI agent.

- **Who can submit:** anyone aged 14 or over. AI-assisted games are welcome, and an AI agent may submit for a person who is 14 or over.
- **Already public elsewhere?** An original game that you made yourself may already be free to play elsewhere, and it can still get the reward: once per game, the first time it passes our review. Remove every external address (also share-image addresses such as og:image) and all network access.
- **What you send:** one ZIP (up to 100 MB; smaller games open faster on phones, below 30 MB is best) with `index.html` and all assets inside, or just one `.html` file that holds the whole game. No server code and no external URLs. Games exported from an engine such as Unity or Godot, and games that contain an external library such as Phaser, are not accepted for now. 3D games are written with WebGL. The one library we accept is three.js: use the file in [`template-3d/`](template-3d/) unchanged, as a separate file.
- **What happens next:** an automatic check runs at once. If it passes, a person reviews the game. Only approved games are published. Not every game is approved, and we do not promise a review time.
- **What it costs:** nothing. No account is needed, only a public nickname. A contact e-mail is optional when you only submit a game, and required to receive the voucher.
- **What you get:** a public game page, a creator page with your nickname, and a share link.
- **What you agree to:** The copyright stays with the submitter. The submitter agrees that the company may use this game free of charge, without a separate contract, and may modify and improve it. Use includes publishing it on the website and in apps, and using pictures and video of the game for promotion. Changes include bug fixes, speed and screen optimization, difficulty, art and sound, translation, and added features; the submitter's nickname stays on a modified game. The submitter can ask for the game to be taken down at any time. Full text: [terms of use](https://www.acegames.kr/terms) (Korean).

## Opening day and early sign-up

**Submissions open on 1 January 2027 at 10:00 Korea time.** Nothing can be sent before that. Page (Korean): <https://www.acegames.kr/submit-early>

To tell us in advance (optional), open an [early sign-up issue](../../issues/new?template=early-signup.yml). Issues are public: write no real name, school or contact.

## Reward

**What changed (1 January 2027, 20:00, Korea time):** our review asks for more. There is now a minimum game for each type, and new rules for amount, stages and growth; 3D has further points. The reward amounts are the same.

**These games are the minimum. A game below their level cannot pass.** We compare graphics, play, amount and polish side by side with them.

| Type | Minimum | Ages |
|---|---|---|
| 2D | [번개 소대 (Thunder Squad)](https://www.acegames.kr/games/thunder-squad) | 12+ |
| 2.5D | [꼬마검사 던전 (Tiny Blade Dungeon)](https://www.acegames.kr/games/tiny-blade-dungeon) | 9+ |
| 3D | [블리츠 스쿼드 (Blitz Squad)](https://www.acegames.kr/games/blitz-squad) | 7+ |

A mobile gift voucher for each game that passes our review.

| Type | What kind of game | Reward |
|---|---|---|
| 2D | A game made with flat pictures. A game in which only the background is drawn at a slant is also 2D | KRW 3,000 |
| 2.5D | A game with a sense of depth in which the character or vehicle also moves in depth. A 3D game below the 3D conditions counts as 2.5D if it reaches the minimum for 2.5D; otherwise it cannot pass | KRW 5,000 |
| 3D | A game with a real 3D scene and models that has all five: (1) the camera turns, or one moves over ground with different heights; (2) the models are detailed and have materials (models only put together from basic shapes such as boxes and cones do not count); (3) at least 5 stages; (4) at least 2 different places; (5) it is as good as Blitz Squad: detailed figures with moving arms and legs, light and shadow, places full of details, opponents or team mates, a map, effects | KRW 10,000 |

Our review decides which type a game is. The present conditions apply to games submitted from 1 January 2027, 20:00 (Korea time). Games sent before then and still under review are judged by the new minimum too, and games that had already passed were checked again. The reward amounts are unchanged. Makers whose game needs work find the reasons, the deadline and the reward kept for them under 제출 상태 조회 (submission status) on the [submit page](https://www.acegames.kr/submit). Each improved game is paid once.

- **Submit the game:** any time from 1 January 2027, 10:00 (Korea time). No sign-up is needed.
- **Settlement:** once a month, on the last day, for the games that passed our review in that month. The first one is on 31 January 2027.
- **Limit:** none, neither in total nor per person, for any type.

### For every type

- Your own original game (AI tools are allowed). It may already be free to play elsewhere. The reward is paid once per game, the first time it passes our review.
- A complete game: start screen, goal, end, restart and sound switch, playable on phone and PC.
- It takes at least 5 minutes until the first clear. An endless game has to become really harder and change as one plays.
- At least 3 stages, each with a new place, opponent or way of playing. Stages with only higher numbers do not count. Puzzle, board and card games need at least 3 clearly different levels of difficulty instead.
- At least one kind of growth: upgrades, unlocking, collecting or equipment. Records or a collection are enough for puzzle and board games. Saved data is cleared when the page is closed, so growth within one sitting is fine.
- A game with rough or careless graphics, or one that is over after a few tries, cannot pass, whatever its type. You get the reasons and may improve it and submit it again.
- Your next game has to be a new game, not your earlier one with other pictures.
- It must pass our review.
- A template with small changes, a copy of another game, or the same game sent several times with small changes does not count.

<!-- ★ Delivery -->
The voucher is sent by e-mail after the settlement. To get it, fill in the contact e-mail of the submit form (optional when you only submit a game, required to receive the voucher); we use it only for the result and the voucher. If we change or end the reward, we say so first on the [page above](https://www.acegames.kr/submit-early). A sign-up issue is public: write no contact or other personal data in it.

## Quick start

1. Copy [`template/index.html`](template/index.html), a small working times-table game (for 3D: [`template-3d/`](template-3d/), only a technical sample that would not pass as it is), or give a [prompt](prompts/en.md) to your AI assistant.
2. Play it on a desktop and a phone, at the four frame sizes in [`SPEC.md`](SPEC.md#2-game--게임). The game text must be in Korean.
3. If the whole game is one `.html` file, you can send that file as it is. Otherwise zip it so that `index.html` is at the top level.
4. Send it one of three ways.

| Way | Good for | Where |
|---|---|---|
| Web form | Everyone | <https://www.acegames.kr/submit> |
| HTTP API | Scripts and coding agents | `POST https://www.acegames.kr/api/submit` |
| MCP server | MCP clients | `https://www.acegames.kr/mcp` (Streamable HTTP) |

### HTTP API

```bash
# 1. Get a token once and keep it. Your nickname is tied to the first token that uses it.
curl -X POST https://www.acegames.kr/api/submit/token \
  -H "Content-Type: application/json" -d '{"label":"my-game"}'

# 2. Send the ZIP, or one .html file
curl -X POST https://www.acegames.kr/api/submit \
  -H "X-Submit-Token: $ACE_SUBMIT_TOKEN" \
  -F "title=구구단 별잡기" \
  -F "description=초등학생을 위한 구구단 학습 게임입니다." \
  -F "target_age=초등 저학년 (7-9세)" \
  -F "author_nickname=YOUR_NICKNAME" \
  -F "license_type=OWN" \
  -F "is_original=true" -F "age_14_plus_confirmed=true" -F "promo_rules_agreed=true" \
  -F "terms_agreed=true" \
  -F "file=@game.zip"

# 3. Check the review status
curl https://www.acegames.kr/api/submit/sub_xxxxxxxxxxxx
```

The four `true` values are statements made by a person: the game is original, the submitter is 14 or over, the promotion rules are accepted, and we may use and modify the game as described above. An agent must show its user the exact texts first (`requirements.consents` in <https://www.acegames.kr/api/submit/spec>) and send `true` only after that person agreed. When an AI submits, the person using it is the submitter. [`examples/submit.py`](examples/submit.py) does this and needs only Python 3.

### MCP server

```json
{
  "mcpServers": {
    "acegames": { "type": "http", "url": "https://www.acegames.kr/mcp" }
  }
}
```

Tools: `get_game_spec` (alias `get_submission_spec`), `issue_submit_token`, `submit_game`, `get_submission_status`. Only `submit_game` needs a token, and `issue_submit_token` gives you one, so an MCP client can do everything without a separate HTTP call. An assistant that cannot make a ZIP can send the game as text in `files`. Keep the token and use it again next time. See [`examples/mcp.md`](examples/mcp.md).

Limits: 10 submissions per token per day, counted in Korean time. Games that the automatic check rejects count too, a form with a mistake does not. The whole site also has a limit per hour. After an answer 429 or 503 wait as many seconds as `Retry-After` says (in MCP: `retry_after`), then send it again.

## Safety

Submitted games run in a sandboxed frame without access to the site's storage or to the network. External URLs that the game would load, trackers, ad code inside the game, `eval` and redirects are rejected automatically. No single check catches everything, so a person reviews each game before it goes public.

## Licence

The code and documents here are under the [MIT licence](LICENSE). The copyright of your game stays with you. If you choose no licence it is `OWN`: nobody else may copy or change your game without permission. With `CC-BY-4.0` (they name you), `MIT` (they keep the copyright notice and the licence text) or `CC0` (no condition), anyone may copy, change and even sell it. These three cannot be taken back. Whichever you choose, the submission terms above apply to ACE GAMES.

Questions about the kit: open an issue. To have your game taken down, or for privacy requests, use the contact address in the [terms of use](https://www.acegames.kr/terms). Please do not post tokens or personal data in issues.

If this page and <https://www.acegames.kr/llms.txt> disagree, `llms.txt` is right.

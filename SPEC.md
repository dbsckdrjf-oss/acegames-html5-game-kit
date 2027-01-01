# Submission spec / 제출 규격

Canonical source / 기준 문서: <https://www.acegames.kr/llms.txt>, <https://www.acegames.kr/submit/spec>, <https://www.acegames.kr/api/submit/spec>

## 0. Opening and limits / 접수 시작과 한도

| Rule | 규칙 | Value |
|---|---|---|
| Submissions open | 접수 시작 | 1 January 2027, 10:00 KST / 2027년 1월 1일 오전 10시 (한국 시간) |
| Submitter | 제출자 | 14 or over / 만 14세 이상 |
| Submissions per token per day | 토큰 하나로 하루 제출 | 10 |
| Submissions per internet connection per day | 인터넷 연결 하나로 하루 제출 | 20 |
| New tokens per internet connection per day | 인터넷 연결 하나로 하루 새 토큰 | 5 |
| Whole site per hour: tokens, submissions | 사이트 전체 시간당: 토큰, 제출 | 300, 150 |

**Minimum level / 최소 기준:** These games are the minimum, and a game below their level cannot pass: 2D [번개 소대](https://www.acegames.kr/games/thunder-squad) (12+), 2.5D [꼬마검사 던전](https://www.acegames.kr/games/tiny-blade-dungeon) (9+), 3D [블리츠 스쿼드](https://www.acegames.kr/games/blitz-squad) (7+). 이 수준에 못 미치면 통과할 수 없어요. 모든 기준: [README.ko.md](README.ko.md), [README.md](README.md).

**Already public elsewhere / 이미 공개한 게임:** An original game that you made yourself may already be free to play elsewhere, and it can still get the reward: once per game, the first time it passes our review. Remove every external address (also share-image addresses such as og:image) and all network access.

직접 만든 오리지널 게임이라면 이미 다른 곳에 무료로 공개한 게임도 낼 수 있고, 보상도 받을 수 있습니다. 보상은 게임 하나에 한 번, 처음 심사를 통과할 때만 드립니다. 외부 주소(og:image 같은 공유 이미지 주소 포함)와 네트워크 통신은 모두 빼 주세요.

## 1. Package / 패키지

| Rule | 규칙 | Value |
|---|---|---|
| Format | 형식 | Static HTML5: a ZIP, or one single `.html` file / ZIP 또는 HTML 파일 하나 |
| Entry file in a ZIP | ZIP의 시작 파일 | `index.html` at the root, or inside one single top folder |
| Size of the file you send | 보내는 파일의 용량 | 100 MB or less. Below 30 MB is best: it opens faster on phones / 30MB보다 작은 것이 가장 좋습니다 |
| One HTML or code file | HTML·코드 파일 하나의 용량 | 50 MB or less |
| Unzipped size | 압축 해제 용량 | 300 MB or less |
| Code and other text, without embedded pictures and sounds | 그림과 소리를 뺀 코드와 글자 | 10 MB or less |
| Files | 파일 수 | 2,000 or fewer |
| Files and folders in the ZIP, also those we leave out | ZIP 안의 파일과 폴더(빼는 것 포함) | 8,000 or fewer |
| Folder levels | 폴더 단계 | 8 or fewer |
| Path of a file | 파일 경로 | 255 bytes or less. A Korean letter takes 3 bytes / 한글은 한 글자가 3바이트 |
| Game as text in JSON or MCP (`files`) | JSON·MCP의 `files` | 2 MB or less in total / 모두 합쳐 2MB 이하 |

Only web files are published: HTML, CSS, JavaScript, JSON, pictures, sounds, videos, fonts and 3D models. Others, such as a README or a script for your own computer, are left out, and the report names them. HTML, CSS, JavaScript, JSON, 그림, 소리, 영상, 글꼴, 3D 모델 파일만 공개합니다. README처럼 다른 파일은 빼고, 어떤 파일을 뺐는지 검사 결과에 적습니다.

## 2. Game / 게임

| Rule | 규칙 |
|---|---|
| Korean interface | 한국어 UI |
| Text 12 px or larger, touch buttons 40 px or larger | 글자 12px 이상, 터치 버튼 40px 이상 |
| Sound on/off button | 소리 켜기/끄기 버튼 |
| Everything fits into the game frame on our page: 822×620 (computer), 742×620 (tablet), 364×620 (phone), 818×278 (phone held sideways) | 우리 페이지의 게임 화면 크기에서 모두 보임: 822×620(컴퓨터), 742×620(태블릿), 364×620(휴대폰 세로), 818×278(휴대폰 가로) |
| Suitable for children: no adult or inappropriate content, no ad code inside the game | 어린이에게 적합한 내용(성인용·부적절한 내용, 게임 안의 광고 코드 금지) |

## 3. Score events / 점수 이벤트

```js
// round starts / 게임 시작
window.parent.postMessage({ type: "ace-start" }, "*");

// running score, optional / 플레이 중 점수, 보내지 않아도 됩니다
window.parent.postMessage({ type: "ace-score", score: 120, final: false }, "*");

// once when the round ends / 한 판이 끝나면 한 번
window.parent.postMessage({ type: "ace-score", score: 300, final: true }, "*");
```

Only the best score of a round is saved. Without `final: true` it is saved later. 한 판에서 가장 높은 점수만 저장됩니다. `final: true`가 없으면 저장이 늦어집니다.

### What does not work here / 여기서는 안 되는 것

A game runs in a closed frame, so some things that work on your computer are different on our site. 게임은 격리된 화면 안에서 실행되어, 내 컴퓨터에서 잘 되던 기능도 다를 수 있습니다.

- Saves: what the game puts into localStorage stays in that browser on that device, so a child can go on at the next visit. The limit is 200,000 characters for one game, counted as the JSON of its whole localStorage; above that nothing new is kept and the save before it stays. A save can disappear, so the game must also start without one, and a new version has to read old saves. sessionStorage is cleared when the game is closed. Cookies and IndexedDB are not available.
  저장: localStorage에 넣은 내용은 그 기기의 그 브라우저에 남아서, 다시 들어오면 이어서 할 수 있어요. 게임 하나에 전부 합쳐(JSON 기준) 200,000자까지이고, 넘으면 새로 저장되지 않고 그 전 저장이 남아요. 아이가 지우거나 다른 게임을 많이 하면 없어질 수 있으니, 저장이 없어도 처음부터 되게 해 주세요. 게임을 고칠 때는 예전 저장도 읽을 수 있게 해 주세요. sessionStorage는 게임을 닫으면 지워지고, 쿠키와 IndexedDB는 쓸 수 없어요.
- Dialogs: the text of alert() is shown inside the game for a moment, confirm() always answers yes, and prompt() answers with the value it suggests. Build questions and input fields into the game.
  알림 창: alert()의 글은 게임 안에 잠깐 보이고, confirm()은 늘 「확인」으로, prompt()는 미리 넣어 둔 값으로 답해요. 질문과 입력 칸은 게임 안에 직접 만들어 주세요.
- Data: fetch() and XMLHttpRequest cannot read even the files of the game itself. Put questions or words into a .js file and load it with a `<script>` tag.
  자료 읽기: fetch()와 XMLHttpRequest로는 게임 폴더 안의 파일도 읽을 수 없어요. 문제나 낱말은 .js 파일에 넣고 `<script>`로 불러와 주세요.
- Reading pixels (getImageData, toDataURL, WebGL): give an `<img>` that stands in the HTML the crossorigin attribute. Pictures made with new Image() work as they are.
  그림의 색 읽기(getImageData, toDataURL, WebGL): HTML에 쓴 `<img>`에는 crossorigin 속성을 넣어 주세요. new Image()로 만든 그림은 그대로 돼요.
- WebAssembly and a worker in a file of its own do not run. A worker made from a Blob in the code does.
  WebAssembly와 따로 둔 Worker 파일은 실행되지 않아요. Worker는 코드 안에서 Blob으로 만들면 돼요.
- A game cannot switch to full screen, open a window or start a download. The page around it has a full-screen button.
  게임이 전체 화면으로 바꾸거나, 새 창을 열거나, 파일을 내려받게 할 수는 없어요. 전체 화면 버튼은 게임 페이지에 있어요.
- Forms work, but they cannot send anything. Check the answer in the submit event.
  입력 양식(form)은 쓸 수 있지만 내용을 보낼 수는 없어요. submit 이벤트에서 답을 확인해 주세요.

## 4. Rejected automatically / 자동 반려

- External URLs: `http:`, `https:`, or `//host.tld`, in code, styles, images and links. An address that only stands in a text, such as the credits, or in a share-image tag such as og:image, is only a warning, but please remove it too
- `fetch`, `XMLHttpRequest`, `WebSocket`, `EventSource`, `sendBeacon`
- `eval`, `new Function`, `import()`, `document.write`, creating `<script>` elements, string timers
- `location.href`, `location.assign`, `location.replace`, `window.open`, meta refresh
- `window.top`, `parent.location`
- Trackers, ads, crypto mining
- Server or executable files (`.php`, `.jsp`, `.exe`, `.dll`, `.jar`, `.apk` and similar), symbolic links, paths with `..`
- Games exported from an engine such as Unity or Godot (`.wasm`, `.pck`, `.unityweb`), and games that contain an external library such as Phaser. We do not accept them for now. 3D games are written with WebGL. The one library we accept is three.js: use the file in [`template-3d/`](template-3d/) unchanged, as a separate file. Please write the game directly in HTML, CSS and JavaScript. / Unity·Godot 같은 게임 엔진에서 내보낸 게임과 Phaser 같은 외부 라이브러리를 넣은 게임은 지금은 받지 않습니다. 3D 게임은 WebGL로 만듭니다. 라이브러리는 three.js만 받습니다. [`template-3d/`](template-3d/)에 있는 파일을 고치지 말고 별도 파일로 넣어 주세요. HTML·CSS·JavaScript로 직접 만든 게임을 제출해 주세요.

### Harmless code that is also rejected / 문제없어 보여도 반려되는 코드

The check reads text, also in comments and in the words of the game, so it can stop safe code. The report names the file and the line. 자동 검사는 주석과 게임 속 글까지 읽으므로 안전한 코드도 반려될 수 있습니다. 검사 결과에 파일 이름과 줄 번호가 나옵니다.

| Avoid / 피할 것 | Use instead / 대신 쓸 것 |
|---|---|
| `// do not use fetch() here`, `"eval(1)"`: the forbidden code in a comment or a text | Other words / 다른 말로 쓰기 |
| A variable named `location` that gets a new value or has an `href` | `place`, `spot` |
| A function named `fetch` or `Function`, a method named `import` | Any other name / 다른 이름 |

These pass / 다음 코드는 통과합니다: `this["level"]`, `window[name + "x"]`, `//player.score`, `deck.fetch()`, `location.reload()`.

A Korean interface and score events are only warnings in the automatic check, but the human reviewer looks at them. 한국어 UI와 점수 이벤트가 없으면 자동 검사에서는 경고만 뜨지만, 사람이 심사할 때 확인합니다.

## 5. Fields / 제출 항목

| Field | Required | Value |
|---|---|---|
| `title` | yes | 2–80 characters, public |
| `description` | yes | 10–1000 characters, public |
| `target_age` | yes | `전체 이용가`, `유아 (4-6세)`, `초등 저학년 (7-9세)`, `초등 고학년 (10-12세)`, `청소년 (13세+)` |
| `author_nickname` | yes | 2–32 characters, public. No real name, school, age, phone number, e-mail address or other personal data. Names that look like our staff are refused |
| `license_type` | no | What everyone else may do. `OWN` (default): nobody else may copy or change the game without permission / 다른 사람은 허락 없이 복사하거나 고칠 수 없음. `CC-BY-4.0`, `MIT`, `CC0`: anyone may copy, change and even sell it / 누구나 복사하고, 고치고, 팔 수도 있음. These three cannot be taken back / 이 세 가지는 되돌릴 수 없음 |
| `is_original` | yes | `true`: you made it, alone or with AI, and hold the rights |
| `age_14_plus_confirmed` | yes | `true`: the submitter is 14 or over. When an AI submits, the person using the AI is the submitter |
| `promo_rules_agreed` | yes | `true`: no promotion in places unsuitable for children, no false claims, no bots |
| `terms_agreed` | yes | `true`: a person has read and accepted the terms below |
| `file`, `zip_base64`, `files` or `file_id` | yes, one of them | `file`: the ZIP or the `.html` file as multipart file. `zip_base64`: the same as base64 in JSON and MCP. `files`: the game as text in JSON and MCP, `[{"path": "index.html", "text": "..."}]`, with `base64` instead of `text` for pictures and sounds, 2 MB or less in total. `file` and `zip_base64` take up to 20 MB. `file_id`: for a larger game. First send only the file as the raw body to `POST /api/submit/file` with the `X-Submit-Token` header (up to 100 MB, within 10 minutes), then use the `file_id` of the answer with the same token within 2 hours |
| `contact_email` | only to receive the voucher | Optional when you only submit a game, required to receive the voucher. 게임만 제출할 때는 선택, 상품권을 받으려면 필수입니다. Used only for the result of the review and the voucher. Never public. Deleted one year after submission, or earlier on request |
| `slug` | no | Preferred address, `a-z 0-9 -` |
| `max_score`, `max_score_per_sec` | no | Defaults 100000 and 1000. Higher scores are held for review |

Before an AI sends anything, it must show the person who submits the exact texts of the four agreements and ask about `contact_email`. They are in `requirements.consents` of <https://www.acegames.kr/api/submit/spec>, in Korean and English. Send only that person's own answers. An AI must never agree for them.

AI가 대신 제출할 때는 네 가지 동의의 정확한 문구와 `contact_email`을 먼저 제출하는 본인에게 보여 주고, 본인의 답을 그대로 보내야 합니다. 문구는 <https://www.acegames.kr/api/submit/spec>의 `requirements.consents`에 한국어와 영어로 있습니다. AI가 대신 동의하면 안 됩니다.

### What `terms_agreed` means / 동의하는 내용

The copyright stays with the submitter. The submitter agrees that the company may use this game free of charge, without a separate contract, and may modify and improve it. Use includes publishing it on the website and in apps, and using pictures and video of the game for promotion. Changes include bug fixes, speed and screen optimization, difficulty, art and sound, translation, and added features; the submitter's nickname stays on a modified game. The submitter can ask for the game to be taken down at any time.

게임의 저작권은 제출자에게 있습니다. 제출자는 회사가 따로 계약을 맺지 않고 이 게임을 무료로 이용하고, 수정·개선하는 것에 동의합니다. 이용에는 웹사이트와 앱 공개, 게임 화면과 영상을 쓴 홍보가 포함됩니다. 수정에는 오류 수정, 속도와 화면 최적화, 난이도 조정, 그림과 소리 개선, 번역, 기능 추가가 포함되며, 수정한 게임에도 제출자의 닉네임을 표시합니다. 제출자는 언제든지 게시 중단을 요청할 수 있습니다.

Full text / 전체 내용: <https://www.acegames.kr/terms>

## 6. Status / 상태

| Status | Meaning | 의미 |
|---|---|---|
| `auto_rejected` | Failed the automatic check. The report lists each problem. | 자동 검사 반려, 사유 표시 |
| `pending_review` | Waiting for a person to review it | 사람 심사 대기 |
| `approved` | Public at `/games/{slug}` | 공개됨 |
| `rejected` | Not published. `review_reason` says why. | 반려, 사유 표시 |
| `withdrawn` | Was public and has been taken down. | 공개했다가 내림 |

Errors: 400 bad request, 401 token, 404 unknown submission ID, 409 nickname belongs to another token, 413 too large, 422 invalid field, 429 too many (per day for a token, per hour for the whole site), 503 busy or submissions paused. After 429 and 503 wait as many seconds as the `Retry-After` header says (in MCP: `retry_after` in the answer), then send it again.

A token that no nickname uses is deleted 90 days after it was made. 닉네임에 연결되지 않은 토큰은 만든 날부터 90일이 지나면 지웁니다.

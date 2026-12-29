# MCP examples / MCP 예제

Endpoint: `https://www.acegames.kr/mcp`
Transport: Streamable HTTP, POST only. `GET` returns 405.
Protocol versions: 2025-06-18, 2025-03-26, 2024-11-05

## Claude Code

```bash
claude mcp add --transport http acegames https://www.acegames.kr/mcp
```

## Clients with a JSON config

```json
{
  "mcpServers": {
    "acegames": { "type": "http", "url": "https://www.acegames.kr/mcp" }
  }
}
```

Some clients use a different key for remote servers. Check your client's documentation.

## Raw call

```bash
curl -X POST https://www.acegames.kr/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_game_spec","arguments":{}}}'
```

## Token

`submit_game` needs `submit_token`. Get one with the `issue_submit_token` tool:

```bash
curl -X POST https://www.acegames.kr/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"issue_submit_token","arguments":{"label":"my-agent"}}}'
```

The token is in `result.structuredContent.token`. Keep it private and use it again: your nickname belongs to the first token that uses it. `POST /api/submit/token` gives the same kind of token under the same daily limit.

## Agreement

`submit_game` needs four agreements: `is_original`, `terms_agreed`, `age_14_plus_confirmed` and `promo_rules_agreed`. Their exact texts are in `requirements.consents` of `get_game_spec`, in Korean and English. Show them to the person who submits, ask about `contact_email` too, and send that person's own answers. Do not agree for them.

## The game itself

`submit_game` takes the game in one of two ways:

- `files`: the game as text, for an assistant that cannot make a ZIP. Up to 500 files and 2 MB in total. Use `base64` instead of `text` for pictures and sounds.
- `zip_base64`: a ZIP, or one `.html` file, up to 20 MB, as base64.
- `file_id`: for a larger game, up to 100 MB. First send only the file: `curl -X POST -T game.zip -H "X-Submit-Token: <token>" https://www.acegames.kr/api/submit/file`. Then put the `file_id` of the answer here and use the same token. It is good for 2 hours.

```json
{
  "name": "submit_game",
  "arguments": {
    "submit_token": "acesub_...",
    "title": "구구단 별잡기",
    "description": "초등학생을 위한 구구단 학습 게임입니다.",
    "target_age": "초등 저학년 (7-9세)",
    "author_nickname": "YOUR_NICKNAME",
    "is_original": true,
    "terms_agreed": true,
    "age_14_plus_confirmed": true,
    "promo_rules_agreed": true,
    "files": [{ "path": "index.html", "text": "<!doctype html>..." }]
  }
}
```

If the answer holds an `error` with `status_code` 429 or 503, wait as many seconds as `retry_after` says, then send it again. You can also upload the game yourself at <https://www.acegames.kr/submit>. No token is needed there.

토큰은 `issue_submit_token` 도구로 받으세요. 비공개로 보관하고 다음에도 같은 토큰을 쓰면 됩니다. 제출하기 전에는 `get_game_spec`의 `requirements.consents`에 있는 네 가지 문구를 제출하는 본인에게 그대로 보여 주고 동의를 받아야 하며, `contact_email`도 본인에게 물어봐야 합니다. AI가 대신 동의하면 안 됩니다. ZIP을 만들 수 없는 AI는 게임을 글자 그대로 `files`에 넣어 보내면 됩니다(모두 합쳐 2MB 이하). 답에 `status_code` 429나 503이 있으면 `retry_after`에 적힌 초만큼 기다렸다가 다시 보내 주세요. <https://www.acegames.kr/submit>에서 직접 올려도 됩니다. 웹 양식에서는 토큰을 따로 받을 필요가 없습니다.

아래 글을 그대로 복사해 AI에게 보내고, 맨 아래 「내 게임」 부분만 내 생각으로 바꾸세요.
------------------------------------------------------------

브라우저에서 바로 하는 3D 게임을 하나 완성해 주세요. ACE GAMES(www.acegames.kr)에 낼 게임이고, 아래 규칙을 모두 지켜야 해요.

[파일]
1. index.html, game.js 두 파일을 처음부터 끝까지 빠짐없이 써 주세요. 줄임표나 「나머지는 같음」은 안 돼요.
2. three.min.js(three.js r124)는 내가 ACE GAMES에서 받은 파일을 같은 폴더에 넣을게요. 이 파일을 다시 쓰거나, 고치거나, 코드에 붙여 넣지 마세요.
3. index.html에서 <script src="three.min.js"></script>, <script src="game.js"></script> 순서로 불러오고, 전역 변수 THREE를 쓰세요. import 문은 쓰지 마세요.
4. r124에 있는 기능만 쓰세요. 예를 들어 CapsuleGeometry는 없어요. OrbitControls, GLTFLoader 같은 추가 파일도 쓰지 마세요.
5. 인터넷 주소(CDN, 글꼴, 그림, 소리, og:image 같은 공유 이미지)를 하나도 쓰지 마세요.

[코드에 쓰면 안 되는 것]
fetch, XMLHttpRequest, WebSocket, eval, new Function, import(), document.write, 코드로 만든 script 태그, location 이동, window.open, window.top, WebAssembly, requestPointerLock, requestFullscreen, alert, confirm, prompt. localStorage는 게임을 닫으면 지워지니 저장에 기대지 마세요.

[모양과 소리]
- 상자, 원뿔, 공을 그대로 이어 붙인 모양으로 끝내지 마세요. BufferGeometry, ExtrudeGeometry, LatheGeometry, TubeGeometry로 둥근 모서리와 굴곡이 있는 정교한 모양을 만드세요.
- 재질마다 canvas에 무늬(나뭇결, 천, 벽, 땅 등)를 그려 CanvasTexture로 입히세요. 한 가지 색으로만 칠하지 마세요.
- 카메라를 돌려 볼 수 있게 하거나, 주인공이 높낮이가 있는 지형을 다닐 수 있게 하세요. 단계나 목표는 여러 개 넣으세요.
- 주인공과 중요한 물건은 가까이에서 봐도 보기 좋게 만드세요. 화면이 거칠거나 엉성하면 심사를 통과하지 못해요.
- 소리는 AudioContext로 만들고, 첫 터치나 클릭 다음에 켜세요.
- 빛과 그림자를 넣어 입체로 보이게 해 주세요.

[꼭 있어야 하는 것]
- 한국어 시작 화면: 게임 이름, 목표, 조작 방법, 「시작하기」 버튼
- 분명한 목표, 이기는 경우와 지는 경우, 결과 화면, 「다시 하기」 버튼
- 소리 켜기/끄기 버튼
- 키보드(방향키와 WASD)와 터치(화면을 누른 채 끌기) 둘 다로 끝까지 할 수 있을 것
- 글자 12px 이상, 버튼 높이 40px 이상
- 화면 크기 364×620, 390×844, 818×278, 1280×800에서 글자와 버튼이 잘리거나 겹치지 않을 것. 창 크기가 바뀌면 카메라와 화면도 맞출 것
- 느린 휴대폰에서도 부드럽게: setPixelRatio는 2까지, 도형과 재질은 다시 쓰기, 움직임은 지난 시간(초)에 맞추기
- WebGL을 열 수 없으면 한국어로 알려 줄 것
- 어린이가 해도 되는 내용. 피, 욕설, 도박은 안 돼요.
- 다른 게임, 만화, 영화의 이름과 캐릭터를 따라 하지 말 것

[점수 알리기]
- 한 판을 시작할 때: window.parent.postMessage({ type: "ace-start" }, "*");
- 하는 동안 점수가 바뀔 때: window.parent.postMessage({ type: "ace-score", score: 점수, final: false }, "*");
- 한 판이 끝날 때 한 번만: window.parent.postMessage({ type: "ace-score", score: 점수, final: true }, "*");

[다 쓴 다음]
위 규칙을 한 줄씩 다시 확인하고, 틀린 곳을 고친 다음 두 파일을 보여 주세요.

[내 게임]
- 이름:
- 주인공과 장소:
- 무엇을 하면 이기나요:
- 무엇을 하면 지나요:
- 분위기와 색:

<h1 align="center">
  <img src="docs/assets/icon.png" alt="" width="64" valign="middle" /> TIMI
</h1>

<p align="center">
  <a href="https://github.com/sgustjd2/flowos/releases"><img src="https://img.shields.io/github/v/release/sgustjd2/flowos?style=flat&label=release&color=2B5CFF" alt="최신 릴리스" /></a>
  <a href="https://github.com/sgustjd2/flowos/releases"><img src="https://img.shields.io/github/downloads/sgustjd2/flowos/total?style=flat&label=downloads&color=2B5CFF" alt="누적 다운로드" /></a>
  <img src="https://img.shields.io/badge/macOS%20%7C%20Windows-2B5CFF?style=flat" alt="지원 운영체제: macOS, Windows" />
</p>

<h2 align="center">AI 직원 팀에게 맡기고, 마지막 확인은 내가.</h2>
<p align="center">강의에서 배운 AI 팀을 내 컴퓨터에서 만들고 실행하는 데스크톱 앱입니다.</p>

<h3 align="center">
  <a href="https://sgustjd2.github.io/flowos/"><ins>다운로드 페이지</ins></a> &nbsp;·&nbsp;
  <a href="https://github.com/sgustjd2/flowos/releases"><ins>모든 버전</ins></a>
</h3>

<p align="center">
  <img src="docs/assets/canvas.png" alt="TIMI의 에이전트 팀 화면. 트렌드 리서처의 결과를 두 AI 직원이 동시에 받아 작업한 뒤 사람 승인과 파일 저장으로 이어지고, 아래에 실시간 작업 모니터가 보입니다." width="100%" />
</p>

## 내려받기

| 내 컴퓨터 | 파일 |
|---|---|
| Mac (Apple 칩, M1 이후) | [TIMI-mac-arm64.dmg](https://github.com/sgustjd2/flowos/releases/latest/download/TIMI-mac-arm64.dmg) |
| Mac (Intel) | [TIMI-mac-x64.dmg](https://github.com/sgustjd2/flowos/releases/latest/download/TIMI-mac-x64.dmg) |
| Windows 64비트 (베타) | [TIMI-win-x64.exe](https://github.com/sgustjd2/flowos/releases/latest/download/TIMI-win-x64.exe) |

아직 정식 코드 서명이 없어 처음 실행할 때 운영체제가 경고합니다. **이 저장소에서 받은 파일인지 확인한 뒤** 진행해 주세요. 각 릴리스의 `SHA256SUMS.txt`로 파일을 확인할 수 있습니다.

- **Mac:** 앱을 `응용 프로그램`으로 옮겨 한 번 열고, `시스템 설정 → 개인정보 보호 및 보안`에서 `그래도 열기`를 누릅니다. "손상되었다"고 나오면 터미널에서 `xattr -cr /Applications/TIMI.app`을 실행합니다.
- **Windows:** SmartScreen 창에서 `추가 정보 → 실행`을 누릅니다.

## 최근 변경

<!-- RECENT:START -->
**0.1.0-beta.20**

- 기본 스킬 23개의 안내를 사용 시점, 작업 순서와 판단 기준, 양식과 예시, 주의할 점과 점검 항목까지 보강했어요. 기본 스킬을 내 양식으로 복사하면 원래 스킬 바로 아래에 보여요. AI 직원 한 명에게 장착할 수 있는 스킬은 최대 5개예요. 실행 지침은 순서대로 최대 12,000자까지 온전히 넣고, 넘으면 뒤쪽 스킬을 통째로 빼고 기록에 실제로 포함된 수를 알려 줘요. 팀을 가져올 때도 직원마다 앞의 5개만 남기고 안내해요. 목록에서 빠진 기본 스킬은 이름에 ‘이전 기본’을 표시한 내 양식으로 보존해요
- 개인정보 금고에서 사이트 로그인 정보를 등록하고 관리할 수 있어요. 등록한 사이트 주소와 일치할 때만 로그인 정보를 채우며, 보안 문자·2단계 인증·결제 화면을 만나면 자동 입력을 멈추고 사람에게 넘겨요. 팀 단계에서 등록 사이트를 고를 수 있고, 가져온 팀에 낯선 사이트가 있으면 확인할 수 있어요. 가져온 사이트는 자동 등록되거나 자동 로그인되지 않아요
- 설정에서 ‘한도에 걸리면 다른 AI로 바꾸기’를 켜고 회사별 안내에 동의하면, 글쓰기 AI의 사용 한도에 도달했을 때 설정한 순서에 따라 다른 구독 AI 앱이나 연결해 둔 내 PC·사내 모델로 해당 단계를 이어서 실행할 수 있어요. 이 기능은 기본으로 꺼져 있고, 요청마다 추가 비용이 드는 AI 서비스와 TIMI 크레딧은 자동 대체 대상이 아니에요. 잠깐의 연결 오류에는 같은 AI로 한 번 더 시도하고 다른 AI로 바꾸지 않아요. 후보가 모두 한도에 걸리면 승인함에서 다시 쓸 수 있는 시각을 확인할 수 있어요. 외부 도구를 사용하는 단계는 자동으로 AI를 바꾸지 않고 확인을 요청해요
- 팀을 실행하기 전에 필요한 AI 연결과 이미지·영상 만들기 기능을 점검해요. 루틴과 트레이에서 시작한 실행도 같은 점검을 거쳐요. 자동 선택에서는 쓸 수 있는 기능이 하나라도 있으면 진행하고, 선택한 기능의 상태를 확인할 수 없으면 이유를 알려 줘요
- 알림 설정에 따라 실행 실패나 완료를 앱 알림으로 받을 수 있어요. 루틴은 세 번 연속 실패하면 자동으로 멈추고, 성공하면 연속 실패 횟수가 초기화돼요
<!-- RECENT:END -->

전체 내용은 [CHANGELOG](CHANGELOG.md)와 [Releases](https://github.com/sgustjd2/flowos/releases)에서 볼 수 있습니다.

## 기능

- **내 티미 패밀리** — 블로그, 상세페이지, 영업 메일, 유튜브 대본, 분석 보고, 할 일 정리, 고객 문의, 스레드 팀이 처음부터 들어 있습니다. 직원과 단계 구성이 보이는 카드에서 골라 실행합니다.
- **팀 만들기** — AI 직원을 순서대로 또는 동시에 잇고, 목표를 말해 초안을 받을 수도 있습니다. 중요한 단계는 사람이 승인해야 넘어갑니다.
- **팀 연결·공유** — 한 팀이 다른 팀을 불러 결과를 이어받고, 팀을 파일로 내보내거나 가져옵니다. 가져온 팀은 따로 표시합니다.
- **루틴과 자동 업데이트** — 앱이 켜져 있는 동안 정한 시각에 실행합니다. 새 버전은 앱이 알려 주고 설치를 돕습니다.
- **내장 AI 브라우저** — 웹 자료를 모으고 바뀐 내용을 알려 줍니다. 네이버 블로그에는 서식을 살려 글을 넣고 발행은 사람이 합니다. 캡차, 본인 인증, 결제 화면에서는 멈추고 넘깁니다.
- **암호화 금고** — 비밀번호 같은 값은 암호화해 이 컴퓨터에 보관하고, AI에게는 이름표만 전달합니다. 저장한 사이트 계정은 `자동 로그인`을 눌러 채울 수 있습니다.
- **직무별 스킬과 교훈** — 마케팅·영업·고객지원·기획·디자인·프로젝트·재무 스킬 23개를 AI 직원에게 장착하고, 실행에서 배운 점은 승인하면 다음부터 반영합니다. ([agency-agents-ko](https://github.com/jnMetaCode/agency-agents-ko), MIT를 바탕으로 정리)
- **연습 모드** — AI 연결 없이 예시 결과로 흐름을 먼저 익힙니다.

## 지원하는 AI

- **구독 CLI:** Claude Code · Codex · Gemini CLI · Antigravity · Grok
- **내 컴퓨터 모델:** Ollama · LM Studio · vLLM · OpenAI 호환 서버
- **이미지·영상 엔진:** ComfyUI · SD WebUI/Forge(내 PC 무료 이미지 생성) · Nano Banana 3(Gemini API 이미지, 직접 선택) · Omni 1.2 Flash(Gemini API 영상, 직접 선택) · Codex 구독 이미지(직접 선택)
- **이미지·영상 사이트 단계:** 지원 사이트에 프롬프트를 입력합니다. 생성과 내려받기는 사람이 진행하며, 일부 사이트에서만 별도 설정 후 생성 버튼 자동 누르기를 사용할 수 있습니다.

각 서비스의 계정이나 구독이 필요할 수 있고, 일부 도구는 Node.js를 먼저 설치해야 합니다.

## 아직 안 되는 것

베타 테스트 버전입니다.

- 결제와 유료 요금제 구매, TIMI 크레딧으로 실행하기는 아직 없습니다. 베타 기간에는 TIMI 기능을 무료로 개방합니다. Starter의 활성 루틴 1개 제한과 Pro 템플릿 잠금은 적용되지 않습니다.
- 다른 컴퓨터에서 원격 실행, PDF 지식 읽기는 지원하지 않습니다.
- MCP 도구는 Claude Code를 쓰는 AI 직원에만 연결됩니다.
- `PC 앱` 도구는 Mac에서만 동작합니다.
- Windows는 빌드 서버에서 앱 실행까지만 확인했고, 설치 파일 설치와 실제 사용은 확인 중입니다.

**과금 주의:** `실제 AI`에서 이미지 엔진을 `자동 선택`하면 내 PC의 ComfyUI·SD WebUI만 시도합니다. 두 엔진을 쓸 수 없어도 유료 Gemini API나 Codex 구독 이미지로 자동 전환하지 않습니다. 기본 제공 `매일 아침 트렌드 → 스레드 발행 팀`의 이미지 단계는 무료 엔진이 없으면 건너뜁니다. 다른 팀의 자동 선택 이미지·영상 단계는 건너뛰기 설정이 있을 때만 넘어가며, 그 외에는 실행 전에 안내하고 계속 실행하면 해당 단계에서 멈춥니다. 영상 자동 선택에는 무료 엔진이 없으므로 Gemini API 영상 엔진은 직접 골라야 합니다. 기본 영상 템플릿의 `영상 디렉터`는 영상 프롬프트를 작성하는 글쓰기 AI 직원이며, 생성은 사이트 단계에서 진행합니다. 사이트 프롬프트 입력은 자동으로 할 수 있지만, 사용자가 설정에서 생성 버튼 자동 누르기를 켜고 확인 창에 동의한 경우에만 허용된 사이트에서 실행마다 최대 한 번 누릅니다. 자동 조작이 금지된 사이트에서는 누르지 않습니다.

## 문제 알리기

[Issues](https://github.com/sgustjd2/flowos/issues)에 운영체제, 앱 버전, 한 일과 나타난 메시지를 적어 주세요. 비밀번호나 키는 적지 마세요.

이 저장소는 배포 전용이며 소스 코드는 공개하지 않습니다.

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
**0.1.0-beta.22**

- 설정 > 구독 AI 앱에 ‘Claude 사용량 자동 확인’ 스위치가 추가됐어요. 업데이트한 기존 사용자를 포함해 기본값은 꺼짐이며, 꺼져 있으면 맥 키체인을 읽지 않아 키체인 확인 창이 뜨지 않아요. 스위치를 켤 때는 키체인 확인 창이 뜰 수 있다는 안내를 먼저 보여 주고, 켜 두면 한 번 읽은 정보는 만료 전까지 다시 묻지 않으며 거절하면 30분 동안 다시 묻지 않아요
- 앱을 켤 때 쓰지 않는 내 PC·사내 모델 주소를 자동으로 확인하지 않아요. 켜 두었거나 등록한 서버만 확인하고, 설정에서 ‘찾아보기’를 누르면 기본 주소를 찾아봐요. 글만 쓰는 팀은 실행 전 점검에서 이미지·영상 엔진을 확인하지 않으며, 기존에 쓰던 서버는 그대로 동작해요
- 실행 전 점검에서 ‘다시 점검’을 누르면 그 팀이 쓰는 구독 AI 앱의 로그인 상태를 새로 확인해요. 연결된 AI 수는 로그인된 구독 AI 앱과 연결된 내 PC·사내 모델만 세어, 화면과 트레이 모두 같은 숫자를 보여 줘요
- 처음 쓰는 분께는 대시보드에 ‘구독 AI 앱 연결 → 예시 팀 실행해 보기’ 안내가 나오며, 안내를 닫았거나 팀을 만들었거나 실행한 적이 있으면 보이지 않아요. 기본 팀에는 ‘예시’ 표시가 붙고, 루틴에서 ‘일이 생기면’을 고를 때 시작 단계가 수동이면 그 팀의 시작 단계를 바로 여는 버튼을 함께 보여 줘요
- 좁은 창에서 팀 화면을 열면 단계 전체가 한 화면에 맞춰지고, 편집 패널과 작업 모니터는 접힌 채 시작해 버튼으로 다시 열 수 있어요. 외부 도구·음성 만들기·이용 키처럼 낯선 용어에는 짧은 설명을 더했고, 화면의 색과 아이콘도 디자인 기준에 맞게 정리했어요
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

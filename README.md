<h1 align="center">
  <img src="docs/assets/icon.png" alt="" width="64" valign="middle" /> TIMI
</h1>

<p align="center">
  <a href="https://github.com/sgustjd2/flowos/releases"><img src="https://img.shields.io/github/v/release/sgustjd2/flowos?style=flat&label=release&color=4F46E5" alt="최신 릴리스" /></a>
  <a href="https://github.com/sgustjd2/flowos/releases"><img src="https://img.shields.io/github/downloads/sgustjd2/flowos/total?style=flat&label=downloads&color=4F46E5" alt="누적 다운로드" /></a>
  <img src="https://img.shields.io/badge/macOS%20%7C%20Windows-4F46E5?style=flat" alt="지원 운영체제: macOS, Windows" />
</p>

<h2 align="center">AI 직원 팀에게 맡기고, 마지막 확인은 내가.</h2>
<p align="center">강의에서 배운 AI 팀을 내 컴퓨터에서 만들고 실행하는 데스크톱 앱입니다.</p>

<h3 align="center">
  <a href="https://sgustjd2.github.io/flowos/"><ins>다운로드 페이지</ins></a> &nbsp;·&nbsp;
  <a href="https://github.com/sgustjd2/flowos/releases"><ins>모든 버전</ins></a>
</h3>

<p align="center">
  <img src="docs/assets/canvas.png" alt="TIMI의 에이전트 팀 화면. 시작 단계에서 AI 직원들로 이어지는 흐름과 실시간 작업 모니터가 보입니다." width="100%" />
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

## 기능

- **바로 쓰는 직무 팀** — 블로그, 상세페이지, 영업 메일, 유튜브 대본, 분석 보고, 할 일 정리, 고객 문의, 스레드 팀이 처음부터 들어 있습니다.
- **순서대로, 또는 동시에** — AI 직원을 이어 팀을 만들고, 중요한 단계는 사람이 승인해야 넘어갑니다.
- **루틴** — 앱이 켜져 있는 동안 정한 시각에 실행합니다.
- **내장 AI 브라우저** — 캡차, 본인 인증, 결제, 게시·발행 화면에서는 멈추고 사람에게 넘깁니다.
- **암호화 금고** — 비밀번호 같은 값은 암호화해 이 컴퓨터에 보관하고, AI에게는 이름표만 전달합니다.
- **직무별 스킬** — 마케팅·영업·고객지원·기획·디자인·프로젝트·재무 스킬 23개를 AI 직원에게 장착합니다. ([agency-agents-ko](https://github.com/jnMetaCode/agency-agents-ko), MIT를 바탕으로 정리)
- **연습 모드** — AI 연결 없이 예시 결과로 흐름을 먼저 익힙니다.

## 지원하는 AI

- **구독 CLI:** Claude Code · Codex · Gemini CLI · Antigravity · Grok
- **내 컴퓨터 모델:** Ollama · LM Studio · vLLM · OpenAI 호환 서버
- **이미지·영상:** ComfyUI · SD WebUI/Forge · gemini-api

각 서비스의 계정이나 구독이 필요할 수 있고, 일부 도구는 Node.js를 먼저 설치해야 합니다.

## 아직 안 되는 것

베타 테스트 버전입니다. 결제와 유료 요금제, TIMI 크레딧으로 실행하기, 다른 컴퓨터에서 원격 실행, PDF 지식 읽기는 지원하지 않습니다. Windows는 빌드 서버에서 앱 실행까지만 확인했고, 설치 파일 설치와 실제 사용은 확인 중입니다. MCP 서버는 목록 저장만 됩니다.

**과금 주의:** `실제 AI`의 이미지·영상 단계는 `gemini-api`가 설치돼 있으면 확인 없이 사용하므로 요금이 생길 수 있습니다.

## 문제 알리기

[Issues](https://github.com/sgustjd2/flowos/issues)에 운영체제, 앱 버전, 한 일과 나타난 메시지를 적어 주세요. 비밀번호나 키는 적지 마세요.

이 저장소는 배포 전용이며 소스 코드는 공개하지 않습니다. 변경 내용은 [CHANGELOG](CHANGELOG.md)를 보세요.

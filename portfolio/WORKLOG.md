# 포트폴리오 작업 및 대화 정리 (WORKLOG)

> 최종 정리일: 2026-12-01  
> 대상: **백재영 (BAEK JAEYEONG)** — Embedded & Robotics Engineer (임베디드 · 로보틱스 엔지니어) 포트폴리오  
> 저장소: `https://github.com/BaekJae19/PortFolio.git`

---

## 1. 최종 산출물 요약

하나의 HTML/CSS/JS 소스에서 **웹 포트폴리오 + 제출용 세로(A4) PDF + 발표용 가로(16:9) PDF**를 동시에 관리하는 **10장 마스터 구조(프로젝트당 2장)**로 완성했습니다.

| 산출물 | 경로 | 용도 / 규격 | 비고 |
| --- | --- | --- | --- |
| 웹 포트폴리오 | `portfolio/index.html`, `styles.css`, `app.js` | Toss 스타일 반응형 웹 | 이미지 확대 모달, 로컬 시연 영상 모달, 연락처 복사, 듀얼 PDF 출력 버튼 |
| 제출용 세로 PDF | `portfolio/portfolio_A4_portrait.pdf` | A4 세로 · 10쪽 (6.56 MB) | `?print=portrait` · 클릭 가능한 YouTube/GitHub 링크 포함 |
| 발표용 가로 PDF | `portfolio/portfolio_16x9.pdf` | 16:9 와이드 · 10쪽 (6.47 MB) | `?print=landscape` · 클릭 가능한 YouTube/GitHub 링크 포함 |
| 최적화 미디어 | `portfolio/assets/media/` (16개 파일) | 웹·PDF 공용 최적화 이미지 | 고아 이미지 0개, EXIF 회전 보정 및 용량 최적화 완료 |

### 10장 슬라이드 구성 (최신순 정렬 · 좌→우 시선 흐름)

1. **01 · Cover**: 토스 미니멀 타이포(A안) + 우측 3:4 증명사진 프레임 + 하단 3개 프로젝트 최신순 빠른 인덱스
2. **02 · Core Competencies & Technical Proof**: 단순 나열이 아닌 기술 스택별 실제 구현·검증 근거 매핑
3. **03 · Projects Overview (Dark)**: 최신순 3개 프로젝트 요약 (`01 ALL BLUE` → `02 ARRATI` → `03 Cholle Cholle`)
4. **04 · 01 ALL BLUE (Overview & CAD)**: 좌측 지표·담당 3부위(A/B/C) → 우측 실물·절개도·R11 단면도·15/20/10 기어 2×2
5. **05 · 01 ALL BLUE (Deep Troubleshooting)**: 4단계(`① 문제 상황 → ② 원인 분석 → ③ 설계 조치 → ④ 검증·남은 한계`) 3건 + AI 협업·검증 구분
6. **06 · 02 ARRATI (Architecture & Hardware · Dark)**: 통신 아키텍처 + 정량 KPI 3종 + 실물/Unity/렌더/분해도 2×2 + YouTube 시연 배지
7. **07 · 02 ARRATI (Deep Troubleshooting)**: 4단계 심화 트러블슈팅 3건 + 내부 PCB/핀 밀림 실물 사진 2종
8. **08 · 03 Cholle Cholle (Overview & ROS 2 SLAM)**: 좌측 내 역할·시스템 구성도 → 우측 실물 북카트 2종·RViz·지도 비교(노트북 vs Jetson) + YouTube 시연 배지
9. **09 · 03 Cholle Cholle (Deep Troubleshooting)**: 4단계 심화 트러블슈팅 3건 + MQTT 상태 보존 흐름 바
10. **10 · Contact & Closing**: 마무리 메시지 및 이메일·전화번호·GitHub 연락처 카드

---

## 2. 대화 흐름 및 주요 의사결정 이력

처음 기획부터 최종 검증·푸시까지 주고받은 대화와 확정 사항을 시간순으로 정리했습니다.

| 단계 | 사용자 요청 / 피드백 | 확정된 의사결정 및 실행 내역 |
| --- | --- | --- |
| **1. 기획 및 방향 설정** | SSAFY 공통(`Cholle Cholle`)·특화(`ARRATI`)·자율(`ALL BLUE`) 3개 프로젝트로 **임베디드·로보틱스** 포트폴리오 제작 요청. 디자인은 **토스(toss.im)** 스타일, HTML 웹으로 먼저 제작 후 PDF 슬라이드 및 노션 연동 예정 | 전체 폴더 매핑 고정(`ALL BLUE`=자율, `ARRATI`=특화, `Cholle Cholle`=공통). 화이트+쿨그레이+다크 포인트 섹션 혼합 톤 채택 |
| **2. 인적 정보·표지·스택 결정** | 이름(`백재영 / BAEK JAEYEONG`), 연락처, 각 프로젝트 담당 파트 공유. 표지 A안(토스 미니멀) vs B안(실물 혼합) 비교 및 HTML vs React 선택 문의 | **표지 A안 + 우측 증명사진(3:4)** 확정. 메인 슬로건 1번(*"처음의 벽을 넘어, 끝까지 움직이게 만듭니다."*) 채택. 당장 빠른 수정·인쇄 제어가 쉬운 **HTML/CSS/JS**로 먼저 구축(추후 React 전환 가능) |
| **3. 최신순 정렬 및 본문 채우기** | 프로젝트 순서를 **최신순**으로 지정. 증명사진은 추후 추가. 각 프로젝트 폴더의 정리 문서(`ALLBLUE_작업정리.md`, `포트폴리오 README.md`, `README.md`)를 기반으로 페이지 구성 요청 | `01 ALL BLUE` → `02 ARRATI` → `03 Cholle Cholle` 최신순 고정. 각 프로젝트 원본 문서·이미지·영상을 전수 분석해 상세 페이지 구현 |
| **4. 미디어 경로 정리 및 신규 사진 선별** | `ALL BLUE/영상 사진 자료` 폴더로 이동한 미디어 재연결, 추가된 사진 중 필요한 자료 선별 반영(`ARRATI` 완드 4대 실물, `Cholle Cholle` 실물 북카트 사진 등) | 4K 원본 직접 임베드 시 PDF 용량이 164.2 MB까지 팽창하는 문제를 해결하기 위해 `portfolio/assets/media/`에 EXIF 회전 보정·리사이즈 최적화 사본 구축(PDF 용량 6~7 MB대 달성) |
| **5. PDF 인쇄 깨짐 수정** | PDF 슬라이드 저장 시 다단 그리드가 1열로 무너지고 CAD 이미지와 캡션이 겹치는 스크린샷 공유하며 전면 수정 요청 | 반응형 미디어 쿼리를 `@media screen`으로 분리해 인쇄 시 그리드 붕괴 차단. 이미지 박스에 `overflow: hidden; min-height: 0;` 적용해 캡션 겹침 해결 |
| **6. 세로(A4) PDF 지원 추가** | 기존 가로 PDF 외에 제출용 **세로 PDF** 출력 요청 | `app.js`에 `?print=portrait` / `?print=landscape` 듀얼 출력 모드 및 헤더 2버튼 구현. `@page` CSS 문법 오류(`size: 13.333in 7.5in landscape;` → `size: 13.333in 7.5in;`) 수정 |
| **7. 추가 사진 반영 및 자체 검증** | 추가 사진 반영 후 전체 작업물 자체 검증 요청 | 자산·링크·ID·PDF 페이지별 전수 점검 수행 |
| **8. 정밀 팩트 검수 & 포트폴리오 7대 기준 반영** | 외부 검수 지적(ALL BLUE 검증 범위 과장 우려, PDF 내 시연 영상 링크 부재, A4 8쪽 하단 여백 부족) 및 7대 기준(스택별 구현 근거, 트러블슈팅 심화, 최신순, 내 역할, 제출용 압축, 좌→우 가독성) 반영 요청 | **11장 → 10장 압축(프로젝트당 2장)** 확정. 2쪽에 스택별 구현 근거 추가, 각 프로젝트 2번째 장을 4단계 심화 트러블슈팅으로 재설계, `ARRATI`·`Cholle Cholle` YouTube 클릭 배지 PDF 임베드, 전역 `word-break: keep-all` 적용 |
| **9. 20쪽 육안 검수 & 무결성 검증** | 개편된 10장 구조의 세로·가로 PDF 재생성 및 최종 확인 | 세로 10쪽·가로 10쪽 전수 육안 검수(잘림·겹침·어절 끊김 0건), 고아 미디어 6개 삭제 완료, PDF 내 클릭 가능 `/URI` 링크 3종 확인 |
| **10. 작업·대화 정리 및 Git 푸시** | 지금까지 작업 내용과 대화 내용을 문서로 정리해 Git 푸시 요청 | `portfolio/WORKLOG.md` 작성, 루트 `README.md` 갱신 후 `main` 브랜치 커밋 및 `origin/main` 푸시 |

---

## 3. 프로젝트별 팩트 검증 경계 (원본 문서 기준)

포트폴리오의 신뢰도를 지키기 위해 **설계 변경·CAD 검사·실측 로그·미해결 과제·팀 통합 결과**를 엄격히 분리해 기록했습니다.

### 01 · ALL BLUE (`ALL BLUE/ALLBLUE_작업정리.md` 기준)
- **담당 3부위**: 선두 돔 결합부(`R1→R12`), 후미 조향/추진부(`v1→v17`), 부력 기어박스 치형·가이드 개선(`27/36/18 → 15/20/10`)
- **검증된 항목**:
  - 선두 `P2` 배터리 인출 통로 `Ø84 → Ø114+`, `R12 ID116` 정지턱(15mm 삽입·끝면 2mm 지지), `R11` 너트 97자세·홀더 9자세 간섭 미검출, `R12` 트리 서포트 예상 12분 35초 단축
  - 후미 구멍 수축 보정(`Ø1.6→Ø2.0`, `M3 Ø3.3`), `2.5mm` 캡 시험판 A/B 선행 검증, 별도 SG90 마운트 `3,721조합` 검토, `v12` 리브 마운트 `±30°` 충돌 0, `v14` 아치형 요크 `±30°` 간섭 0(최소 간극 `0.5mm`)
  - 부력 기어 너트 기어 피치원 치두께 `1.10→2.00mm`(치끝 `0.49→1.72mm`), 벽 6줄·채움 100% 슬라이싱 설정, 단일 닫힌 솔리드·하우징 간섭 체적 `0.0001 mm³` 미만 CAD 검사 통과
- **미해결·후속 과제로 명시한 항목**:
  - Ø110 NBR P110 면 압축 필요 토크(~30 N·m) 대비 손 조임(3~5 N·m) 한계, 후미 날개 축(`Ø2×4`) 동적 방수, `R12` 실물 정량 수밀 시험
  - 요크 장착 시 드라이버 통로 간섭(사전 체결 필요), 수중 조향 실물 효과 시험
  - 부력 기어박스 최종 개선품 실물 부하 내구 시험, `33/40mm` 연결대 및 `87.8mm` 센서 공간 정합

### 02 · ARRATI (`ARRATI/포트폴리오 README.md`, `케이스 변경 이력.md` 기준)
- **담당 범위**: Blender 파라메트릭 케이스(`v2→v7_ledge`), TinyS3 완드·ESP32-S3 동글 펌웨어, Unity C# 입력 브리지, PowerShell/Python IMU 실측 녹화·보정 도구
- **검증된 수치 및 범위**:
  - 자리별 Wi-Fi 채널 분리·자리당 완드 2대 동시 10초 측정 **수신율 98~99%**
  - 찌르기→베기 오판정 **10회 시험 중 7회 → 0회** (`200 → 350 dps` 보정)
  - 프로젝트 종료 후(10월) 조기 발동 개선: 완드 USB 1·2차 로그 43건 재집계에서 **43/43 분류 일치**, 평균 **−138.744ms(중앙값 140ms)** 단축 *(완드 USB 수집 기준이며 동글·Unity 종단 측정과 구분)*
  - 무서포트 앞뒤 2피스(`160.5mm`, `81.2g`, `M3×8` 나사 4개, `1mm` 안착 포켓) 실물 완드 4대 제작
- **시연 영상 링크**: `https://www.youtube.com/watch?v=hh3zuV2DnsA&t=3s`

### 03 · Cholle Cholle (`Cholle Cholle/README.md`, `validation.md`, `troubleshooting.md` 기준)
- **담당 범위**: Ubuntu 22.04·ROS 2 Humble 주행 워크스페이스(`YDLIDAR X4 Pro`, `rf2o`, `slam_toolbox`, `Nav2`), Python `MQTT–ROS 2` 양방향 브리지, 센서 실측 및 초기 노트북 EKF
- **검증된 수치 및 기여 구분**:
  - 백엔드 7종 상태 계약(`status/nav-result`) 일치, `8/9` 실브로커 시험 토픽(`status/nav-result-emtest`)에서 연속 중복·계약 밖(`PAUSED`) 차단(**6건 입력 → 4건 전달**, 카트 미기동·FE 종단 미포함), 순수 로직 **27테스트** 통과
  - `8/10` 기동 순서 레이스 보완: `_pending_nav_status` 보류 및 타이머 `_flush_pending_nav_status()` 재발행(커밋 `9a14727`, 최신 1건 메모리 보관 구조로 영속 큐와 구분)
  - 개인 기여(실측 TF `x=0.30m, z=0.25m`·초기 `ignore_array`·바퀴 원주 `39~40cm`·개인 보존 지도 `library_map`·초기 노트북 EKF)와 팀 최종 통합 결과(`library_v3`, Jetson EKF+ZUPT 90초 정지 시험 `yaw 2.908°`) 명확히 구분
- **시연 영상 링크**: `https://youtu.be/F-Ggp8nZ9UA`

---

## 4. 기술적 트러블슈팅 (포트폴리오 제작 과정)

1. **PDF 용량 164.2 MB 팽창 → 6.5 MB대 경량화**: 4K 원본 이미지 직접 참조 대신 `portfolio/assets/media/`에 EXIF 방향 보정된 리사이즈 사본을 생성해 웹 로딩과 PDF 크기를 동시에 개선
2. **인쇄 시 2~3단 레이아웃 붕괴**: `@media (max-width: ...)`를 `@media screen and (max-width: ...)`로 한정하고 `body[data-print-mode="portrait"|"landscape"]`별 고정 그리드를 분리 정의
3. **가로 16:9 PDF가 세로 용지로 출력되던 문제**: 유효하지 않은 `@page { size: 13.333in 7.5in landscape; }`를 `@page { size: 13.333in 7.5in; margin: 0; }`로 교정
4. **한글 어절 끊김 개선**: `body`에 `word-break: keep-all; overflow-wrap: break-word;` 적용 후 20쪽 전체 재검수 완료

---

## 5. 추후 업데이트 TODO

- [x] **증명사진 반영**: `portfolio/assets/profile.jpg` (320×411) 반영 및 PDF 2종 재생성 완료 (2026-12-02)
- [ ] **ALL BLUE 시연 영상 URL 연결**: 유튜브/드라이브 링크 확보 시 4쪽 `CODE · DEMO` 배지 URL 교체 후 PDF 재생성
- [ ] **(선택) React 버전 전환 / GitHub Pages 배포**: 필요 시 현재 10장 구조를 기반으로 React 컴포넌트화 및 웹 배포 진행

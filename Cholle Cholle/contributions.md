# 개인 기여와 근거

[포트폴리오 홈](README.md) · 기준일 2026.11.25

## 근거를 구분하는 방법

- **직접 대조:** 현재 코드, 원본 팀 Git의 해당 커밋, 저장된 시험 출력, 최종 PPTX 텍스트를 이번에 읽고 대조했습니다.
- **가져온 기록:** 우분투에서 작성된 개인 작업·Claude 대화 요약을 읽었습니다. 요약이 가리키는 암호화 원문과 노트북 전용 Git 객체는 이번에 복호화하지 않았습니다.
- **본인 회고:** 우분투 정리 문서에 포함된 회고입니다. 커밋 계정만으로 현장 공동 작업자까지 확정하지 않습니다.

현재 개인 GitHub의 최초 커밋은 팀 소스 스냅샷입니다. 아래 개발 커밋 ID는 **원본 팀 Git의 ID**이며, 개인 저장소의 일반 커밋 링크로는 열리지 않습니다. [커밋 대조 문서](개발커밋_대조.md)와 [원본 복원 안내](../source-archive/README.md)를 사용합니다.

## 담당 범위

| 작업 | 본인 근거 | 현재 확인 위치 | 해석 |
|---|---|---|---|
| Ubuntu·ROS 2 환경 복구, LiDAR 0도 확인, 차체 조립·부품 수급 | `1558fbe`, `c6822c9`, `9cb5eb4`, `4e18ad4` 작업 일지 | [7/27](../embedded/docs/0727jae.md), [7/28](../embedded/docs/0728TODO.md), [7/29](../embedded/docs/0729ToDo.md) | 하드웨어·환경·협업 기여. 일지 커밋을 코드 구현량으로 계산하지 않음 |
| LiDAR SLAM/NAV 워크스페이스 | `63372b8`, 작성자 baekjae | [LiDAR 워크스페이스](../embedded/Lidar/README.md) | 실행 패키지·설정·런치를 팀 저장소에 이관 |
| 좌표·취소 인터페이스 정리 | `3afacd4`, `4fd5a44` | [ROS 2 API](../embedded/Lidar/docs/ROS2_API.md) | `/robot_pose` 통일, 취소 메시지의 requestId 반영 |
| MQTT–ROS 2 브리지 | `261f823`, 작성자 baekjae, Claude 공동 작성 표기 | [bridge_logic.py](../embedded/Lidar/src/choll_mqtt_bridge/choll_mqtt_bridge/bridge_logic.py), [mqtt_bridge.py](../embedded/Lidar/src/choll_mqtt_bridge/choll_mqtt_bridge/mqtt_bridge.py) | 명령 파싱·위치 발행·ROS/MQTT 연결. 현재 파일에는 이후 팀 수정도 포함 |
| 실측 장착값·초기 기둥 마스킹 | `c3b494b`, 작성자 baekjae, Claude 공동 작성 표기 | [lidar.launch.py](../embedded/Lidar/src/choll_slam_bringup/launch/lidar.launch.py), [x4pro.yaml](../embedded/Lidar/src/choll_slam_bringup/config/x4pro.yaml) | 당시 드라이버 각도 마스킹과 TF를 반영. 현재 비대칭 박스 필터 전체를 이 커밋의 개인 구현으로 볼 수 없음 |
| 바퀴 실측·초기 EKF | `98aa910` 직접 확인. `82d1d8b`는 가져온 노트북 기록에 있음 | [Claude 대화 정리](쫄래쫄래_Claude_대화기록.md), [개인 작업 정리](쫄래쫄래_개인작업_정리.md) | 개인 초기 융합 구성을 최종 채택된 Jetson 구현과 구분 |
| 주행 상태 상행 | `cc77930` 및 동일 기능 이관 커밋 | [상태 파서·생성기](../embedded/Lidar/src/choll_mqtt_bridge/choll_mqtt_bridge/bridge_logic.py), [테스트](../embedded/Lidar/src/choll_mqtt_bridge/test/test_bridge_logic.py) | `/cart/nav_status` → `status/nav-result`, 상태 7종·중복 처리 |
| MQTT 연결 전 상태 보류 | `9a14727`, 작성자 baekjae | [mqtt_bridge.py](../embedded/Lidar/src/choll_mqtt_bridge/choll_mqtt_bridge/mqtt_bridge.py) | `_pending_nav_status`, `_flush_pending_nav_status` 추가 |

7/30·7/31 일지는 최종 팀 main의 파일 목록에 없지만 원본 Git 이력과 Windows의 보존 브랜치 `embeded/feature/0727jae`에 남아 있습니다. 새 문서 작성을 위해 원본 브랜치를 변경하지 않았습니다.

## EKF·ZUPT 기여의 구분

| 항목 | 확인된 근거 | 포트폴리오 표현 |
|---|---|---|
| 노트북 초기 EKF `82d1d8b` | 우분투 대화 요약 8/8, 원본 백업 태그 `backup/laptop-ekf-82d1d8b` 안내 | “실측을 바탕으로 초기 레이저·휠 속도 융합 구성을 작업했다.” 이번 Windows 세션에서는 해당 Git 객체를 직접 열지 못함 |
| 최종 Jetson EKF `535b33f` | 원본 팀 Git에서 작성자 `relu`, 8/8 확인 | “팀에서 실측 슬립을 반영한 Jetson 구성을 채택했다.” |
| ZUPT 추가 `257a97c`, 실측 `9e5ee56` | 원본 팀 Git 작성자 `relu`, 8/9 시험 로그 | “팀의 정지 보정 실측에서 90초 yaw 변동 범위 2.908°를 기록했다.” |
| 본인의 정지 보정 관여 | 8/9 대화 요약에서 엔코더 기반 정지 판별을 설명, 11/25 회고에 공동 작업 가능성 | 문제 이해·동작 확인 및 위치 추정 협업으로 설명. 세부 구현을 단독 작성했다고 확정하지 않음 |

기존 [PORTFOLIO.md](../PORTFOLIO.md)와 [기술 상세](../docs/PORTFOLIO_TECHNICAL.md)의 1인칭은 팀에서 보관한 기술 서술입니다. 그 문서 전체를 백재영 개인 성과로 옮기지 않습니다. Git 작성자 역시 공동 실기 작업의 전체 참여자를 뜻하지는 않습니다.

## Claude 활용 방식

우분투에서 가져온 [대화 요약](쫄래쫄래_Claude_대화기록.md)은 7/29~8/1을 Claude Desktop, 8/2~8/14를 VS Code Claude 작업으로 구분합니다.

본인은 센서 연결·측정값·오류 화면·담당 범위를 제공하고, Claude와 토픽 계약·좌표 프레임·구현 방법·테스트를 검토했습니다. 예를 들어 바퀴 원주 39~40 cm를 공유한 뒤 융합 방식을 정했고, `/robot_pose` 발행을 직접 확인한 기록이 요약에 남아 있습니다. 일부 개발 커밋에는 Claude 공동 작성 표기도 있습니다.

원문 인용이나 정확한 요청 순서를 제출 자료에 추가할 경우 [암호화 원본](../claude-archive/README.md)을 복원해 세션 `50422fef-19fb-4682-aa17-902edc2a0be8.jsonl`의 해당 행을 확인해야 합니다. 이번 정리는 요약을 원문 재검증으로 표현하지 않았습니다.

## 발표자료와의 대조

[최종 발표자료](README.md#제출-자료)의 50장에는 백재영의 역할이 “SLAM 기능 구현 / 자율주행 기능 구현 / ROS-MQTT Bridge”로 기재돼 있습니다. 35~38장의 EKF·ZUPT 설명은 팀 아키텍처의 근거이며 개인별 구현 분담을 보여 주지는 않습니다. 발표자료에는 5명의 팀원이 기재돼 있어 현재 소개도 5인 팀 기준으로 맞췄습니다.

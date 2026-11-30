# 쫄래쫄래 포트폴리오용 지도 선별 자료

2026.11.27 기준. 최종 사용 기록과 개인 작업 근거가 있는 지도, 지도 기능을 설명하는 화면만 모았다.

## 바로 사용할 이미지

| 파일 | 설명 문구 | 사용 범위 |
|---|---|---|
| [01 최종 주행 지도](01_jetson_library_v3.png) | 팀 인계 기록에서 마지막 실주행 사용본으로 명시한 Jetson library_v3 지도 | 팀 최종 산출물. 246×212셀, 0.05 m/cell, 원점 [-6.13, -6.46, 0] |
| [02 개인 작업 지도](02_laptop_library_map.png) | 개인 작업 자료에 보존된 노트북 library_map 지도 | 개인 작업 설명용 보존본. 289×207셀, 0.05 m/cell, 원점 [-10.2, -6.46, 0] |
| [03 RViz 화면](03_rviz_map.png) | 최종 발표자료 34장에 포함된 RViz 지도 시각화 화면 | SLAM 기능 설명용. 촬영자와 단독 구현 여부는 화면만으로 확정하지 않음 |
| [04 웹 구역 지도](04_web_zone_map.png) | 프런트엔드에서 사용하는 Z1·Z2 및 도서 분류 구역 안내 지도 | 팀 웹 UI 설명용. LiDAR로 측정한 점유 격자나 실제 웹 실행 캡처가 아님 |

![선별 지도 미리보기](preview.jpg)

1·2번 PNG는 PGM 원본과 크기·픽셀값이 같다. 서로 다른 환경·원점의 지도이므로 개선 전후나 정확도 비교 그림으로 사용하지 않는다. 작은 지도는 확대할 때 원본 해상도가 낮다는 점을 고려한다.

## 최소 원본

- [Jetson 최종 지도 PGM](originals/jetson-final/library_v3.pgm)과 [YAML](originals/jetson-final/library_v3.yaml)
- [노트북 지도 PGM](originals/laptop/library_map.pgm)과 [YAML](originals/laptop/library_map.yaml)

PGM은 점유 격자, YAML은 해상도·원점 등 지도 메타데이터다. 이 묶음은 포트폴리오 이미지와 최소 원본을 보존한다. 매핑을 이어서 수행하는 데 쓰는 `.posegraph`·`.data`는 이 묶음에 추가하지 않았다. 노트북의 해당 파일은 앞서 복사한 상위 폴더 `assets/laptop-maps`에 그대로 남아 있다.

## 선별 기준과 제외 자료

- `maps/README.md`에 마지막 사용 지도로 명시된 `library_v3`를 대표 지도로 선택했다.
- 개인 작업 자료에 포함된 노트북 `library_map`은 개인 기여 설명용으로 남겼다.
- `library_map`·`library_v2`의 팀 중간 버전, `map_home` 계열 5종, 편집 백업 파일은 대표 지도와 용도가 중복되므로 추가하지 않았다. 원본 저장소에서 삭제하지 않았다.
- 외부 자막·워터마크가 있는 SLAM GIF와 초기 기획의 타 프로젝트 참고 사진은 구현 증빙에 넣지 않았다.

## 3D 설계도 확인 결과

이번에 검색한 로컬 위치와 팀 Git 이력에서는 **쫄래쫄래에 속하는 것으로 확인된 STL·STEP·3MF·Blender 설계 파일을 찾지 못했다.** 다른 프로젝트 파일을 쫄래쫄래 결과물로 넣지 않았다.

검색 범위: 현재 `jae` 프로젝트 2개, 바탕화면의 일반 CAD 파일, `개인`·`Downloads`·`Documents`, `SSAFY/commonness/쫄래쫄래`, 원본 팀 Git의 로컬 전체 참조. 원격 CAD 서비스와 암호화 백업 내부는 확인하지 않았다.

바탕화면 `특화`의 컨트롤러·완드 설계와 `자율`·`SSAFY/autonomy`의 잠수정 설계는 다른 프로젝트 자료다. `SSAFY/commonness/쫄래쫄래`의 PNG 2개는 초기 기획 문서가 연결한 외부 참고 화면으로 확인했다.

## 출처

[sources.json](sources.json)에 각 파일의 원본 절대 경로와 SHA-256을 기록했다. 복사한 파일은 원본을 유지했으며, `preview.jpg`만 탐색용 축소본이다.

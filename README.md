# PortFolio

개인 포트폴리오와 프로젝트 자료를 모은 저장소입니다.

- `portfolio/`: 포트폴리오 웹페이지(`index.html`), 제출용 세로(A4)·발표용 가로(16:9) PDF 10쪽, 작업·대화 정리([WORKLOG.md](portfolio/WORKLOG.md))
- `ALL BLUE/`: ALL BLUE 프로젝트 자료
- `ARRATI/`: 아라아띠 프로젝트 자료
- `Cholle Cholle/`: 쫄래쫄래 프로젝트 자료

## 다운로드

영상, 압축파일, 발표자료는 Git LFS로 관리합니다. Git과 Git LFS를 설치한 후 실행하세요.

```powershell
git lfs install
git clone https://github.com/BaekJae19/PortFolio.git
cd PortFolio
git lfs pull
```

## 분할 파일 복원

2GB가 넘는 원본 파일 두 개는 각각 최대 1.5GB의 `.part001`, `.part002`, … 파일로 나누어 보관합니다. 압축하거나 영상을 변환하지 않았으므로 복원하면 원본과 동일합니다.

저장소 루트에서 다음 명령을 실행하면 분할 파일을 합치고 SHA-256으로 검증합니다. 기존 원본이 있으면 검증만 수행하며 덮어쓰지 않습니다.

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\tools\Restore-LargeFiles.ps1
```

원본 경로, 크기 및 검증값은 `tools/large-files.json`에 기록되어 있습니다. 복원된 대용량 원본은 `.gitignore`로 제외되며 분할 파일은 그대로 유지됩니다. 원본을 수정한 경우 분할 파일과 검증 정보도 다시 생성해야 합니다.

GitHub의 ZIP 다운로드 대신 위의 Git LFS 명령으로 받는 것을 권장합니다. 전체 자료 다운로드에는 약 9GB의 전송량과 복원용 추가 디스크 공간이 필요합니다.

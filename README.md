# MU 필드서버 - 무료 호스팅용 번들

## 빠른 시작 (로컬)
```bash
npm i
npm run dev
```
브라우저에서 http://localhost:5173

## Vercel 배포
1) https://vercel.com 가입 → New Project
2) GitHub에 이 폴더를 푸시하고 연결
3) Framework: Vite (자동 인식), Build Command: `vite build`, Output: `dist`
4) 배포 완료 후 나온 도메인 사용

## Netlify 배포
1) https://app.netlify.com → Add new site → Import
2) Build Command: `npm run build`
3) Publish directory: `dist`
4) 배포 완료 도메인 사용

## GitHub Pages (정적 호스팅)
1) `npm run build` 실행 → `dist/` 폴더 생성
2) `dist`를 GitHub Pages로 업로드(또는 `vite-plugin-gh-pages` 사용)

### 수정 포인트
- `src/App.jsx` 상단의 `CLIENT_URL`, `OPENCHAT_LINK`, `HERO_BG` 값을 실제 링크로 교체

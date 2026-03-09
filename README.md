# Tech-Speaker

> 연구 논문을 인터랙티브 브리핑으로 변환하는 AI 기반 리서치 어시스턴트

## ✨ 주요 기능

- 📄 **논문 업로드**: arXiv URL 또는 PDF 파일 업로드
- 🧠 **AI 분석**: GPT-4 기반 논문 분해 및 요약
- 💬 **AI 어시스턴트**: 섹션별 맥락 인식 Q&A
- 📊 **인터랙티브 브리핑**: 수식 시각화 및 개념 설명
- 👤 **사용자 인증**: 로그인, 회원가입, 비밀번호 재설정
- 💳 **구독 시스템**: Free, Pro, Enterprise 플랜

## 🛠 기술 스택

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand
- **Animation**: Framer Motion
- **AI**: OpenAI GPT-4 API
- **Testing**: Vitest

## 🚀 시작하기

### 사전 요구사항

- Node.js 18+ 또는 Bun
- OpenAI API Key (선택사항 - 데모 모드 지원)

### 설치

```bash
# 의존성 설치
npm install
# 또는
bun install

# 환경 변수 설정
cp .env.example .env
# .env 파일에서 VITE_OPENAI_API_KEY 설정 (선택사항)

# 개발 서버 실행
npm run dev
# 또는
bun run dev
```

### 데모 계정

```
이메일: demo@techspeaker.ai
비밀번호: demo1234
```

## 📁 프로젝트 구조

```
src/
├── components/          # 재사용 가능한 컴포넌트
│   ├── auth/           # 인증 관련 컴포넌트
│   ├── briefing/       # 브리핑 뷰어 컴포넌트
│   ├── dashboard/      # 대시보드 컴포넌트
│   ├── landing/        # 랜딩 페이지 컴포넌트
│   ├── layout/         # 레이아웃 컴포넌트
│   └── ui/             # shadcn/ui 컴포넌트
├── pages/              # 페이지 컴포넌트
├── store/              # Zustand 상태 관리
├── services/           # API 서비스 레이어
├── types/              # TypeScript 타입 정의
├── hooks/              # 커스텀 React 훅
└── lib/                # 유틸리티 함수
```

## 📜 스크립트

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 빌드 미리보기
npm run preview

# 테스트 실행
npm run test

# 린트 검사
npm run lint
```

## 🔧 환경 변수

| 변수 | 설명 | 기본값 |
|------|------|--------|
| `VITE_API_URL` | 백엔드 API URL | `http://localhost:3001/api` |
| `VITE_OPENAI_API_KEY` | OpenAI API 키 (선택) | - |
| `VITE_APP_NAME` | 앱 이름 | `Tech-Speaker` |

## 📝 라이선스

MIT License

## 🤝 기여하기

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

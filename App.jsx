import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Menu, X, MessageCircle } from "lucide-react";

const OPENCHAT_LINK = "https://open.kakao.com/o/gHYwaqSh";
const CLIENT_URL = "https://your-cdn.example.com/mu-client.zip";
const HERO_BG = "https://placehold.co/1600x700/png?text=MU+FIELD+SERVER";

export default function App() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className=\"min-h-screen bg-slate-950 text-slate-100\">
      <header className=\"sticky top-0 z-40 border-b border-white/10 backdrop-blur supports-[backdrop-filter]:bg-slate-900/60\">
        <div className=\"mx-auto max-w-6xl px-4 h-14 flex items-center justify-between\">
          <a href=\"#home\" className=\"font-semibold tracking-tight\">MU 필드서버</a>
          <nav className=\"hidden md:flex items-center gap-6 text-sm\">
            <a className=\"hover:text-indigo-300\" href=\"#about\">소개</a>
            <a className=\"hover:text-indigo-300\" href=\"#features\">특징</a>
            <a className=\"hover:text-indigo-300\" href=\"#download\">다운로드</a>
            <a className=\"hover:text-indigo-300\" href=\"#news\">공지</a>
            <a className=\"inline-flex items-center gap-2 ring-1 ring-white/10 rounded-xl px-3 py-1.5 hover:bg-white/5\" href={OPENCHAT_LINK} target=\"_blank\" rel=\"noreferrer\">
              <MessageCircle className=\"size-4\" /> 오픈카톡
            </a>
          </nav>
          <button className=\"md:hidden p-2\" onClick={() => setNavOpen(v => !v)} aria-label=\"메뉴\">
            {navOpen ? <X className=\"size-5\" /> : <Menu className=\"size-5\" />}
          </button>
        </div>
        {navOpen && (
          <div className=\"md:hidden border-t border-white/10\">
            <div className=\"mx-auto max-w-6xl px-4 py-3 flex flex-col gap-2 text-sm\">
              <a className=\"hover:text-indigo-300\" href=\"#about\" onClick={() => setNavOpen(false)}>소개</a>
              <a className=\"hover:text-indigo-300\" href=\"#features\" onClick={() => setNavOpen(false)}>특징</a>
              <a className=\"hover:text-indigo-300\" href=\"#download\" onClick={() => setNavOpen(false)}>다운로드</a>
              <a className=\"hover:text-indigo-300\" href=\"#news\" onClick={() => setNavOpen(false)}>공지</a>
              <a className=\"inline-flex items-center gap-2 ring-1 ring-white/10 rounded-xl px-3 py-1.5 hover:bg-white/5 w-fit\" href={OPENCHAT_LINK} target=\"_blank\" rel=\"noreferrer\" onClick={() => setNavOpen(false)}>
                <MessageCircle className=\"size-4\" /> 오픈카톡
              </a>
            </div>
          </div>
        )}
      </header>

      <section id=\"home\" className=\"relative overflow-hidden\">
        <div className=\"absolute inset-0 -z-10 opacity-20\" style={{ backgroundImage: `url(${HERO_BG})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className=\"mx-auto max-w-6xl px-4 py-16 sm:py-20 lg:py-24\">
          <motion.h1 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className=\"text-3xl sm:text-5xl font-extrabold leading-tight\">
            진짜 필드의 전율, MU 필드서버
          </motion.h1>
          <p className=\"mt-3 max-w-2xl text-slate-300\">빠른 성장 · 끝없는 전투 · 과금 부담 ZERO. 온라인 6년 최장수 운영 경험으로 안정성과 재미를 모두 잡았습니다.</p>
          <div className=\"mt-6 flex flex-col sm:flex-row gap-3\">
            <a href=\"#download\" className=\"inline-flex items-center gap-2 rounded-xl bg-indigo-500/90 hover:bg-indigo-400 px-5 py-3 font-medium shadow-lg shadow-indigo-700/20 transition\">
              <Download className=\"size-5\" /> 지금 설치하기
            </a>
            <a href={OPENCHAT_LINK} target=\"_blank\" rel=\"noreferrer\" className=\"inline-flex items-center gap-2 rounded-xl ring-1 ring-white/10 hover:ring-indigo-400/40 px-5 py-3 font-medium hover:bg-white/5 transition\">
              <MessageCircle className=\"size-5\" /> 오픈카톡 참여
            </a>
          </div>
        </div>
      </section>

      <section id=\"about\" className=\"border-t border-white/10\">
        <div className=\"mx-auto max-w-6xl px-4 py-12\">
          <h2 className=\"text-2xl sm:text-3xl font-bold\">서버 소개</h2>
          <p className=\"mt-3 text-slate-300 text-sm sm:text-base\">
            필드 사냥 중심의 밸런스와 공정한 운영을 목표로 하는 커뮤니티 서버입니다. 핵/오토는 무관용 원칙으로 대응하며,
            신규/복귀 유저의 진입장벽을 낮추기 위해 경제 시스템을 최적화했습니다.
          </p>
        </div>
      </section>

      <section id=\"features\" className=\"border-t border-white/10\">
        <div className=\"mx-auto max-w-6xl px-4 py-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4\">
          {[{t:'빠른 성장',d:'사냥 루프가 빠르고 지루함이 적습니다.'},{t:'끝없는 전투',d:'보스/이벤트 상시 운영으로 파밍 동기 부여.'},{t:'공정 운영',d:'과금 부담 ZERO 지향 & 불법 프로그램 무관용.'}].map((f,i)=> (
            <motion.div key={f.t} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i*0.05 }} className=\"rounded-2xl bg-white/5 ring-1 ring-white/10 p-5\">
              <h3 className=\"font-semibold\">{f.t}</h3>
              <p className=\"text-sm text-slate-300 mt-1\">{f.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id=\"download\" className=\"border-t border-white/10\">
        <div className=\"mx-auto max-w-6xl px-4 py-12\">
          <div className=\"flex items-end justify-between mb-6\">
            <h2 className=\"text-2xl sm:text-3xl font-bold\">다운로드</h2>
            <p className=\"text-sm text-slate-400\">설치 후 최초 실행 시 자동 패치됩니다.</p>
          </div>
          <motion.a href={CLIENT_URL} className=\"group block rounded-2xl bg-white/5 ring-1 ring-white/10 p-5 hover:bg-white/[0.07] transition\" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className=\"flex items-center justify-between\">
              <div>
                <h3 className=\"font-semibold\">전체 클라이언트</h3>
                <p className=\"text-sm text-slate-300 mt-1\">신규 유저 권장 (런처 포함) · 파일 크기 예: 3.2 GB</p>
              </div>
              <Download className=\"size-6 text-indigo-300 group-hover:translate-x-0.5 transition\" />
            </div>
          </motion.a>
        </div>
      </section>

      <section id=\"news\" className=\"border-t border-white/10\">
        <div className=\"mx-auto max-w-6xl px-4 py-12\">
          <h2 className=\"text-2xl sm:text-3xl font-bold\">공지</h2>
          <ul className=\"mt-4 space-y-3 text-sm\">
            <li className=\"rounded-xl bg-white/5 ring-1 ring-white/10 p-4\">[공지] 오픈 준비 중입니다. 일정은 추후 공개됩니다.</li>
            <li className=\"rounded-xl bg-white/5 ring-1 ring-white/10 p-4\">[이벤트] 정식 오픈 기념 출석 보상 예정.</li>
          </ul>
        </div>
      </section>

      <footer className=\"border-t border-white/10\">
        <div className=\"mx-auto max-w-6xl px-4 py-10 text-sm text-slate-400 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between\">
          <p>© {new Date().getFullYear()} MU 필드서버</p>
          <div className=\"flex items-center gap-3\">
            <a className=\"hover:text-indigo-300\" href=\"#\">이용약관</a>
            <a className=\"hover:text-indigo-300\" href=\"#\">개인정보처리방침</a>
            <a className=\"hover:text-indigo-300\" href={OPENCHAT_LINK} target=\"_blank\" rel=\"noreferrer\">문의(오픈카톡)</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

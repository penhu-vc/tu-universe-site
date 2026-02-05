"use client";

import { ArrowRight, Check, Sparkles, Shield, Workflow } from "lucide-react";

function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-6xl px-6">{children}</div>;
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3 py-1 text-xs font-medium text-[#d4a853] backdrop-blur">
      {children}
    </span>
  );
}

function SectionTitle({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="max-w-2xl">
      <div className="mb-3">
        <Pill>{eyebrow}</Pill>
      </div>
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl text-white">
        {title}
      </h2>
      {desc ? (
        <p className="mt-3 text-sm leading-6 text-zinc-400 sm:text-base">
          {desc}
        </p>
      ) : null}
    </div>
  );
}

function Card({
  title,
  desc,
  icon,
}: {
  title: string;
  desc: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur transition-all hover:border-[#d4a853]/30 hover:bg-zinc-900/80">
      <div className="flex items-start gap-4">
        <div className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#d4a853]/30 bg-[#d4a853]/10 text-[#d4a853]">
          {icon ?? <Sparkles className="h-5 w-5" />}
        </div>
        <div>
          <div className="text-base font-semibold text-white">{title}</div>
          <p className="mt-2 text-sm leading-6 text-zinc-400">{desc}</p>
        </div>
      </div>
    </div>
  );
}

function Divider() {
  return <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />;
}

export default function Page() {
  return (
    <div className="min-h-screen bg-[#09090b]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/50 bg-[#09090b]/80 backdrop-blur-xl">
        <Container>
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d4a853]/30 bg-gradient-to-br from-[#d4a853]/20 to-transparent text-xl font-bold text-[#d4a853]">
                B
              </div>
              <div className="leading-tight">
                <div className="text-sm font-semibold text-white">兔宇宙娛樂有限公司</div>
                <div className="text-xs text-zinc-500">
                  New Media · Creator Incubation · Live Ops
                </div>
              </div>
            </div>
            <nav className="hidden items-center gap-6 text-sm text-zinc-400 md:flex">
              <a className="transition-colors hover:text-[#d4a853]" href="#services">
                服務架構
              </a>
              <a className="transition-colors hover:text-[#d4a853]" href="#process">
                合作流程
              </a>
              <a className="transition-colors hover:text-[#d4a853]" href="#about">
                關於我們
              </a>
              <a className="transition-colors hover:text-[#d4a853]" href="#contact">
                聯絡
              </a>
            </nav>
            <div className="flex items-center gap-2">
              <a
                href="#contact"
                className="inline-flex items-center rounded-xl bg-gradient-to-r from-[#d4a853] to-[#b8923e] px-4 py-2 text-sm font-medium text-black transition-all hover:from-[#e9c97a] hover:to-[#d4a853]"
              >
                預約策略諮詢 <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>
        </Container>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute -left-32 top-[-200px] h-[500px] w-[500px] rounded-full bg-[#d4a853]/5 blur-[120px]" />
          <div className="absolute -right-32 top-[100px] h-[400px] w-[400px] rounded-full bg-[#d4a853]/5 blur-[100px]" />
          <div className="absolute bottom-[-300px] left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[#d4a853]/3 blur-[150px]" />
        </div>

        <Container>
          <div className="py-20 sm:py-28">
            <div className="flex flex-col gap-8">
              <div className="flex flex-wrap gap-2">
                <Pill>品牌級內容製作</Pill>
                <Pill>創作者孵化</Pill>
                <Pill>直播技術與後台營運</Pill>
              </div>

              <div className="max-w-3xl">
                <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
                  <span className="text-white">新媒體內容製作與</span>
                  <br />
                  <span className="text-gradient">創作者孵化機構</span>
                </h1>
                <p className="mt-6 text-base leading-7 text-zinc-400 sm:text-lg">
                  兔宇宙以品牌策略與製作流程為核心，協助素人建立清晰定位、穩定產出與可長期累積的影響力；
                  同時提供直播技術與一站式後台回覆營運系統，讓成長變得可控、可複製、可擴張。
                </p>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#d4a853] to-[#b8923e] px-6 py-3.5 text-sm font-medium text-black transition-all hover:from-[#e9c97a] hover:to-[#d4a853]"
                  >
                    預約策略諮詢 <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                  <a
                    href="#services"
                    className="inline-flex items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900/50 px-6 py-3.5 text-sm font-medium text-white transition-all hover:border-[#d4a853]/50 hover:bg-zinc-800/50"
                  >
                    查看服務架構
                  </a>
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <Card
                  title="策略先行"
                  desc="先定義市場位置，再定義內容架構，再定義轉化路徑。"
                  icon={<Shield className="h-5 w-5" />}
                />
                <Card
                  title="製作規格"
                  desc="品質一致性，才能形成可被信任的品牌感與合作單價。"
                  icon={<Sparkles className="h-5 w-5" />}
                />
                <Card
                  title="系統化營運"
                  desc="直播與回覆不再靠運氣，用SOP把商機留下來。"
                  icon={<Workflow className="h-5 w-5" />}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Divider />

      {/* Services */}
      <section id="services" className="py-20 sm:py-24">
        <Container>
          <SectionTitle
            eyebrow="SERVICES"
            title="四大核心解決方案"
            desc="從定位到交付，從鏡頭前到鏡頭後，整合成一套可長期複製的成長系統。"
          />

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            <Card
              title="01｜創作者孵化與品牌定位"
              desc="以品牌策略視角建立創作者的市場位置：人設定位、受眾輪廓、內容系列架構、表達風格與成長路徑，讓辨識度與黏著度成為可被設計的結果。"
            />
            <Card
              title="02｜品牌級新媒體製作"
              desc="用可交付的製作規格，讓內容「看起來就值得追蹤」：企劃、腳本、拍攝、後製與上架節奏一體化，形成可累積的內容資產。"
            />
            <Card
              title="03｜直播技術與現場導播支援"
              desc="直播不是開播而已，是一場品牌體驗：設備建置、串流推流、多平台同步與備援；必要時提供導播/控場流程，確保穩定與節奏一致。"
            />
            <Card
              title="04｜一站式後台回覆與營運系統"
              desc="把回覆升級成轉單與留存：多平台訊息整合、分類/標記/分派、回覆SOP與追蹤機制，降低漏接，提高轉化效率。"
            />
          </div>

          <div className="mt-12 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 gold-glow">
            <div className="text-sm font-semibold text-[#d4a853]">交付方式</div>
            <ul className="mt-4 grid gap-3 text-sm text-zinc-300 sm:grid-cols-2">
              {[
                "內容主題架構與系列化企劃",
                "短影音腳本與拍攝節奏規格",
                "直播設備/串流設定與備援建議",
                "後台回覆SOP與商機追蹤流程",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 text-[#d4a853]" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <Divider />

      {/* Process */}
      <section id="process" className="py-20 sm:py-24">
        <Container>
          <SectionTitle
            eyebrow="PROCESS"
            title="合作流程"
            desc="每一步都有明確產出與迭代節點，避免方向漂移與成本失控。"
          />

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {[
              {
                step: "Step 1｜策略盤點",
                text: "理解你的現況、目標與限制，定義可達成的成長路徑與優先級。",
              },
              {
                step: "Step 2｜定位與內容架構",
                text: "建立人設主線、受眾輪廓、系列內容與拍攝腳本框架，形成一致的辨識度。",
              },
              {
                step: "Step 3｜製作與上線",
                text: "依照製作規格交付內容，建立穩定上架節奏與品質一致性。",
              },
              {
                step: "Step 4｜直播與後台導入",
                text: "完成直播技術建置與後台回覆流程，讓營運可被複製與分工。",
              },
              {
                step: "Step 5｜週期迭代",
                text: "以表現回饋為依據，持續校正內容方向與轉化設計，讓成長可控。",
              },
              {
                step: "Step 6｜擴張與規模化",
                text: "把單點成功轉成可擴張的系統：欄目化、團隊化、SOP化。",
              },
            ].map((x, i) => (
              <div
                key={x.step}
                className="group rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 transition-all hover:border-[#d4a853]/30"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#d4a853]/10 text-xs font-bold text-[#d4a853]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="text-sm font-semibold text-white">{x.step.split("｜")[1]}</div>
                </div>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{x.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Divider />

      {/* About */}
      <section id="about" className="py-20 sm:py-24">
        <Container>
          <SectionTitle
            eyebrow="ABOUT"
            title="關於兔宇宙"
            desc="我們專注於新媒體製作、創作者孵化與自媒體技術支援，用一套成熟的方法論把成長做成可複製的結果。"
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 lg:col-span-2">
              <div className="text-sm font-semibold text-[#d4a853]">
                我們相信
              </div>
              <p className="mt-4 text-sm leading-7 text-zinc-300">
                素人不是不行，只是缺一套「長期可複製」的內容與營運系統。從鏡頭前的內容表達，到鏡頭後的直播技術與後台回覆，
                我們把你需要的全部整合起來：定位清晰、製作品質一致、流程可分工、轉化可追蹤。
              </p>
            </div>

            <div className="rounded-2xl border border-[#d4a853]/20 bg-gradient-to-br from-[#d4a853]/10 to-transparent p-6">
              <div className="text-sm font-semibold text-[#d4a853]">
                品牌價值
              </div>
              <ul className="mt-4 space-y-3 text-sm text-zinc-300">
                {[
                  "策略先行：位置清晰才有成長",
                  "製作規格：一致性建立信任",
                  "系統化營運：回覆變成轉單能力",
                  "可複製：把偶然成功變長期結果",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 text-[#d4a853]" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <Divider />

      {/* Contact */}
      <section id="contact" className="py-20 sm:py-24">
        <Container>
          <SectionTitle
            eyebrow="CONTACT"
            title="預約策略諮詢"
            desc="留下你的平台與目標，我們會用策略視角回覆：下一階段最值得投入的關鍵路徑。"
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6">
              <div className="text-sm font-semibold text-[#d4a853]">請提供</div>
              <div className="mt-4 space-y-3 text-sm text-zinc-300">
                {[
                  "目前平台／帳號連結",
                  "目標：成長、合作、直播、變現（可複選）",
                  "目前卡點：內容、人設、直播、回覆、轉化",
                  "期望合作方式：專案／長期／技術導入",
                ].map((t) => (
                  <div key={t} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 text-[#d4a853]" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-xl border border-[#d4a853]/20 bg-[#d4a853]/5 p-4 text-sm text-zinc-300">
                Slogan：<span className="font-semibold text-[#d4a853]">把創作者做成品牌，把內容做成資產。</span>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget as HTMLFormElement;
                  const fd = new FormData(form);
                  const name = String(fd.get("name") || "");
                  const platform = String(fd.get("platform") || "");
                  const goal = String(fd.get("goal") || "");
                  const pain = String(fd.get("pain") || "");
                  const contact = String(fd.get("contact") || "");
                  const msg = String(fd.get("msg") || "");

                  const subject = encodeURIComponent("兔宇宙｜策略諮詢");
                  const body = encodeURIComponent(
                    [
                      `姓名/稱呼：${name}`,
                      `平台/帳號：${platform}`,
                      `目標：${goal}`,
                      `卡點：${pain}`,
                      `聯絡方式：${contact}`,
                      `補充：${msg}`,
                    ].join("\n")
                  );

                  window.location.href = `mailto:contact@tu-universe.com?subject=${subject}&body=${body}`;
                }}
                className="space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-medium text-zinc-400">
                      姓名/稱呼
                    </label>
                    <input
                      name="name"
                      required
                      className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-800/50 px-3 py-2.5 text-sm text-white outline-none transition-colors focus:border-[#d4a853]/50 placeholder:text-zinc-500"
                      placeholder="例如：王先生 / 小美"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-zinc-400">
                      聯絡方式
                    </label>
                    <input
                      name="contact"
                      required
                      className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-800/50 px-3 py-2.5 text-sm text-white outline-none transition-colors focus:border-[#d4a853]/50 placeholder:text-zinc-500"
                      placeholder="Email / LINE / 電話"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-zinc-400">
                    平台/帳號連結
                  </label>
                  <input
                    name="platform"
                    className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-800/50 px-3 py-2.5 text-sm text-white outline-none transition-colors focus:border-[#d4a853]/50 placeholder:text-zinc-500"
                    placeholder="IG / TikTok / YouTube 連結"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-medium text-zinc-400">
                      目標
                    </label>
                    <input
                      name="goal"
                      className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-800/50 px-3 py-2.5 text-sm text-white outline-none transition-colors focus:border-[#d4a853]/50 placeholder:text-zinc-500"
                      placeholder="成長 / 合作 / 直播 / 變現"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-zinc-400">
                      目前卡點
                    </label>
                    <input
                      name="pain"
                      className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-800/50 px-3 py-2.5 text-sm text-white outline-none transition-colors focus:border-[#d4a853]/50 placeholder:text-zinc-500"
                      placeholder="內容 / 人設 / 技術 / 回覆 / 轉化"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-zinc-400">
                    補充說明
                  </label>
                  <textarea
                    name="msg"
                    rows={4}
                    className="mt-2 w-full resize-none rounded-xl border border-zinc-700 bg-zinc-800/50 px-3 py-2.5 text-sm text-white outline-none transition-colors focus:border-[#d4a853]/50 placeholder:text-zinc-500"
                    placeholder="例如：想做直播帶貨／想把私訊回覆做成一站式／想建立系列欄目..."
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#d4a853] to-[#b8923e] px-5 py-3 text-sm font-medium text-black transition-all hover:from-[#e9c97a] hover:to-[#d4a853]"
                >
                  送出諮詢資料 <ArrowRight className="ml-2 h-4 w-4" />
                </button>

                <p className="text-xs leading-5 text-zinc-500">
                  表單會以你的預設郵件程式送出（mailto）。
                </p>
              </form>
            </div>
          </div>
        </Container>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800/50 py-10">
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="text-sm text-zinc-500">
              © {new Date().getFullYear()} 兔宇宙娛樂有限公司
            </div>
            <div className="text-sm text-zinc-500">
              <a className="transition-colors hover:text-[#d4a853]" href="#contact">
                合作洽詢
              </a>
              <span className="mx-3 text-zinc-700">|</span>
              <a className="transition-colors hover:text-[#d4a853]" href="#services">
                服務架構
              </a>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
}

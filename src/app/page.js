import Link from "next/link";
import Psy from "../../public/psy.svg";

export default function Home() {
  return (
    <div className="">
      <div>
        <div class="flex min-h-[calc(100vh-4rem)] items-center justify-center px-2 py-10 text-center xl:justify-start xl:ps-10 xl:pe-0 xl:text-start">
          <div className="flex-1/2">
            <div class="flex animate-[reveal-top-slow_0.5s] flex-col items-center gap-6 xl:flex-row">
              <div class="tooltip tooltip-accent" data-tip="copy">
                <button class="btn btn-sm cursor-copy rounded-full font-mono font-light">
                  <pre>
                    <code>npm i -D daisyui@latest</code>
                  </pre>
                </button>
              </div>

              <Link
                href="https://www.youtube.com/watch?v=bYznFmzL820"
                target="_blank"
                rel="nofollow"
                class="group text-base-content/70 hover:text-base-content flex items-center gap-2 rounded-lg pe-2 text-left text-[0.625rem] transition-all duration-300"
              >
                Image Watch <br />
                daisyUI 5.0 intro
              </Link>
            </div>

            <div class="h-4"></div>
            <h1 class="font-title text-center text-[clamp(1.5rem,3.5vw,4rem)] leading-[1.1] [word-break:auto-phrase] xl:w-[115%] xl:text-start [:root[dir=rtl]_&amp;]:leading-[1.35]">
              <div class="font-thin [&amp;:first-line]:font-black">
                توسعه Tailwind&nbsp;CSS <br />
                سریع‌تر، تمیزتر، آسان‌تر
              </div>
            </h1>
            <div class="h-4"></div>
            <p class="text-base-content/70 font-title py-4 font-light [text-wrap:balance] md:text-lg xl:text-2xl">
              daisyUI پلاگینی است برای Tailwind CSS که دوست خواهید داشت! <br />
              این پلاگین کامپوننت‌های مفیدی را ارائه می‌دهد <br />
              تا به شما کمک کند کد کمتری بنویسید و سریع‌تر بسازید.
            </p>
            <div class="h-10"></div>
            <div>
              <div class="inline-flex w-full animate-[reveal-slow_0.5s] flex-col items-stretch justify-center gap-2 px-4 md:flex-row xl:justify-start xl:px-0">
                <a
                  href="/discord/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Discord"
                  class="btn md:btn-lg group shrink-0 rounded-full [@media(min-width:768px)]:px-10"
                ></a>
                <a
                  data-sveltekit-preload-data=""
                  href="/docs/install/"
                  class="btn btn-neutral md:btn-lg group max-w-86 grow rounded-full px-12"
                >
                  چگونه استفاده کنیم؟{" "}
                </a>
              </div>
            </div>
          </div>
          <div className="flex flex-1/2 p-5">
            <Psy className="text-secondary" />
          </div>
        </div>
      </div>
    </div>
  );
}

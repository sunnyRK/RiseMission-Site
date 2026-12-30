import Image from "next/image";
import { EntityAnswer } from "@/components/site/entity-answer";
import { HeroIcon } from "@/components/site/page-icons";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { AppStoreButton } from "@/components/site/app-store-button";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { GALLERY_SHOTS, GALLERY_VIDEOS, abs } from "@/lib/media";
import { optimisedVideo } from "@/lib/perf/video-sources";
import { appId, publisherRef, staticPageMetadata, V16_OG_IMAGE } from "@/lib/seo";
import { getPage } from "@/lib/links";
import { Icon3d } from "@/components/content/icon-3d";
import { APP_NAME_FULL, CHALLENGES, LIVE_VERSION, V16_FEATURES } from "@/lib/site";

const DESCRIPTION = getPage("/gallery").description;

export const metadata = staticPageMetadata("/gallery", { ogImage: V16_OG_IMAGE.url, ogImageSize: { width: V16_OG_IMAGE.width, height: V16_OG_IMAGE.height } });

const iso = (s: number) => `PT${s}S`;

export default function GalleryPage() {
  // Order-independent: pick by shape so the media registry can add or reorder videos.
  const vertical = GALLERY_VIDEOS.find((v) => v.height > v.width);
  const landscape = GALLERY_VIDEOS.filter((v) => v !== vertical);
  const [hero, demo] = landscape;
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "ImageGallery",
            name: "Rise Mission screenshots and videos",
            description: DESCRIPTION,
            url: abs("/gallery"),
            about: { "@type": "MobileApplication", "@id": appId, name: APP_NAME_FULL },
            associatedMedia: GALLERY_SHOTS.map((s) => ({
              "@type": "ImageObject",
              contentUrl: abs(s.src),
              name: s.title,
              caption: s.caption,
              creator: publisherRef(),
              creditText: "Rise Mission",
              copyrightNotice: "© 2026 Sunny Radadiya",
              license: abs("/gallery#image-use"),
              acquireLicensePage: abs("/gallery#image-use"),
            })),
          },
          ...GALLERY_VIDEOS.map((v) => ({
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: v.title,
            description: `${v.description} ${v.transcript.join(" ")}`,
            thumbnailUrl: abs(v.poster),
            contentUrl: abs(v.src),
            uploadDate: v.uploadDate,
            duration: iso(v.durationSec),
            width: v.width,
            height: v.height,
            publisher: publisherRef(),
          })),
        ]}
      />

      <section className="sunrise-glow dawn">
        <div className="container-rm pb-10 pt-8 text-center md:pt-12">
          <Breadcrumbs path="/gallery" bare className="mb-5 [&_ol]:justify-center" />
          <HeroIcon name="3d-camera" center />
          <p className="t-eyebrow justify-center">Gallery · Recorded in version 1.6</p>
          <h1 className="t-h1 mx-auto mt-3 max-w-3xl">Rise Mission screenshots &amp; videos</h1>
          <p className="t-lead mx-auto mt-4 max-w-2xl">
            See exactly what happens when the alarm rings: the ringing screen, the {CHALLENGES.length} wake-up challenges, camera-counted
            push-ups, and the levels and streak that keep you going in version {LIVE_VERSION}.
          </p>
          <EntityAnswer className="mx-auto mt-8 max-w-2xl" />
          <ul className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2" aria-label="Featured in the gallery">
            {V16_FEATURES.slice(0, 4).map((f) => (
              <li key={f.id}>
                <Link
                  href={`/whats-new#${f.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-card py-1.5 pl-1.5 pr-3.5 text-[0.9rem] font-semibold text-ink hover:text-accent"
                >
                  <Icon3d name={f.icon3d} size={26} />
                  {f.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/whats-new" className="inline-flex min-h-[38px] items-center gap-1 px-2 text-[0.9rem] font-semibold text-accent hover:underline">
                All of {LIVE_VERSION} <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* VIDEOS */}
      <section aria-labelledby="videos" className="container-rm">
        <h2 id="videos" className="t-h2">Videos</h2>

        {hero && (
        <figure className="mt-8">
          <div className="rounded-[24px] border border-line bg-card p-1.5 shadow-soft sm:p-2">
            <video
              className="aspect-video w-full rounded-[18px] bg-paper-2"
              poster={optimisedVideo(hero.src)?.poster ?? hero.poster}
              controls
              muted
              playsInline
              preload="none"
              width={hero.width}
              height={hero.height}
              aria-label={hero.title}
            >
              {(optimisedVideo(hero.src)?.sources ?? [{ src: hero.src, type: "video/mp4" }]).map((v) => (
                <source key={v.src} src={v.src} type={v.type} />
              ))}
            </video>
          </div>
          <figcaption className="mt-4">
            <h3 className="t-h3">{hero.title}</h3>
            <p className="mt-1 text-ink-2">{hero.description}</p>
            <VideoTranscript lines={hero.transcript} />
          </figcaption>
        </figure>
        )}

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          {demo && (
          <figure>
            <div className="rounded-[24px] border border-line bg-card p-1.5 shadow-soft sm:p-2">
              <video
                className="aspect-video w-full rounded-[18px] bg-ink"
                poster={optimisedVideo(demo.src)?.poster ?? demo.poster}
                controls
                muted
                playsInline
                preload="none"
                width={demo.width}
                height={demo.height}
                aria-label={demo.title}
              >
                {(optimisedVideo(demo.src)?.sources ?? [{ src: demo.src, type: "video/mp4" }]).map((v) => (
                <source key={v.src} src={v.src} type={v.type} />
              ))}
              </video>
            </div>
            <figcaption className="mt-4">
              <h3 className="t-h3">{demo.title}</h3>
              <p className="mt-1 text-ink-2">{demo.description}</p>
              <VideoTranscript lines={demo.transcript} />
            </figcaption>
          </figure>
          )}

          {vertical && (
          <figure className="mx-auto w-full max-w-[320px]">
            <div className="rounded-[28px] border border-line bg-card p-1.5 shadow-soft">
              <video
                className="aspect-[9/16] w-full rounded-[22px] bg-paper-2"
                poster={optimisedVideo(vertical.src)?.poster ?? vertical.poster}
                controls
                muted
                playsInline
                preload="none"
                width={vertical.width}
                height={vertical.height}
                aria-label={vertical.title}
              >
                {(optimisedVideo(vertical.src)?.sources ?? [{ src: vertical.src, type: "video/mp4" }]).map((v) => (
                <source key={v.src} src={v.src} type={v.type} />
              ))}
              </video>
            </div>
            <figcaption className="mt-4">
              <h3 className="t-h3">{vertical.title}</h3>
              <p className="mt-1 text-ink-2">{vertical.description}</p>
              <a
                href={vertical.src}
                download
                className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-[0.9rem] font-semibold text-accent hover:underline"
              >
                <Download aria-hidden className="h-4 w-4" /> Download MP4
              </a>
            </figcaption>
          </figure>
          )}
        </div>
      </section>

      {/* SCREENSHOTS */}
      <section aria-labelledby="screenshots" className="container-rm mt-20 md:mt-28">
        <div className="max-w-2xl">
          <h2 id="screenshots" className="t-h2">Screenshots</h2>
          <p className="t-lead mt-3">
            The App Store screenshots from version 1.6. Tap any image to open it full size, or read{" "}
            <Link href="/whats-new" className="font-semibold text-accent hover:underline">what&apos;s new in {LIVE_VERSION}</Link>.
          </p>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {GALLERY_SHOTS.map((s, i) => (
            <li key={s.src}>
              <figure>
                <a href={s.src} target="_blank" rel="noopener" className="block transition hover:-translate-y-1">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    width={1320}
                    height={2868}
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 280px"
                    preload={i < 2}
                    className="h-auto w-full rounded-[22px] border border-line shadow-[0_24px_50px_-28px_rgb(22_20_31/0.4)]"
                  />
                </a>
                <figcaption className="mt-3">
                  <p className="font-semibold leading-snug text-ink">{s.title}</p>
                  <p className="mt-1 text-[0.88rem] leading-relaxed text-muted">{s.caption}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* IMAGE USE */}
      <section id="image-use" aria-labelledby="image-use-h" className="container-rm mt-16 scroll-mt-24">
        <div className="mx-auto max-w-3xl rounded-2xl border border-line bg-card p-6">
          <h2 id="image-use-h" className="t-h3">Using these images and videos</h2>
          <p className="mt-2 text-ink-2">
            Writers, reviewers and bloggers may use these screenshots, videos and the app icon to write about Rise Mission, with
            credit to &quot;Rise Mission&quot; and a link to risemission.app. Please don&apos;t edit them in a way that changes what
            the app does. See our <Link href="/licenses" className="font-semibold text-accent underline underline-offset-4">icon licenses and credits</Link>. For other uses, email us from the <Link href="/about" className="font-semibold text-accent underline underline-offset-4">about page</Link>.
          </p>
        </div>
      </section>

      {/* LEARN MORE */}
      <section className="container-rm mt-20">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { href: "/blog/wake-up-challenges-explained", t: "Every challenge explained", d: "Which wake-up challenge suits you, and why they work." },
            { href: "/blog/push-up-alarm-clock", t: "How the push-up alarm works", d: "On-device rep counting, setup tips and limits." },
            { href: "/alarm-app-size-comparison", t: "Alarm app size comparison", d: "How Rise Mission's size compares with 12 other alarm apps." },
          ].map((c) => (
            <Link key={c.href} href={c.href} className="group rounded-2xl border border-line bg-card p-6 transition hover:-translate-y-0.5 hover:shadow-soft">
              <p className="t-h3">{c.t}</p>
              <p className="mt-1.5 text-[0.92rem] text-ink-2">{c.d}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-accent">
                Read <ArrowRight aria-hidden className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-rm mt-16">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 rounded-[28px] bg-ink px-6 py-10 text-center text-paper">
          <p className="t-h2 !text-[1.6rem] !text-paper">Try it tomorrow morning</p>
          <p className="max-w-md text-paper/75">Set an alarm tonight, run the test alarm, and see if you can snooze it.</p>
          <AppStoreButton placement="gallery" className="!bg-paper !text-ink" />
        </div>
      </section>
    </>
  );
}

function VideoTranscript({ lines }: { lines: string[] }) {
  return (
    <details className="mt-3 rounded-xl border border-line bg-card px-4 py-3 text-[0.92rem]">
      <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-ink">What happens in this video</summary>
      <ol className="mt-2 list-decimal space-y-1 pl-5 text-ink-2">
        {lines.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ol>
    </details>
  );
}

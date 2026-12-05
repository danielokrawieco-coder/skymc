import Head from "next/head";
import { DiscordCta } from "@/components/home/DiscordCta";
import { Hero } from "@/components/home/Hero";
import { Modes } from "@/components/home/Modes";
import { Steps } from "@/components/home/Steps";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { brand } from "@/configs/brand";
import { links } from "@/configs/links";
import { ClockProvider } from "@/lib/anim";
import { page } from "@/lib/cls";
import { useCopyIp, useServerStatus } from "@/lib/hooks";

export default function Home() {
  const status = useServerStatus();
  const ip = useCopyIp();
  return (
    <ClockProvider>
      <Head>
        <title>{brand.meta.homeTitle}</title>
      </Head>
      <div className={page}>
        <Nav current={links.home} online={status.online} live={status.isOnline} />
        <main>
          <Hero status={status} ip={ip} />
          <Modes />
          <Steps />
          <DiscordCta />
        </main>
        <Footer watermark="fade" shown={ip.shown} copied={ip.copied} onCopy={ip.copy} />
      </div>
    </ClockProvider>
  );
}

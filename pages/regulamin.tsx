/**
 * Copyright (c) 2025 Safe Code (safecode.space)
 *
 * This software is provided for personal and commercial use AS IS,
 * with the following conditions:
 *
 * You are allowed to use this code in your own projects and run it on your servers.
 * You are NOT allowed to modify, alter, or create derivative works based on this code.
 * You are NOT allowed to remove this copyright notice or claim this code as your own.
 * Redistribution of modified versions is strictly forbidden.
 *
 * The software is provided "AS IS", without warranty of any kind. The author
 * is not responsible for any damage, loss, or issues caused by the use of this software.
 */

import Head from "next/head";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { Rules } from "@/components/regulamin/Rules";
import { brand } from "@/configs/brand";
import { links } from "@/configs/links";
import { ClockProvider } from "@/lib/anim";
import { page } from "@/lib/cls";
import { useCopyIp, useServerStatus } from "@/lib/hooks";

export default function Regulamin() {
  const status = useServerStatus();
  const ip = useCopyIp();
  return (
    <ClockProvider>
      <Head>
        <title>{brand.meta.rulesTitle}</title>
      </Head>
      <div className={page}>
        <Nav current={links.rules} online={status.online} live={status.isOnline} />
        <main>
          <Rules />
        </main>
        <Footer watermark="clip" shown={ip.shown} copied={ip.copied} onCopy={ip.copy} />
      </div>
    </ClockProvider>
  );
}

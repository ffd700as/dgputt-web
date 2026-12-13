import Image from "next/image";
import { ScreenshotPreview } from "@/app/components/screenshot-preview";
import type { Shot } from "./content";

// A real app screen in the same frame the JYLY and player guide pages use.
// Simulator captures are 1206 x 2622.
export function AppScreenshot({ shot, eager = false }: { shot: Shot; eager?: boolean }) {
  return (
    <figure className="flex flex-col items-center gap-2.5">
      <ScreenshotPreview src={shot.src} alt={shot.alt} className="rounded-2xl">
        <Image
          src={shot.src}
          alt={shot.alt}
          width={1206}
          height={2622}
          loading={eager ? "eager" : "lazy"}
          className="h-auto w-36 rounded-2xl border-2 border-foreground sm:w-40"
        />
      </ScreenshotPreview>
      <figcaption className="max-w-[24ch] text-center text-sm text-foreground/70">
        {shot.caption}
      </figcaption>
    </figure>
  );
}

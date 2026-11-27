import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Aperture, Camera, Sparkles } from "lucide-react";
import type { PresetKey } from "../data/presets";

export interface ExplorerPresetView {
  key: PresetKey;
  scene: string;
  name: string;
  author: string;
  summary: string;
  alt: string;
  imageUrl: string;
  width: number;
  height: number;
  wb: string;
  shutter: string;
  iso: string;
  ev: string;
  lens: string;
  metering: string;
  style: string;
  camera: string;
}

interface PresetExplorerProps {
  sampleBadge: string;
  tablistLabel: string;
  authorLabel: string;
  cameraLabel: string;
  paramLabels: {
    wb: string;
    shutter: string;
    iso: string;
    ev: string;
    lens: string;
    metering: string;
    style: string;
  };
  presets: ExplorerPresetView[];
}

export default function PresetExplorer({
  sampleBadge,
  tablistLabel,
  authorLabel,
  cameraLabel,
  paramLabels,
  presets,
}: PresetExplorerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();
  const active = presets[activeIndex] ?? presets[0];

  if (!active) {
    return null;
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % presets.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + presets.length) % presets.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = presets.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  const rows: Array<{ label: string; value: string; mono?: boolean }> = [
    { label: paramLabels.wb, value: active.wb, mono: true },
    { label: paramLabels.shutter, value: active.shutter, mono: true },
    {
      label: paramLabels.iso,
      value: active.iso === "AUTO" ? "AUTO" : `ISO ${active.iso}`,
      mono: true,
    },
    { label: paramLabels.ev, value: `EV ${active.ev}`, mono: true },
    { label: paramLabels.lens, value: active.lens, mono: true },
    { label: paramLabels.metering, value: active.metering },
    { label: paramLabels.style, value: active.style },
  ];

  const panelId = `${baseId}-panel-${active.key}`;
  const activeTabId = `${baseId}-tab-${active.key}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label={tablistLabel}
          className="inline-flex flex-wrap items-center gap-2"
        >
          {presets.map((preset, index) => {
            const selected = index === activeIndex;
            const tabId = `${baseId}-tab-${preset.key}`;
            return (
              <button
                key={preset.key}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={tabId}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${preset.key}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={
                  selected
                    ? "px-4 py-2 rounded-full text-[13.5px] font-semibold bg-[var(--surface-selected)] text-accent-on transition-colors cursor-pointer"
                    : "px-4 py-2 rounded-full text-[13.5px] font-medium glass-panel text-ink-secondary hover:text-ink transition-colors cursor-pointer"
                }
              >
                {preset.scene}
              </button>
            );
          })}
        </div>

        <span className="chip">
          <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>{sampleBadge}</span>
        </span>
      </div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={activeTabId}
        className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr] items-stretch"
      >
        <div className="relative overflow-hidden rounded-[22px] border border-stroke bg-elevated aspect-[3/2] lg:aspect-auto lg:min-h-[380px]">
          <img
            src={active.imageUrl}
            alt={active.alt}
            width={active.width}
            height={active.height}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-x-3 bottom-3 rounded-[16px] glass-image-panel px-4 py-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[17px] font-bold text-ink">{active.name}</div>
                <div className="mt-0.5 text-[12.5px] text-ink-secondary">
                  {authorLabel}: {active.author} · {active.scene}
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[rgba(255,159,10,0.18)] border border-[rgba(255,159,10,0.4)] px-3 py-1 text-[12px] font-medium text-accent">
                <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{active.camera}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="glass p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-[12px] font-medium text-accent">
                <Aperture className="h-4 w-4" aria-hidden="true" />
                <span>
                  {cameraLabel}: {active.camera}
                </span>
              </div>
            </div>
            <p className="mt-3 mb-0 text-[14.5px] leading-relaxed text-ink-secondary">
              {active.summary}
            </p>
          </div>

          <dl className="m-0 divide-y divide-hairline rounded-[14px] border border-hairline bg-[rgba(12,12,15,0.48)]">
            {rows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 px-4 py-2.5 text-[13.5px]"
              >
                <dt className="text-ink-secondary">{row.label}</dt>
                <dd
                  className={
                    row.mono ? "m-0 font-semibold text-ink tabular" : "m-0 font-semibold text-ink"
                  }
                >
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}

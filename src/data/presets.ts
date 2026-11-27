import type { ImageMetadata } from "astro";
import floraImg from "../assets/presets/flora.jpg";
import landscapeImg from "../assets/presets/landscape.jpg";
import nightImg from "../assets/presets/night.jpg";
import portraitImg from "../assets/presets/portrait.jpg";
import rainImg from "../assets/presets/rain.jpg";
import snowImg from "../assets/presets/snow.jpg";
import streetImg from "../assets/presets/street.jpg";
import sunsetImg from "../assets/presets/sunset.jpg";

export type PresetKey =
  | "night"
  | "portrait"
  | "landscape"
  | "street"
  | "rain"
  | "sunset"
  | "snow"
  | "flora";

export interface SamplePreset {
  key: PresetKey;
  image: ImageMetadata;
  wb: string;
  shutter: string;
  iso: string;
  ev: string;
  lens: string;
  camera: string;
}

export const SAMPLE_PRESETS: readonly SamplePreset[] = [
  {
    key: "night",
    image: nightImg,
    wb: "4200K",
    shutter: "1/125s",
    iso: "400",
    ev: "-0.7",
    lens: "23mm",
    camera: "Xiaomi 14 Ultra",
  },
  {
    key: "portrait",
    image: portraitImg,
    wb: "5200K",
    shutter: "1/200s",
    iso: "200",
    ev: "+0.3",
    lens: "75mm",
    camera: "Xiaomi 14 Pro",
  },
  {
    key: "landscape",
    image: landscapeImg,
    wb: "5600K",
    shutter: "1/320s",
    iso: "100",
    ev: "-0.3",
    lens: "23mm",
    camera: "Xiaomi 15",
  },
  {
    key: "street",
    image: streetImg,
    wb: "4700K",
    shutter: "1/500s",
    iso: "800",
    ev: "-0.7",
    lens: "75mm",
    camera: "Redmi K80 Pro",
  },
  {
    key: "rain",
    image: rainImg,
    wb: "4750K",
    shutter: "1/60s",
    iso: "AUTO",
    ev: "0",
    lens: "23mm",
    camera: "Xiaomi 14 Ultra",
  },
  {
    key: "sunset",
    image: sunsetImg,
    wb: "5400K",
    shutter: "1/200s",
    iso: "100",
    ev: "+0.3",
    lens: "23mm",
    camera: "Xiaomi 15 Pro",
  },
  {
    key: "snow",
    image: snowImg,
    wb: "6200K",
    shutter: "1/1000s",
    iso: "100",
    ev: "+0.7",
    lens: "35mm",
    camera: "Xiaomi 14",
  },
  {
    key: "flora",
    image: floraImg,
    wb: "5600K",
    shutter: "1/250s",
    iso: "160",
    ev: "+0.3",
    lens: "120mm",
    camera: "Xiaomi 14 Ultra",
  },
] as const;

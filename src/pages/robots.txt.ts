import type { APIRoute } from "astro";

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const origin = site ? site.toString().replace(/\/$/, "") : "";
  const lines = ["User-agent: *", "Allow: /"];
  if (origin) {
    lines.push("", `Sitemap: ${origin}/sitemap.xml`);
  }
  return new Response(`${lines.join("\n")}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};

import type { ContentRecord } from "@/schemas/content";

export function contentRoute(record: ContentRecord): string {
  switch (record.type) {
    case "writeup":
      return `/writeups/${record.slug}/`;
    case "research":
      return `/research/${record.slug}/`;
    case "ctf-event":
      return `/ctf/${record.slug}/`;
    case "ctf-challenge":
      return `/ctf/${record.event}/${record.slug}/`;
    case "project":
      return `/projects/${record.slug}/`;
    case "tool":
      return `/tools/${record.slug}/`;
    case "topic":
      return `/topics/${record.slug}/`;
    case "resource":
      return `/resources/${record.slug}/`;
    case "disclosure":
      return `/disclosures/${record.slug}/`;
  }
}

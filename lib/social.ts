export type SocialLink = {
  label: string;
  href: string;
  kind: "github" | "linkedin" | "x" | "email";
};

export const socialConfig = {
  github: "https://github.com/D1K3",
  linkedin: "https://www.linkedin.com/in/micheal-dike-571527374/",
  x: "https://x.com/Dev_Chukwuka",
  email: "michealdk26@gmail.com",
} as const;

function isSafeSocialUrl(value: string, kind: SocialLink["kind"]) {
  if (kind === "email") return /^mailto:[^\s]+@[^\s]+$/i.test(value) || /^[^\s]+@[^\s]+$/i.test(value);
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export function getSocialLinks(): SocialLink[] {
  const links: SocialLink[] = [];

  if (isSafeSocialUrl(socialConfig.github, "github")) {
    links.push({ label: "GitHub", href: socialConfig.github, kind: "github" });
  } else {
    links.push({ label: "GitHub — not configured", href: "", kind: "github" });
  }

  if (isSafeSocialUrl(socialConfig.linkedin, "linkedin")) {
    links.push({ label: "LinkedIn", href: socialConfig.linkedin, kind: "linkedin" });
  } else {
    links.push({ label: "LinkedIn — not configured", href: "", kind: "linkedin" });
  }

  if (isSafeSocialUrl(socialConfig.x, "x")) {
    links.push({ label: "X", href: socialConfig.x, kind: "x" });
  } else {
    links.push({ label: "X — not configured", href: "", kind: "x" });
  }

  if (isSafeSocialUrl(socialConfig.email, "email")) {
    links.push({ label: "Email", href: `mailto:${socialConfig.email}`, kind: "email" });
  } else {
    links.push({ label: "Email — not configured", href: "", kind: "email" });
  }

  return links;
}

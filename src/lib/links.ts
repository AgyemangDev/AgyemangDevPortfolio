export const EMAIL = "gyamfiagyemang999@gmail.com";
export const SOCIALS = {
  github: "https://github.com/AgyemangDev",
  linkedin: "https://www.linkedin.com/in/gyamfi-nana-agyemang-a79179294/",
  x: "https://x.com/agyemanggyamfi_",
};
export const mailto = (subject: string, body = "") =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}${body && `&body=${encodeURIComponent(body)}`}`;

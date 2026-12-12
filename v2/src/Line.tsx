import { Arabic } from "./ui";
export function Line({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/([\u0600-\u06ff]+(?:[ \t]+[\u0600-\u06ff]+)*)/u)
        .map((part, i) => (i % 2 ? <Arabic key={i}>{part}</Arabic> : part))}
    </>
  );
}

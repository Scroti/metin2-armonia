/** Poziții fixe pentru scântei — fără Math.random (evită hydration mismatch) */
export type EmberDef = {
  id: number;
  left: string;
  bottom: string;
  delay: string;
  duration: string;
  size: "sm" | "md" | "lg";
  drift: string;
};

const sizes: EmberDef["size"][] = ["sm", "md", "lg"];

export function getEmberPositions(count: number): EmberDef[] {
  return Array.from({ length: count }, (_, i) => {
    const t = (i * 7 + 3) % 100;
    const drift = ((i * 13) % 61) - 30;
    return {
      id: i,
      left: `${5 + (t * 0.9) % 90}%`,
      bottom: `${(i * 11) % 28}%`,
      delay: `${(i * 0.37) % 6}s`,
      duration: `${3 + (i % 4)}s`,
      size: sizes[i % 3],
      drift: `${drift}px`,
    };
  });
}

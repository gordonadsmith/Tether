/** Generate a short random id */
export const uid = () => Math.random().toString(36).slice(2, 10);

/** Format seconds into MM:SS */
export const fmtTime = (s: number) => {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
};

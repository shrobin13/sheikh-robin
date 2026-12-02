export const ease = [0.22, 1, 0.36, 1] as const;

export const inView = {
  once: true,
  amount: 0.2,
  margin: "0px 0px -10% 0px",
} as const;

export const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease, delay: i * 0.08 },
  }),
};

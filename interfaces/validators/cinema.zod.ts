import * as z from "zod";
const CinemeCreateZod = z.object({
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  duration: z.number().int().positive(),
  release_date: z.string().date(),
});

const CinemaUpdateZod = CinemeCreateZod.pick({
  title: true,
  duration: true,
}).partial().refine((data) => Object.keys(data).length > 0, {
  message: "At least one field is required",
});

export { CinemeCreateZod, CinemaUpdateZod };

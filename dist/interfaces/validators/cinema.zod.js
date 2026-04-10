import * as z from "zod";
var CinemeCreateZod = z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    duration: z.number().int().positive(),
    release_date: z.string().date(),
});
var CinemaUpdateZod = CinemeCreateZod.pick({
    title: true,
    duration: true,
}).partial().refine(function (data) { return Object.keys(data).length > 0; }, {
    message: "At least one field is required",
});
export { CinemeCreateZod, CinemaUpdateZod };

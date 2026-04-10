import * as z from "zod";
var UserRegisterZod = z.object({
    name: z.string().trim().min(2).max(50),
    email: z.email().max(100),
    password: z.string().min(6).max(100),
});
var UserLoginZod = UserRegisterZod.pick({
    email: true,
    password: true,
});
var UserUpdateZod = UserRegisterZod.pick({
    name: true,
    email: true,
}).partial().refine(function (data) { return Object.keys(data).length > 0; }, {
    message: "At least one field is required",
});
export { UserRegisterZod, UserLoginZod, UserUpdateZod };

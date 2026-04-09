import * as z from "zod";
const UserZod = z.object({
  name: z.string().max(10).optional(),
  email: z.email().max(20),
  password: z.string(),
});

export default UserZod;

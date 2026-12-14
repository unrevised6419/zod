import { z } from "zod";

const result = z.string().safeParse(1);
if (!result.success) {
  const name: ErrorName = result.error.name;
  const stack: StackTrace | undefined = result.error.stack;
  void [name, stack];
}

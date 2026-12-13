import { z } from "zod";

const file = z.file().parse(null);
export const size: number = file.size;
export const type: string = file.type;
// @ts-expect-error the fallback only declares size and type
file.name;

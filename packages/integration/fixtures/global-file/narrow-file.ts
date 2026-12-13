import { z } from "zod";

const file = z.file().parse(null);
export const size: Bytes = file.size;
export const name: string = file.name;

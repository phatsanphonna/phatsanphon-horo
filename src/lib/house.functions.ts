import { createServerFn } from "@tanstack/react-start";
import { getHousePairMeanings } from "./db/query/house.server";
import { z } from "zod";

export const getHousePairMeaningsFn = createServerFn({ method: "GET" })
  .validator(z.array(z.object({
    a: z.number(),
    b: z.number()
  })))
  .handler(async ({ data: pairs }) => {
    return await getHousePairMeanings(pairs);
  });

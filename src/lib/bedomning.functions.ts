import { createServerFn } from "@tanstack/react-start";
import { getRequestIP } from "@tanstack/react-start/server";

import { fragaSchema } from "./bedomning";
import { bedomApp } from "./bedomning.server";

export const fragaOmApp = createServerFn({ method: "POST" })
  .inputValidator((d) => fragaSchema.parse(d))
  .handler(async ({ data }) => {
    const ip = getRequestIP({ xForwardedFor: true }) ?? "okand";
    return bedomApp(data.namn, ip);
  });

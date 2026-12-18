"use server";

import { headers } from "next/headers";
import { checkDemoValues, notSent, readDemoValues, trapField, type DemoState } from "@/lib/demo";
import { sendDemoRequest } from "@/lib/mail";
import { allowRequest } from "@/lib/rate-limit";

async function clientIp(): Promise<string> {
  const list = await headers();
  return list.get("x-real-ip") ?? list.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
}

export async function requestDemo(formData: FormData): Promise<DemoState> {
  const values = readDemoValues(formData);

  const problem = checkDemoValues(values);
  if (problem) return problem;

  // Say it wasn't sent even here: a browser extension may have filled the field for a real person.
  if (formData.get(trapField)) return notSent(values);

  if (!allowRequest(await clientIp())) {
    return notSent(values, "Too many requests from your connection. Please try again in 10 minutes.");
  }

  try {
    await sendDemoRequest(values);
  } catch (error) {
    console.error("Demo request not sent:", error);
    return notSent(values);
  }

  return {
    status: "success",
    message: `Thanks, ${values.name.split(/\s+/)[0]}. We'll be in touch soon.`,
  };
}

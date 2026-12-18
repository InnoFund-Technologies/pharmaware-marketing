// Shared by the form (browser) and the Server Action, so both apply the same rules.

export const demoFields = ["name", "pharmacy", "email", "phone", "size"] as const;
export type DemoField = (typeof demoFields)[number];
export type DemoValues = Record<DemoField, string>;

/** Honeypot field: people never see it, so any value means a bot. */
export const trapField = "contact_ref";

export const maxLengths: Record<DemoField, number> = {
  name: 120,
  pharmacy: 160,
  email: 254,
  phone: 40,
  size: 2000,
};

export type DemoState = {
  status: "idle" | "success" | "error";
  message: string;
  /** Field to point the visitor at, if one is wrong. */
  field?: DemoField;
  /** What they typed, so a failed request doesn't lose it. */
  values?: DemoValues;
};

// The pattern browsers use for <input type="email">.
const emailPattern =
  /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i;

export function readDemoValues(formData: FormData): DemoValues {
  const read = (field: DemoField) => {
    const value = formData.get(field);
    return typeof value === "string" ? value.trim() : "";
  };
  return {
    name: read("name"),
    pharmacy: read("pharmacy"),
    email: read("email"),
    phone: read("phone"),
    size: read("size"),
  };
}

/** Returns the problem with the request, or null if it can be sent. */
export function checkDemoValues(values: DemoValues): DemoState | null {
  const missing = (["name", "pharmacy", "email"] as const).find((field) => !values[field]);
  if (missing) {
    return {
      status: "error",
      message: "Please fill in your name, pharmacy and email.",
      field: missing,
      values,
    };
  }

  // The inputs enforce these limits too; this catches requests made without the form.
  const tooLong = demoFields.find((field) => values[field].length > maxLengths[field]);
  if (tooLong) {
    return {
      status: "error",
      message: "That's too long to send. Please shorten it.",
      field: tooLong,
      values,
    };
  }

  if (!emailPattern.test(values.email)) {
    return {
      status: "error",
      message: "Please check the email address.",
      field: "email",
      values,
    };
  }

  return null;
}

export function notSent(
  values: DemoValues,
  advice = "Please try again in a few minutes.",
): DemoState {
  return {
    status: "error",
    message: `Sorry, your request wasn't sent. ${advice}`,
    values,
  };
}

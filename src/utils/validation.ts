export type ParseResult<T> =
  | { ok: true; value: T }
  | { ok: false; message: string };

export interface IsoDateParts {
  year: number;
  month: number;
  day: number;
  iso: string;
}

export function parseBoundedNumber(
  raw: string | undefined,
  name: string,
  min: number,
  max: number,
): ParseResult<number> {
  if (raw === undefined || raw.trim().length === 0) {
    return {
      ok: false,
      message: `The \`${name}\` query parameter is required.`,
    };
  }

  const value = Number(raw);
  if (!Number.isFinite(value)) {
    return {
      ok: false,
      message: `The \`${name}\` query parameter must be a valid number.`,
    };
  }

  if (value < min || value > max) {
    return {
      ok: false,
      message: `The \`${name}\` query parameter must be between ${min} and ${max}.`,
    };
  }

  return { ok: true, value };
}

export function parseNonNegativeNumber(
  raw: string | undefined,
  name: string,
  options: { required?: boolean } = {},
): ParseResult<number> {
  const required = options.required ?? true;

  if (raw === undefined || raw.trim().length === 0) {
    return required
      ? { ok: false, message: `The \`${name}\` query parameter is required.` }
      : { ok: true, value: 0 };
  }

  const value = Number(raw);
  if (!Number.isFinite(value)) {
    return {
      ok: false,
      message: `The \`${name}\` query parameter must be a valid number.`,
    };
  }

  if (value < 0) {
    return {
      ok: false,
      message: `The \`${name}\` query parameter must be zero or greater.`,
    };
  }

  return { ok: true, value };
}

export function parseInteger(
  raw: string | undefined,
  name: string,
  min: number,
  max: number,
): ParseResult<number> {
  if (raw === undefined || raw.trim().length === 0) {
    return {
      ok: false,
      message: `The \`${name}\` query parameter is required.`,
    };
  }

  const value = Number(raw);
  if (!Number.isInteger(value)) {
    return {
      ok: false,
      message: `The \`${name}\` query parameter must be an integer.`,
    };
  }

  if (value < min || value > max) {
    return {
      ok: false,
      message: `The \`${name}\` query parameter must be between ${min} and ${max}.`,
    };
  }

  return { ok: true, value };
}

export function parseIsoDate(
  raw: string | undefined,
  name = "date",
): ParseResult<IsoDateParts> {
  if (raw === undefined || raw.trim().length === 0) {
    return {
      ok: false,
      message: `The \`${name}\` query parameter is required.`,
    };
  }

  const value = raw.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) {
    return {
      ok: false,
      message: `The \`${name}\` query parameter must use YYYY-MM-DD format.`,
    };
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() + 1 !== month ||
    date.getUTCDate() !== day
  ) {
    return {
      ok: false,
      message: `The \`${name}\` query parameter must be a real calendar date.`,
    };
  }

  return { ok: true, value: { year, month, day, iso: value } };
}

export function parseEnum<T extends string>(
  raw: string | undefined,
  name: string,
  allowed: readonly T[],
  defaultValue: T,
): ParseResult<T> {
  if (raw === undefined || raw.trim().length === 0) {
    return { ok: true, value: defaultValue };
  }

  const value = raw.trim() as T;
  if (!allowed.includes(value)) {
    return {
      ok: false,
      message: `The \`${name}\` query parameter must be one of: ${allowed.join(", ")}.`,
    };
  }

  return { ok: true, value };
}

export function toFixedNumber(value: number, digits = 2): number {
  return Number(value.toFixed(digits));
}

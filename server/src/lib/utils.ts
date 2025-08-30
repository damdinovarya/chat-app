interface NameValidation {
  ok: boolean;
  error: string;
  value: string;
}

export function validateName(name: string): NameValidation {
  const trimmed = name.trim();

  if (trimmed.length < 3) {
    return { ok: false, error: "Минимум 3 символа", value: "" };
  }

  if (trimmed.length > 20) {
    return { ok: false, error: "Максимум 20 символов", value: "" };
  }

  if (!/^[A-Za-zА-Яа-яЁё0-9]+$/.test(trimmed)) {
    return {
      ok: false,
      error: "Можно только буквы и цифры, без пробелов",
      value: "",
    };
  }

  return { ok: true, error: "", value: trimmed };
}

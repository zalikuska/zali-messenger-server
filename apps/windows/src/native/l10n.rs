//! Язык нативных текстов (трей, системные диалоги, уведомления): выбор из настроек
//! веб-интерфейса (SET_LANGUAGE), а без него — язык интерфейса системы. Правило
//! «какая система русскоязычная» то же, что в web/src/modules/i18n.js.

use std::fs;
use std::sync::atomic::{AtomicU8, Ordering};

const FILE: &str = "language.txt";
const UNKNOWN: u8 = 0;
const RUSSIAN: u8 = 1;
const ENGLISH: u8 = 2;

static CURRENT: AtomicU8 = AtomicU8::new(UNKNOWN);

#[cfg(windows)]
pub(crate) fn system() -> &'static str {
    // Младшие 10 бит LANGID — основной язык: ru, be, kk, ky, tg, uz.
    let primary = unsafe { windows_sys::Win32::Globalization::GetUserDefaultUILanguage() } & 0x3ff;
    if matches!(primary, 0x19 | 0x23 | 0x3f | 0x40 | 0x28 | 0x43) {
        "ru"
    } else {
        "en"
    }
}

#[cfg(not(windows))]
pub(crate) fn system() -> &'static str {
    let tag = std::env::var("LANG").unwrap_or_default();
    let base = tag.split(['-', '_', '.']).next().unwrap_or("");
    if base.is_empty() || ["ru", "be", "kk", "ky", "tg", "uz", "C"].contains(&base) {
        "ru"
    } else {
        "en"
    }
}

fn code(language: &str) -> u8 {
    if language == "en" {
        ENGLISH
    } else {
        RUSSIAN
    }
}

pub(crate) fn english() -> bool {
    let current = CURRENT.load(Ordering::Relaxed);
    if current != UNKNOWN {
        return current == ENGLISH;
    }
    let language = match preference().as_str() {
        "ru" => "ru",
        "en" => "en",
        _ => system(),
    };
    CURRENT.store(code(language), Ordering::Relaxed);
    language == "en"
}

/// Выбор человека: "ru", "en" или "auto".
pub(crate) fn preference() -> String {
    let stored = fs::read_to_string(super::NativeState::app_data_dir().join(FILE)).unwrap_or_default();
    match stored.trim() {
        value @ ("ru" | "en") => value.to_string(),
        _ => "auto".to_string(),
    }
}

/// `preference`: "ru", "en" или "auto" (как в системе).
pub(crate) fn set_preference(preference: &str) {
    let path = super::NativeState::app_data_dir().join(FILE);
    if let Err(error) = fs::write(&path, preference) {
        tracing::warn!("[ZALI][WIN] не удалось сохранить язык интерфейса: {error}");
    }
    let language = match preference {
        "ru" => "ru",
        "en" => "en",
        _ => system(),
    };
    CURRENT.store(code(language), Ordering::Relaxed);
}

/// Русский и английский варианты рядом, в точке использования.
pub(crate) fn l(ru: &'static str, en: &'static str) -> &'static str {
    if english() {
        en
    } else {
        ru
    }
}

import Foundation

/// Язык нативных текстов (нижняя панель, уведомления): выбор из настроек
/// веб-интерфейса (SET_LANGUAGE), а без него — язык системы. Правило «какая система
/// русскоязычная» то же, что в web/src/modules/i18n.js.
enum L10n {
    private static let key = "zali_lang"
    private static let russianSpeaking = ["ru", "be", "kk", "ky", "tg", "uz"]

    static var system: String {
        guard let tag = Locale.preferredLanguages.first?.lowercased() else { return "ru" }
        let base = tag.split(separator: "-").first.map(String.init) ?? tag
        return russianSpeaking.contains(base) ? "ru" : "en"
    }

    /// Выбор человека: "ru", "en" или "auto". Страница из file:// не хранит его сама.
    static var preference: String {
        let stored = UserDefaults.standard.string(forKey: key) ?? "auto"
        return stored == "ru" || stored == "en" ? stored : "auto"
    }

    static var language: String {
        preference == "auto" ? system : preference
    }

    static func set(preference: String) {
        UserDefaults.standard.set(preference, forKey: key)
    }

    /// Скрипт document-start: язык системы и запомненный выбор для веб-интерфейса.
    static var bootstrapScript: String {
        "window.__ZALI_SYSTEM_LANG = \"\(system)\"; window.__ZALI_LANG_PREF = \"\(preference)\";"
    }
}

/// Русский и английский варианты рядом, в точке использования.
func L(_ ru: String, _ en: String) -> String {
    L10n.language == "en" ? en : ru
}

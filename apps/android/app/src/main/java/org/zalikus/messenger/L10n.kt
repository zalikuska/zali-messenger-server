package org.zalikus.messenger

import android.app.Application
import android.content.Context
import java.util.Locale

/**
 * Язык нативных текстов (каналы и уведомления): выбор из настроек веб-интерфейса
 * (SET_LANGUAGE), а без него — язык системы. Правило «какая система русскоязычная»
 * то же, что в web/src/modules/i18n.js.
 */
object L10n {
    private const val PREFS = "zali_language"
    private const val KEY = "preference"
    private val RUSSIAN_SPEAKING = setOf("ru", "be", "kk", "ky", "tg", "uz")

    /** Выбор человека: "ru", "en" или "auto". */
    @Volatile var preference: String = "auto"
        private set

    fun load(context: Context) {
        preference = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString(KEY, "auto") ?: "auto"
    }

    fun set(context: Context, value: String) {
        preference = if (value == "ru" || value == "en") value else "auto"
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putString(KEY, preference).apply()
    }

    fun system(): String = if (Locale.getDefault().language in RUSSIAN_SPEAKING) "ru" else "en"

    val english: Boolean
        get() = (if (preference == "auto") system() else preference) == "en"
}

/** Русский и английский варианты рядом, в точке использования. */
fun L(ru: String, en: String): String = if (L10n.english) en else ru

/** Язык читается до любого компонента: пуш или сервис могут поднять процесс без экрана. */
class ZaliApplication : Application() {
    override fun onCreate() {
        super.onCreate()
        L10n.load(this)
    }
}

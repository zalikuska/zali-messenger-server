// Выбор языка интерфейса: карточка в настройках и ссылка на экране входа.
// Строки считаются при загрузке, поэтому новый язык виден только после перезагрузки
// страницы. Браузер перезагружается сразу; приложения грузят страницу сами (macOS —
// строкой, `location.reload()` там открыл бы пустоту), поэтому они просят перезапуск.

ZaliMixin(ZaliInterface, class {

    bindLanguageEvents() {
        document.querySelectorAll('[data-lang-option]').forEach((btn) => {
            btn.addEventListener('click', () => this.setInterfaceLanguage(btn.getAttribute('data-lang-option')));
        });
        const authButton = document.getElementById('authLangBtn');
        if (authButton) {
            // Ссылка подписана на том языке, на который переключает.
            const other = ZaliI18n.lang === 'ru' ? 'en' : 'ru';
            authButton.textContent = other === 'en' ? 'English' : 'Русский'; // i18n-wire
            authButton.lang = other;
            authButton.addEventListener('click', () => this.setInterfaceLanguage(other));
        }
        this.renderLanguageChoice(ZaliI18n.preference);
        this.reportLanguageToShell(ZaliI18n.preference);
    }

    resolveInterfaceLanguage(preference) {
        return preference === 'ru' || preference === 'en' ? preference : ZaliI18n.systemLanguage();
    }

    renderLanguageChoice(preference) {
        document.querySelectorAll('[data-lang-option]').forEach((btn) => {
            const active = btn.getAttribute('data-lang-option') === preference;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-checked', active ? 'true' : 'false');
        });
    }

    /** Оболочке язык нужен для меню, уведомлений и системных окон. */
    reportLanguageToShell(preference) {
        if (!this.hasNativeBridge()) return;
        this.postNativeMessage({
            type: 'SET_LANGUAGE',
            language: this.resolveInterfaceLanguage(preference),
            preference,
        });
    }

    setInterfaceLanguage(preference) {
        if (!ZaliI18n.setPreference(preference)) return;
        this.renderLanguageChoice(preference);
        this.reportLanguageToShell(preference);
        const next = this.resolveInterfaceLanguage(preference);
        const native = this.hasNativeBridge();
        let note = '';
        if (next !== ZaliI18n.lang) {
            // Перезагрузка посреди звонка оборвала бы его.
            if (!native && !this.voice?.roomId) {
                window.location.reload();
                return;
            }
            // Подсказка — на выбранном языке: текущий человек мог и не понять.
            if (native) {
                note = next === 'en'
                    ? 'Restart the app to switch to English.'
                    : 'Перезапустите приложение, чтобы переключиться на русский.'; // i18n-wire
            } else {
                note = next === 'en'
                    ? 'Reload the page to switch to English.'
                    : 'Обновите страницу, чтобы переключиться на русский.'; // i18n-wire
            }
        }
        ['languageStatus', 'authLangNote'].forEach((id) => {
            const element = document.getElementById(id);
            if (element) element.textContent = note;
        });
    }
});

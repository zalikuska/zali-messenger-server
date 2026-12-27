//! Письма мессенджера: код подтверждения почты, код сброса пароля и два
//! уведомления безопасности (почта сменена, пароль сброшен).
//!
//! Вёрстка — под почтовые клиенты, а не под браузер: таблицы, стили в
//! атрибутах, без внешних картинок и шрифтов (Gmail и Outlook режут `<link>`,
//! картинки по умолчанию скрыты — письмо обязано читаться без них). Знак бренда
//! нарисован ячейкой таблицы. Облик — светлая «бумага» приложения (каменный
//! холст, молочный лист, сплошной лайм только у главного — у кода), а клиентам,
//! которые понимают `prefers-color-scheme` (Apple Mail, iOS), — тёмная тема
//! приложения: почти чёрный холст и тот же лайм.
//!
//! Код в письме один раз и одной строкой: межбуквенный интервал вместо пробелов,
//! поэтому выделение и копирование дают ровно шесть цифр. В тему он тоже
//! попадает — так его видно в уведомлении, не открывая письмо.
//!
//! Ссылок в письмах нет совсем: письмо со ссылкой «войти» — ровно то, что
//! подделывают фишеры, и человек, привыкший к ним, нажмёт и на поддельную.

const BRAND: &str = "ZaliMessenger";

use crate::lang::Lang;

pub(crate) struct Rendered {
    pub subject: String,
    pub text: String,
    pub html: String,
}

/// Экранирование для HTML-текста и значений атрибутов.
pub(crate) fn esc(value: &str) -> String {
    let mut out = String::with_capacity(value.len() + 8);
    for ch in value.chars() {
        match ch {
            '&' => out.push_str("&amp;"),
            '<' => out.push_str("&lt;"),
            '>' => out.push_str("&gt;"),
            '"' => out.push_str("&quot;"),
            '\'' => out.push_str("&#39;"),
            _ => out.push(ch),
        }
    }
    out
}

/// `alexander@example.com` → `al•••@example.com`: в уведомлениях о смене почты
/// новый адрес показывается не целиком — письмо уходит на старый, который мог
/// оказаться в чужих руках.
pub(crate) fn mask_email(email: &str) -> String {
    match email.split_once('@') {
        Some((local, domain)) => {
            let shown: String = local.chars().take(if local.chars().count() > 4 { 2 } else { 1 }).collect();
            format!("{shown}•••@{domain}")
        }
        None => "•••".to_string(),
    }
}

fn utc_stamp(lang: Lang) -> String {
    // «19 ноября 2026, 14:03 UTC» — без локали ОС и без зависимости от неё.
    const MONTHS_EN: [&str; 12] = [
        "January", "February", "March", "April", "May", "June", "July", "August", "September",
        "October", "November", "December",
    ];
    const MONTHS: [&str; 12] = [
        "января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября",
        "октября", "ноября", "декабря",
    ];
    use chrono::{Datelike, Timelike};
    let now = chrono::Utc::now();
    let months = lang.pick(MONTHS, MONTHS_EN);
    format!(
        "{} {} {}, {:02}:{:02} UTC",
        now.day(),
        months[(now.month0() as usize).min(11)],
        now.year(),
        now.hour(),
        now.minute()
    )
}

/// Главный блок письма: либо код, либо плашка-статус.
enum Hero<'a> {
    Code { code: &'a str, caption: String },
    Status { label: &'a str, value: String },
}

struct Letter<'a> {
    lang: Lang,
    subject: String,
    preheader: String,
    title: &'a str,
    /// Уже собранный HTML (имена внутри экранированы вызывающим).
    lead_html: String,
    lead_text: String,
    hero: Hero<'a>,
    /// Пары (HTML, текст) — заметки под главным блоком.
    notes: Vec<(String, String)>,
    username: &'a str,
}

fn render(letter: Letter<'_>) -> Rendered {
    let lang = letter.lang;
    let stamp = utc_stamp(lang);
    let hero_html = match &letter.hero {
        Hero::Code { code, caption } => format!(
            r##"<tr><td style="padding:26px 0 0 0;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;">
    <tr><td class="zm-code" align="center" bgcolor="#cbff00" style="background-color:#cbff00;border:1px solid #c0ee10;border-radius:18px;padding:24px 12px 22px 12px;">
      <div style="font-family:'SF Mono','SFMono-Regular',Menlo,Consolas,'Liberation Mono',monospace;font-size:40px;line-height:44px;font-weight:800;letter-spacing:12px;padding-left:12px;color:#0b0d10;mso-line-height-rule:exactly;">{code}</div>
      <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:13px;line-height:18px;font-weight:600;color:#2f3a06;padding-top:8px;">{caption}</div>
    </td></tr>
  </table>
</td></tr>"##,
            code = esc(code),
            caption = esc(caption),
        ),
        Hero::Status { label, value } => format!(
            r##"<tr><td style="padding:24px 0 0 0;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;">
    <tr><td class="zm-tile" bgcolor="#f0f2ea" style="background-color:#f0f2ea;border-radius:16px;padding:16px 18px;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
        <td valign="middle" width="36" style="width:36px;">
          <div class="zm-dot" style="width:36px;height:36px;border-radius:11px;background-color:#cbff00;color:#0b0d10;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:18px;line-height:36px;font-weight:800;text-align:center;">&#10003;</div>
        </td>
        <td valign="middle" style="padding-left:14px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
          <div class="zm-muted" style="font-size:12px;line-height:16px;font-weight:600;color:#6b6f76;">{label}</div>
          <div class="zm-ink" style="font-size:16px;line-height:22px;font-weight:700;color:#15171a;">{value}</div>
        </td>
      </tr></table>
    </td></tr>
  </table>
</td></tr>"##,
            label = esc(label),
            value = esc(value),
        ),
    };

    let notes_html: String = letter
        .notes
        .iter()
        .map(|(html, _)| {
            format!(
                r##"<tr><td class="zm-text" style="padding:0 0 10px 0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:13px;line-height:19px;color:#4d5158;">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
    <td valign="top" width="14" style="width:14px;padding-top:7px;"><div class="zm-bullet" style="width:5px;height:5px;border-radius:3px;background-color:#9a9ea5;"></div></td>
    <td valign="top" class="zm-text" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:13px;line-height:19px;color:#4d5158;">{html}</td>
  </tr></table>
</td></tr>"##
            )
        })
        .collect();

    let html = format!(
        r##"<!DOCTYPE html>
<html lang="{html_lang}" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>{title}</title>
<style>
  body {{ margin:0 !important; padding:0 !important; width:100% !important; }}
  table, td {{ mso-table-lspace:0pt; mso-table-rspace:0pt; }}
  @media (max-width:600px) {{
    .zm-card {{ padding:28px 22px 26px 22px !important; border-radius:20px !important; }}
    .zm-title {{ font-size:24px !important; line-height:30px !important; }}
  }}
  @media (prefers-color-scheme: dark) {{
    .zm-bg {{ background-color:#08090b !important; }}
    .zm-card {{ background-color:#14161b !important; border-color:#1d2026 !important; }}
    .zm-ink, .zm-title {{ color:#f2f3f5 !important; }}
    .zm-text {{ color:#b4b8be !important; }}
    .zm-muted {{ color:#878b92 !important; }}
    .zm-tile {{ background-color:#1c1f25 !important; }}
    .zm-bullet {{ background-color:#5d6168 !important; }}
    .zm-code {{ border-color:#cbff00 !important; }}
    .zm-rule {{ border-color:#23262c !important; }}
  }}
  [data-ogsc] .zm-bg {{ background-color:#08090b !important; }}
  [data-ogsc] .zm-card {{ background-color:#14161b !important; }}
  [data-ogsc] .zm-ink, [data-ogsc] .zm-title {{ color:#f2f3f5 !important; }}
  [data-ogsc] .zm-text {{ color:#b4b8be !important; }}
</style>
</head>
<body class="zm-bg" style="margin:0;padding:0;background-color:#eceee6;-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;mso-hide:all;font-size:1px;line-height:1px;color:#eceee6;">{preheader}&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>
<table role="presentation" class="zm-bg" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#eceee6" style="background-color:#eceee6;">
  <tr><td align="center" style="padding:40px 14px 36px 14px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:520px;">
      <tr><td class="zm-card" bgcolor="#fafbf7" style="background-color:#fafbf7;border:1px solid #e3e6dc;border-radius:24px;padding:36px 40px 34px 40px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr><td>
            <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
              <td valign="middle" width="40" style="width:40px;">
                <div style="width:40px;height:40px;border-radius:12px;background-color:#cbff00;color:#0b0d10;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:22px;line-height:40px;font-weight:800;text-align:center;">Z</div>
              </td>
              <td valign="middle" class="zm-ink" style="padding-left:12px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:16px;line-height:20px;font-weight:700;color:#15171a;">{brand}</td>
            </tr></table>
          </td></tr>
          <tr><td class="zm-title" style="padding:30px 0 10px 0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:28px;line-height:33px;font-weight:800;letter-spacing:-0.5px;color:#15171a;">{title}</td></tr>
          <tr><td class="zm-text" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:23px;color:#4d5158;">{lead}</td></tr>
          {hero}
          <tr><td style="padding:26px 0 16px 0;"><div class="zm-rule" style="border-top:1px solid #e6e8e0;height:1px;line-height:1px;font-size:1px;">&nbsp;</div></td></tr>
          {notes}
        </table>
      </td></tr>
      <tr><td align="center" class="zm-muted" style="padding:20px 24px 0 24px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:12px;line-height:18px;color:#8a8e95;">
        {account_word} <strong style="font-weight:700;">{username}</strong> · {stamp}<br>
        {auto_before} {brand} {auto_after}
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>"##,
        html_lang = lang.pick("ru", "en"),
        account_word = lang.pick("Аккаунт", "Account"),
        auto_before = lang.pick("Письмо отправлено автоматически сервером", "This email was sent automatically by the"),
        auto_after = lang.pick("— отвечать на него не нужно.", "server. No need to reply."),
        title = esc(letter.title),
        preheader = esc(&letter.preheader),
        brand = BRAND,
        lead = letter.lead_html,
        hero = hero_html,
        notes = notes_html,
        username = esc(letter.username),
        stamp = esc(&stamp),
    );

    let mut text = String::new();
    text.push_str(letter.title);
    text.push_str("\n\n");
    text.push_str(&letter.lead_text);
    text.push_str("\n\n");
    match &letter.hero {
        Hero::Code { code, caption } => {
            text.push_str(&format!("    {code}\n\n{caption}\n\n"));
        }
        Hero::Status { label, value } => {
            text.push_str(&format!("{label}: {value}\n\n"));
        }
    }
    for (_, note) in &letter.notes {
        text.push_str("— ");
        text.push_str(note);
        text.push('\n');
    }
    text.push_str(&format!(
        "\n{} {} · {}\n{} {} {}\n",
        lang.pick("Аккаунт", "Account"),
        letter.username,
        stamp,
        lang.pick("Письмо отправлено автоматически сервером", "This email was sent automatically by the"),
        BRAND,
        lang.pick("— отвечать на него не нужно.", "server. No need to reply."),
    ));

    Rendered {
        subject: letter.subject,
        text,
        html,
    }
}

fn ttl_caption(lang: Lang, ttl_secs: u64) -> String {
    let minutes = (ttl_secs / 60).max(1);
    match lang {
        Lang::Ru => format!("Код действует {minutes} минут"),
        Lang::En => format!("The code is valid for {minutes} min"),
    }
}

/// Одна и та же заметка для HTML и текстовой части.
fn note(line: &str) -> (String, String) {
    (line.to_string(), line.to_string())
}

/// Код подтверждения: привязка почты к аккаунту (регистрация или смена).
pub(crate) fn link_code(lang: Lang, username: &str, code: &str, ttl_secs: u64) -> Rendered {
    let lead = |name: &str| match lang {
        Lang::Ru => format!("Введите этот код в приложении, чтобы привязать почту к аккаунту {name}. С ней вы сможете восстановить доступ, если забудете пароль."),
        Lang::En => format!("Enter this code in the app to link this email to the account {name}. It lets you get back in if you forget your password."),
    };
    render(Letter {
        lang,
        subject: lang.pick(
            format!("{code} — код подтверждения почты {BRAND}"),
            format!("{code} is your {BRAND} email verification code"),
        ),
        preheader: lang.pick(
            format!("Ваш код: {code}. Введите его в приложении, чтобы привязать почту."),
            format!("Your code: {code}. Enter it in the app to link your email."),
        ),
        title: lang.pick("Подтвердите почту", "Confirm your email"),
        lead_html: lead(&format!("<strong class=\"zm-ink\" style=\"color:#15171a;font-weight:700;\">{}</strong>", esc(username))),
        lead_text: lead(username),
        hero: Hero::Code { code, caption: ttl_caption(lang, ttl_secs) },
        notes: vec![
            note(lang.pick(
                "Никому не сообщайте код — даже тому, кто представится поддержкой ZaliMessenger. Мы никогда его не спрашиваем.",
                "Don't share the code with anyone, even someone claiming to be ZaliMessenger support. We never ask for it.",
            )),
            note(lang.pick(
                "Не запрашивали код? Просто проигнорируйте письмо: без кода этот адрес к аккаунту не привязать.",
                "Didn't request a code? Just ignore this email: the address can't be linked without it.",
            )),
        ],
        username,
    })
}

/// Код сброса пароля.
pub(crate) fn reset_code(lang: Lang, username: &str, code: &str, ttl_secs: u64) -> Rendered {
    let lead = |name: &str| match lang {
        Lang::Ru => format!("Для аккаунта {name} запросили сброс пароля. Введите код на экране входа, чтобы задать новый."),
        Lang::En => format!("A password reset was requested for the account {name}. Enter the code on the sign-in screen to set a new one."),
    };
    render(Letter {
        lang,
        subject: lang.pick(
            format!("{code} — код для сброса пароля {BRAND}"),
            format!("{code} is your {BRAND} password reset code"),
        ),
        preheader: lang.pick(
            format!("Код для сброса пароля: {code}. Если это были не вы — просто проигнорируйте письмо."),
            format!("Password reset code: {code}. If this wasn't you, just ignore this email."),
        ),
        title: lang.pick("Сброс пароля", "Password reset"),
        lead_html: lead(&format!("<strong class=\"zm-ink\" style=\"color:#15171a;font-weight:700;\">{}</strong>", esc(username))),
        lead_text: lead(username),
        hero: Hero::Code { code, caption: ttl_caption(lang, ttl_secs) },
        notes: vec![
            note(lang.pick(
                "Не запрашивали сброс? Ничего не делайте: пароль останется прежним, а код перестанет действовать сам.",
                "Didn't ask for a reset? Do nothing: your password stays the same and the code expires on its own.",
            )),
            note(lang.pick(
                "Никому не сообщайте код. С ним можно сменить пароль и войти в аккаунт.",
                "Don't share the code. It can be used to change your password and sign in.",
            )),
        ],
        username,
    })
}

/// Уведомление на прежний адрес: к аккаунту привязали другую почту.
pub(crate) fn email_changed_notice(lang: Lang, username: &str, new_email: &str) -> Rendered {
    let masked = mask_email(new_email);
    let lead = |name: &str| match lang {
        Lang::Ru => format!("К аккаунту {name} привязана новая почта. Коды для восстановления пароля больше не будут приходить на этот адрес."),
        Lang::En => format!("A new email was linked to the account {name}. Password recovery codes will no longer be sent to this address."),
    };
    render(Letter {
        lang,
        subject: lang.pick(
            format!("Почта аккаунта {BRAND} изменена"),
            format!("Your {BRAND} account email was changed"),
        ),
        preheader: lang.pick(
            format!("К аккаунту {username} привязана новая почта {masked}."),
            format!("The email {masked} was linked to the account {username}."),
        ),
        title: lang.pick("Почта изменена", "Email changed"),
        lead_html: lead(&format!("<strong class=\"zm-ink\" style=\"color:#15171a;font-weight:700;\">{}</strong>", esc(username))),
        lead_text: lead(username),
        hero: Hero::Status { label: lang.pick("Новая почта", "New email"), value: masked },
        notes: vec![note(lang.pick(
            "Если это сделали не вы — войдите и смените пароль: почту меняют только с текущим паролем, значит он мог стать известен постороннему.",
            "If this wasn't you, sign in and change your password: the email can only be changed with the current password, so someone may know it.",
        ))],
        username,
    })
}

/// Уведомление: пароль сброшен по коду из письма.
pub(crate) fn password_reset_notice(lang: Lang, username: &str) -> Rendered {
    let lead = |name: &str| match lang {
        Lang::Ru => format!("Пароль аккаунта {name} сброшен по коду из письма. Все устройства вышли из аккаунта — войдите на них с новым паролем."),
        Lang::En => format!("The password of the account {name} was reset with an emailed code. All devices have been signed out: sign in on them with the new password."),
    };
    render(Letter {
        lang,
        subject: lang.pick(format!("Пароль {BRAND} изменён"), format!("Your {BRAND} password was changed")),
        preheader: lang.pick(
            format!("Пароль аккаунта {username} сброшен по коду из письма."),
            format!("The password of the account {username} was reset with an emailed code."),
        ),
        title: lang.pick("Пароль изменён", "Password changed"),
        lead_html: lead(&format!("<strong class=\"zm-ink\" style=\"color:#15171a;font-weight:700;\">{}</strong>", esc(username))),
        lead_text: lead(username),
        hero: Hero::Status {
            label: lang.pick("Сеансы", "Sessions"),
            value: lang.pick("Завершены на всех устройствах", "Signed out on all devices").to_string(),
        },
        notes: vec![
            note(lang.pick(
                "Если это были не вы — сразу сбросьте пароль ещё раз через «Забыли пароль?» на экране входа и смените пароль от этой почты.",
                "If this wasn't you, reset the password again right away with “Forgot your password?” on the sign-in screen, and change your email password.",
            )),
            note(lang.pick(
                "Переписки, ключи от которых были только в облаке, можно вернуть: в списке чатов нажмите правой кнопкой на собеседника и выберите «Восстановить переписку».",
                "Chats whose keys were only in the cloud can be restored: right-click the person in the chat list and choose “Restore chat”.",
            )),
        ],
        username,
    })
}

/// Проверочное письмо `zali_server mail test`.
pub(crate) fn test_letter(code: &str) -> Rendered {
    let body = "Это проверочное письмо почтового сервера ZaliMessenger. Если оно дошло во «Входящие», а не в «Спам», — DNS-записи SPF, DKIM и DMARC настроены верно.";
    render(Letter {
        lang: Lang::Ru,
        subject: format!("Проверка почты {BRAND}"),
        preheader: "Если вы видите это письмо — почтовый сервер настроен.".to_string(),
        title: "Почта работает",
        lead_html: body.to_string(),
        lead_text: body.to_string(),
        hero: Hero::Code { code, caption: "Так выглядит код в настоящих письмах".to_string() },
        notes: vec![note("Откройте заголовки письма: в Authentication-Results должны стоять spf=pass и dkim=pass.")],
        username: "проверка",
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn username_is_escaped_in_html() {
        let letter = link_code(Lang::Ru, "<b>x</b>", "123456", 900);
        assert!(!letter.html.contains("<b>x</b>"));
        assert!(letter.html.contains("&lt;b&gt;x&lt;/b&gt;"));
    }

    #[test]
    fn code_is_in_subject_text_and_html_once_in_body() {
        let letter = reset_code(Lang::Ru, "alice", "042137", 900);
        assert!(letter.subject.starts_with("042137"));
        assert!(letter.text.contains("042137"));
        assert!(letter.html.contains(">042137<"));
        assert!(letter.text.contains("15 минут"));
    }

    #[test]
    fn masked_email_hides_the_local_part() {
        assert_eq!(mask_email("alexander@example.com"), "al•••@example.com");
        assert_eq!(mask_email("bob@example.com"), "b•••@example.com");
        let notice = email_changed_notice(Lang::Ru, "alice", "alexander@example.com");
        assert!(!notice.html.contains("alexander@"));
        assert!(!notice.text.contains("alexander@"));
    }

    #[test]
    fn letters_carry_no_links() {
        for letter in [
            link_code(Lang::En, "a", "111111", 900),
            reset_code(Lang::Ru, "a", "111111", 900),
            email_changed_notice(Lang::En, "a", "x@y.zz"),
            password_reset_notice(Lang::Ru, "a"),
        ] {
            assert!(!letter.html.contains("href="), "{}", letter.subject);
            assert!(!letter.html.contains("<img"), "{}", letter.subject);
        }
    }
}

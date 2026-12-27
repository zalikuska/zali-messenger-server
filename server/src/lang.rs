//! Язык текстов, которые клиент не может перевести сам: письма, имена каналов по
//! умолчанию и страница отказа OAuth. Всё остальное сервер пишет по-русски, а
//! переводят клиенты (web/src/modules/i18n/en_server.js).

use axum::http::{header::ACCEPT_LANGUAGE, request::Parts, HeaderMap};
use std::convert::Infallible;

#[derive(Clone, Copy, PartialEq, Eq, Debug, Default)]
pub(crate) enum Lang {
    #[default]
    Ru,
    En,
}

impl Lang {
    /// Правило «какой язык русскоязычный» то же, что у клиентов.
    pub(crate) fn from_tag(tag: &str) -> Self {
        let base = tag.trim().split(['-', '_', ';']).next().unwrap_or("").to_ascii_lowercase();
        match base.as_str() {
            "" | "*" | "ru" | "be" | "kk" | "ky" | "tg" | "uz" => Lang::Ru,
            _ => Lang::En,
        }
    }

    /// Первый язык из `Accept-Language`; без заголовка — русский.
    pub(crate) fn from_headers(headers: &HeaderMap) -> Self {
        headers
            .get(ACCEPT_LANGUAGE)
            .and_then(|value| value.to_str().ok())
            .map(|value| Self::from_tag(value.split(',').next().unwrap_or("")))
            .unwrap_or_default()
    }

    pub(crate) fn pick<T>(self, ru: T, en: T) -> T {
        match self {
            Lang::Ru => ru,
            Lang::En => en,
        }
    }
}

/// `?lang=` от клиента (выбор человека), иначе `Accept-Language`.
#[axum::async_trait]
impl<S: Send + Sync> axum::extract::FromRequestParts<S> for Lang {
    type Rejection = Infallible;

    async fn from_request_parts(parts: &mut Parts, _state: &S) -> Result<Self, Self::Rejection> {
        let explicit = parts
            .uri
            .query()
            .and_then(|query| query.split('&').find_map(|pair| pair.strip_prefix("lang=")));
        Ok(match explicit {
            Some(tag) => Lang::from_tag(tag),
            None => Lang::from_headers(&parts.headers),
        })
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn tags_map_to_two_languages() {
        for tag in ["ru", "ru-RU", "be-BY", "kk", "uz_UZ", ""] {
            assert_eq!(Lang::from_tag(tag), Lang::Ru, "{tag}");
        }
        for tag in ["en", "en-US", "de-DE", "zh"] {
            assert_eq!(Lang::from_tag(tag), Lang::En, "{tag}");
        }
    }

    #[test]
    fn missing_header_means_russian() {
        assert_eq!(Lang::from_headers(&HeaderMap::new()), Lang::Ru);
        let mut headers = HeaderMap::new();
        headers.insert(ACCEPT_LANGUAGE, "en-GB,en;q=0.9,ru;q=0.8".parse().unwrap());
        assert_eq!(Lang::from_headers(&headers), Lang::En);
    }
}

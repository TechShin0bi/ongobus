import { useTranslation as useI18nTranslation } from 'react-i18next';
import { useCallback } from 'react';

export const useTranslation = () => {
  const { t, i18n } = useI18nTranslation();

  const changeLanguage = useCallback(
    (language: string) => {
      i18n.changeLanguage(language);
    },
    [i18n]
  );

  // Type assertion to ensure type safety
  const translate = t as unknown as (key: string, options?: any) => string;
  
  return {
    t: translate,
    i18n,
    changeLanguage,
    currentLanguage: i18n.language,
  };
};



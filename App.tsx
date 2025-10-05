import React, { useState } from 'react';
import Header from './components/Header';
import AiAssistant from './components/AiAssistant';
import { Language } from './types';
import { LeafIcon } from './components/icons/LeafIcon';
import { I18nContext } from './contexts/I18nContext';
import { translations } from './i18n/translations';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('en-US');

  const t = (key: string): string => {
    // Fallback to English if a translation is missing for the current language
    return translations[language]?.[key] || translations['en-US'][key] || key;
  };

  return (
    <I18nContext.Provider value={{ language, t }}>
      <div className="min-h-screen bg-secondary font-sans text-gray-800">
        <Header setLanguage={setLanguage} currentLanguage={language} />
        <main className="p-4 sm:p-6 md:p-8">
          <AiAssistant language={language} />
        </main>
        <footer className="text-center p-4 text-gray-500 text-sm border-t border-gray-200 mt-8">
          <div className="flex items-center justify-center gap-2">
            <LeafIcon className="w-5 h-5 text-primary" />
            <p>{t('footerText')}</p>
          </div>
        </footer>
      </div>
    </I18nContext.Provider>
  );
};

export default App;

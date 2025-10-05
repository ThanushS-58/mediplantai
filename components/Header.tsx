import React, { useContext } from 'react';
import { LeafIcon } from './icons/LeafIcon';
import { LANGUAGES } from '../constants';
import { Language } from '../types';
import { I18nContext } from '../contexts/I18nContext';

interface HeaderProps {
  currentLanguage: Language;
  setLanguage: (language: Language) => void;
}

const Header: React.FC<HeaderProps> = ({ currentLanguage, setLanguage }) => {
  const { t } = useContext(I18nContext);

  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <LeafIcon className="h-8 w-8 text-primary" />
            <h1 className="ml-2 text-2xl font-bold text-gray-800 tracking-tight">
              {t('appTitlePart1')} <span className="text-primary">{t('appTitlePart2')}</span>
            </h1>
          </div>
          <div className="flex items-center">
            <select
              value={currentLanguage}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary-light focus:ring-opacity-50 text-sm"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

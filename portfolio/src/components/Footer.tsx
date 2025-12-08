import React from 'react';
import { useLanguage, TransitionWrapper } from '@/contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="w-full max-w-3xl mx-auto py-12 border-t border-border">
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span><TransitionWrapper>{t('footer.copyright')}</TransitionWrapper></span>
        <span><TransitionWrapper>{t('footer.location')}</TransitionWrapper></span>
      </div>
    </footer>
  );
};

export default Footer;

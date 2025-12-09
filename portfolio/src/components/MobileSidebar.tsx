import React, { useState } from 'react';
import { Menu, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useLanguage, TransitionWrapper } from '@/contexts/LanguageContext';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';

const MobileSidebar: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    setOpen(false);
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 300);
  };

  const navItems = [
    { key: 'nav.projects', sectionId: 'projects' },
    { key: 'nav.research', sectionId: 'research' },
    { key: 'nav.about', sectionId: 'about' },
  ];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="w-64 bg-background border-l border-border">
        <div className="flex flex-col h-full py-6">
          <div className="flex items-center justify-between mb-8">
            <span className="font-serif text-lg font-medium text-foreground">Menu</span>
          </div>

          <nav className="flex flex-col gap-4 flex-1">
            {navItems.map((item) => (
              <button
                key={item.sectionId}
                onClick={() => scrollToSection(item.sectionId)}
                className="text-left text-muted-foreground hover:text-foreground transition-colors py-2 border-b border-border/50"
              >
                <TransitionWrapper>{t(item.key)}</TransitionWrapper>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4 pt-6 border-t border-border">
            <button
              onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')}
              className="px-3 py-1.5 text-sm font-medium border border-border rounded hover:bg-secondary transition-colors"
              aria-label="Toggle language"
            >
              {language === 'pt' ? 'EN' : 'PT'}
            </button>
            
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileSidebar;

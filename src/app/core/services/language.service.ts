import { Injectable } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { BehaviorSubject } from 'rxjs';
import { Lang, TRANSLATIONS, TranslationSchema } from '../i18n/translations';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private readonly storageKey = 'lang';
  private readonly langSubject = new BehaviorSubject<Lang>('es');
  readonly lang$ = this.langSubject.asObservable();

  constructor(private titleService: Title) {
    this.initLanguage();
  }

  get currentLang(): Lang {
    return this.langSubject.value;
  }

  get t(): TranslationSchema {
    return TRANSLATIONS[this.langSubject.value];
  }

  private initLanguage(): void {
    const saved = this.getStoredLang();
    const browserLang =
      typeof navigator !== 'undefined' && navigator.language?.startsWith('en')
        ? 'en'
        : 'es';
    const lang: Lang = saved === 'es' || saved === 'en' ? saved : browserLang;
    this.setLanguage(lang, false);
  }

  toggleLanguage(): void {
    this.setLanguage(this.langSubject.value === 'es' ? 'en' : 'es');
  }

  setLanguage(lang: Lang, persist = true): void {
    this.langSubject.next(lang);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
    if (persist) {
      try {
        localStorage.setItem(this.storageKey, lang);
      } catch {
        // ignore storage errors
      }
    }
  }

  setPageTitle(pageKey: 'home' | 'cv' | 'projects'): void {
    this.titleService.setTitle(TRANSLATIONS[this.langSubject.value].titles[pageKey]);
  }

  private getStoredLang(): string | null {
    try {
      return localStorage.getItem(this.storageKey);
    } catch {
      return null;
    }
  }
}

import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly storageKey = 'theme';
  private readonly darkModeSubject = new BehaviorSubject<boolean>(false);
  readonly isDark$ = this.darkModeSubject.asObservable();

  constructor() {
    this.initTheme();
  }

  private initTheme(): void {
    const saved = this.getStoredTheme();
    const prefersDark =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = saved ? saved === 'dark' : prefersDark;
    this.applyTheme(isDark);
  }

  toggleTheme(): void {
    const next = !this.darkModeSubject.value;
    this.applyTheme(next);
    try {
      localStorage.setItem(this.storageKey, next ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }

  private applyTheme(isDark: boolean): void {
    this.darkModeSubject.next(isDark);
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', isDark);
    }
  }

  private getStoredTheme(): string | null {
    try {
      return localStorage.getItem(this.storageKey);
    } catch {
      return null;
    }
  }
}

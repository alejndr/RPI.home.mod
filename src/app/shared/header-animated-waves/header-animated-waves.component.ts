import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { LanguageService } from 'src/app/core/services/language.service';
import { ThemeService } from 'src/app/core/services/theme.service';
import { IButtonConfig } from '../horizontal-button-list/horizontal-button-list.component';

@Component({
  selector: 'header-animated-waves',
  templateUrl: './header-animated-waves.component.html',
  styleUrls: ['./header-animated-waves.component.scss'],
})
export class HeaderAnimatedWavesComponent implements OnInit, OnDestroy {
  buttons: Array<IButtonConfig> = [];
  private readonly destroy$ = new Subject<void>();

  constructor(
    public languageService: LanguageService,
    public themeService: ThemeService
  ) {}

  ngOnInit(): void {
    this.languageService.lang$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.updateButtons());
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private updateButtons(): void {
    const nav = this.languageService.t.nav;
    this.buttons = [
      { title: nav.home, route: '/' },
      { title: nav.cv, route: '/cv' },
      { title: nav.projects, route: '/projects' },
    ];
  }
}

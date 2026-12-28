import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { fadeInAnimation } from 'src/app/core/animations/fadeIn';
import { LanguageService } from 'src/app/core/services/language.service';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  animations: [fadeInAnimation],
  host: { '[@fadeInAnimation]': '' },
})
export class ProjectsComponent implements OnInit, OnDestroy {
  private readonly destroy$ = new Subject<void>();

  constructor(public languageService: LanguageService) {}

  ngOnInit(): void {
    this.languageService.lang$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.languageService.setPageTitle('projects'));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

import { Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Subject, takeUntil } from 'rxjs';
import { fadeInAnimation } from 'src/app/core/animations/fadeIn';
import { LanguageService } from 'src/app/core/services/language.service';
import { IAppState } from 'src/app/state/app.state';
import { selectUser } from 'src/app/state/user/user.selectors';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  animations: [fadeInAnimation],
  host: { '[@fadeInAnimation]': '' },
})
export class HomeComponent implements OnInit, OnDestroy {
  email = 'alejandro.iamv@gmail.com';
  readonly coreStack = [
    'Angular',
    'TypeScript',
    'RxJS',
    'NgRx',
    'Tailwind CSS',
    'REST APIs',
    'Micro Frontends',
    'Docker',
    'Nginx',
  ];

  private readonly destroy$ = new Subject<void>();

  constructor(
    public languageService: LanguageService,
    private store: Store<IAppState>
  ) {}

  ngOnInit(): void {
    this.languageService.lang$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.languageService.setPageTitle('home'));

    this.store
      .select(selectUser)
      .pipe(takeUntil(this.destroy$))
      .subscribe((user) => {
        if (user?.email) {
          this.email = user.email;
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

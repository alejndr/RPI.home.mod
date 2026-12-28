import { Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Subject, takeUntil } from 'rxjs';
import { fadeInAnimation } from 'src/app/core/animations/fadeIn';
import { LanguageService } from 'src/app/core/services/language.service';
import { IAppState } from 'src/app/state/app.state';
import { selectUser } from 'src/app/state/user/user.selectors';

@Component({
  selector: 'app-cv',
  templateUrl: './cv.component.html',
  styleUrls: ['./cv.component.scss'],
  animations: [fadeInAnimation],
  host: { '[@fadeInAnimation]': '' },
})
export class CvComponent implements OnInit, OnDestroy {
  email = 'alejandro.iamv@gmail.com';
  copied = false;
  private readonly destroy$ = new Subject<void>();

  constructor(
    public languageService: LanguageService,
    private store: Store<IAppState>
  ) {}

  ngOnInit(): void {
    this.languageService.lang$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.languageService.setPageTitle('cv'));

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

  printCv(): void {
    window.print();
  }

  copyEmail(): void {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(this.email).then(() => {
        this.copied = true;
        setTimeout(() => (this.copied = false), 2000);
      });
    } else {
      window.location.href = `mailto:${this.email}`;
    }
  }
}

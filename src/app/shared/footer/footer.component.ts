import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { first } from 'rxjs';
import { LanguageService } from 'src/app/core/services/language.service';
import { IAppState } from 'src/app/state/app.state';
import { selectUser } from 'src/app/state/user/user.selectors';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  readonly currentYear = new Date().getFullYear();
  copied = false;
  private email = 'alejandro.iamv@gmail.com';

  constructor(
    public languageService: LanguageService,
    private store: Store<IAppState>
  ) {
    this.store
      .select(selectUser)
      .pipe(first())
      .subscribe((user) => {
        if (user?.email) {
          this.email = user.email;
        }
      });
  }

  copyEmail(): void {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(this.email).then(() => this.showCopied());
    } else {
      window.location.href = `mailto:${this.email}`;
    }
  }

  private showCopied(): void {
    this.copied = true;
    setTimeout(() => (this.copied = false), 2000);
  }
}

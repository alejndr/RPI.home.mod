import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { IAppState } from './state/app.state';
import { setUser } from './state/user/user.actions';
import { IUser } from './state/user/user.models';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  title = 'Alejndr';

  constructor(private store: Store<IAppState>) {}

  ngOnInit(): void {
    this.setUserData();
  }

  private setUserData(): void {
    const user: IUser = {
      id: '777',
      username: 'Alejndr',
      email: 'alejandro.iamv@gmail.com',
    };

    this.store.dispatch(setUser({ userInfo: user }));
  }
}

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { StoreModule } from '@ngrx/store';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { IAppState } from './state/app.state';
import { userReducers } from './state/user/user.reducers';
import { HomeComponent } from './modules/home/home.component';
import { CvComponent } from './modules/cv/cv.component';
import { ProjectsComponent } from './modules/projects/projects.component';
import { HorizontalButtonListComponent } from './shared/horizontal-button-list/horizontal-button-list.component';
import { HeaderAnimatedWavesComponent } from './shared/header-animated-waves/header-animated-waves.component';
import { FooterComponent } from './shared/footer/footer.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    CvComponent,
    ProjectsComponent,
    HorizontalButtonListComponent,
    HeaderAnimatedWavesComponent,
    FooterComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    StoreModule.forRoot<IAppState>({
      user: userReducers,
    }),
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}

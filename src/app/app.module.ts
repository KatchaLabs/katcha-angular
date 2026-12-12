import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
// import { KatchaAngularModule, KatchaAngularComponent } from 'katcha-angular';
import { KatchaAngularModule } from '../../projects/katcha-angular/src/lib/katcha-angular.module';


@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    BrowserModule,
    KatchaAngularModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

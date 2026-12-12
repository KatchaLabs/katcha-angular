import { Component, ViewChild, ElementRef } from '@angular/core';
// import { KatchaAngularComponent } from 'katcha-angular';
import { KatchaAngularComponent } from '../../projects/katcha-angular/src/lib/katcha-angular.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',

})

export class AppComponent {

  @ViewChild(KatchaAngularComponent)
  private widget!: KatchaAngularComponent;
  
  // public ngOnInit(){
  //   // this.theBoundCallback = this.theCallback.bind(this);
  // }

  exec(){
    this.widget.execute();
  }
  callbackFunction(token:any){
    console.log(token)
  } 
  renderCallback(){
    console.log("rendered:)")
  }
  expireCallback(){
    console.log("expire")
  }
}

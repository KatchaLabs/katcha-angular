# Angular Katcha Component Library

## Description
Katcha Component Library for Angular.

[Katcha](https://docs.katcha.eu/) is a drop-replacement for reCAPTCHA and hCaptcha that protects user privacy, rewards websites, and helps companies get their data labeled.

Sign up at [Katcha](https://docs.katcha.eu/) to get your sitekey today. You need a **sitekey** to use this library.

## Installation
You can install this library via npm with:

```javascript
npm install @katcha/angular
```

## Usage

This file is common for 3 examples below:
```javascript
/// X.module.ts

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { KatchaAngularModule } from '@katcha/angular';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    KatchaAngularModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
```

- Basic:
```javascript
/// X.component.ts
import { Component, ViewChild } from '@angular/core';
import { KatchaAngularComponent } from '@katcha/angular';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',

})

export class AppComponent {

  @ViewChild(KatchaAngularComponent)
  private widget!: KatchaAngularComponent;

  exec(){
    this.widget.execute();
  }

  callbackFunction(){
  } 
  
  renderCallback(){
  } 
}

```

```javascript
/// X.component.html

<lib-katcha-angular 
    #widget 
    site_key="YOUR_SITE_KEY"
    [callback]="callbackFunction"
    [rendered_callback]="renderCallback"
    [invisible]="false"
    [lang]="'en'"   
    [theme]="'dark'">
</lib-katcha-angular>


```

- Invisible:
```javascript
/// X.component.ts

import { Component, ViewChild, ElementRef } from '@angular/core';
import { KatchaAngularComponent } from '@katcha/angular';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})

export class AppComponent {

  @ViewChild(KatchaAngularComponent)
  private widget!: KatchaAngularComponent;

  renderCaptcha() {
    this.widget.execute();
  }
  resetCaptcha(){
    this.widget.resetCaptcha();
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
```
```javascript
/// X.component.html

<button (click)="renderCaptcha()">Load Captcha</button>
<button (click)="resetCaptcha()">Reset Captcha</button>

<lib-katcha-angular 
    #widget 
    site_key="YOUR_SITE_KEY"
    [callback]="callbackFunction"
    [rendered_callback]="renderCallback"
    [expired_callback]="expireCallback"
    [invisible]="true"
    [lang]="'fa'"  
    [color]="'pink'"> 
</lib-katcha-angular>
```

- Invisible with promise:
```javascript
/// X.component.ts
import { Component, ViewChild } from '@angular/core';
import { KatchaAngularComponent } from '@katcha/angular';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})

export class AppComponent {

  @ViewChild(KatchaAngularComponent)
  private widget!: KatchaAngularComponent;

  renderCaptcha() {
    this.widget.execute().then(({ katcha_token }: { katcha_token: string }) => {
      //captcha solved
      console.log(katcha_token);
    })
  }
  resetCaptcha(){    
    this.widget.resetCaptcha();
  }

  expireCallback(){
    console.log("expire")
  }
}
```

```javascript
/// X.component.html

<button (click)="renderCaptcha()">Load Captcha</button>
<button (click)="resetCaptcha()">Reset Captcha</button>

<lib-katcha-angular 
    #widget 
    site_key="YOUR_SITE_KEY"
    [expired_callback]="expireCallback"
    [invisible]="true"
    [lang]="'fa'"  
    [color]="'pink'"> 
</lib-katcha-angular>
```



## Props

| Name | Values/Type | Required	| Default	 | Description |
|--------|--------|--------|--------|--------|
|    site_key    |    string   |    Yes   |    -   |    This is your sitekey, this allows you to load captcha. If you need a sitekey, please visit [Katcha](https://docs.katcha.eu/), and sign up to get your sitekey   |
|    invisible    |    Boolean    |  NO  |  False | This allows you to use invisible captcha for you forms |
|    lang    |    string    |  NO  |  persion  | This allows you to choose language by this prop. you can choose 'en' or 'fa' for english and persion language | 
|    theme    |    string    |  NO  |  light  | This allows you to choose theme for your widget. The themes are light and dark  | 
| color               | String      | No       | normal                               | Color of every colored element in widget and challenge.                                                                                                               |
| api_url             | String      | No       | https://widget.katcha.eu/1/api.js | This allows you to change default widget api.  
|    callback    |    Function    |  NO  |  null  | This function would be called after solving captcha |  
|    rendered_callback    |    Function    |  NO  |  null  | This function would be called after rendering captcha |  
|    error_callback    |    Function    |  NO  |  null  | This function would be called after error |  
|    reset_callback    |    Function    |  NO  |  null  | This function would be called after reseting captcha |  
|    expired_callback    |    Function    |  NO  |  null  | This function would be called after expiring |  
|    chlexpired_callback    |    Function    |  NO  |  null  | This function would be called after challange expiration |  


## Methods

| Method | Description |
|--------|--------|
|    execute    |    Programmatically trigger a challenge request. You can use this, to load invisible captcha after trigger a button  |
|    resetCaptcha    |    	Reset the current challenge    |


## How to publish this package
`cd projects`
then change package.json version and `npm run build`
back to root folder
`cd dist/katcha-angular` and `npm publish`

import { AfterViewInit, Component, Input } from '@angular/core';

declare global {
  interface Window {
    katchaWidgetLoading?: Promise<void>;
  }
}

@Component({
  selector: 'lib-katcha-angular',
  template: '<div id={{id}} href="katcha"></div>',
})
export class KatchaAngularComponent implements AfterViewInit {
  constructor() {}

  @Input() public callback: Function;
  @Input() public rendered_callback : Function;
  @Input() public error_callback : Function;
  @Input() public reset_callback : Function;
  @Input() public expired_callback : Function;
  @Input() public chlexpired_callback : Function;
  @Input() site_key = '';
  @Input() lang = 'fa';
  @Input() theme = 'light';
  @Input() invisible = false;
  @Input() color = 'normal';
  @Input() api_url: string = 'https://widget.katcha.eu/1/api.js';

  id = 'katcha-widget-' + Math.random().toString(36).slice(2);
  widget_id: string = '';

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') return;
    if ((window as any).katcha) {
      this.loadCaptcha();
      return;
    }

    let script = document.head.querySelector<HTMLScriptElement>('#katcha-script');
    if (!script || !window.katchaWidgetLoading) {
      const isNew = !script;
      if (!script) {
        script = document.createElement('script');
        script.src = this.api_url;
        script.id = 'katcha-script';
        script.defer = true;
      }
      const element = script;
      window.katchaWidgetLoading = new Promise<void>((resolve, reject) => {
        element.addEventListener('load', () => resolve(), { once: true });
        element.addEventListener('error', () => {
          element.remove();
          delete window.katchaWidgetLoading;
          reject(new Error('Failed to load the Katcha widget'));
        }, { once: true });
      });
      if (isNew) document.head.appendChild(element);
    }
    window.katchaWidgetLoading
      .then(() => {
        if (document.getElementById(this.id)) this.loadCaptcha();
      })
      .catch((error: unknown) => this.error_callback?.(error));
  }

  registerCallback() {
    if (this.callback){
      (window as { [key: string]: any })['katcha_callback_' + this.id] =
        this.callback;
    }
    if (this.rendered_callback)
      (window as { [key: string]: any })[
        'katcha_rendered_callback_' + this.id
      ] = this.rendered_callback;
    if (this.error_callback)
      (window as { [key: string]: any })[
        'katcha_error_callback_' + this.id
      ] = this.error_callback;
    if (this.reset_callback)
      (window as { [key: string]: any })[
        'katcha_reset_callback_' + this.id
      ] = this.reset_callback;
    if (this.expired_callback)
      (window as { [key: string]: any })[
        'katcha_expired_callback_' + this.id
      ] = this.expired_callback;
    if (this.chlexpired_callback)
      (window as { [key: string]: any })[
        'katcha_chlexpired_callback_' + this.id
      ] = this.chlexpired_callback;
  }
  loadCaptcha() {
    this.registerCallback()
    const widgetId = (window as any).katcha.render('#' + this.id, {
      'site-key': this.site_key,
      lang: this.lang,
      theme: this.theme,
      size: this.invisible ? 'invisible' : '',
      callback:this.callback?'katcha_callback_' + this.id :null,
      rendered_callback:this.rendered_callback?'katcha_rendered_callback_' + this.id :null,
      error_callback:this.error_callback?'katcha_error_callback_' + this.id:null ,
      reset_callback:this.reset_callback?'katcha_reset_callback_' + this.id:null ,
      expired_callback:this.expired_callback?'katcha_expired_callback_' + this.id:null ,
      chlexpired_callback:this.chlexpired_callback?'katcha_chlexpired_callback_' + this.id:null ,
      color: this.color,
    });
    this.widget_id = widgetId;
  }

  getRandomID() {
    return (
      new Date().getTime().toString(36) + Math.random().toString(36).slice(2)
    );
  }


  resetCaptcha() {
    return (window as any).katcha.reset(this.widget_id);
  }

  execute() {
    return (window as any).katcha.execute(this.widget_id);
  }
}

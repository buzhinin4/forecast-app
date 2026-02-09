import { Injectable, signal } from '@angular/core';

type Localization = 'ru' | 'us';

@Injectable({
  providedIn: 'root',
})
export class LocalizeService {
  private _localization = signal<Localization>(this.loadLocalization());
  public readonly localization = this._localization.asReadonly();

  private loadLocalization(): Localization {
    const json = localStorage.getItem('localization');
    try {
      return json ? JSON.parse(json) : 'us';
    } catch {
      return 'us';
    }
  }

  public setLocalization(): void {
    const currentPath = window.location.pathname;
    let newPath = currentPath;

    let oldLocalization: Localization = this._localization() === 'us' ? 'us' : 'ru';

    if (currentPath.startsWith(`/${oldLocalization}/`)) {
      newPath = currentPath.replace(`/${oldLocalization}/`, `/${this._localization()}/`);
    } else {
      newPath = `/${this._localization()}${currentPath}`;
    }

    window.location.href = newPath;
  }

  public toggleLocalization(): void {
    this._localization.update((current) => {
      let newLocalization: Localization = current === 'us' ? 'ru' : 'us';

      localStorage.setItem('localization', newLocalization);
      return newLocalization;
    });
    this.setLocalization();
  }
}

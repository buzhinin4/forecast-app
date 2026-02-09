import { Directive, HostListener, Optional, Self } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[addTrim]',
})
export class AddTrim {
  constructor(@Optional() @Self() private ngControl: NgControl) {}
  @HostListener('blur')
  onBlur() {
    const value = this.ngControl?.control?.value;

    if (typeof value === 'string') {
      const trimmed = value.trim();

      if (trimmed !== value) {
        this.ngControl.control?.setValue(trimmed);
      }
    }
  }
}

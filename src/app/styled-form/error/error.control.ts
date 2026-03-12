import { JsonPipe } from '@angular/common';
import { Component, effect, input, model } from '@angular/core';
import { FormValueControl, ValidationError } from '@angular/forms/signals';

@Component({
  standalone: true,
  imports: [],
  selector: 'app-error',
  template: `
    @if (invalid() && touched()) {
      @for (err of errors(); track err.kind) {
        <div class="error">
          {{ err.message }}
        </div>
      }
    }
  `,
  styles: `
    :host {
      display: block;
      transition: 0.4s;
    }

    .error {
      display: grid;
      font: var(--tui-font-text-s);
      color: var(--tui-text-negative);
      overflow-wrap: break-word;
    }
  `
})

export class ErrorControl implements FormValueControl<any> {
  readonly value = model<any>(null);
  readonly invalid = model<boolean>(false);
  readonly touched = model<boolean>(false);
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
}

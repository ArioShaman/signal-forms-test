import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, model } from '@angular/core';
import { FormField, FormValueControl, FormRoot, form, required, FORM_FIELD } from '@angular/forms/signals';
import { ILegalData } from '../styled-form';
import { TuiForm } from '@taiga-ui/layout';
import { ErrorControl } from '../error';

@Component({
  standalone: true,
  imports: [FormField, ErrorControl],
  selector: 'legal-form',
  hostDirectives: [TuiForm],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <fieldset>
      <div class="stack">
        <tui-textfield
          data-size="m"
          tuiIcons
        >
          <input
            tuiTextfield
            tuiAppearance
            data-appearance="textfield"
            placeholder="ИНН"
            [formField]="legalForm.inn"
          />
          <label tuiLabel>ИНН</label>
        </tui-textfield>

        <app-error [formField]="legalForm.inn"/>
      </div>

      <div class="stack">
        <tui-textfield
          data-size="m"
          tuiIcons
        >
          <input
            tuiTextfield
            tuiAppearance
            data-appearance="textfield"
            placeholder="ИНН"
            [formField]="legalForm.ogrn"
          />
          <label tuiLabel>ОГРН</label>
        </tui-textfield>

        <app-error [formField]="legalForm.ogrn"/>
      </div>
    </fieldset>
  `,
  styles: `
    :host {
      display: block;
    }
  `
})
export class LegalForm implements FormValueControl<ILegalData> {
  private readonly field = inject(FormField<ILegalData>);

  readonly value = model<ILegalData>({
    inn: '',
    ogrn: ''
  });

  legalForm = form(this.value, (fieldPath) => {
    required(fieldPath.inn, {message: 'ИНН обязательное'});
    required(fieldPath.ogrn, {message: 'ОГРН обязательное'});
  })


  ngOnInit(): void {
    const state = this.field.state();

    console.log('cock', state);
    console.log('cock2', state.controlValue());
  }
}
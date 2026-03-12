import { Component, CUSTOM_ELEMENTS_SCHEMA, signal } from '@angular/core';
import { form, FormField, required, submit, FormRoot, hidden } from '@angular/forms/signals';
import { TuiForm } from '@taiga-ui/layout';
import { ErrorControl } from './error';
import { LegalForm } from './legal-form';
import { JsonPipe } from '@angular/common';
import { TuiBlock, TuiSwitch } from '@taiga-ui/kit';

export interface ILegalData {
  inn: string;
  ogrn: string;
}

interface IPersonalData {
  lastName: string;
  firstName: string;
  isLegalUnit: boolean;
  legalData: ILegalData
}
@Component({
  standalone: true,
  imports: [
    FormField,
    FormRoot,
    TuiForm,
    ErrorControl,
    LegalForm,
    FormRoot,
    TuiSwitch,
    TuiBlock,
    JsonPipe
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  selector: 'styled-form',
  templateUrl: 'styled-form.html',
  styleUrl: 'styled-form.less'
})
export class StyledForm {
  readonly personalDataModel = signal<IPersonalData>({
    lastName: '',
    firstName: '',
    isLegalUnit: false,
    legalData: {
      inn: '',
      ogrn: ''
    }
  });

  personalForm = form(this.personalDataModel, (fieldPath) => {
    required(fieldPath.firstName, {message: 'Имя обязательное'});
    required(fieldPath.lastName, {message: 'Фамилия обязательное'});
    hidden(fieldPath.legalData, ({valueOf}) => valueOf(fieldPath.isLegalUnit));
  });

  onSubmit(event: Event) {
    event.preventDefault();

    submit(this.personalForm, async () => {
      const credentials = this.personalDataModel();
      console.log('Logging in with:', credentials);
    });
  }
}
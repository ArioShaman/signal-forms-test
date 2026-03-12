import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StyledForm } from './styled-form';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, StyledForm],
  templateUrl: './app.html',
  styleUrl: './app.less'
})
export class App {
  protected readonly title = signal('form-tutorial');
}

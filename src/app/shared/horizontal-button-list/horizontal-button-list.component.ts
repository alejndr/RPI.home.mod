import { Component, Input } from '@angular/core';

export interface IButtonConfig {
  title: string;
  route: string;
}

@Component({
  selector: 'button-list',
  templateUrl: './horizontal-button-list.component.html',
  styleUrls: ['./horizontal-button-list.component.scss'],
})
export class HorizontalButtonListComponent {
  @Input() buttons: Array<IButtonConfig> = [];
}

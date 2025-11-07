import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import {
  PoMenuItem,
  PoMenuModule,
  PoPageModule,
  PoToolbarModule,
} from '@po-ui/ng-components';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    PoToolbarModule,
    PoMenuModule,
    PoPageModule
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  readonly menus: Array<PoMenuItem> = [
    { label: 'Cadastro do Grupo'  , action: this.onClick.bind(this), icon: 'po-icon-clipboard', shortLabel: 'Cadastro' },
    { label: 'Ajusda (Help)'      , action: this.onClick.bind(this), icon: 'po-icon-help', shortLabel: 'Ajuda'   },
    { label: 'Sair'               , action: this.onClick.bind(this), icon: 'po-icon-exit', shortLabel: 'Sair'    },
  ];

  private onClick() {
    alert('Clicked in menu item');
  }
 
}

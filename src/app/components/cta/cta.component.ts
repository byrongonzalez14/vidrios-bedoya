import { Component } from '@angular/core';
import { WHATSAPP_GENERAL } from '../../site';

@Component({
  selector: 'app-cta',
  standalone: false,
  templateUrl: './cta.component.html',
  styleUrl: './cta.component.scss'
})
export class CtaComponent {
  readonly whatsapp = WHATSAPP_GENERAL;
}

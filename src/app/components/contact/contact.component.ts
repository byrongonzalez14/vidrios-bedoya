import { Component } from '@angular/core';
import { CONTACT_INFO, whatsappLink } from '../../site';

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  readonly info = CONTACT_INFO;

  readonly chips = [
    'Vidrio templado', 'Espejos', 'Mamparas',
    'Marquetería', 'Reparaciones', 'Instalación', 'Otro'
  ];

  selected = new Set<string>();

  form = { name: '', phone: '', email: '', message: '' };

  sent = false;
  error = '';
  /** Se guarda para ofrecer el enlace de respaldo si el navegador bloquea la ventana. */
  waUrl = '';

  toggleChip(chip: string): void {
    if (this.selected.has(chip)) {
      this.selected.delete(chip);
    } else {
      this.selected.add(chip);
    }
  }

  /**
   * No hay base de datos: armamos el mensaje y abrimos WhatsApp.
   * El mensaje solo llega cuando la persona pulsa enviar allá.
   */
  submit(): void {
    const name = this.form.name.trim();
    const message = this.form.message.trim();
    const phone = this.form.phone.trim();
    const email = this.form.email.trim();

    if (!name || !message || (!phone && !email)) {
      this.error = 'Escriba su nombre, su mensaje y un teléfono o correo para poder responderle.';
      return;
    }

    const services = this.chips.filter(c => this.selected.has(c));
    const lines = [`Hola, soy ${name}.`];
    if (services.length) {
      lines.push(`Servicio: ${services.join(', ')}`);
    }
    if (phone) {
      lines.push(`Teléfono: ${phone}`);
    }
    if (email) {
      lines.push(`Correo: ${email}`);
    }
    lines.push('', message);

    this.waUrl = whatsappLink(lines.join('\n'));
    window.open(this.waUrl, '_blank');

    this.error = '';
    this.sent = true;
  }

  reset(): void {
    this.sent = false;
    this.error = '';
    this.form = { name: '', phone: '', email: '', message: '' };
    this.selected.clear();
  }
}

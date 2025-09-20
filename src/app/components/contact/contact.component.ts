import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  };

  onSubmit() {
    if (this.isFormValid()) {
      // Aquí se podría integrar con un servicio de email o backend
      console.log('Formulario enviado:', this.formData);
      
      // Crear mensaje para WhatsApp con los datos del formulario
      const whatsappMessage = `Hola, soy ${this.formData.name}. 
${this.formData.message}
      
Datos de contacto:
- Email: ${this.formData.email}
- Teléfono: ${this.formData.phone}
- Servicio de interés: ${this.formData.service}`;
      
      const whatsappUrl = `https://wa.me/573117830179?text=${encodeURIComponent(whatsappMessage)}`;
      window.open(whatsappUrl, '_blank');
      
      // Limpiar formulario
      this.resetForm();
      
      alert('¡Mensaje enviado! Te hemos redirigido a WhatsApp para continuar la conversación.');
    }
  }

  private isFormValid(): boolean {
    return this.formData.name.trim() !== '' && 
           this.formData.email.trim() !== '' && 
           this.formData.message.trim() !== '';
  }

  private resetForm() {
    this.formData = {
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    };
  }
}

import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { CarritoService } from '../../../core/services/carrito.service';
import { ItemCarrito } from '../../../core/models/item-carrito.model';

@Component({
  selector: 'app-carrito',
  imports: [CurrencyPipe, RouterLink, ButtonModule, DividerModule],
  templateUrl: './carrito.html',
  styles: ``,
})
export class Carrito {
  protected carritoService = inject(CarritoService);
  private confirmationService = inject(ConfirmationService);
  private toastService = inject(MessageService);

  sumar(item: ItemCarrito) {
    // Si se pasa del stock queda en el máximo y aviso (Notion: CU-CC-C-003)
    if (item.cantidad >= item.producto.stock) {
      this.carritoService.cambiarCantidad(item.producto.id!, item.producto.stock);
      this.toastService.add({ severity: 'warn', summary: `Solo quedan ${item.producto.stock} unidades en stock`, life: 3000 });
      return;
    }

    this.carritoService.cambiarCantidad(item.producto.id!, item.cantidad + 1);
  }

  restar(item: ItemCarrito) {
    // Llegar a cero es lo mismo que eliminarlo
    if (item.cantidad === 1) {
      this.eliminar(item);
      return;
    }

    this.carritoService.cambiarCantidad(item.producto.id!, item.cantidad - 1);
  }

  subtotal(item: ItemCarrito): number {
    return item.producto.precio * item.cantidad;
  }

  eliminar(item: ItemCarrito) {
    this.confirmationService.confirm({
      message: `¿Querés sacar "${item.producto.nombre}" del carrito?`,
      header: 'Confirmación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.carritoService.eliminar(item.producto.id!);
        this.toastService.add({ severity: 'success', summary: 'Producto eliminado del carrito', life: 3000 });
      }
    });
  }

  vaciar() {
    this.confirmationService.confirm({
      message: '¿Estás seguro de vaciar el carrito?',
      header: 'Confirmación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.carritoService.vaciar();
        this.toastService.add({ severity: 'success', summary: 'Carrito vacío', life: 3000 });
      }
    });
  }
}

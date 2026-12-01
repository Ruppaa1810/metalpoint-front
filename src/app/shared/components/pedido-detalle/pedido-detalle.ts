import { Component, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Pedido } from '../../../core/models/pedido.model';

@Component({
  selector: 'app-pedido-detalle',
  imports: [CurrencyPipe, ],
  templateUrl: './pedido-detalle.html',
  styles: ``,
})
export class PedidoDetalle {
  // INPUT: el componente padre (Mis pedidos o el panel admin) le pasa el pedido a mostrar
  pedido = input.required<Pedido>();
}

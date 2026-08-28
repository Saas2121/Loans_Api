import { Injectable } from '@nestjs/common';
import { Order } from './orders.interface';

@Injectable()
export class OrdersService {

    private orders: Order[] = [
        {
            id: 1,
            customer: 'John Doe',
            item: 'Coffee',
            status: 'pending',
        },

        {
            id: 2,
            customer: 'Jane Smith',
            item: 'Tea',
            status: 'ready',

        }
    ];


    getAllOrders(): Order[] {
        return this.orders;
    }

}

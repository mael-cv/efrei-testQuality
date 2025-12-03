import { CreateOrderRepository } from './createOrderRepository';
import { Order, OrderStatus } from '../Order';
import {
    MIN_PRODUCTS,
    MAX_PRODUCTS,
    MIN_TOTAL_PRICE,
    MAX_TOTAL_PRICE
} from '../constants';

export class CreateOrderUseCase {
    private readonly orderRepository: CreateOrderRepository;

    constructor(orderRepository: CreateOrderRepository) {
        this.orderRepository = orderRepository;
    }

    async execute({
        productIds,
        totalPrice
    }: {
        productIds: number[];
        totalPrice: number;
    }): Promise<void> {
        // validations - early returns / semantic variables
        const productsCount = Array.isArray(productIds) ? productIds.length : 0;

        if (productsCount < MIN_PRODUCTS) {
            throw new Error(`Au moins ${MIN_PRODUCTS} produit requis`);
        }

        if (productsCount > MAX_PRODUCTS) {
            throw new Error(`Pas plus de ${MAX_PRODUCTS} produits autorisés`);
        }

        if (typeof totalPrice !== 'number' || Number.isNaN(totalPrice)) {
            throw new Error('Prix total invalide');
        }

        if (totalPrice < MIN_TOTAL_PRICE) {
            throw new Error(`Le prix total doit être au moins ${MIN_TOTAL_PRICE}€`);
        }

        if (totalPrice > MAX_TOTAL_PRICE) {
            throw new Error(`Le prix total ne peut dépasser ${MAX_TOTAL_PRICE}€`);
        }

        const order = new Order();
        order.productIds = productIds;
        order.totalPrice = totalPrice;
        order.status = OrderStatus.PENDING;
        // createdAt will be set by the database via @CreateDateColumn, but set a fallback
        order.createdAt = new Date();

        try {
            await this.orderRepository.save(order);
        } catch (error) {
            throw new Error('Erreur lors de la création de la commande');
        }
    }
}

import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface OrderItem {
    productId: bigint;
    quantity: bigint;
    price: bigint;
}
export interface ContactUsForm {
    submissionTimestamp: bigint;
    name: string;
    message: string;
    phone: string;
}
export interface Order {
    id: bigint;
    customerName: string;
    total: bigint;
    customerPhone: string;
    paymentOption: PaymentOption;
    deliveryOption: DeliveryOption;
    customerAddress: string;
    timestamp: bigint;
    customerPincode: string;
    items: Array<OrderItem>;
}
export interface Product {
    id: bigint;
    name: string;
    description: string;
    imageUrl: string;
    category: string;
    discountPrice?: bigint;
    price: bigint;
}
export enum DeliveryOption {
    standard = "standard"
}
export enum PaymentOption {
    upi = "upi",
    cashOnDelivery = "cashOnDelivery",
    card = "card"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addContactUsForm(name: string, phone: string, message: string): Promise<bigint>;
    addOrder(customerName: string, customerPhone: string, customerAddress: string, customerPincode: string, items: Array<OrderItem>, total: bigint, deliveryOption: DeliveryOption, paymentOption: PaymentOption): Promise<bigint>;
    addProduct(product: Product): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteProduct(productId: bigint): Promise<void>;
    getAllContactSubmissions(): Promise<Array<ContactUsForm>>;
    getAllOrders(): Promise<Array<Order>>;
    getCallerUserRole(): Promise<UserRole>;
    getContactSubmission(submissionId: bigint): Promise<ContactUsForm | null>;
    getOrder(orderId: bigint): Promise<Order | null>;
    getProducts(): Promise<Array<Product>>;
    isCallerAdmin(): Promise<boolean>;
    populateTestData(): Promise<void>;
    updateProduct(product: Product): Promise<void>;
}

import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CreateContactData {
    contactType: string;
    subject: string;
    name: string;
    email: string;
    message: string;
}
export interface ContactRequest {
    id: bigint;
    status: string;
    contactType: string;
    subject: string;
    name: string;
    email: string;
    responseStatus: string;
    message: string;
    timestamp: bigint;
}
export interface backendInterface {
    createContact(data: CreateContactData): Promise<bigint>;
    getAllContactRequests(): Promise<Array<ContactRequest>>;
    getRequestById(id: bigint): Promise<ContactRequest | null>;
}

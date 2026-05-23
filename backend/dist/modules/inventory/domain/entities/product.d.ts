export type ProductProps = {
    readonly id: string;
    readonly name: string;
    readonly stock: number;
    readonly price: number;
};
export declare class Product {
    readonly id: string;
    readonly name: string;
    readonly stock: number;
    readonly price: number;
    constructor(props: ProductProps);
}

export type ProductProps = {
  readonly id: string;
  readonly name: string;
  readonly stock: number;
  readonly price: number;
};

export class Product {
  readonly id: string;
  readonly name: string;
  readonly stock: number;
  readonly price: number;

  constructor(props: ProductProps) {
    this.id = props.id;
    this.name = props.name;
    this.stock = props.stock;
    this.price = props.price;
  }
}

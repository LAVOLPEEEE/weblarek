import type { IBuyer } from "../../types";

export class BuyerModel {
  private buyer: Partial<IBuyer> = {};

  setBuyer(data: Partial<IBuyer>): void {
    this.buyer = { ...this.buyer, ...data };
  }

  getBuyer(): Partial<IBuyer> {
    return this.buyer;
  }

  clear(): void {
    this.buyer = {};
  }

  validate(): Partial<Record<keyof IBuyer, string>> {
    const errors: Partial<Record<keyof IBuyer, string>> = {};

    if (!this.buyer.payment) {
      errors.payment = "Не выбран способ оплаты";
    }

    if (!this.buyer.email) {
      errors.email = "Укажите email";
    }

    if (!this.buyer.phone) {
      errors.phone = "Укажите телефон";
    }

    if (!this.buyer.address) {
      errors.address = "Укажите адрес";
    }

    return errors;
  }
}

import type { IBuyer, TBuyerErrors } from "../../types";

export class BuyerModel {
  private buyer: IBuyer = {
    payment: null,
    email: "",
    phone: "",
    address: "",
  };

  setBuyer(data: Partial<IBuyer>): void {
    if (data.payment !== undefined) {
      this.buyer.payment = data.payment;
    }

    if (data.email !== undefined) {
      this.buyer.email = data.email;
    }

    if (data.phone !== undefined) {
      this.buyer.phone = data.phone;
    }

    if (data.address !== undefined) {
      this.buyer.address = data.address;
    }
  }

  getBuyer(): IBuyer {
    return this.buyer;
  }

  clear(): void {
    this.buyer = {
      payment: null,
      email: "",
      phone: "",
      address: "",
    };
  }

  validate(): TBuyerErrors {
    const errors: TBuyerErrors = {};

    if (!this.buyer.payment) {
      errors.payment = "Не выбран способ оплаты";
    }

    if (!this.buyer.email.trim()) {
      errors.email = "Укажите email";
    }

    if (!this.buyer.phone.trim()) {
      errors.phone = "Укажите телефон";
    }

    if (!this.buyer.address.trim()) {
      errors.address = "Укажите адрес";
    }

    return errors;
  }
}

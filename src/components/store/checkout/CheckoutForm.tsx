"use client";

import { Loader2 } from "lucide-react";
import * as React from "react";
import { z } from "zod";

import { useToastStore } from "@/stores/toast-store";

const checkoutSchema = z.object({
  customerName: z.string().min(2, "Введите корректное имя"),
  customerPhone: z.string().regex(/^\+?[0-9\s-]{10,15}$/, "Неверный формат"),
  customerEmail: z.string().email("Неверный email").optional().or(z.literal("")),
  deliveryMethod: z.enum(["pickup", "courier", "post"]),
  deliveryAddress: z.string().optional(),
  deliveryCity: z.string().optional(),
  deliveryNote: z.string().optional(),
  paymentMethod: z.enum(["cash", "transfer", "on_delivery"]),
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function CheckoutForm({ dictionary, onDeliveryChange, onSuccess, items }: any) {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const addToast = useToastStore((state) => state.addToast);

  const [formData, setFormData] = React.useState({
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    deliveryMethod: "courier",
    deliveryAddress: "",
    deliveryCity: "Алматы",
    deliveryNote: "",
    paymentMethod: "on_delivery",
  });

  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" })); // clear error

    if (name === "deliveryMethod") {
      onDeliveryChange(value);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const validated = checkoutSchema.parse(formData);
      
      // Additional logic if delivery is required
      if (
        (validated.deliveryMethod === "courier" || validated.deliveryMethod === "post") &&
        !validated.deliveryAddress
      ) {
        setErrors((prev) => ({ ...prev, deliveryAddress: "Укажите адрес доставки" }));
        return;
      }

      setIsSubmitting(true);

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...validated, items }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || "Ошибка при оформлении заказа");
      }

      const { orderNumber } = await response.json();
      
      addToast({
         title: "Успешно!",
         message: "Ваш заказ принят в обработку",
         type: "success"
      });

      onSuccess(orderNumber);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        (error as any).errors.forEach((err: any) => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(fieldErrors);
      } else {
         addToast({
            title: "Ошибка",
            message: error.message || "Произошла ошибка. Попробуйте еще раз.",
            type: "error"
         });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      {/* 1. Контакты */}
      <section>
        <h3 className="text-xl font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">
          1. Контактные данные
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="col-span-1 md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Имя и фамилия *
            </label>
            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              placeholder="Ерлан Кадыров"
              className={`field-shell w-full !py-3 ${
                errors.customerName ? "!border-red-500" : ""
              }`}
            />
            {errors.customerName && (
              <p className="mt-1 text-xs text-red-500">{errors.customerName}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Номер телефона *
            </label>
            <input
              type="tel"
              name="customerPhone"
              value={formData.customerPhone}
              onChange={handleChange}
              placeholder="+7 (777) 000-00-00"
              className={`field-shell w-full !py-3 ${
                errors.customerPhone ? "!border-red-500" : ""
              }`}
            />
            {errors.customerPhone && (
              <p className="mt-1 text-xs text-red-500">{errors.customerPhone}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email (необязательно)
            </label>
            <input
              type="email"
              name="customerEmail"
              value={formData.customerEmail}
              onChange={handleChange}
              placeholder="erlan@example.kz"
              className={`field-shell w-full !py-3 ${
                errors.customerEmail ? "!border-red-500" : ""
              }`}
            />
            {errors.customerEmail && (
              <p className="mt-1 text-xs text-red-500">{errors.customerEmail}</p>
            )}
          </div>
        </div>
      </section>

      {/* 2. Доставка */}
      <section>
        <h3 className="text-xl font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">
          2. Способ доставки
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <label
            className={`border rounded-xl p-4 cursor-pointer transition-all ${
              formData.deliveryMethod === "pickup"
                ? "border-primary bg-primary/5 ring-1 ring-primary"
                : "border-slate-200 hover:bg-slate-50"
            }`}
          >
            <div className="flex items-center gap-2">
              <input
                type="radio"
                name="deliveryMethod"
                value="pickup"
                checked={formData.deliveryMethod === "pickup"}
                onChange={handleChange}
                className="text-primary focus:ring-primary"
              />
              <span className="font-semibold text-slate-900">Самовывоз</span>
            </div>
            <p className="mt-2 text-xs text-slate-500 ml-5 block">
              Бесплатно, из офиса
            </p>
          </label>
          <label
            className={`border rounded-xl p-4 cursor-pointer transition-all ${
              formData.deliveryMethod === "courier"
                ? "border-primary bg-primary/5 ring-1 ring-primary"
                : "border-slate-200 hover:bg-slate-50"
            }`}
          >
            <div className="flex items-center gap-2">
              <input
                type="radio"
                name="deliveryMethod"
                value="courier"
                checked={formData.deliveryMethod === "courier"}
                onChange={handleChange}
                className="text-primary focus:ring-primary"
              />
              <span className="font-semibold text-slate-900">Курьер</span>
            </div>
            <p className="mt-2 text-xs text-slate-500 ml-5 block">
              2000 ₸ по Алматы
            </p>
          </label>
          <label
            className={`border rounded-xl p-4 cursor-pointer transition-all ${
              formData.deliveryMethod === "post"
                ? "border-primary bg-primary/5 ring-1 ring-primary"
                : "border-slate-200 hover:bg-slate-50"
            }`}
          >
            <div className="flex items-center gap-2">
              <input
                type="radio"
                name="deliveryMethod"
                value="post"
                checked={formData.deliveryMethod === "post"}
                onChange={handleChange}
                className="text-primary focus:ring-primary"
              />
              <span className="font-semibold text-slate-900">Почта РК</span>
            </div>
            <p className="mt-2 text-xs text-slate-500 ml-5 block">
              3000 ₸ по Казахстану
            </p>
          </label>
        </div>

        {formData.deliveryMethod !== "pickup" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 animate-in slide-in-from-top-2">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Город / Область *
              </label>
              <input
                type="text"
                name="deliveryCity"
                value={formData.deliveryCity}
                onChange={handleChange}
                placeholder="Алматы"
                className="field-shell w-full !py-3"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Адрес доставки (Улица, дом, кв) *
              </label>
              <input
                type="text"
                name="deliveryAddress"
                value={formData.deliveryAddress}
                onChange={handleChange}
                placeholder="пр. Абая 12, кв 5"
                className={`field-shell w-full !py-3 ${
                  errors.deliveryAddress ? "!border-red-500" : ""
                }`}
              />
              {errors.deliveryAddress && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.deliveryAddress}
                </p>
              )}
            </div>
          </div>
        )}

        <div>
           <label className="block text-sm font-medium text-slate-700 mb-1">
              Примечание к заказу
           </label>
           <textarea
              name="deliveryNote"
              value={formData.deliveryNote}
              onChange={handleChange}
              rows={3}
              placeholder="Позвонить за час до приезда..."
              className="field-shell w-full !py-3"
           />
        </div>
      </section>

      {/* 3. Оплата */}
      <section>
        <h3 className="text-xl font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">
          3. Оплата
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
          <label
            className={`border rounded-xl p-4 cursor-pointer transition-all ${
              formData.paymentMethod === "on_delivery"
                ? "border-primary bg-primary/5 ring-1 ring-primary"
                : "border-slate-200 hover:bg-slate-50"
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <input
                type="radio"
                name="paymentMethod"
                value="on_delivery"
                checked={formData.paymentMethod === "on_delivery"}
                onChange={handleChange}
                className="text-primary focus:ring-primary"
              />
              <span className="font-semibold text-slate-900">При получении</span>
            </div>
            <p className="text-xs text-slate-500 ml-5">
              Наличными или картой (терминал у курьера)
            </p>
          </label>

          <label
            className={`border rounded-xl p-4 cursor-pointer transition-all ${
              formData.paymentMethod === "transfer"
                ? "border-primary bg-primary/5 ring-1 ring-primary"
                : "border-slate-200 hover:bg-slate-50"
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <input
                type="radio"
                name="paymentMethod"
                value="transfer"
                checked={formData.paymentMethod === "transfer"}
                onChange={handleChange}
                className="text-primary focus:ring-primary"
              />
              <span className="font-semibold text-slate-900">Перевод на карту</span>
            </div>
            <p className="text-xs text-slate-500 ml-5">
              Kaspi, Halyk (менеджер свяжется с вами)
            </p>
          </label>
        </div>
        
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center rounded-full bg-slate-900 px-8 py-4 text-base font-semibold text-white transition-all shadow-md shadow-slate-900/10 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <Loader2 className="h-6 w-6 animate-spin" />
          ) : (
            "Подтвердить заказ"
          )}
        </button>
      </section>
    </form>
  );
}

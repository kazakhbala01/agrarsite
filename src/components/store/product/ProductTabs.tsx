"use client";

import * as React from "react";

import { getLocalizedField } from "@/lib/utils";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ProductTabs({ product, lang, dictionary }: any) {
  const [activeTab, setActiveTab] = React.useState("desc");
  const desc = getLocalizedField(product, "desc", lang);

  const tabs = [
    { id: "desc", label: dictionary?.description || "Описание" },
    { id: "specs", label: dictionary?.specifications || "Характеристики" },
    {
      id: "delivery",
      label: dictionary?.deliveryAndPayment || "Доставка и оплата",
    },
  ];

  return (
    <div className="mt-16">
      <div className="flex overflow-x-auto border-b border-slate-200 scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`whitespace-nowrap py-4 px-6 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab.id
                ? "border-primary text-primary"
                : "border-transparent text-slate-500 hover:text-slate-900"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="py-8">
        {activeTab === "desc" && (
          <div className="prose prose-slate max-w-none text-slate-600">
            {desc ? (
              <div dangerouslySetInnerHTML={{ __html: desc }} />
            ) : (
              <p className="text-slate-500 italic">Описание отсутствует.</p>
            )}
          </div>
        )}
        {activeTab === "specs" && (
          <div className="max-w-2xl bg-slate-50 rounded-xl p-6 border border-slate-100">
            {product.attributes && product.attributes.length > 0 ? (
              <dl className="divide-y divide-slate-200">
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                {product.attributes.map((attr: any) => (
                  <div
                    key={attr.id}
                    className="py-4 sm:grid sm:grid-cols-3 sm:gap-4 flex items-center justify-between"
                  >
                    <dt className="text-sm font-medium text-slate-500">
                      {getLocalizedField(attr, "name", lang)}
                    </dt>
                    <dd className="mt-1 text-sm text-slate-900 sm:col-span-2 sm:mt-0 font-medium">
                      {getLocalizedField(attr, "value", lang)}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="text-slate-500 italic text-center">
                Характеристики не указаны.
              </p>
            )}
          </div>
        )}
        {activeTab === "delivery" && (
          <div className="prose prose-slate max-w-none text-slate-600">
            <p>
              Доставка осуществляется по всему Казахстану курьерскими службами
              или через почтовые отделения.
            </p>
            <ul>
              <li>Оплата наличными при получении</li>
              <li>Оплата картой на сайте</li>
              <li>Безналичный расчет для юридических лиц</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

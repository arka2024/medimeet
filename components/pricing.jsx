"use client";

import React from "react";
import { Card, CardContent } from "./ui/card";
import { Check, CreditCard } from "lucide-react";
import { Button } from "./ui/button";

const Pricing = () => {
  const packages = [
    {
      name: "Starter Pack",
      credits: 5,
      price: 49,
      popular: false,
    },
    {
      name: "Standard Pack",
      credits: 10,
      price: 89,
      popular: true,
      savings: 11,
    },
    {
      name: "Premium Pack",
      credits: 20,
      price: 159,
      popular: false,
      savings: 41,
    },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
      {packages.map((pkg) => (
        <Card
          key={pkg.name}
          className={`relative border-emerald-900/30 shadow-lg bg-gradient-to-b from-emerald-950/30 to-transparent ${
            pkg.popular ? "ring-2 ring-emerald-500" : ""
          }`}
        >
          {pkg.popular && (
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                Most Popular
              </span>
            </div>
          )}
          <CardContent className="p-6 md:p-8">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-white mb-2">
                {pkg.name}
              </h3>
              <div className="flex items-baseline justify-center gap-1 mb-2">
                <span className="text-4xl font-bold text-emerald-400">
                  ${pkg.price}
                </span>
              </div>
              <p className="text-muted-foreground text-sm">
                {pkg.credits} consultation credits
              </p>
              {pkg.savings && (
                <p className="text-emerald-400 text-sm mt-1">
                  Save ${pkg.savings}!
                </p>
              )}
            </div>

            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">
                  {pkg.credits} Video Consultations
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">
                  Verified Doctors Only
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">
                  24/7 Booking Available
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">
                  Secure & Confidential
                </span>
              </li>
            </ul>

            <Button
              className={`w-full ${
                pkg.popular
                  ? "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700"
                  : "bg-emerald-900/50 hover:bg-emerald-900/70"
              }`}
              disabled
            >
              <CreditCard className="h-4 w-4 mr-2" />
              Coming Soon
            </Button>
            <p className="text-xs text-muted-foreground text-center mt-2">
              Billing integration in progress
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default Pricing;

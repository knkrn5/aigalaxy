function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existingScript = document.getElementById("razorpay-checkout-scripts");
    if (existingScript) {
      return resolve();
    }
    const script = document.createElement("script");
    script.src = src;
    script.id = "razorpay-checkout-scripts";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load script: ${src}`));
    document.body.appendChild(script);
  });
}

export interface PaymentPrefill {
  name?: string;
  email?: string;
  contact?: string;
}

export const paymentHandler = async (
  subscriptionId: string,
  prefill: PaymentPrefill = {},
) => {
  try {
    await loadScript("https://checkout.razorpay.com/v1/checkout.js");

    const checkout = new window.Razorpay({
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      subscription_id: subscriptionId,
      name: "AI Debate",
      description: "Example payment",
      prefill: {
        ...(prefill.name && { name: prefill.name }),
        ...(prefill.email && { email: prefill.email }),
        ...(prefill.contact && { contact: prefill.contact }),
      },
      /*  theme: {
        color: "#3399cc",
      }, */
      /* notes: {
        description: "Payment for order #12345",
        amount: 100,
        test: "key",
      }, */
     /*  handler: async (response) => {
        console.log("Payment success:", response);

        const verificationResponse = await fetch(`http://localhost:3000/complete-order/${response.razorpay_order_id}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(response),
        });

        if (!verificationResponse.ok) {
          throw new Error("Payment verification failed.");
        }

        const verificationResult = await verificationResponse.json();
        console.log("Payment verification result:", verificationResult);

        alert(JSON.stringify(verificationResult, null, 2));
      }, */
      modal: {
        ondismiss: () => {
          console.log("payment cancelled");
        },
      },
    });

    checkout.on("payment.failed", (response) => {
      console.log(`Payment failed, `, response.error);
      // showStatus(`Payment failed: ${response.error.description}`);
    });

    checkout.open();
  } catch (error) {
    console.log("err in payment", error);
  }
};

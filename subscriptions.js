const subscription = await stripe.subscriptions.create({
  customer: customerId,
  items: [{ price: priceId }]
});

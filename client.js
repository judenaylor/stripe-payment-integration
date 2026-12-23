const stripe = Stripe("pk_test_...");
const { error } = await stripe.redirectToCheckout({ sessionId });

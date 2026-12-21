const event = stripe.webhooks.constructEvent(body, sig, endpointSecret);
switch (event.type) {
  case "checkout.session.completed": console.log("Paid"); break;
}

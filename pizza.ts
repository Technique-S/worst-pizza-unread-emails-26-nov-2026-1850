// A terrible-pizza-topping pitch for the Worst Pizza Topping bounty.
// The joke is that unread emails behave like a topping nobody asked for:
// they pile up, they are salty, and they silently demand a reply.
export const pitch: string = "Pizza topped with unread emails: salty, endless, and somehow still waiting on a reply you'll never send.";

// The gate accepts 1 to 200 characters of UTF-8 text; count code points.
export function pitchLength(): number {
  return [...pitch].length;
}

// The judge wants one pitch line that names both pizza and a topping.
export function namesPizzaAndTopping(): boolean {
  return /pizza/i.test(pitch) && /topped with/i.test(pitch);
}

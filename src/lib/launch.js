// A game with a launch time switches its wording (Wishlist → Get it) on its
// own once that time passes, with no new deploy.
export function isOut(launchAt, now = Date.now()) {
  return !launchAt || now >= Date.parse(launchAt);
}

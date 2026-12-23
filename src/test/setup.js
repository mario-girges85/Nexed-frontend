import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(cleanup);

// jsdom does not implement modal dialogs.
HTMLDialogElement.prototype.showModal ??= function showModal() {
  this.open = true;
};
HTMLDialogElement.prototype.close ??= function close() {
  this.open = false;
};
// Used by the button ripple effect.
Element.prototype.animate ??= () => ({
  cancel() {},
  finished: Promise.resolve(),
});
window.scrollTo = () => {};

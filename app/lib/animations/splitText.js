
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

export function initSplitText(root = document) {
  const elements = root.querySelectorAll(".splitText");

  const splits = [];

  elements.forEach((element) => {
    // Prevent splitting the same element twice
    if (element.dataset.splitInitialized) return;

    const split = SplitText.create(element, {
      type: "chars",
      charsClass: "char",
      tag: "span",
    });

    // element.dataset.splitInitialized = "true";
    splits.push(split);
  });

  return () => {
    splits.forEach((split) => {
      split.revert();
      delete split.elements[0].dataset.splitInitialized;
    });
  };
}

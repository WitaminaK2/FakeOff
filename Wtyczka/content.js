(() => {
  const MARKER_CLASS = "h1-uppercase-check-marker";

  function checkH1(h1) {
    if (!(h1 instanceof HTMLElement)) return;

    let marker = h1.querySelector(`:scope > .${MARKER_CLASS}`);

    if (!marker) {
      if (getComputedStyle(h1).position === "static") {
        h1.style.position = "relative";
      }

      marker = document.createElement("span");
      marker.className = MARKER_CLASS;
      marker.setAttribute("aria-hidden", "true");

      Object.assign(marker.style, {
        position: "absolute",
        top: "50%",
        right: "-16px",
        transform: "translateY(-50%)",
        width: "50px",
        height: "50px",
        borderRadius: "2px",
        opacity: "0.35",
        zIndex: "999999",
        pointerEvents: "none",
        boxSizing: "border-box",
        border: "1px solid currentColor",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden"
      });

      h1.appendChild(marker);
    }

    const text = h1.cloneNode(true);
    text.querySelectorAll(`.${MARKER_CLASS}`).forEach(item => item.remove());

    const hasUppercase = /\p{Lu}/u.test(text.textContent || "");

    marker.style.backgroundColor = hasUppercase ? "#22c55e" : "#ef4444";
    marker.style.borderColor = hasUppercase ? "#15803d" : "#b91c1c";

    marker.innerHTML = hasUppercase
      ? "<h6>Tak</h6>"
      : "<h6>Nie</h6>";

    marker.title = hasUppercase
      ? "H1 zawiera wielką literę"
      : "H1 nie zawiera wielkiej litery";
  }

  function scan() {
    document.querySelectorAll("h1").forEach(checkH1);
  }

  scan();

  const observer = new MutationObserver(() => {
    scan();
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true
  });
})();
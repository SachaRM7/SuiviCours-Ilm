(async () => {
  const origin = "__PRIVATE_SITE__";
  let destination = origin + "/";
  try {
    let path = location.pathname.replace(/\/+$/, "");
    if (path && path !== "/index.html" && path !== "/login") {
      const parts = path.split("/").map(decodeURIComponent);
      if (
        parts.some((s) => s.includes("/") || s.includes("\\") || s.length > 200)
      )
        throw Error();
      if (parts[1] === "modules") parts.length = Math.min(3, parts.length);
      const hash = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(parts.join("/")),
      );
      destination +=
        "r/" +
        Array.from(new Uint8Array(hash), (x) =>
          x.toString(16).padStart(2, "0"),
        ).join("");
    }
  } catch {}
  location.replace(destination);
})();

export function disableConsoleLogs() {
  if (
    process.env.NODE_ENV === "development" &&
    localStorage.getItem("logs") !== "off"
  )
    return;

  console.log = () => {};
  console.info = () => {};
  console.warn = () => {};
  console.error = () => {};
}

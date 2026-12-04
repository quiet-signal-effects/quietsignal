if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch((error) => {
    console.warn("QRトレインのオフライン設定に失敗しました。", error);
  });
}

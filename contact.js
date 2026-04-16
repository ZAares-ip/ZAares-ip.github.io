(() => {
  const copyBtn = document.getElementById("copyEmailBtn");
  const email = document.getElementById("displayEmail")?.textContent?.trim() ?? "";
  const downloadBtn = document.getElementById("downloadPdfBtn");

  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = "已複製";
      setTimeout(() => {
        copyBtn.textContent = "複製電郵";
      }, 1200);
    } catch {
      copyBtn.textContent = "請手動複製";
    }
  });

  downloadBtn?.addEventListener("click", () => {
    downloadBtn.textContent = "PDF 準備中";
    setTimeout(() => {
      downloadBtn.textContent = "下載作品集 PDF";
    }, 1400);
  });
})();

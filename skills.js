(() => {
  const skillData = {
    academic: ["數學", "生物", "Astronomy", "邏輯分析"],
    tech: ["Python", "Word", "基礎資料整理"],
    creative: ["Canva", "簡報設計", "視覺整理"],
    traits: ["自律", "好奇心", "團隊合作", "堅持"]
  };

  Object.entries(skillData).forEach(([group, items]) => {
    const container = document.querySelector(`[data-skill-group="${group}"]`);
    if (!container) return;
    items.forEach((item) => {
      const chip = document.createElement("span");
      chip.className = "chip";
      chip.textContent = item;
      container.append(chip);
    });
  });
})();

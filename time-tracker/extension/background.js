let activeTab = null;
let startTime = null;

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  const tab = await chrome.tabs.get(activeInfo.tabId);
  trackTime(tab.url);
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete") {
    trackTime(tab.url);
  }
});

function trackTime(url) {
  if (!url || !url.startsWith("http")) return;

  const now = Date.now();

  if (activeTab && startTime) {
    const timeSpent = Math.floor((now - startTime) / 1000);

    chrome.storage.local.get(["timeData"], (result) => {
      const data = result.timeData || {};
      data[activeTab] = (data[activeTab] || 0) + timeSpent;

      chrome.storage.local.set({ timeData: data });

      fetch("http://localhost:3000/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          website: activeTab,
          timeSpent
        })
      });
    });
  }

  activeTab = new URL(url).hostname;
  startTime = now;
}

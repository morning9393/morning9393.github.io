const tabList = document.querySelector(".paper-tabs");
const tabs = [...tabList.querySelectorAll("a")];

// The URL fragment selects the visible archive, including direct links to years.
// Add tab semantics and keyboard navigation to the native fragment links.
function syncTabs() {
  for (const tab of tabs) {
    const panel = document.getElementById(tab.getAttribute("aria-controls"));
    const selected = getComputedStyle(panel).display !== "none";
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  }
}

tabList.setAttribute("role", "tablist");
for (const tab of tabs) {
  tab.setAttribute("role", "tab");
  document.getElementById(tab.getAttribute("aria-controls")).setAttribute("role", "tabpanel");
}
syncTabs();
window.addEventListener("pageshow", syncTabs);
window.addEventListener("hashchange", syncTabs);

tabList.addEventListener("keydown", event => {
  const index = tabs.indexOf(event.target);
  if (index < 0) return;
  let next;
  switch (event.key) {
    case "ArrowRight": next = tabs[(index + 1) % tabs.length]; break;
    case "ArrowLeft": next = tabs[(index + tabs.length - 1) % tabs.length]; break;
    case "Home": next = tabs[0]; break;
    case "End": next = tabs[tabs.length - 1]; break;
    case " ": next = tabs[index]; break;
    default: return;
  }
  event.preventDefault();
  next.focus();
  next.click();
});

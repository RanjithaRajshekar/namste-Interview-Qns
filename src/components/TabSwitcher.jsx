import { useState } from "react";

// Sample tab data
const tabs = [
  { id: "home", label: "Home", content: "Welcome to the Home tab!" },
  { id: "profile", label: "Profile", content: "This is your Profile." },
  { id: "settings", label: "Settings", content: "Adjust your Settings here." },
];

export default function TabSwitcher() {
  // TODO: Set up state to track the active tab
  const [isActive, setIsActive] = useState("home");

  const activeTabContent = tabs.find((tab) => tab.id === isActive);

  return (
    <div className="tab-switcher">
      <h1>Tab Switcher</h1>
      {tabs.map((tab) => (
        <div key={tab.id}>
          <div
            className={`tab-buttons ${isActive === tab.id ? "active" : ""}`}
            data-testid={`tab-button-${tab.id}`}
            onClick={() => setIsActive(tab.id)}
          >
            {tab.label}
          </div>
        </div>
      ))}
      <div className="tab-content" data-testid="tab-content">
        {activeTabContent?.content}
      </div>
      {/* Tab buttons */}
    </div>
  );
}

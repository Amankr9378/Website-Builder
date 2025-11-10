import React from "react";

export type NavButtonSectionProps = {
  // future props for customization (colors, labels, etc.)
  labels?: { left: string[]; action?: string };
  className?: string;
};

export const NavButtonSection: React.FC<NavButtonSectionProps> = ({
  labels = { left: ["Home", "About", "Contact Us"], action: "Sign In" },
  className = "",
}) => {
  return (
    <nav
      className={`w-full bg-white shadow-sm rounded px-4 py-3 flex items-center justify-between ${className}`}
    >
      <div className="flex gap-4">
        {labels.left.map((lbl) => (
          <button
            key={lbl}
            className="text-gray-700 hover:text-blue-600 font-medium text-sm"
          >
            {lbl}
          </button>
        ))}
      </div>

      <div>
        <button className="bg-blue-600 text-white px-3 py-1.5 rounded hover:bg-blue-700 text-sm">
          {labels.action}
        </button>
      </div>
    </nav>
  );
};

export default NavButtonSection;
import React, { useState } from "react";

const Card = ({ 
  title, 
  children, 
  className = "", 
  hover = false, 
  image, 
  actions = [], 
  footer, 
  badge 
}) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div
      className={`bg-white rounded-lg shadow-md border border-gray-200 ${
        hover ? "hover:shadow-lg hover:border-blue-300 transition-all duration-300" : ""
      } ${className}`}
    >
      {/* Optional Image */}
      {image && (
        <div className="relative">
          <img src={image} alt="card-header" className="w-full h-40 object-cover rounded-t-lg" />
          {badge && (
            <span className="absolute top-2 right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
              {badge}
            </span>
          )}
        </div>
      )}

      {/* Header */}
      {title && (
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          {actions.length > 0 && (
            <div className="flex gap-2">
              {actions.map((action, index) => (
                <button
                  key={index}
                  onClick={action.onClick}
                  className="text-sm px-3 py-1 border rounded hover:bg-gray-100"
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="ml-2 text-gray-500 hover:text-gray-700"
          >
            {collapsed ? "▼" : "▲"}
          </button>
        </div>
      )}

      {/* Body */}
      {!collapsed && <div className="p-6">{children}</div>}

      {/* Footer */}
      {footer && <div className="px-6 py-3 border-t border-gray-200">{footer}</div>}
    </div>
  );
};

export default Card;

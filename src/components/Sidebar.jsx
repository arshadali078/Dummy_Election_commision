// Sidebar.jsx
const Sidebar = ({ isOpen, onClose, onTabChange }) => {
  const sidebarItems = [
    { name: "Dashboard", icon: BarChart3, tab: "dashboard" },
    { name: "Manage Elections", icon: Calendar, tab: "elections" },
    // add other tabs if needed
  ];

  return (
    <div className={`fixed inset-y-0 left-0 w-64 bg-gray-900 text-white ${isOpen ? "translate-x-0" : "-translate-x-full"} transition-transform lg:translate-x-0`}>
      <div className="p-4 text-xl font-bold">Admin Panel</div>
      <nav>
        {sidebarItems.map((item) => (
          <button
            key={item.name}
            onClick={() => {
              onTabChange(item.tab);
              onClose();
            }}
            className="flex items-center w-full px-4 py-3 text-left hover:bg-gray-700"
          >
            <item.icon className="h-5 w-5 mr-3" />
            {item.name}
          </button>
        ))}
      </nav>
    </div>
  );
};
export default Sidebar;
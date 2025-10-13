import { NavLink } from 'react-router-dom'

export default function Sidebar({ items = [] }) {
  return (
    <aside className="w-64 shrink-0 bg-white border-r border-gray-200 h-full p-4">
      <nav className="flex flex-col gap-2 text-sm">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `rounded px-3 py-2 ${isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

import { Fragment } from "react";
import { Menu, Transition } from "@headlessui/react";

export function DropdownMenu({ children }) {
  return <Menu as="div" className="relative inline-block text-left">{children}</Menu>;
}

export function DropdownMenuTrigger({ children, asChild = false }) {
  return (
    <Menu.Button as={asChild ? Fragment : "button"} className="focus:outline-none">
      {children}
    </Menu.Button>
  );
}

export function DropdownMenuContent({ children, className = "", align = "end", forceMount = false }) {
  const alignment = align === "end" ? "right-0" : "left-0";

  return (
    <Transition
      as={Fragment}
      enter="transition ease-out duration-100"
      enterFrom="transform opacity-0 scale-95"
      enterTo="transform opacity-100 scale-100"
      leave="transition ease-in duration-75"
      leaveFrom="transform opacity-100 scale-100"
      leaveTo="transform opacity-0 scale-95"
      appear
      show
    >
      <Menu.Items
        className={`absolute mt-2 w-56 ${alignment} rounded-lg bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none ${className}`}
        static={forceMount}
      >
        {children}
      </Menu.Items>
    </Transition>
  );
}

export function DropdownMenuItem({ children, ...props }) {
  return (
    <Menu.Item>
      {({ active }) => (
        <div
          className={`cursor-pointer px-4 py-2 text-sm ${active ? "bg-gray-100" : ""}`}
          {...props}
        >
          {children}
        </div>
      )}
    </Menu.Item>
  );
}

export function DropdownMenuLabel({ children }) {
  return <div className="px-4 py-2 text-xs text-muted-foreground uppercase">{children}</div>;
}

export function DropdownMenuSeparator() {
  return <div className="border-t my-1 border-gray-200" />;
}


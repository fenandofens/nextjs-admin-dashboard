import {
  HomeIcon,
  TableIcon,
  UserIcon,
  WindowIcon
} from "./icon";

export const NAV_DATA = [
  {
    label: "MAIN MENU",
    items: [
      {
        title: "Dashboard",
        icon: <HomeIcon />,
        items: [
          {
            title: "Overview",
            url: "/dashboard",
          },
        ],
      },
      {
        title: "CRM",
        url: "/crm",
        icon: <UserIcon />,
        items: [],
      },
      {
        title: "Bookings",
        url: "/bookings",
        icon: <TableIcon />,
        items: [],
      },
      {
        title: "Inbox",
        url: "/inbox",
        icon: <WindowIcon />,
        items: [],
      },
      {
        title: "Reports",
        url: "/reports",
        icon: <TableIcon />,
        items: [],
      },
      {
        title: "Onboarding",
        url: "/onboarding",
        icon: <UserIcon />,
        items: [],
      },
      {
        title: "Settings",
        url: "/settings",
        icon: <UserIcon />,
        items: [],
      },
    ],
  },
];

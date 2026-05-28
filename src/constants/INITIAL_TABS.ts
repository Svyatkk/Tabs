import { PAGES_URL } from "@/constants/urls";
import { ITab } from "@/types/tab.interface";

export const INITIAL_TABS: ITab[] = [
    {
        id: "dashboard",
        title: "Dashboard",
        url: PAGES_URL.DASHBOARD,
        isPinned: true,
        iconName: "LayoutDashboard"
    },
    {
        id: "banking",
        title: "Banking",
        url: PAGES_URL.BANKING,
        iconName: "Landmark"
    },
    {
        id: "telefonie",
        title: "Telefonie",
        url: PAGES_URL.TELEFONIE,
        iconName: "Phone"
    },
    {
        id: "accounting",
        title: "Accounting",
        url: PAGES_URL.ACCOUNTING,
        iconName: "Calculator"
    },
    {
        id: "verkauf",
        title: "Verkaufe",
        url: PAGES_URL.VERKAUF,
        iconName: "ShoppingCart"
    },
    {
        id: "statistik",
        title: "Statistik",
        url: PAGES_URL.STATISTIK,
        iconName: "BarChart2"
    },
    {
        id: "post-office",
        title: "Post Office",
        url: PAGES_URL.POST_OFFICE,
        iconName: "Mail"
    },
    {
        id: "administration",
        title: "Administration",
        url: PAGES_URL.ADMINISTRATION,
        iconName: "Settings"
    },
    {
        id: "help",
        title: "Help",
        url: PAGES_URL.HELP,
        iconName: "HelpCircle"
    },
    {
        id: "warenbestand",
        title: "Warenbestand",
        url: PAGES_URL.WARENBESTAND,
        iconName: "Package"
    },
    {
        id: "auswahllisten",
        title: "Auswahllisten",
        url: PAGES_URL.AUSWAHLLISTEN,
        iconName: "List"
    },
    {
        id: "einkauf",
        title: "Einkauf",
        url: PAGES_URL.EINKAUF,
        iconName: "ShoppingBag"
    },
    {
        id: "rechnung",
        title: "Rechnung",
        url: PAGES_URL.RECHNUNG,
        iconName: "FileText"
    },
    {
        id: "lagerverwaltung",
        title: "Lagerverwaltung",
        url: PAGES_URL.LAGERVERWALTUNG,
        iconName: "Warehouse"
    },
];
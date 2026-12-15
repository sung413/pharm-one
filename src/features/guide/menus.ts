export const MORE_MENUS = [
  { label: "공지사항", path: "/notice" },
  { label: "매뉴얼", path: "/manual" },
  { label: "약 위치", path: "/location" },
  { label: "품절 약", path: "/soldout" },
  { label: "TODO", path: "/todo" },
] as const

export const MORE_PATHS = ["/guide", ...MORE_MENUS.map((menu) => menu.path)]

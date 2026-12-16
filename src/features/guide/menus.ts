export const MORE_MENUS = [
  { label: "공지사항", path: "/notice" },
  { label: "일정관리", path: "/schedule" },
  { label: "매뉴얼", path: "/manual" },
  { label: "약 위치", path: "/location" },
  { label: "품절 약", path: "/soldout" },
  { label: "TODO", path: "/todo" },
] as const

export const MORE_PATHS = ["/guide", ...MORE_MENUS.map((menu) => menu.path)]

export const pageTitleFor = (pathname: string) => {
  const menu = MORE_MENUS.find((item) => item.path === pathname)
  if (menu) return menu.label
  if (pathname === "/staff") return "직원 관리"
  return null
}

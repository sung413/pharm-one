import type { SxProps, Theme } from "@mui/material/styles"
import type { SystemStyleObject } from "@mui/system"

export const segmentSx: SxProps<Theme> = {
  ml: 0,
  mr: 0,
  width: "fit-content",
  px: 1.375,
  py: 0.75,
  borderRadius: 999,
  border: "1px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
  "& .MuiFormControlLabel-label": {
    fontSize: "0.8125rem",
    fontWeight: 700,
    color: "text.secondary",
    lineHeight: 1.2,
  },
  "&:has(.Mui-checked)": {
    bgcolor: "primary.main",
    borderColor: "primary.main",
    "& .MuiFormControlLabel-label": {
      color: "primary.contrastText",
    },
  },
}

/** 카드/프레임 안 작은 섹션 라벨(오버라인) */
export const sectionLabelSx: SystemStyleObject<Theme> = {
  fontSize: "0.6875rem",
  fontWeight: 700,
  letterSpacing: "0.04em",
  lineHeight: 1.35,
  color: "primary.dark",
  textTransform: "none",
}

/** @deprecated sectionLabelSx 사용 */
export const sectionTitleSx = sectionLabelSx

/** 모달·시트 상단 제목 */
export const modalTitleSx: SystemStyleObject<Theme> = {
  fontSize: "1rem",
  fontWeight: 800,
  letterSpacing: "-0.03em",
  lineHeight: 1.3,
}

/** 리스트 행 제목(약품명, 공지 제목 등) */
export const recordTitleSx: SystemStyleObject<Theme> = {
  fontSize: "0.975rem",
  fontWeight: 700,
  letterSpacing: "-0.028em",
  lineHeight: 1.35,
  overflowWrap: "anywhere",
}

/** 리스트 본문·설명 */
export const recordBodySx: SystemStyleObject<Theme> = {
  fontSize: "0.8125rem",
  fontWeight: 500,
  lineHeight: 1.6,
  letterSpacing: "-0.01em",
  color: "text.secondary",
  overflowWrap: "anywhere",
}

/** 작성자·시각 메타 */
export const recordMetaSx: SystemStyleObject<Theme> = {
  fontSize: "0.6875rem",
  fontWeight: 600,
  letterSpacing: "0.01em",
  lineHeight: 1.45,
  color: "text.secondary",
}

/** 빈 목록 안내 */
export const emptyStateSx: SystemStyleObject<Theme> = {
  py: 1.75,
  textAlign: "center",
  fontWeight: 500,
  letterSpacing: "-0.01em",
  color: "text.secondary",
}

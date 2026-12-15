export type MemoOrder = {
  name: string
  quantity: string
}

const COUNT_UNIT = "통|개|박스|병|포|갑|정|팩"

const tightenLine = (line: string) =>
  line
    .replace(/\s+/g, " ")
    .trim()
    .replace(/([가-힣])\s+(?=[가-힣])/g, "$1")
    .replace(/(\d)\s+(?=[가-힣])/g, "$1")

const isLabelLine = (line: string) => /^(약품명|약이름|수량|메모)+$/.test(line.replace(/\s/g, ""))

const quantityOnly = (line: string) => line.match(new RegExp(`^(\\d+(?:\\.\\d+)?)\\s*(${COUNT_UNIT})?$`))

const splitLine = (line: string): MemoOrder | null => {
  if (!/[가-힣A-Za-z0-9]/.test(line) || isLabelLine(line)) return null

  const matched = line.match(new RegExp(`^(.*\\S)\\s+[xX×*]?\\s*(\\d+(?:\\.\\d+)?)\\s*(${COUNT_UNIT})?\\s*$`))
  if (!matched) return { name: line, quantity: "" }

  const name = matched[1].replace(/[xX×*]\s*$/, "").trim()
  if (!name || isLabelLine(name)) return null

  return { name, quantity: `${matched[2]}${matched[3] ?? ""}` }
}

export const parseMemoOrders = (text: string): MemoOrder[] => {
  const lines = text
    .split(/\r?\n/)
    .map(tightenLine)
    .filter((line) => line.length > 0)

  const orders: MemoOrder[] = []

  for (const line of lines) {
    const quantity = quantityOnly(line)
    const previous = orders.at(-1)
    if (quantity && previous && previous.quantity === "") {
      previous.quantity = `${quantity[1]}${quantity[2] ?? ""}`
      continue
    }

    const order = splitLine(line)
    if (order) orders.push(order)
  }

  return orders.filter((order) => order.name !== "")
}

const scaleImage = (file: Blob) =>
  new Promise<HTMLCanvasElement>((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const image = new Image()
    image.onload = () => {
      const longest = Math.max(image.width, image.height)
      const scale = longest === 0 ? 1 : Math.max(1, 1600 / longest)
      const canvas = document.createElement("canvas")
      canvas.width = Math.round(image.width * scale)
      canvas.height = Math.round(image.height * scale)
      const context = canvas.getContext("2d")
      if (!context) {
        URL.revokeObjectURL(url)
        reject(new Error("이미지를 준비하지 못했습니다."))
        return
      }
      context.fillStyle = "#ffffff"
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.drawImage(image, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      resolve(canvas)
    }
    image.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error("이미지를 준비하지 못했습니다."))
    }
    image.src = url
  })

export const recognizeMemo = async (file: Blob, onStatus?: (message: string) => void) => {
  onStatus?.("글씨 인식을 준비하고 있습니다")
  const image = await scaleImage(file)
  const { createWorker, PSM } = await import("tesseract.js")
  const worker = await createWorker("kor+eng", undefined, {
    logger: (message) => {
      onStatus?.(message.status === "recognizing text" ? "글씨를 읽고 있습니다" : "글씨 인식을 준비하고 있습니다")
    },
  })

  try {
    await worker.setParameters({
      tessedit_pageseg_mode: PSM.AUTO,
      preserve_interword_spaces: "1",
    })
    const result = await worker.recognize(image)
    return parseMemoOrders(result.data.text)
  } finally {
    await worker.terminate()
  }
}

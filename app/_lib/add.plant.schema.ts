import z from 'zod'

export const plantNameSchema = z.string().min(1, "최소 한글자 이상 입력해주세요")
export const plantTypeSchema = z.string().optional()
export const plantWaterCycleSchema = z.coerce.number({
  error: "물주기 주기를 입력해주세요."
}).min(1, "최소 1일 이상입력해주세요")
export const plantLastWaterCycleSchema = z.coerce.date({
  error: "날짜를 선택해주세요",
})
const plantThumbnailSchema = z.instanceof(File, { message: "이미지 파일을 선택해주세요" }).optional()

// 식물 등록 유효성 검사
export const PlantAddSchema = z.object({
  name: plantNameSchema,
  type: plantTypeSchema,
  cycle: plantWaterCycleSchema,
  lastCycle: plantLastWaterCycleSchema,
  // thumbnail: plantThumbnailSchema
})

export type PlantAddFormData = z.infer<typeof PlantAddSchema>

import z from 'zod'

const plantNameSchema = z.string().min(1, "최소 한글자 이상 입력해주세요")
const plantTypeSchema = z.string().min(1, "최소 한글자 이상 입력해주세요")
const plantWaterCycleSchema = z.number().min(1, "최소 한글자 이상 입력해주세요")
const plantLastWaterCycleSchema = z.date({
  error: "날짜를 선택해주세요",
})
const plantThumbnailSchema = z.instanceof(File, { message: "이미지 파일을 선택해주세요" }).optional()

// 식물 등록 유효성 검사
export const PlantAddSchema = z.object({
  name: plantNameSchema,
  type: plantTypeSchema,
  cycle: plantWaterCycleSchema,
  lastCycle: plantLastWaterCycleSchema,
  thumbnail: plantThumbnailSchema
})

export type PlantAddFormData = z.infer<typeof PlantAddSchema>

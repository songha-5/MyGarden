"use server"

import { PlantAddSchema } from "@/app/_lib/add.plant.schema"
import { createClient } from "@/utils/supabase/server"
import { cookies } from "next/headers"

export async function addPlant(FormData: FormData) {
  // 유효성 검사
  const parsed = PlantAddSchema.safeParse(Object.fromEntries(FormData))

  if (!parsed.success) {
    console.log("유효성 검사에 실패하였습니다.")
    return { success: false, message: "유효성 검사 실패"}
  }

  // 비회원 ID 가져오기
  const cookieStore = await cookies()
  const guestId = cookieStore.get("guest_id")?.value
  if (!guestId) {
    console.log("유저 정보가 없습니다.")
    return { success: false, message: '인증 정보가 없습니다.'}
  }

  const supabase = await createClient()
  // const { name, type, cycle, lastCycle, thumbnail } = parsed.data
  const { name, type, cycle, lastCycle } = parsed.data

  // supabase 등록
  const { data: plantData, error } = await supabase.from('plants').insert({
    user_id: guestId,
    name: name,
    type: type,
    cycle: cycle,
    last_water_at: lastCycle.toISOString(),
    // thumbnail: thumbnail
  }).select()

  if(error || !plantData) {
    console.log("supabase에 등록을 실패했습니다.", error)
    return { success: false, message: "supabase에 등록을 실패했습니다."}
  }

  return { success: true }
}
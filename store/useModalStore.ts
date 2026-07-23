import { ReactNode } from "react"
import { create } from "zustand"

interface ModalProps {
  isOpen: boolean
  content: ReactNode | null
  openModal: (content: ReactNode) => void
  closeModal: () => void
}

export const useModalstore = create<ModalProps>((set) => ({
  isOpen: false,
  content: null,
  openModal: (content) => set({
    isOpen: true,
    content: content
  }),
  closeModal: () => set({
    isOpen: false,
    content: null
  })
}))
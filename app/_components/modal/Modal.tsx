'use client'

import { useModalstore } from "@/store/useModalStore"
import { useEffect, useRef, useState } from "react"

export default function Modal() {
  const { isOpen, content, closeModal } = useModalstore()
  const [ displayContent, setDisplayContent ] = useState(content)
  const [ isAnimating, setIsAnimating ] = useState(false)
  const modalRef = useRef<HTMLDialogElement>(null)

  if (isOpen && content && content !== displayContent) {
    setDisplayContent(content)
  }

  const handleBackgroundClose = (e: React.MouseEvent<HTMLDialogElement, MouseEvent>) => {
    if (e.target === e.currentTarget) {
      closeModal()
    }
  }

  useEffect(() => {
    if (!modalRef.current) return

    let raf1: number, raf2: number

    if (isOpen) {
      modalRef.current.showModal()
      document.body.style.overflow = "hidden"

      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setIsAnimating(true))
      })
    } else {
      raf1 = requestAnimationFrame(() => setIsAnimating(false))
    }

    return () => {
      cancelAnimationFrame(raf1)
      cancelAnimationFrame(raf2)
    }
  }, [isOpen])

  useEffect(() => {
    const node = modalRef.current
    if (!node) return

    const handleTransitionEnd = (e: TransitionEvent) => {
      if (e.target !== node) return
      if (!isOpen) {
        node.close()
        document.body.style.overflow = "unset"
      }
    }

    node.addEventListener("transitionend", handleTransitionEnd)
    return () => node.removeEventListener("transitionend", handleTransitionEnd)
  }, [isOpen])

  return (
    <dialog
      ref={modalRef}
      onClose={closeModal}
      onClick={handleBackgroundClose}
      className={`
        backdrop:backdrop-blur-xs bg-transparent m-auto flex justify-center items-center transition-all
        ${isAnimating ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}
      `}
    >
      <div className="shadow-lg rounded-2xl bg-white">
        {displayContent}
      </div>
    </dialog>
  )
}
interface ButtonProps {
  type: 'button' | 'submit'
  content?: string
  className?: string
}

export default function AddButton({ type = 'button', content, className }: ButtonProps) {
  return (
    <div className={className}>
      <button type={type} className="w-full text-white bg-green-600 rounded-lg shadow-lg shadow-green-200 font-bold text-lg py-3">{content}</button>
    </div>
  )
}
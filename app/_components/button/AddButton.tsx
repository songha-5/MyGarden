interface ButtonProps {
  type: 'button' | 'submit'
  content?: string
  className?: string
  diary?: boolean
}

export default function AddButton({ type = 'button', content, className, diary }: ButtonProps) {
  return (
    <div className={className}>
      <button type={type} className={`w-full text-white rounded-lg shadow-lg font-bold text-lg py-3 cursor-pointer ${diary ? 'bg-blue-700 shadow-blue-300' : 'bg-green-600 shadow-green-200'}`}>{content}</button>
    </div>
  )
}
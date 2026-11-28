const BlurCircle = ({ top, left, right, bottom }) => {
  return (
    <div
      className="absolute z-0 h-40 w-40 rounded-full bg-red-400 blur-3xl opacity-100"
      style={{ top, left, right, bottom }}
    />
  )
}

export default BlurCircle
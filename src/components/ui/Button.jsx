const variants = {
  primary: 'border-accent bg-accent text-accent-ink',
  outline: 'border-ink text-ink',
}

export default function Button({ variant = 'outline', className = '', ...props }) {
  return (
    <a
      className={`inline-block rounded-md border-[1.5px] px-5 py-3 font-medium transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none ${variants[variant]} ${className}`}
      {...props}
    />
  )
}

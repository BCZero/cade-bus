import * as React from "react"
const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "default" | "outline" }>(({ className, variant = "default", ...props }, ref) => (
  <button
    className={`inline-flex items-center justify-center rounded-md font-medium transition-colors px-4 py-2 ${variant === "default" ? "bg-blue-600 text-white hover:bg-blue-700" : "border border-gray-300 hover:bg-gray-50"} ${className}`}
    ref={ref}
    {...props}
  />
))
Button.displayName = "Button"
export { Button }

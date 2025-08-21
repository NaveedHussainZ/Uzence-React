"use client"

import React, { useState, forwardRef } from "react"
import { Eye, EyeOff, X, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import type { InputFieldProps } from "../../types"

const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      value,
      onChange,
      label,
      placeholder,
      helperText,
      errorMessage,
      disabled = false,
      invalid = false,
      loading = false,
      variant = "outlined",
      size = "md",
      type = "text",
      showClearButton = false,
      showPasswordToggle = false,
      className,
      ...props
    },
    ref,
  ) => {
    const [showPassword, setShowPassword] = useState(false)
    const [internalValue, setInternalValue] = useState(value || "")

    const currentValue = value !== undefined ? value : internalValue
    const isPassword = type === "password"
    const inputType = isPassword && showPassword ? "text" : type

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value
      if (value === undefined) {
        setInternalValue(newValue)
      }
      onChange?.(e)
    }

    const handleClear = () => {
      const syntheticEvent = {
        target: { value: "" },
        currentTarget: { value: "" },
      } as React.ChangeEvent<HTMLInputElement>

      if (value === undefined) {
        setInternalValue("")
      }
      onChange?.(syntheticEvent)
    }

    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword)
    }

    // Size classes
    const sizeClasses = {
      sm: "h-8 px-2 text-sm",
      md: "h-10 px-3 text-sm",
      lg: "h-12 px-4 text-base",
    }

    // Variant classes
    const variantClasses = {
      filled: cn(
        "bg-muted border border-transparent",
        "focus:bg-background focus:border-ring focus:ring-1 focus:ring-ring",
        invalid && "border-destructive focus:border-destructive focus:ring-destructive",
        disabled && "bg-muted/50 text-muted-foreground cursor-not-allowed",
      ),
      outlined: cn(
        "bg-background border border-input",
        "focus:border-ring focus:ring-1 focus:ring-ring",
        invalid && "border-destructive focus:border-destructive focus:ring-destructive",
        disabled && "bg-muted/50 text-muted-foreground cursor-not-allowed border-muted",
      ),
      ghost: cn(
        "bg-transparent border border-transparent",
        "focus:bg-background focus:border-ring focus:ring-1 focus:ring-ring",
        invalid && "border-destructive focus:border-destructive focus:ring-destructive",
        disabled && "text-muted-foreground cursor-not-allowed",
      ),
    }

    const inputId = React.useId()
    const helperTextId = React.useId()
    const errorId = React.useId()

    return (
      <div className={cn("space-y-2", className)}>
        {label && (
          <label
            htmlFor={inputId}
            className={cn("block text-sm font-medium text-foreground", disabled && "text-muted-foreground")}
          >
            {label}
          </label>
        )}

        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            type={inputType}
            value={currentValue}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled || loading}
            aria-invalid={invalid}
            aria-describedby={cn(helperText && helperTextId, errorMessage && errorId)}
            className={cn(
              "w-full rounded-md transition-colors",
              "placeholder:text-muted-foreground",
              "focus:outline-none",
              sizeClasses[size],
              variantClasses[variant],
              (showClearButton || showPasswordToggle || loading) && "pr-10",
            )}
            {...props}
          />

          {/* Loading spinner */}
          {loading && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
            </div>
          )}

          {/* Clear button */}
          {showClearButton && !loading && currentValue && !disabled && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Clear input"
            >
              <X className="h-4 w-4" />
            </button>
          )}

          {/* Password toggle */}
          {showPasswordToggle && isPassword && !loading && (
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          )}
        </div>

        {/* Helper text */}
        {helperText && !errorMessage && (
          <p id={helperTextId} className={cn("text-xs text-muted-foreground", disabled && "text-muted-foreground/70")}>
            {helperText}
          </p>
        )}

        {/* Error message */}
        {errorMessage && (
          <p id={errorId} className="text-xs text-destructive" role="alert">
            {errorMessage}
          </p>
        )}
      </div>
    )
  },
)

InputField.displayName = "InputField"

export default InputField

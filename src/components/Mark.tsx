interface MarkProps {
  className?: string;
  label?: string;
}

export function Mark({ className = '', label }: MarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 256 256"
      xmlns="http://www.w3.org/2000/svg"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M37 42 Q52 28 70 38 L128 82 L178 39 Q196 25 212 39 Q227 53 216 69 L172 127 L217 179 Q231 196 216 211 Q202 226 184 215 L128 174 L73 217 Q57 230 41 215 Q25 201 37 184 L82 128 L39 75 Q26 57 37 42 Z M128 99 C124 116 119 122 102 128 C119 132 124 139 128 156 C132 139 138 133 155 128 C138 124 132 117 128 99 Z"
      />
      <rect x="153" y="229" width="53" height="8" rx="4" fill="#EA4C89" />
    </svg>
  );
}

import { Link } from 'react-router'

// variant: 'primary' | 'secondary' | 'danger' 에 따라 색이 바뀐다.
// to가 있으면 페이지 이동용 <Link>로, 없으면 동작용 <button>으로 그린다.
function Button({
  variant = 'primary',
  to,
  type = 'button',
  className = '',
  children,
  ...rest
}) {
  const classes = `btn btn-${variant} ${className}`.trim()

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  )
}

export default Button

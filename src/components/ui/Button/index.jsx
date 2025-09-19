
export const PrimaryBtn = (prop) => {
    const{text,type="button",className="",...rest}=prop;
  return (
    <button type={type} className={`btn btn-primary ${className}`}{...rest}>{text}</button>
  )
}

/* eslint-disable react/prop-types */
import "./sectionTitle.scss";

export const SectionTitle = ({title,subtitle}) => {
  return (
    <div className="relative mb-40 text-center section-title-wrapper">
        <h2 className="mb-3 text-2xl font-extrabold uppercase text-black-800">{title}</h2>
        {
            subtitle && <p className="text-xl font-medium text-black-400">{subtitle}</p> 
        }
        
    </div>
  )
}

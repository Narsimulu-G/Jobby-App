import { AiFillStar } from 'react-icons/ai'
import { MdLocationOn } from 'react-icons/md'
import { BsBriefcaseFill } from 'react-icons/bs'
import './index.css'

const SimilarJobCard = props => {
  const { jobData } = props
  const {
    title,
    companyLogoUrl,
    rating,
    location,
    employmentType,
    jobDescription,
  } = jobData

  return (
    <li className="similar-job-item">
      <div className="similar-job-header">
        <img
          src={companyLogoUrl}
          alt="similar job company logo"
          className="similar-company-logo"
        />
        <div className="similar-title-rating">
          <h1 className="similar-job-title">{title}</h1>
          <div className="similar-rating-container">
            <AiFillStar className="similar-star-icon" />
            <p className="similar-rating-text">{rating}</p>
          </div>
        </div>
      </div>
      <h2 className="similar-description-heading">Description</h2>
      <p className="similar-description-text">{jobDescription}</p>
      <div className="similar-job-meta">
        <div className="similar-meta-item">
          <MdLocationOn className="similar-meta-icon" />
          <p className="similar-meta-text">{location}</p>
        </div>
        <div className="similar-meta-item">
          <BsBriefcaseFill className="similar-meta-icon" />
          <p className="similar-meta-text">{employmentType}</p>
        </div>
      </div>
    </li>
  )
}

export default SimilarJobCard

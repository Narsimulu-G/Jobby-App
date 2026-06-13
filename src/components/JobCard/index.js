import { Link } from 'react-router-dom'
import { AiFillStar } from 'react-icons/ai'
import { MdLocationOn } from 'react-icons/md'
import { BsBriefcaseFill } from 'react-icons/bs'
import './index.css'

const JobCard = props => {
  const { jobData } = props
  const {
    id,
    title,
    companyLogoUrl,
    rating,
    location,
    employmentType,
    packagePerAnnum,
    jobDescription,
  } = jobData

  return (
    <li className="job-card-item">
      <Link to={`/jobs/${id}`} className="job-card-link">
        <div className="job-card-header">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="company-logo"
          />
          <div className="title-rating-container">
            <h1 className="job-title">{title}</h1>
            <div className="rating-container">
              <AiFillStar className="star-icon" />
              <p className="rating-text">{rating}</p>
            </div>
          </div>
        </div>
        <div className="job-card-meta">
          <div className="meta-left">
            <div className="meta-item">
              <MdLocationOn className="meta-icon" />
              <p className="meta-text">{location}</p>
            </div>
            <div className="meta-item">
              <BsBriefcaseFill className="meta-icon" />
              <p className="meta-text">{employmentType}</p>
            </div>
          </div>
          <p className="package-text">{packagePerAnnum}</p>
        </div>
        <hr className="divider" />
        <div className="job-card-description-section">
          <h2 className="description-heading">Description</h2>
          <p className="job-description-text">{jobDescription}</p>
        </div>
      </Link>
    </li>
  )
}

export default JobCard

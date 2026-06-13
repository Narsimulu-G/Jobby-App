import { useState, useEffect, useCallback } from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import { AiFillStar } from 'react-icons/ai'
import { MdLocationOn } from 'react-icons/md'
import { BsBriefcaseFill } from 'react-icons/bs'
import { BiLinkExternal } from 'react-icons/bi'
import Header from '../Header'
import SimilarJobCard from '../SimilarJobCard'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const JobItemDetails = props => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [jobDetails, setJobDetails] = useState({})
  const [similarJobs, setSimilarJobs] = useState([])

  const getJobDetails = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const { match } = props
    const { params } = match
    const { id } = params
    const token = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: 'GET',
    }

    try {
      const response = await fetch(url, options)
      if (response.ok === true) {
        const data = await response.json()
        const formattedJobDetails = {
          id: data.job_details.id,
          title: data.job_details.title,
          companyLogoUrl: data.job_details.company_logo_url,
          companyWebsiteUrl: data.job_details.company_website_url,
          rating: data.job_details.rating,
          location: data.job_details.location,
          employmentType: data.job_details.employment_type,
          packagePerAnnum: data.job_details.package_per_annum,
          jobDescription: data.job_details.job_description,
          skills: data.job_details.skills.map(eachSkill => ({
            name: eachSkill.name,
            imageUrl: eachSkill.image_url,
          })),
          lifeAtCompany: {
            description: data.job_details.life_at_company.description,
            imageUrl: data.job_details.life_at_company.image_url,
          },
        }

        const formattedSimilarJobs = data.similar_jobs.map(eachSimilarJob => ({
          id: eachSimilarJob.id,
          title: eachSimilarJob.title,
          companyLogoUrl: eachSimilarJob.company_logo_url,
          rating: eachSimilarJob.rating,
          location: eachSimilarJob.location,
          employmentType: eachSimilarJob.employment_type,
          jobDescription: eachSimilarJob.job_description,
        }))

        setJobDetails(formattedJobDetails)
        setSimilarJobs(formattedSimilarJobs)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch (e) {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [props])

  useEffect(() => {
    getJobDetails()
  }, [getJobDetails])

  const renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  const renderSuccessView = () => {
    const {
      title,
      companyLogoUrl,
      companyWebsiteUrl,
      rating,
      location,
      employmentType,
      packagePerAnnum,
      jobDescription,
      skills,
      lifeAtCompany,
    } = jobDetails

    return (
      <div className="job-details-content-container">
        {/* Detailed Job Card */}
        <div className="detailed-job-card">
          <div className="detailed-job-header">
            <img
              src={companyLogoUrl}
              alt="job details company logo"
              className="detailed-company-logo"
            />
            <div className="detailed-title-rating">
              <h1 className="detailed-job-title">{title}</h1>
              <div className="detailed-rating-container">
                <AiFillStar className="detailed-star-icon" />
                <p className="detailed-rating-text">{rating}</p>
              </div>
            </div>
          </div>
          <div className="detailed-job-meta">
            <div className="detailed-meta-left">
              <div className="detailed-meta-item">
                <MdLocationOn className="detailed-meta-icon" />
                <p className="detailed-meta-text">{location}</p>
              </div>
              <div className="detailed-meta-item">
                <BsBriefcaseFill className="detailed-meta-icon" />
                <p className="detailed-meta-text">{employmentType}</p>
              </div>
            </div>
            <p className="detailed-package-text">{packagePerAnnum}</p>
          </div>
          <hr className="detailed-divider" />
          <div className="detailed-job-description-header">
            <h2 className="detailed-description-heading">Description</h2>
            <a
              href={companyWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="visit-link"
            >
              Visit <BiLinkExternal className="visit-icon" />
            </a>
          </div>
          <p className="detailed-description-text">{jobDescription}</p>

          {/* Skills Section */}
          <div className="skills-section">
            <h2 className="section-heading">Skills</h2>
            <ul className="skills-list">
              {skills.map(eachSkill => (
                <li key={eachSkill.name} className="skill-item">
                  <img
                    src={eachSkill.imageUrl}
                    alt={eachSkill.name}
                    className="skill-image"
                  />
                  <p className="skill-name">{eachSkill.name}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Life at Company Section */}
          <div className="life-at-company-section">
            <div className="life-at-company-content">
              <h2 className="section-heading">Life at Company</h2>
              <p className="life-at-company-description">
                {lifeAtCompany.description}
              </p>
            </div>
            <img
              src={lifeAtCompany.imageUrl}
              alt="life at company"
              className="life-at-company-image"
            />
          </div>
        </div>

        {/* Similar Jobs Section */}
        <div className="similar-jobs-section">
          <h1 className="similar-jobs-heading">Similar Jobs</h1>
          <ul className="similar-jobs-list">
            {similarJobs.map(eachSimilarJob => (
              <SimilarJobCard
                key={eachSimilarJob.id}
                jobData={eachSimilarJob}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }

  const renderFailureView = () => (
    <div className="failure-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-img"
      />
      <h1 className="failure-heading">Oops! Something Went Wrong</h1>
      <p className="failure-description">
        We cannot seem to find the page you are looking for.
      </p>
      <button type="button" className="retry-button" onClick={getJobDetails}>
        Retry
      </button>
    </div>
  )

  const renderJobItemDetailsBody = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoader()
      case apiStatusConstants.success:
        return renderSuccessView()
      case apiStatusConstants.failure:
        return renderFailureView()
      default:
        return null
    }
  }

  return (
    <>
      <Header />
      <div className="job-details-container">
        {renderJobItemDetailsBody()}
      </div>
    </>
  )
}

export default JobItemDetails

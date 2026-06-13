import { useState, useEffect, useCallback } from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import { BsSearch } from 'react-icons/bs'
import Header from '../Header'
import ProfileCard from '../ProfileCard'
import JobCard from '../JobCard'
import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const Jobs = () => {
  const [jobsList, setJobsList] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [selectedEmploymentTypes, setSelectedEmploymentTypes] = useState([])
  const [selectedSalaryRangeId, setSelectedSalaryRangeId] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [activeSearch, setActiveSearch] = useState('')

  const getJobs = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const token = Cookies.get('jwt_token')
    const employmentTypeString = selectedEmploymentTypes.join(',')
    const url = `https://apis.ccbp.in/jobs?employment_type=${employmentTypeString}&minimum_package=${selectedSalaryRangeId}&search=${activeSearch}`
    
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
        const updatedJobs = data.jobs.map(eachJob => ({
          id: eachJob.id,
          title: eachJob.title,
          companyLogoUrl: eachJob.company_logo_url,
          rating: eachJob.rating,
          location: eachJob.location,
          employmentType: eachJob.employment_type,
          packagePerAnnum: eachJob.package_per_annum,
          jobDescription: eachJob.job_description,
        }))
        setJobsList(updatedJobs)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch (e) {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [selectedEmploymentTypes, selectedSalaryRangeId, activeSearch])

  useEffect(() => {
    getJobs()
  }, [getJobs])

  const onChangeSearchInput = event => {
    setSearchInput(event.target.value)
  }

  const onKeyDownSearchInput = event => {
    if (event.key === 'Enter') {
      setActiveSearch(searchInput)
    }
  }

  const onClickSearchButton = () => {
    setActiveSearch(searchInput)
  }

  const handleEmploymentTypeChange = event => {
    const { value, checked } = event.target
    if (checked) {
      setSelectedEmploymentTypes(prev => [...prev, value])
    } else {
      setSelectedEmploymentTypes(prev => prev.filter(item => item !== value))
    }
  }

  const handleSalaryRangeChange = event => {
    setSelectedSalaryRangeId(event.target.value)
  }

  const renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  const renderJobsSuccessView = () => {
    if (jobsList.length === 0) {
      return (
        <div className="no-jobs-view">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            alt="no jobs"
            className="no-jobs-img"
          />
          <h1 className="no-jobs-heading">No Jobs Found</h1>
          <p className="no-jobs-description">
            We could not find any jobs. Try other filters.
          </p>
        </div>
      )
    }

    return (
      <ul className="jobs-list">
        {jobsList.map(job => (
          <JobCard key={job.id} jobData={job} />
        ))}
      </ul>
    )
  }

  const renderJobsFailureView = () => (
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
      <button type="button" className="retry-button" onClick={getJobs}>
        Retry
      </button>
    </div>
  )

  const renderJobsBody = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoader()
      case apiStatusConstants.success:
        return renderJobsSuccessView()
      case apiStatusConstants.failure:
        return renderJobsFailureView()
      default:
        return null
    }
  }

  return (
    <>
      <Header />
      <div className="jobs-container">
        <div className="jobs-content">
          {/* Sidebar Section */}
          <div className="sidebar-container">
            {/* Search for Mobile */}
            <div className="search-container-mobile">
              <input
                type="search"
                className="search-input"
                placeholder="Search"
                value={searchInput}
                onChange={onChangeSearchInput}
                onKeyDown={onKeyDownSearchInput}
              />
              <button
                type="button"
                data-testid="searchButton"
                className="search-button"
                onClick={onClickSearchButton}
              >
                <BsSearch className="search-icon" aria-label="search" />
              </button>
            </div>

            <ProfileCard />
            <hr className="sidebar-divider" />
            
            <div className="filter-group">
              <h1 className="filter-heading">Type of Employment</h1>
              <ul className="filter-list">
                {employmentTypesList.map(type => (
                  <li className="filter-item" key={type.employmentTypeId}>
                    <input
                      type="checkbox"
                      id={type.employmentTypeId}
                      value={type.employmentTypeId}
                      className="checkbox-input"
                      onChange={handleEmploymentTypeChange}
                    />
                    <label htmlFor={type.employmentTypeId} className="filter-label">
                      {type.label}
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            <hr className="sidebar-divider" />

            <div className="filter-group">
              <h1 className="filter-heading">Salary Range</h1>
              <ul className="filter-list">
                {salaryRangesList.map(range => (
                  <li className="filter-item" key={range.salaryRangeId}>
                    <input
                      type="radio"
                      name="salary"
                      id={range.salaryRangeId}
                      value={range.salaryRangeId}
                      className="radio-input"
                      onChange={handleSalaryRangeChange}
                      checked={selectedSalaryRangeId === range.salaryRangeId}
                    />
                    <label htmlFor={range.salaryRangeId} className="filter-label">
                      {range.label}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Main Content Section */}
          <div className="main-content">
            {/* Search for Desktop */}
            <div className="search-container-desktop">
              <input
                type="search"
                className="search-input"
                placeholder="Search"
                value={searchInput}
                onChange={onChangeSearchInput}
                onKeyDown={onKeyDownSearchInput}
              />
              <button
                type="button"
                data-testid="searchButton"
                className="search-button"
                onClick={onClickSearchButton}
              >
                <BsSearch className="search-icon" aria-label="search" />
              </button>
            </div>

            {renderJobsBody()}
          </div>
        </div>
      </div>
    </>
  )
}

export default Jobs

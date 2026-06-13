import { Link, withRouter } from 'react-router-dom'
import Cookies from 'js-cookie'
import { AiFillHome } from 'react-icons/ai'
import { BsBriefcaseFill } from 'react-icons/bs'
import { FiLogOut } from 'react-icons/fi'
import './index.css'

const Header = props => {
  const onClickLogout = () => {
    const { history } = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <nav className="nav-header">
      <div className="nav-content">
        <div className="nav-bar-large-container">
          <Link to="/">
            <img
              className="website-logo"
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
            />
          </Link>
          <ul className="nav-menu">
            <li className="nav-menu-item">
              <Link to="/" className="nav-link">
                Home
              </Link>
            </li>
            <li className="nav-menu-item">
              <Link to="/jobs" className="nav-link">
                Jobs
              </Link>
            </li>
          </ul>
          <button
            type="button"
            className="logout-desktop-btn"
            onClick={onClickLogout}
          >
            Logout
          </button>
        </div>

        <div className="nav-bar-mobile-container">
          <Link to="/">
            <img
              className="website-logo"
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
            />
          </Link>
          <ul className="nav-menu-mobile">
            <li className="nav-menu-item-mobile">
              <Link to="/" className="nav-link-mobile">
                <AiFillHome className="nav-icon" />
              </Link>
            </li>
            <li className="nav-menu-item-mobile">
              <Link to="/jobs" className="nav-link-mobile">
                <BsBriefcaseFill className="nav-icon" />
              </Link>
            </li>
            <li className="nav-menu-item-mobile">
              <button
                type="button"
                className="logout-mobile-btn"
                onClick={onClickLogout}
              >
                <FiLogOut className="nav-icon" aria-label="logout" />
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default withRouter(Header)

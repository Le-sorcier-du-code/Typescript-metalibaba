import axios from "axios"
import * as cookie from "js-cookie"

export const Logout = () => {
  const removeCookie = (key: string) => {
    if (window !== undefined) {
      cookie.remove(key, {expires: 1})
    }
  }

  const unlog = async () => {
    await axios({
      method:"get",
      url: `${import.meta.env.REACT_APP_API_URL}api/user/logout`,
      withCredentials:true,
    })
    .then(()=> removeCookie("jwt"))
    .catch((err)=> window.alert(err))

    window.location.href="/"
  }

  return (
    <div>
      <li onClick={unlog}>
        <h3>Déconnexion</h3>
      </li></div>
  )
}

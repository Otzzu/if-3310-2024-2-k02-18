import { NavLink } from "react-router";

export default function HomePage() {
  return (
    <div>
      INI HOME
      <NavLink to="/profile">profle</NavLink>
      <NavLink to="/login">login</NavLink>
      <NavLink to="/register">Register</NavLink>
    </div>
  );
}

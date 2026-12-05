import { profile } from "./data/content";

export default function App() {
  return <h1>{profile.name} – {profile.title}</h1>;
}
import fs from "fs"
import Navbar from "@/components/Navbar"

export default function App() {
  let a = fs.readFileSync("data.json")
  console.log(a.toString())

  return (
    <>
      <Navbar />
    </>
  );
}
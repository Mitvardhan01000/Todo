import Image from "next/image";
import Create from "./components/Create";
import List from "./components/List";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">

      {/* Create Todo Section */}
      <div className="w-full max-w-md mb-8">
        <Create />
      </div>

      {/* Todo List Section */}
      <div className="w-full max-w-md space-y-4">
        <List />
      </div>

    </div>
  );
}
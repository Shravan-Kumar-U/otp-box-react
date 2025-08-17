import { MonitorCheckIcon } from "lucide-react";

export function ButtonComponent() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-700">
      <div className="w-full max-w-md bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-700">
        <div className="flex flex-col justify-center items-center gap-4">
          <div className="mb-6">
            <h1 className="flex items-center gap-2 text-2xl font-bold">
              <MonitorCheckIcon className="text-blue-600 w-6 h-6" />
              <span className="text-blue-500">Webinar</span>.apg
            </h1>
          </div>
          <div className="m-5">
            <h1 className="flex items-center gap-2 text-2xl font-bold text-blue-100">
              Verify your age
            </h1>
          </div>
          <div>
            <p className="text-blue-300 text-center">
              Please confirm your birth year. This data will not be stored.
            </p>
          </div>
          <div>
            <input
              type="text"
              placeholder="Enter your Email ID"
              className="mt-4 w-64 p-3 text-lg text-white bg-gray-700 placeholder-gray-300 rounded-lg shadow-md border border-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <button className="mt-4 px-6 py-3 bg-yellow-600 text-white text-lg font-semibold rounded-lg shadow-md 
                        hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-400 
                        active:bg-yellow-800 transition duration-300 cursor-pointer">
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

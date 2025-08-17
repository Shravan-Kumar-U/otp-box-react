import { MonitorCheckIcon } from "lucide-react";
import { useRef } from "react";

export const Otp = () => {
    const inputRefs = useRef([]);
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-blue-900 to-gray-900">
      <div className="w-full max-w-md bg-gray-900/80 backdrop-blur-md p-8 rounded-xl shadow-xl border border-gray-700">
        <div className="flex flex-col justify-center items-center gap-5">

          <div className="mb-4">
            <h1 className="flex items-center gap-2 text-3xl font-bold text-white">
              <MonitorCheckIcon className="text-blue-500 w-7 h-7" />
              <span className="text-blue-400">Webinar</span>.apg
            </h1>
          </div>
          
          
          <div>
            <h2 className="text-xl font-semibold text-blue-200">
              Verify Your Age
            </h2>
          </div>
          
          
          <div>
            <p className="text-blue-300 text-center text-sm">
              Please confirm your birth year. This data will not be stored.
            </p>
          </div>

          
          <div className="flex justify-center gap-3">
          {[...Array(6)].map((_, index) => (
              <InputComp key={index} index={index} inputRefs={inputRefs} />
            ))}
          </div>
          
          <button className="mt-4 px-6 py-3 bg-blue-600 text-white text-lg font-semibold rounded-lg shadow-md 
                     hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 
                     active:bg-blue-800 transition duration-300">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

function InputComp({index, inputRefs}) {
    
    const handleChange = (e) => {
        if (e.target.value && index < inputRefs.current.length - 1) {
          inputRefs.current[index + 1].focus(); // Move to next input
        }
      };
    
      const handleBackspace = (e) => {
        if (e.key === "Backspace" && !e.target.value && index > 0) {
          inputRefs.current[index - 1].focus(); // Move to previous input
        }
      };

  return (
    <input
    ref={(el) => (inputRefs.current[index] = el)}
      type="text"
      maxLength="1"
      onChange={handleChange}
      onKeyDown={handleBackspace}
      className="w-[55px] h-[60px] text-center text-2xl font-bold text-white bg-gray-800/60 
                 backdrop-blur-md rounded-lg shadow-lg border border-gray-600 
                 focus:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                 transition-all duration-300 outline-none"
    />
  );
}

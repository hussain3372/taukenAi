import React from "react";

const Details = () => {
  return (
    <div className="relative text-white px-4 py-8 max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row items-center justify-center">
        <div className="md:w-1/2 space-y-6">
          {/* Key Questions Section */}
          <h2 className="text-2xl font-bold mb-4">Key Questions</h2>
          <p className="mb-6">
            You face regular difficulties in monitoring slope stability and ground movements in mines and quarries, which can threaten operational safety. Do you need a system capable of detecting changes with high accuracy to reduce risks and improve safety?
          </p>
          <p className="mb-6">
            Are you considering implementing advanced technology and analytics to improve control and reduce risk regarding mining and safety practices?
          </p>

          {/* Tauken AI Solution Section */}
          <h2 className="text-2xl font-bold mb-4">Tauken AI Solution</h2>
          <p className="mb-6">
            KorrAI provides innovative solutions utilizing satellite radar technology (InSAR) for precise monitoring of dynamic changes in geological structures. Operators can receive early detection of potential threats such as instability and subsidence.
          </p>
        </div>

        {/* Image Section */}
        <div className="md:w-1/2 flex justify-center mt-8 md:mt-0 relative">
          {/* Ellipse in the background */}
          <img
            src="/assets/ellipse.svg"
            className="absolute top-0 left-1/2 transform -translate-x-1/2 z-[-1] max-w-full h-auto"
            alt="ellipse decoration"
          />
          {/* Solution image with luminosity blend mode applied */}
          <img
            src="/assets/solutiondetailsample.svg"
            className="max-w-full h-auto "
            alt="sample detail image"
          />
        </div>
      </div>

      {/* Wabtec Corporation Section */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Product Developer (TaukenAI Partner) - KorrAI</h2>
        <p className="mb-6">
          Founded in 2020, KorrAI provides innovative solutions using AI and satellite sensing to improve monitoring and safety in the mining sector.
        </p>

        <h3 className="font-semibold mb-2">Product Description:</h3>
        <p className="mb-6">
          The platform allows miners and engineers to track ground changes with millimeter precision, enabling proactive safety measures before incidents occur.
        </p>
        <h3 className="font-semibold mb-2">Quick Statistics:</h3>
        <p>
          KorrAI's technology has been instrumental in reducing incidents in mining facilities by up to 70%, enhancing safety measures and operational efficiency.
        </p>
      </div>
    </div>
  );
};

export default Details;

import React from 'react';
import CustomButton from '../ui/Button';

const BlogTrailSection = () => {
  return (
    <div className='min-h-[1100px] sm:min-h-[1200px] md:min-h-screen lg:min-h-[700px] mb-16'>
      <div className="relative  md:h-[592px]">
        {/* Background Image */}
        <img
          src="/assets/servicesbg.svg"
          className="w-full h-full object-cover"
          alt="background animation"
        />
        <div className="absolute inset-0 bg-[#00000099]"></div>
        <img
          src="/assets/ellipse.svg"
          className="absolute bottom-44  left-1/2 transform -translate-x-1/2 translate-y-1/2"
          alt="ellipse decoration"
        />

        {/* Content Section */}
        <div className="absolute inset-0 px-4 md:px-8 py-20 ">
          <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row px-4 sm:px-8 md:px-6 gap-6">
            {/* Left Large Card (60%) */}
            <div className="md:basis-[60%]">
              <div
                className="h-[400px] md:h-[570px] bg-cover bg-center bg-no-repeat overflow-hidden relative"
                style={{ backgroundImage: "url('/assets/blogtrail1.svg')" }}
              >
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h2 className="body-xl-3 text-[#FFFFFF] mb-2">See All Blogs</h2>
                  <p className="title-small-5 text-[#FFFFFF] mb-4">
                    Stay informed on breakthroughs and industry trends that <br />
                    shape the future of mining.
                  </p>
                 <a href="/contact_us"> <CustomButton>Start Free Trial</CustomButton></a>
                </div>
              </div>
            </div>

            {/* Right Cards Section (40%) */}
            <div className="md:basis-[40%] grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Top Left Card */}
              <div
                className="h-[200px] md:h-[278px] bg-cover bg-center bg-no-repeat overflow-hidden relative"
                style={{ backgroundImage: "url('/assets/blogtrail2.svg')" }}
              >
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="title-small-6 text-[#FFFFFF]">
                    Key Customer Trials Begin For <br /> Proximity Detection System
                  </h3>
                  <p className="mt-2 title-small-7 text-color-8">
                    DFENSE is at the forefront of mining safety, launching customer trials for its advanced Proximity Detection System. See how we’re redefining operational safety with cutting-edge technology.
                  </p>
                </div>
              </div>

              {/* Top Right Card */}
              <div
                className="h-[200px] md:h-[278px] bg-cover bg-center bg-no-repeat overflow-hidden relative"
                style={{ backgroundImage: "url('/assets/blogtrail3.svg')" }}
              >
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="title-small-6 text-[#FFFFFF]">
                    Key Customer Trials Begin For <br /> Proximity Detection System
                  </h3>
                  <p className="mt-2 title-small-7 text-color-8">
                    DFENSE is at the forefront of mining safety, launching customer trials for its advanced Proximity Detection System. See how we’re redefining operational safety with cutting-edge technology.
                  </p>
                </div>
              </div>

              {/* Bottom Full-Width Card */}
              <div
                className="h-[220px] md:h-[278px] bg-cover bg-center bg-no-repeat overflow-hidden relative md:col-span-2"
                style={{ backgroundImage: "url('/assets/blogtrail4.svg')" }}
              >
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
                  <p className="title-small-8 text-[#FFFFFF]">Craig Bator - 27 Dec 2020</p>
                  <h3 className="body-xl-4 text-[#FFFFFF] mt-1">
                    Tourism In Dubai Is Booming By <br /> International Tourist
                  </h3>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default BlogTrailSection;

import React from 'react';
import DropdownButton from '../ui/DropdownButton';

const LatestBlogSection = () => {
    return (
        <div className='min-h-[1100px] sm:min-h-[1200px] md:min-h-screen lg:min-h-[700px]'>

            <div className="relative">

                {/* Content Section */}
                <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-20 ">
                    {/* Title and Button */}
                    <div className="flex flex-wrap justify-between items-center px-4 sm:px-8 md:px-1 py-4 gap-2">

                        {/* Left: Latest Blogs Heading */}
                        <div className="flex-1">
                            <h2 className="web-heading-section text-white">
                                Latest Blogs
                            </h2>
                        </div>

                        {/* Right: See All Button */}
                        <div className="flex-shrink-0">
                            <DropdownButton>See All</DropdownButton>
                        </div>
                    </div>

                    <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row gap-6">

                        {/* Left Large Card (60%) */}
                        <div className="flex flex-col md:flex-row md:gap-4 md:basis-[60%] w-full gap-4">

                            {/* Left 30% Card */}
                            <div className="w-full md:w-1/2">
                                <div
                                    className="h-[400px] md:h-[570px] bg-cover bg-center bg-no-repeat overflow-hidden relative"
                                    style={{ backgroundImage: "url('/assets/latestblog1.svg')" }}
                                >
                                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                        <h2 className="body-xl-3 text-[#FFFFFF] mb-2">See All Blogs</h2>
                                        <p className="title-small-5 text-[#FFFFFF] mb-4">
                                            Stay informed on breakthroughs and <br /> industry trends that shape the future of <br /> mining.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Right 30% Card */}
                            <div className="w-full md:w-1/2">
                                <div
                                    className="h-[400px] md:h-[570px] bg-cover bg-center bg-no-repeat overflow-hidden relative"
                                    style={{ backgroundImage: "url('/assets/latestblog2.svg')" }}
                                >
                                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                        <h2 className="body-xl-3 text-[#FFFFFF] mb-2">See All Blogs</h2>
                                        <p className="title-small-5 text-[#FFFFFF] mb-4">
                                            Stay informed on breakthroughs and <br /> industry trends that shape the future of <br /> mining.
                                        </p>
                                    </div>
                                </div>
                            </div>

                        </div>




                        {/* Right Cards Section (40%) */}
                        <div className="md:basis-[40%] grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Right Top Card */}
                            <div
                                className="h-[220px] md:h-[278px] bg-cover bg-center bg-no-repeat overflow-hidden relative md:col-span-2"
                                style={{ backgroundImage: "url('/assets/latestblog3.svg')" }}
                            >
                                <div className="absolute bottom-0 left-0 right-0 p-4  text-white">
                                    <p className="title-small-8 text-[#FFFFFF]">Craig Bator - 27 Dec 2020</p>
                                    <h3 className="body-xl-4 text-[#FFFFFF] mt-1">
                                        Tourism In Dubai Is Booming By <br /> International Tourist
                                    </h3>
                                </div>
                            </div>

                            {/* Right Bottom Card */}
                            <div
                                className="h-[220px] md:h-[278px] bg-cover bg-center bg-no-repeat overflow-hidden relative md:col-span-2"
                                style={{ backgroundImage: "url('/assets/latestblog4.svg')" }}
                            >
                                <div className="absolute bottom-0 left-0 right-0 p-4  text-white">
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

export default LatestBlogSection;

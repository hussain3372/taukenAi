import React from 'react';

const ReviewCard = ({ image, name, designation, message }) => {
    return (
        <div className="bg-black p-4 rounded-lg shadow-lg flex flex-col border border-[#FFFFFF1A] mt-[29.58px] max-w-[380px]">
            <div className="flex flex-col items-center gap-4 px-[31px] md:flex-row md:items-start">
                <img
                    src={image}
                    alt={name}
                    className="w-16 h-16 rounded-full"
                />
                <div className="text-center md:text-left">
                    <h3 className="body-regular-2 text-color-2">{name}</h3>
                    <p className="title-small-2 text-color">{designation}</p>
                </div>
            </div>
            <p className="body-medium text-left text-color-3 mt-6 md:px-[31px] mb-[41.84px]">{message}</p>
        </div>
    );
};

const ReviewSection = () => {
    const reviews = [
        // First Column (Upward)
        [
            {
                image: "/assets/cardimg1.png",
                name: "Olivia Skye",
                designation: "CEO Imagine Agency",
                message: "DEFENSE helps to reduce downtime and optimize operations seamlessly."
            },
            {
                image: "/assets/cardimg4.png",
                name: "Benjamin Paul",
                designation: "Operations Manager, Apex Mining",
                message: `"DFENSE doesn’t just provide technology—they’ve become a partner in our success. Their support and innovative solutions have been invaluable to our growth.`
            },

        ],
        // Second Column (Downward)
        [
            {
                image: "/assets/cardimg2.png",
                name: "Steven Richard",
                designation: "Director of Operations, EcoMine",
                message: "DFENSE has transformed our approach to underground safety. With real-time monitoring and collision prevention, our team feels safer and more confident than ever"
            },
            {
                image: "/assets/cardimg5.png",
                name: "Christina Blair",
                designation: "Co-Founder & CEO, CodeWrights",
                message: "DFENSE has set a new standard for safety in our mining operations"
            },

        ],
        // Third Column (Upward)
        [
            {
                image: "/assets/cardimg3.png",
                name: "Christopher Adam",
                designation: "CTO, DataSystems LLC",
                message: "Exceptional support and tailored solutions make DFENSE our trusted partner"
            },
            {
                image: "/assets/cardimg6.png",
                name: "Matthew Lee",
                designation: "CFO, Vista Media Group",
                message: "DFENSE’s support team is exceptional. They truly care about our success & work tirelessly to tailor solutions that meet our needs."
            },

        ]
    ];

    return (
        <div className="relative mx-auto px-[30px] max-w-[1220px] ">
            <div className="flex flex-col items-center text-center">
                <div className="title-small font-semibold py-2 px-4 rounded-full mb-4 border border-color w-fit">
                    <span className="gradient-text">
                        VERIFIED REVIEWS
                    </span>
                </div>

                <h2 className="web-heading-card-4 text-color-2 mb-4">
                    Customers reviews
                </h2>

                <p className="body-large-2 text-color mb-6">
                    Trusted by thousands of customers worldwide
                </p>
            </div>


            <div className="flex flex-col md:flex-row justify-between gap-4 gap-y-1 max-w-[1220px]">
                {reviews.map((column, columnIndex) => (
                    <div key={columnIndex} className="flex flex-col">
                        {column.map((review, reviewIndex) => (
                            <div

                            >
                                <ReviewCard {...review} />
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ReviewSection;